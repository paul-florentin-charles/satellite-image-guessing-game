import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import {
  CATEGORIES,
  DIFFICULTIES,
  distanceMeters,
  GAME_MODES,
  type GameMode,
  type GameStart,
  type GuessRequest,
  nearestInShape,
  ROUND_SECONDS,
  type RoundResult,
  type RoundStart,
  type Shape,
  type StartRequest,
  scoreGuess,
} from '@game/core'
import Fastify from 'fastify'
import { imagePath } from './images.ts'
import type { Location } from './locations/index.ts'
import { shapes } from './locations/shapes.ts'
import { pickLocations as pickRandomLocations } from './pick-locations.ts'

const GAME_TTL_MS = 2 * 60 * 60 * 1000

/** Lets a guess sent as the countdown ends still arrive in time. */
const GRACE_SECONDS = 5

interface Game {
  mode: GameMode
  timed: boolean
  createdAt: number
  locations: Location[]
  /** Index of the round being played; past the end once the game is over. */
  current: number
  /** When the current round's image was shown. */
  roundStartedAt: number | undefined
}

interface AppOptions {
  pickLocations?: (request: StartRequest) => Location[]
  readImage?: (locationId: string) => Promise<Buffer>
  getShape?: (locationId: string) => Shape | undefined
  now?: () => number
}

interface RoundParams {
  gameId: string
  round: number
}

/** Any stretch of a river counts, so do not ask for a particular one. */
const nameToFind = ({ category, name }: Location) =>
  category === 'river' ? name.replace(/ at .*/, '') : name

const startSchema = {
  body: {
    type: 'object',
    properties: {
      mode: { type: 'string', enum: GAME_MODES },
      category: { type: 'string', enum: CATEGORIES },
      difficulty: { type: 'string', enum: DIFFICULTIES },
      timed: { type: 'boolean' },
      seen: {
        type: 'array',
        maxItems: 5000,
        items: { type: 'string', maxLength: 200 },
      },
    },
  },
}

const params = {
  type: 'object',
  properties: { round: { type: 'integer', minimum: 0 } },
}

const guessSchema = {
  params,
  body: {
    type: 'object',
    properties: {
      guess: {
        type: 'object',
        required: ['lat', 'lon'],
        properties: {
          lat: { type: 'number', minimum: -90, maximum: 90 },
          lon: { type: 'number', minimum: -180, maximum: 180 },
        },
      },
    },
  },
}

export function createApp({
  pickLocations = pickRandomLocations,
  readImage = (id) => readFile(imagePath(id)),
  getShape = (id) => shapes[id],
  now = Date.now,
}: AppOptions = {}) {
  const app = Fastify()
  const games = new Map<string, Game>()

  function findGame(id: string): Game | undefined {
    const game = games.get(id)
    return game && now() - game.createdAt < GAME_TTL_MS ? game : undefined
  }

  app.post<{ Body: StartRequest }>(
    '/api/games',
    { schema: startSchema },
    async (request, reply): Promise<GameStart> => {
      for (const id of games.keys()) {
        if (!findGame(id)) games.delete(id)
      }
      const gameId = randomUUID()
      const { mode = 'guess', timed = true, ...filters } = request.body
      const locations = pickLocations(filters)
      games.set(gameId, {
        mode,
        timed,
        createdAt: now(),
        locations,
        current: 0,
        roundStartedAt: undefined,
      })
      reply.code(201)
      return {
        gameId,
        mode,
        timed,
        rounds: locations.length,
        imageUrls:
          mode === 'find'
            ? []
            : locations.map(
                (_, round) => `/api/games/${gameId}/rounds/${round}/image`,
              ),
      }
    },
  )

  app.get<{ Params: RoundParams }>(
    '/api/games/:gameId/rounds/:round/image',
    { schema: { params } },
    async (request, reply) => {
      const { gameId, round } = request.params
      const game = findGame(gameId)
      const location = game?.locations[round]
      // One round ahead is allowed, so the browser can preload it.
      if (
        !game ||
        !location ||
        // The image would help to find the place.
        game.mode === 'find' ||
        round > game.current + 1
      ) {
        return reply.code(404).send({ error: 'Image not found' })
      }
      const image = await readImage(location.id).catch(() => undefined)
      if (!image) {
        console.error(`No image for "${location.id}". Run: npm run images`)
        // Generic on purpose: the location id would give the answer away.
        return reply.code(500).send({ error: 'Image unavailable' })
      }
      return reply
        .type('image/jpeg')
        .header('cache-control', 'private, max-age=7200, immutable')
        .send(image)
    },
  )

  // Called once the image is on screen, so loading time does not count. The
  // name of a place to find is only sent now, so the clock cannot be beaten.
  // Repeating the call does not restart the clock.
  app.post<{ Params: RoundParams }>(
    '/api/games/:gameId/rounds/:round/start',
    { schema: { params } },
    async (request, reply) => {
      const game = findGame(request.params.gameId)
      if (!game) return reply.code(404).send({ error: 'Game not found' })
      if (
        request.params.round !== game.current ||
        game.current >= game.locations.length
      ) {
        return reply.code(409).send({ error: 'Not the current round' })
      }
      game.roundStartedAt ??= now()
      const location = game.locations[game.current]
      const start: RoundStart =
        game.mode === 'find' && location
          ? { placeName: nameToFind(location) }
          : {}
      return start
    },
  )

  app.post<{ Params: RoundParams; Body: GuessRequest }>(
    '/api/games/:gameId/rounds/:round/guess',
    { schema: guessSchema },
    async (request, reply) => {
      const game = findGame(request.params.gameId)
      if (!game) return reply.code(404).send({ error: 'Game not found' })
      const location = game.locations[game.current]
      if (
        !location ||
        request.params.round !== game.current ||
        game.roundStartedAt === undefined
      ) {
        return reply.code(409).send({ error: 'Not the current round' })
      }
      const elapsed = (now() - game.roundStartedAt) / 1000
      const seconds = game.timed ? Math.min(elapsed, ROUND_SECONDS) : elapsed
      const tooLate = game.timed && elapsed > ROUND_SECONDS + GRACE_SECONDS
      const guess = tooLate ? undefined : request.body.guess
      game.current += 1
      game.roundStartedAt = undefined

      const { id, lat, lon, name, category, article } = location
      // Without a shape, only the exact point is perfect.
      const shape = game.mode === 'find' ? getShape(id) : undefined
      const measured =
        guess &&
        (shape
          ? nearestInShape(guess, shape)
          : {
              nearest: { lat, lon },
              distanceMeters: distanceMeters(guess, { lat, lon }),
            })
      const meters = measured?.distanceMeters ?? null
      const score =
        meters === null
          ? { accuracyPoints: 0, timeBonus: 0, score: 0 }
          : scoreGuess(meters, game.timed ? seconds : undefined)
      const result: RoundResult = {
        ...score,
        distanceMeters: meters,
        ...(measured && { nearest: measured.nearest }),
        seconds,
        answer: {
          id,
          lat,
          lon,
          name,
          category,
          article,
          ...(shape && { shape }),
        },
      }
      return result
    },
  )

  return app
}

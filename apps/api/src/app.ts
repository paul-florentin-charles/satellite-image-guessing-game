import { randomUUID } from 'node:crypto'
import { readFile } from 'node:fs/promises'
import {
  type Coordinates,
  DIFFICULTIES,
  distanceMeters,
  type GameOptions,
  type GameStart,
  MENU_CATEGORIES,
  type RoundResult,
  scoreGuess,
} from '@game/core'
import Fastify from 'fastify'
import { imagePath } from './images.ts'
import type { Location } from './locations/index.ts'
import { pickLocations as pickRandomLocations } from './pick-locations.ts'

const GAME_TTL_MS = 2 * 60 * 60 * 1000

interface Game {
  createdAt: number
  locations: Location[]
  /** Index of the round being played; past the end once the game is over. */
  current: number
  /** When the current round's image was shown. */
  roundStartedAt: number | undefined
}

interface AppOptions {
  pickLocations?: (options: GameOptions) => Location[]
  readImage?: (locationId: string) => Promise<Buffer>
  now?: () => number
}

interface RoundParams {
  gameId: string
  round: number
}

const startSchema = {
  body: {
    type: 'object',
    properties: {
      category: { type: 'string', enum: MENU_CATEGORIES },
      difficulty: { type: 'string', enum: DIFFICULTIES },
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
    required: ['lat', 'lon'],
    properties: {
      lat: { type: 'number', minimum: -90, maximum: 90 },
      lon: { type: 'number', minimum: -180, maximum: 180 },
    },
  },
}

export function createApp({
  pickLocations = pickRandomLocations,
  readImage = (id) => readFile(imagePath(id)),
  now = Date.now,
}: AppOptions = {}) {
  const app = Fastify()
  const games = new Map<string, Game>()

  function findGame(id: string): Game | undefined {
    const game = games.get(id)
    return game && now() - game.createdAt < GAME_TTL_MS ? game : undefined
  }

  app.post<{ Body: GameOptions }>(
    '/api/games',
    { schema: startSchema },
    async (request, reply): Promise<GameStart> => {
      for (const id of games.keys()) {
        if (!findGame(id)) games.delete(id)
      }
      const gameId = randomUUID()
      const locations = pickLocations(request.body)
      games.set(gameId, {
        createdAt: now(),
        locations,
        current: 0,
        roundStartedAt: undefined,
      })
      reply.code(201)
      return {
        gameId,
        imageUrls: locations.map(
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
      if (!game || !location || round > game.current + 1) {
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

  // Called once the image is on screen, so loading time does not count.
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
      return reply.code(204).send()
    },
  )

  app.post<{ Params: RoundParams; Body: Coordinates }>(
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
      const seconds = (now() - game.roundStartedAt) / 1000
      game.current += 1
      game.roundStartedAt = undefined

      const { lat, lon, name, category } = location
      const meters = distanceMeters(request.body, { lat, lon })
      const result: RoundResult = {
        ...scoreGuess(meters, seconds),
        distanceMeters: meters,
        seconds,
        answer: { lat, lon, name, category },
      }
      return result
    },
  )

  return app
}

import { readFile } from 'node:fs/promises'
import {
  type CategoryGroup,
  CHALLENGE_LEVELS,
  type ChallengeOptions,
  type ComboRound,
  comboMultiplier,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  distanceMeters,
  GAME_MODES,
  type GameMode,
  type GameOptions,
  type GameStart,
  GROUPS,
  type GuessRequest,
  hasSatelliteView,
  isTimed,
  type Language,
  LEADERBOARD_PERIODS,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type LessonRequest,
  MAX_NAME_LENGTH,
  type Me,
  nearestInShape,
  type PastGame,
  type PlayedGame,
  type ProfileChanges,
  type Progress,
  pickLanguage,
  progress,
  type RevealedPlace,
  ROUND_SECONDS,
  type RoundResult,
  type RoundStart,
  SCORING_VERSIONS,
  type Shape,
  scoreRound,
  scoringOf,
  TOPICS,
} from '@game/core'
import Fastify, { type FastifyError, type FastifyRequest } from 'fastify'
import { createAuth, type GoogleKeys } from './auth.ts'
import { compress } from './compress.ts'
import type { Database } from './db/database.ts'
import {
  canStart,
  createChallenge,
  createGame,
  deleteGames,
  findGame,
  finishedGames,
  type Game,
  gamesForStatistics,
  type Round,
  saveGuess,
  seenPlaces,
  startRound,
} from './db/games.ts'
import { bestChallenges } from './db/leaderboard.ts'
import { changeProfile, deletePlayer, findProfile } from './db/players.ts'
import { type ImageSize, imagePath } from './images.ts'
import {
  findLocation,
  type Location,
  nameToFind,
  prompt,
} from './locations/index.ts'
import { shapes } from './locations/shapes.ts'
import { articleIn, translate } from './locations/translate.ts'
import { lockImage } from './lock-image.ts'
import {
  type PickRequest,
  pickChallenge,
  pickLocations as pickRandomLocations,
} from './pick-locations.ts'
import { findScenario, isStop, scenarioSummaries } from './scenarios/index.ts'

const HISTORY_LENGTH = 50
const LEADERBOARD_LENGTH = 20

/** Lets a guess sent as the countdown ends still arrive in time. */
const GRACE_SECONDS = 5

/** The round being played; past the last one once the game is over. */
const currentRound = (game: Game) =>
  game.rounds.filter((r) => r.guessedAt).length

/** How long the player took. */
const secondsOf = ({ shownAt, guessedAt }: Round) =>
  shownAt && guessedAt ? (guessedAt.getTime() - shownAt.getTime()) / 1000 : 0

/**
 * Rounds of timed games never took longer. Before 2026-12-28, all of them
 * lasted as long, and were saved with the time the guess arrived.
 */
const LONGEST_SECONDS = 60

const limitSeconds = (seconds: number, timed: boolean) =>
  timed ? Math.min(seconds, LONGEST_SECONDS) : seconds

interface AppOptions {
  db: Database
  /** Leave out to have guests only. */
  google?: GoogleKeys | undefined
  pickLocations?: (request: PickRequest) => Location[]
  findPlace?: (id: string) => Location | undefined
  readImage?: (locationId: string, size?: ImageSize) => Promise<Buffer>
  getShape?: (locationId: string) => Shape | undefined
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
      mode: { type: 'string', enum: GAME_MODES },
      category: { type: 'string', enum: TOPICS },
      difficulty: { type: 'string', enum: DIFFICULTIES },
      timed: { type: 'boolean' },
    },
  },
}

const challengeSchema = {
  body: {
    type: 'object',
    required: ['category'],
    properties: {
      mode: { type: 'string', enum: GAME_MODES },
      category: { type: 'string', enum: GROUPS },
      timed: { type: 'boolean' },
    },
  },
}

const lessonSchema = {
  body: {
    type: 'object',
    properties: {
      ...startSchema.body.properties,
      seen: {
        type: 'array',
        maxItems: 1000,
        items: { type: 'string', maxLength: 100 },
      },
    },
  },
}

const placesSchema = {
  querystring: {
    type: 'object',
    required: ['ids'],
    properties: {
      ids: { type: 'string', maxLength: 1000 },
      mode: { type: 'string', enum: GAME_MODES },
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

const profileSchema = {
  body: {
    type: 'object',
    properties: {
      nickname: { type: 'string', maxLength: MAX_NAME_LENGTH },
      listed: { type: 'boolean' },
    },
  },
}

const leaderboardSchema = {
  querystring: {
    type: 'object',
    required: ['mode', 'category', 'period'],
    properties: {
      mode: { type: 'string', enum: GAME_MODES },
      category: { type: 'string', enum: GROUPS },
      period: { type: 'string', enum: LEADERBOARD_PERIODS },
    },
  },
}

const imageSchema = {
  params: {
    type: 'object',
    properties: { size: { type: 'string', enum: ['full', 'thumbnail'] } },
  },
}

/** The browser sends the one the player reads. */
const languageOf = ({ headers }: Pick<FastifyRequest, 'headers'>) =>
  pickLanguage(
    (headers['accept-language'] ?? '')
      .split(',')
      .map((l) => l.split(';')[0] ?? ''),
  )

/** Which stretch of a river the image shows only matters with an image. */
const answerName = (place: Location, mode: GameMode, language: Language) =>
  translate(mode === 'find' ? nameToFind(place) : place.name, place, language)

/** Without invisible characters, which could imitate another name. */
const cleanName = (name: string) =>
  name
    .normalize('NFKC')
    .replace(/\s+/g, ' ')
    .replace(/\p{C}/gu, '')
    .trim()
    // Some characters became several.
    .slice(0, MAX_NAME_LENGTH)

/** The last Monday, at midnight UTC. */
function startOfWeek(now: number) {
  const date = new Date(now)
  date.setUTCHours(0, 0, 0, 0)
  date.setUTCDate(date.getUTCDate() - ((date.getUTCDay() + 6) % 7))
  return date
}

const describeStart = (
  gameId: string,
  mode: GameMode,
  timed: boolean,
  rounds: number,
): GameStart => ({
  gameId,
  mode,
  timed,
  rounds,
  imageUrls:
    mode === 'find'
      ? []
      : Array.from(
          { length: rounds },
          (_, round) => `/api/games/${gameId}/rounds/${round}/image`,
        ),
})

export function createApp({
  db,
  google,
  pickLocations = pickRandomLocations,
  findPlace = findLocation,
  readImage = (id, size) => readFile(imagePath(id, size)),
  getShape = (id) => shapes[id],
  now = Date.now,
}: AppOptions) {
  const app = Fastify()
  const auth = createAuth(db, google)
  app.addHook('onSend', compress)

  // Messages of the database and others may contain the id of the place.
  app.setErrorHandler((error: FastifyError, _request, reply) => {
    if (error.statusCode && error.statusCode < 500) return reply.send(error)
    console.error(error)
    return reply.code(500).send({ error: 'Something went wrong' })
  })

  const placeOf = (round: Pick<Round, 'placeId'> | undefined) =>
    round && findPlace(round.placeId)

  const comboRound = (round: Round): ComboRound => ({
    distanceMeters: round.distanceMeters,
    widthKm: placeOf(round)?.widthKm,
  })

  app.post<{ Body: GameOptions }>(
    '/api/games',
    { schema: startSchema },
    async (request, reply): Promise<GameStart> => {
      const {
        mode = 'guess',
        category,
        difficulty = DEFAULT_DIFFICULTY,
      } = request.body
      const timed = isTimed(difficulty) && request.body.timed !== false
      const { playerId, cookies } = await auth.findOrCreatePlayer(
        request.headers,
      )
      if (cookies.length > 0) reply.header('set-cookie', cookies)
      const locations = pickLocations({
        mode,
        ...(category && { category }),
        difficulty,
        seen: await seenPlaces(db, playerId, mode),
      })
      const gameId = await createGame(db, {
        playerId,
        mode,
        category,
        difficulty,
        timed,
        mapOnly: !hasSatelliteView(difficulty),
        scoring: SCORING_VERSIONS.mixed,
        startedAt: new Date(now()),
        placeIds: locations.map((l) => l.id),
      })
      reply.code(201)
      return describeStart(gameId, mode, timed, locations.length)
    },
  )

  // All its games at once, so that no place comes twice.
  app.post<{ Body: ChallengeOptions }>(
    '/api/challenges',
    { schema: challengeSchema },
    async (request, reply): Promise<GameStart[]> => {
      const { mode = 'guess', category } = request.body
      const { playerId, cookies } = await auth.findOrCreatePlayer(
        request.headers,
      )
      if (cookies.length > 0) reply.header('set-cookie', cookies)
      const places = pickChallenge(
        { mode, category },
        await seenPlaces(db, playerId, mode),
      )
      const games = CHALLENGE_LEVELS.map(({ difficulty }, i) => ({
        difficulty,
        timed: isTimed(difficulty) && request.body.timed !== false,
        mapOnly: !hasSatelliteView(difficulty),
        placeIds: (places[i] ?? []).map((l) => l.id),
      }))
      const ids = await createChallenge(db, {
        playerId,
        mode,
        category,
        scoring: SCORING_VERSIONS.mixed,
        startedAt: new Date(now()),
        games,
      })
      reply.code(201)
      return games.map(({ timed, placeIds }, i) =>
        describeStart(ids[i] ?? '', mode, timed, placeIds.length),
      )
    },
  )

  // Encrypted: the key comes with the start of the round.
  app.get<{ Params: RoundParams }>(
    '/api/games/:gameId/rounds/:round/image',
    { schema: { params } },
    async (request, reply) => {
      const { gameId, round } = request.params
      const game = await findGame(db, gameId)
      const location = placeOf(game?.rounds[round])
      const key = game?.rounds[round]?.imageKey
      // One round ahead is allowed, so the browser can preload it.
      if (
        !game ||
        !location ||
        !key ||
        // The image would help to find the place.
        game.mode === 'find' ||
        round > currentRound(game) + 1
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
        .type('application/octet-stream')
        .header('cache-control', 'private, max-age=7200, immutable')
        .send(lockImage(image, key))
    },
  )

  // Called once the image is loaded, so loading time does not count. Tells
  // what the round asks. Repeating the call does not restart the clock.
  app.post<{ Params: RoundParams }>(
    '/api/games/:gameId/rounds/:round/start',
    { schema: { params } },
    async (request, reply) => {
      const { gameId, round } = request.params
      const game = await findGame(db, gameId)
      if (!game) return reply.code(404).send({ error: 'Game not found' })
      if (round !== currentRound(game) || round >= game.rounds.length) {
        return reply.code(409).send({ error: 'Not the current round' })
      }
      if (round === 0 && !(await canStart(db, game))) {
        return reply.code(409).send({ error: 'Not the current game' })
      }
      await startRound(db, gameId, round, new Date(now()))
      const current = game.rounds[round]
      const place = placeOf(current)
      const start: RoundStart =
        game.mode === 'find'
          ? {
              ...(place && {
                // Games always have one, but not those saved before 2026-12-28.
                placeName: translate(
                  prompt(place, game.difficulty ?? DEFAULT_DIFFICULTY),
                  place,
                  languageOf(request),
                ),
              }),
            }
          : { ...(current?.imageKey && { imageKey: current.imageKey }) }
      return start
    },
  )

  app.post<{ Params: RoundParams; Body: GuessRequest }>(
    '/api/games/:gameId/rounds/:round/guess',
    { schema: guessSchema },
    async (request, reply) => {
      const { gameId, round } = request.params
      const game = await findGame(db, gameId)
      if (!game) return reply.code(404).send({ error: 'Game not found' })
      const shownAt = game.rounds[round]?.shownAt
      const location = placeOf(game.rounds[round])
      if (!location || !shownAt || round !== currentRound(game)) {
        return reply.code(409).send({ error: 'Not the current round' })
      }
      const limit = game.timed
        ? (ROUND_SECONDS[game.difficulty ?? DEFAULT_DIFFICULTY] ?? Infinity)
        : Infinity
      const elapsed = (now() - shownAt.getTime()) / 1000
      const tooLate = elapsed > limit + GRACE_SECONDS
      const seconds = Math.min(elapsed, limit)
      const guess = tooLate ? undefined : request.body.guess

      const language = languageOf(request)
      const { id, lat, lon, category, article, widthKm } = location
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
      const score = scoreRound(scoringOf(game.scoring), {
        mode: game.mode,
        distanceMeters: meters,
        seconds: game.timed ? seconds : undefined,
        previous: game.rounds.slice(0, round).map(comboRound),
      })
      const { multiplier: _, ...points } = score
      const saved = await saveGuess(db, game, round, {
        ...points,
        guess,
        distanceMeters: meters,
        guessedAt: new Date(shownAt.getTime() + seconds * 1000),
      })
      // The same guess sent twice at once: only the first one counts.
      if (!saved) return reply.code(409).send({ error: 'Already answered' })
      const result: RoundResult = {
        ...score,
        distanceMeters: meters,
        ...(measured && { nearest: measured.nearest }),
        seconds,
        answer: {
          id,
          lat,
          lon,
          name: answerName(location, game.mode, language),
          category,
          ...articleIn(article, language),
          widthKm,
          ...(shape && { shape }),
        },
      }
      return result
    },
  )

  async function describePlayer(playerId: string, name: string): Promise<Me> {
    const { nickname, listed } = (await findProfile(db, playerId)) ?? {}
    return {
      name,
      ...(nickname && { nickname }),
      ...(typeof listed === 'boolean' && { listed }),
      canSignIn: !!google,
    }
  }

  app.get('/api/me', async (request, reply): Promise<Me> => {
    const { playerId, name, cookies } = await auth.findPlayer(request.headers)
    if (cookies.length > 0) reply.header('set-cookie', cookies)
    if (!playerId || name === undefined) return { canSignIn: !!google }
    return describePlayer(playerId, name)
  })

  app.patch<{ Body: ProfileChanges }>(
    '/api/me',
    { schema: profileSchema },
    async (request, reply) => {
      const player = await auth.findPlayer(request.headers)
      if (!player.playerId || player.name === undefined) {
        return reply.code(401).send({ error: 'Not signed in' })
      }
      const { nickname, listed } = request.body
      await changeProfile(db, player.playerId, {
        nickname:
          nickname === undefined ? undefined : cleanName(nickname) || null,
        listed,
      })
      return describePlayer(player.playerId, player.name)
    },
  )

  app.delete('/api/me', async (request, reply) => {
    const { playerId, name } = await auth.findPlayer(request.headers)
    if (!playerId || name === undefined) {
      return reply.code(401).send({ error: 'Not signed in' })
    }
    const cookies = await auth.signOut(request.headers)
    await deletePlayer(db, playerId)
    return reply.header('set-cookie', cookies).code(204).send()
  })

  app.post('/api/sign-in', async (request, reply) => {
    if (!google) return reply.code(404).send({ error: 'No sign-in here' })
    const { url, cookies } = await auth.startSignIn(request.headers)
    return reply.header('set-cookie', cookies).send({ url })
  })

  app.post('/api/sign-out', async (request, reply) => {
    const cookies = await auth.signOut(request.headers)
    return reply.header('set-cookie', cookies).code(204).send()
  })

  // The only route of Better Auth that is open to the outside.
  app.get('/api/auth/callback/google', async (request, reply) => {
    const response = await auth.finishSignIn(request.url, request.headers)
    const location = response.headers.get('location')
    const cookies = response.headers.getSetCookie()
    if (cookies.length > 0) reply.header('set-cookie', cookies)
    return reply.redirect(location ?? '/?sign-in=failed')
  })

  app.get<{
    Querystring: {
      mode: GameMode
      category: CategoryGroup
      period: LeaderboardPeriod
    }
  }>(
    '/api/leaderboard',
    { schema: leaderboardSchema },
    async (request): Promise<LeaderboardEntry[]> => {
      const { mode, category, period } = request.query
      const { playerId } = await auth.findPlayer(request.headers)
      const games = await bestChallenges(db, {
        mode,
        category,
        since: period === 'week' ? startOfWeek(now()) : undefined,
        playerId,
        length: LEADERBOARD_LENGTH,
      })
      // Everyone can read this, so no ids.
      return games.map((game) => ({
        rank: game.rank,
        name: game.shownName,
        score: game.score ?? 0,
        finishedAt: game.finishedAt?.toISOString() ?? '',
        isMe: game.playerId === playerId,
      }))
    },
  )

  // Images of places no longer secret, by their id. The browser only learns an
  // id after the guess.
  app.get<{ Params: { placeId: string; size: ImageSize } }>(
    '/api/places/:placeId/:size',
    { schema: imageSchema },
    async (request, reply) => {
      const { placeId, size } = request.params
      // Also keeps other files of the server out of reach.
      const known = findPlace(placeId) || isStop(placeId)
      const image =
        known && (await readImage(placeId, size).catch(() => undefined))
      if (!image) return reply.code(404).send({ error: 'Image not found' })
      return reply
        .type('image/jpeg')
        .header('cache-control', 'public, max-age=86400')
        .send(image)
    },
  )

  /** With its countries and its shape, whatever the game mode. */
  const reveal = (place: Location, language: Language): RevealedPlace => {
    const { id, lat, lon, category, article, widthKm } = place
    const shape = getShape(id)
    return {
      id,
      lat,
      lon,
      category,
      ...articleIn(article, language),
      widthKm,
      name: translate(prompt(place, 'easy'), place, language),
      ...(shape && { shape }),
    }
  }

  // Nothing to guess in a lesson, so it hides nothing.
  app.post<{ Body: LessonRequest }>(
    '/api/lessons',
    { schema: lessonSchema },
    async (request): Promise<RevealedPlace[]> =>
      pickLocations({
        difficulty: DEFAULT_DIFFICULTY,
        ...request.body,
      }).map((place) => reveal(place, languageOf(request))),
  )

  // Stories hide nothing either, and never lead to a game.
  app.get('/api/scenarios', (request) => scenarioSummaries(languageOf(request)))

  app.get<{ Params: { scenarioId: string } }>(
    '/api/scenarios/:scenarioId',
    (request, reply) =>
      findScenario(request.params.scenarioId, languageOf(request)) ??
      reply.code(404).send({ error: 'Scenario not found' }),
  )

  // To look again at the places of a finished game, and for the tutorial.
  // With a mode, names are those that its results show: in another language.
  app.get<{ Querystring: { ids: string; mode?: GameMode } }>(
    '/api/places',
    { schema: placesSchema },
    async (request): Promise<RevealedPlace[]> =>
      request.query.ids
        .split(',')
        .flatMap((id) => findPlace(id) ?? [])
        .map((place) => {
          const { mode } = request.query
          const language = languageOf(request)
          return {
            ...reveal(place, language),
            ...(mode && { name: answerName(place, mode, language) }),
          }
        }),
  )

  app.get('/api/history', async (request): Promise<PastGame[]> => {
    const { playerId } = await auth.findPlayer(request.headers)
    if (!playerId) return []
    const language = languageOf(request)
    const games = await finishedGames(db, playerId, HISTORY_LENGTH)
    return games.map((game) => ({
      id: game.id,
      mode: game.mode,
      ...(game.category && { category: game.category }),
      ...(game.difficulty && { difficulty: game.difficulty }),
      timed: game.timed,
      scoring: scoringOf(game.scoring),
      ...(game.challengeId && { inChallenge: true as const }),
      startedAt: game.startedAt.toISOString(),
      score: game.score ?? 0,
      rounds: game.rounds.map((round, i) => {
        const place = placeOf(round)
        const name = place
          ? answerName(place, game.mode, language)
          : round.placeId
        const multiplier = comboMultiplier(
          game.rounds.slice(0, i).map(comboRound),
          game.mode,
          scoringOf(game.scoring),
        )
        return {
          distanceMeters: round.distanceMeters,
          seconds: limitSeconds(secondsOf(round), game.timed),
          accuracyPoints: round.accuracyPoints ?? 0,
          timeBonus: round.timeBonus ?? 0,
          score: round.score ?? 0,
          ...(multiplier !== undefined && { multiplier }),
          answer: {
            id: round.placeId,
            name,
            ...articleIn(place?.article ?? round.placeId, language),
          },
        }
      }),
    }))
  })

  // Progress is calculated from the games, so it goes with them.
  app.delete('/api/history', async (request, reply) => {
    const { playerId } = await auth.findPlayer(request.headers)
    if (playerId) await deleteGames(db, playerId)
    return reply.code(204).send()
  })

  // Only finished games count, so this tells nothing about places to come.
  app.get('/api/progress', async (request): Promise<Progress> => {
    const { playerId } = await auth.findPlayer(request.headers)
    const games = playerId ? await gamesForStatistics(db, playerId) : []
    const played = games.map(
      (game): PlayedGame => ({
        id: game.id,
        mode: game.mode,
        ...(game.category && { category: game.category }),
        ...(game.difficulty && { difficulty: game.difficulty }),
        timed: game.timed,
        scoring: scoringOf(game.scoring),
        mapOnly: game.mapOnly,
        finishedAt: (game.finishedAt ?? game.startedAt).toISOString(),
        score: game.score ?? 0,
        rounds: game.rounds.flatMap((round) => {
          const place = placeOf(round)
          if (!place) return []
          return {
            placeId: place.id,
            widthKm: place.widthKm,
            category: place.category,
            distanceMeters: round.distanceMeters,
            seconds: limitSeconds(round.seconds, game.timed),
          }
        }),
      }),
    )
    return progress(played)
  })

  return app
}

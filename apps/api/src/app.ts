import { readFile } from 'node:fs/promises'
import {
  AVATARS,
  CHALLENGE_LEVELS,
  type ChallengeOptions,
  type ComboRound,
  type Coordinates,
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
  type Leaderboard,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type LessonRequest,
  MAX_AVATAR_LENGTH,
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
  ROUNDS_PER_VERSUS,
  type RoundResult,
  type RoundStart,
  SCORING_VERSIONS,
  type Shape,
  scoreRound,
  scoringOf,
  TOPICS,
  VERSUS_RULES,
  VERSUS_SECONDS,
  type VersusEntry,
  type VersusOptions,
  type VersusStart,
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
import {
  changeProfile,
  deletePlayer,
  findPhoto,
  findProfile,
} from './db/players.ts'
import {
  createVersusGames,
  findShown,
  finishVersusGames,
  gameTotal,
  mostWins,
  opponentNames,
  opponentRound,
} from './db/versus.ts'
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
  pickVersus,
} from './pick-locations.ts'
import { findScenario, isStop, scenarioSummaries } from './scenarios/index.ts'
import { createVersus, GRACE_SECONDS, type VERSUS_TIMES } from './versus.ts'

const HISTORY_LENGTH = 50
/** Of each, as they are all shown together. */
const LEADERBOARD_LENGTH = 10

/** Its places are of all levels, but one has rules. */
const levelOf = (game: Pick<Game, 'versusId' | 'difficulty'>) =>
  game.versusId ? VERSUS_RULES : (game.difficulty ?? DEFAULT_DIFFICULTY)

const limitOf = (game: Pick<Game, 'versusId' | 'difficulty' | 'timed'>) =>
  (game.timed
    ? game.versusId
      ? VERSUS_SECONDS
      : ROUND_SECONDS[levelOf(game)]
    : undefined) ?? Infinity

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
  /** How long players wait for each other. */
  versusTimes?: typeof VERSUS_TIMES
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

const versusSchema = {
  body: {
    type: 'object',
    required: ['mode', 'category'],
    properties: {
      mode: { type: 'string', enum: GAME_MODES },
      category: { type: 'string', enum: GROUPS },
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
      avatar: {
        type: 'string',
        maxLength: MAX_AVATAR_LENGTH,
        // Only JPEG: the browser turns whatever was chosen into one.
        anyOf: [
          { enum: ['', ...AVATARS] },
          { pattern: '^data:image/jpeg;base64,/9j/[A-Za-z0-9+/]+={0,2}$' },
        ],
      },
    },
  },
}

const leaderboardSchema = {
  querystring: {
    type: 'object',
    required: ['period'],
    properties: {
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
  versusTimes,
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

  /** From a guess to the place, as its game counts it. */
  function measure(
    game: Game,
    round: number,
    guess: Coordinates | undefined,
  ): { nearest: Coordinates; distanceMeters: number } | undefined {
    const place = placeOf(game.rounds[round])
    if (!guess || !place) return undefined
    // Without a shape, only the exact point is perfect.
    const shape = game.mode === 'find' ? getShape(place.id) : undefined
    if (shape) return nearestInShape(guess, shape)
    const nearest = { lat: place.lat, lon: place.lon }
    return { nearest, distanceMeters: distanceMeters(guess, nearest) }
  }

  /** All about a round that is answered. */
  function describeResult(
    game: Game,
    number: number,
    language: Language,
  ): RoundResult | undefined {
    const round = game.rounds[number]
    const place = placeOf(round)
    if (!round?.guessedAt || !place) return undefined
    const { guessLat: lat, guessLon: lon } = round
    const guess = lat !== null && lon !== null ? { lat, lon } : undefined
    const nearest = measure(game, number, guess)?.nearest
    const shape = game.mode === 'find' ? getShape(place.id) : undefined
    const multiplier = comboMultiplier(
      game.rounds.slice(0, number).map(comboRound),
      game.mode,
      scoringOf(game.scoring),
    )
    return {
      accuracyPoints: round.accuracyPoints ?? 0,
      timeBonus: round.timeBonus ?? 0,
      score: round.score ?? 0,
      ...(multiplier !== undefined && { multiplier }),
      distanceMeters: round.distanceMeters,
      ...(nearest && { nearest }),
      seconds: secondsOf(round),
      answer: {
        id: place.id,
        lat: place.lat,
        lon: place.lon,
        name: answerName(place, game.mode, language),
        category: place.category,
        ...articleIn(place.article, language),
        widthKm: place.widthKm,
        ...(shape && { shape }),
      },
    }
  }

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

  const versus = createVersus(
    {
      create: async (players, key) => {
        const { mode, category } = JSON.parse(key) as VersusOptions
        const seen = await Promise.all(
          players.map((id) => seenPlaces(db, id, mode)),
        )
        return createVersusGames(db, players, {
          mode,
          category,
          timed: true,
          mapOnly: !hasSatelliteView(VERSUS_RULES),
          scoring: SCORING_VERSIONS.mixed,
          startedAt: new Date(now()),
          placeIds: pickVersus({ mode, category }, seen.flat()).map(
            (l) => l.id,
          ),
        })
      },
      startRound: async (gameIds, round) => {
        const shownAt = new Date(now())
        for (const id of gameIds) await startRound(db, id, round, shownAt)
        return shownAt
      },
      skipRound: async (gameId, number) => {
        const game = await findGame(db, gameId)
        const shownAt = game?.rounds[number]?.shownAt
        if (!shownAt) return
        await saveGuess(db, game, number, {
          accuracyPoints: 0,
          timeBonus: 0,
          score: 0,
          guess: undefined,
          distanceMeters: null,
          guessedAt: new Date(shownAt.getTime() + limitOf(game) * 1000),
        })
      },
      score: (gameId) => gameTotal(db, gameId),
      finish: (ends) => finishVersusGames(db, ends, new Date(now())),
    },
    versusTimes,
  )
  // Otherwise the server would wait for the players who wait.
  app.addHook('preClose', async () => versus.stop())

  // Answers once there is an opponent, or with nothing after a while: then the
  // browser asks again.
  app.post<{ Body: VersusOptions }>(
    '/api/versus',
    { schema: versusSchema },
    async (request, reply): Promise<VersusStart | undefined> => {
      const { playerId, name } = await auth.findPlayer(request.headers)
      if (!playerId || name === undefined) {
        return reply.code(401).send({ error: 'Not signed in' })
      }
      const { mode, category } = request.body
      const gone = new AbortController()
      let gameId: string | undefined
      reply.raw.once('close', () => {
        if (reply.raw.writableFinished) return
        gone.abort()
        if (gameId) versus.leave(gameId).catch(console.error)
      })
      const seated = await versus.search(
        playerId,
        JSON.stringify({ mode, category }),
        gone.signal,
      )
      if (!seated) return reply.code(204).send()
      gameId = seated.gameId
      // They left just as someone was found.
      if (gone.signal.aborted) await versus.leave(gameId)
      const opponent = await findShown(db, seated.opponentId)
      return {
        ...describeStart(gameId, mode, true, ROUNDS_PER_VERSUS),
        ...(opponent && { opponent: opponent.name }),
        ...(opponent?.avatar && { opponentAvatar: opponent.avatar }),
      }
    },
  )

  // Without a body, so that a browser can still send it as its tab closes.
  app.post<{ Params: { gameId: string } }>(
    '/api/versus/:gameId/leave',
    async (request, reply) => {
      await versus.leave(request.params.gameId)
      return reply.code(204).send()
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
      let elapsedSeconds: number | undefined
      if (game.versusId) {
        // Waits for the opponent, so nothing is told before.
        const state = await versus.ready(gameId, round)
        if (!state) return reply.code(409).send({ error: 'Not being played' })
        if (!('startedAt' in state)) return state satisfies RoundStart
        elapsedSeconds = (now() - state.startedAt.getTime()) / 1000
      } else {
        await startRound(db, gameId, round, new Date(now()))
      }
      const current = game.rounds[round]
      const place = placeOf(current)
      const start: RoundStart =
        game.mode === 'find'
          ? {
              ...(place && {
                // Games always have one, but not those saved before 2026-12-28.
                placeName: translate(
                  prompt(place, levelOf(game)),
                  place,
                  languageOf(request),
                ),
              }),
            }
          : { ...(current?.imageKey && { imageKey: current.imageKey }) }
      return {
        ...start,
        ...(elapsedSeconds !== undefined && { elapsedSeconds }),
      }
    },
  )

  app.post<{ Params: RoundParams; Body: GuessRequest }>(
    '/api/games/:gameId/rounds/:round/guess',
    { schema: guessSchema },
    async (request, reply) => {
      const { gameId, round } = request.params
      const game = await findGame(db, gameId)
      if (!game) return reply.code(404).send({ error: 'Game not found' })
      const current = game.rounds[round]
      const shownAt = current?.shownAt
      // Sent again, because the first answer to it got lost on the way.
      const isRepeated = game.versusId !== null && !!current?.guessedAt
      if (
        !placeOf(current) ||
        !shownAt ||
        (round !== currentRound(game) && !isRepeated)
      ) {
        return reply.code(409).send({ error: 'Not the current round' })
      }
      if (!isRepeated) {
        const limit = limitOf(game)
        const elapsed = (now() - shownAt.getTime()) / 1000
        const tooLate = elapsed > limit + GRACE_SECONDS
        const seconds = Math.min(elapsed, limit)
        const guess = tooLate ? undefined : request.body.guess
        const meters = measure(game, round, guess)?.distanceMeters ?? null
        const { multiplier: _, ...points } = scoreRound(
          scoringOf(game.scoring),
          {
            mode: game.mode,
            distanceMeters: meters,
            seconds: game.timed ? seconds : undefined,
            previous: game.rounds.slice(0, round).map(comboRound),
          },
        )
        const saved = await saveGuess(db, game, round, {
          ...points,
          guess,
          distanceMeters: meters,
          guessedAt: new Date(shownAt.getTime() + seconds * 1000),
        })
        // The same guess sent twice at once: only the first one counts. Against
        // another player, the time may also just have run out.
        if (!saved && !game.versusId) {
          return reply.code(409).send({ error: 'Already answered' })
        }
      }
      // Waits for the opponent: the answer would help them.
      const state = game.versusId ? await versus.answered(gameId, round) : {}
      if (!state) return reply.code(409).send({ error: 'Not being played' })
      const answered = await findGame(db, gameId)
      const result =
        answered && describeResult(answered, round, languageOf(request))
      if (!result) return reply.code(404).send({ error: 'Game not found' })
      const opponent = await opponentRound(db, game, round)
      return { ...result, ...(opponent && { opponent }), ...state }
    },
  )

  async function describePlayer(playerId: string, name: string): Promise<Me> {
    const { nickname, listed, avatar } = (await findProfile(db, playerId)) ?? {}
    return {
      name,
      ...(nickname && { nickname }),
      ...(typeof listed === 'boolean' && { listed }),
      ...(avatar && { avatar }),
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
      const { nickname, listed, avatar } = request.body
      await changeProfile(db, player.playerId, {
        nickname:
          nickname === undefined ? undefined : cleanName(nickname) || null,
        listed,
        avatar: avatar === undefined ? undefined : avatar || null,
      })
      return describePlayer(player.playerId, player.name)
    },
  )

  // Of players on the leaderboards, for everyone.
  app.get<{ Params: { hash: string } }>(
    '/api/photos/:hash',
    async (request, reply) => {
      const photo = await findPhoto(db, request.params.hash)
      if (!photo) return reply.code(404).send({ error: 'Photo not found' })
      return (
        reply
          .type('image/jpeg')
          .header('x-content-type-options', 'nosniff')
          // Not for longer, as the player may decide to hide it.
          .header('cache-control', 'private, max-age=600')
          .send(photo)
      )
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

  /** All of them, for the period and player of the request. */
  async function leaderboards<Entry>(
    request: FastifyRequest<{ Querystring: { period: LeaderboardPeriod } }>,
    entriesOf: (
      chosen: Parameters<typeof bestChallenges>[1],
    ) => Promise<Entry[]>,
  ): Promise<Leaderboard<Entry>[]> {
    const { playerId } = await auth.findPlayer(request.headers)
    const since =
      request.query.period === 'week' ? startOfWeek(now()) : undefined
    return Promise.all(
      GAME_MODES.flatMap((mode) =>
        GROUPS.map(async (category) => ({
          mode,
          category,
          entries: await entriesOf({
            mode,
            category,
            since,
            playerId,
            length: LEADERBOARD_LENGTH,
          }),
        })),
      ),
    )
  }

  // Everyone can read these, so no ids.
  app.get<{ Querystring: { period: LeaderboardPeriod } }>(
    '/api/leaderboards',
    { schema: leaderboardSchema },
    (request): Promise<Leaderboard<LeaderboardEntry>[]> =>
      leaderboards(request, async (chosen) =>
        (await bestChallenges(db, chosen)).map((challenge) => ({
          rank: challenge.rank,
          name: challenge.shownName,
          ...(challenge.avatar && { avatar: challenge.avatar }),
          score: challenge.score ?? 0,
          finishedAt: challenge.finishedAt?.toISOString() ?? '',
          isMe: challenge.playerId === chosen.playerId,
        })),
      ),
  )

  app.get<{ Querystring: { period: LeaderboardPeriod } }>(
    '/api/versus/leaderboards',
    { schema: leaderboardSchema },
    (request): Promise<Leaderboard<VersusEntry>[]> =>
      leaderboards(request, async (chosen) =>
        (await mostWins(db, chosen)).map((player) => ({
          rank: player.rank,
          name: player.shownName,
          ...(player.avatar && { avatar: player.avatar }),
          wins: player.wins,
          games: player.games,
          isMe: player.playerId === chosen.playerId,
        })),
      ),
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
    const opponents = await opponentNames(
      db,
      playerId,
      games.flatMap((g) => g.versusId ?? []),
    )
    const describeVersus = ({ versusId, outcome, opponentScore }: Game) => {
      if (!versusId || !outcome) return {}
      const opponent = opponents.get(versusId)
      return {
        versus: {
          ...(opponent && { opponent }),
          outcome,
          opponentScore: opponentScore ?? 0,
        },
      }
    }
    return games.map((game) => ({
      id: game.id,
      mode: game.mode,
      ...(game.category && { category: game.category }),
      ...(game.difficulty && { difficulty: game.difficulty }),
      timed: game.timed,
      scoring: scoringOf(game.scoring),
      ...(game.challengeId && { challengeId: game.challengeId }),
      ...describeVersus(game),
      startedAt: game.startedAt.toISOString(),
      score: game.score ?? 0,
      // One that ended early keeps the rest of its places secret.
      rounds: game.rounds.flatMap((round, i) => {
        if (!round.guessedAt) return []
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

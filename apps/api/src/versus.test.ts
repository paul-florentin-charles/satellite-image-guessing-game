import type {
  Coordinates,
  GameStart,
  Leaderboard,
  LeaderboardPeriod,
  Me,
  PastGame,
  Progress,
  RoundResult,
  RoundStart,
  VersusEntry,
  VersusOptions,
  VersusStart,
} from '@game/core'
import { eq } from 'drizzle-orm'
import { afterAll, afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'
import { game as gameTable, round as roundTable, user } from './db/schema.ts'
import { findLocation, locations, nameToFind } from './locations/index.ts'
import { pickVersus } from './pick-locations.ts'
import { VERSUS_TIMES } from './versus.ts'

const { db } = await openDatabase()
const NOW = Date.UTC(2027, 0, 13, 12)
let clock = NOW

const start = (times: Partial<typeof VERSUS_TIMES> = {}) =>
  createApp({
    db,
    google: { clientId: 'client', clientSecret: 'secret' },
    now: () => clock,
    readImage: async () => Buffer.from('jpeg'),
    versusTimes: { ...VERSUS_TIMES, search: 300, ...times },
  })
let app = start()

const base64 = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString('base64url')

beforeEach(async () => {
  clock = NOW
  await db.delete(user)
  app = start()
})
afterEach(async () => {
  vi.unstubAllGlobals()
  await app.close()
})
afterAll(() => vi.restoreAllMocks())

const OPTIONS: VersusOptions = { mode: 'find', category: 'geophysical' }

/** Signed in, and on the leaderboards unless told otherwise. */
async function player(name: string, listed = true) {
  const jar = new Map<string, string>()
  const call = async (
    method: 'GET' | 'POST' | 'PATCH' | 'DELETE',
    url: string,
    payload?: object,
  ) => {
    const response = await app.inject({
      method,
      url,
      headers: { cookie: [...jar].map((c) => c.join('=')).join('; ') },
      ...(payload && { payload }),
    })
    for (const { name, value, maxAge } of response.cookies) {
      if (maxAge === 0) jar.delete(name)
      else jar.set(name, encodeURIComponent(value))
    }
    return response
  }
  vi.stubGlobal('fetch', async () =>
    Response.json({
      access_token: 'token',
      token_type: 'Bearer',
      expires_in: 3600,
      id_token: `${base64({ alg: 'RS256' })}.${base64({
        sub: name,
        name,
        email: `${name}@example.com`,
        email_verified: true,
      })}.signature`,
    }),
  )
  const { url } = (await call('POST', '/api/sign-in')).json()
  const state = new URL(url).searchParams.get('state')
  await call('GET', `/api/auth/callback/google?code=abc&state=${state}`)
  expect((await call('GET', '/api/me')).json<Me>().name).toBe(name)
  if (listed) await call('PATCH', '/api/me', { listed })

  const search = async (options: Partial<VersusOptions> = {}) => {
    const body = { ...OPTIONS, ...options }
    const response = await call('POST', '/api/versus', body)
    return response.statusCode === 200
      ? response.json<VersusStart>()
      : undefined
  }
  const history = async () =>
    (await call('GET', '/api/history')).json<PastGame[]>()
  return { call, search, history }
}

type Player = Awaited<ReturnType<typeof player>>

/** The leaderboard of the games these tests play. */
async function findersOf({ call }: Player, period: LeaderboardPeriod) {
  const url = `/api/versus/leaderboards?period=${period}`
  const all = (await call('GET', url)).json<Leaderboard<VersusEntry>[]>()
  return all.find((b) => b.mode === 'find' && b.category === 'geophysical')
    ?.entries
}

async function pair(first: Player, second: Player, options = {}) {
  const [a, b] = await Promise.all([
    first.search(options),
    second.search(options),
  ])
  if (!a || !b) throw new Error('They did not meet')
  return [a, b] as const
}

const post = (game: GameStart, path: string, payload?: object) =>
  app.inject({
    method: 'POST',
    url: `/api/games/${game.gameId}/rounds/${path}`,
    ...(payload && { payload }),
  })
const ready = async (game: GameStart, round: number) =>
  (await post(game, `${round}/start`)).json<RoundStart>()
const guess = async (game: GameStart, round: number, at?: Coordinates) =>
  (
    await post(game, `${round}/guess`, at ? { guess: at } : {})
  ).json<RoundResult>()
const leave = (game: GameStart) =>
  app.inject({ method: 'POST', url: `/api/versus/${game.gameId}/leave` })

const placesOf = async ({ gameId }: GameStart) => {
  const rounds = await db
    .select()
    .from(roundTable)
    .where(eq(roundTable.gameId, gameId))
  return rounds
    .sort((a, b) => a.number - b.number)
    .map((r) => findLocation(r.placeId))
}

const far = { lat: -89, lon: 0 }

async function playRound(a: GameStart, b: GameStart, round: number) {
  await Promise.all([ready(a, round), ready(b, round)])
  const place = (await placesOf(a))[round]
  return Promise.all([
    guess(a, round, place && { lat: place.lat, lon: place.lon }),
    guess(b, round, far),
  ])
}

/** Whether something has not happened yet, after a while. */
const isWaiting = async (promise: Promise<unknown>) =>
  (await Promise.race([
    promise,
    new Promise((resolve) => setTimeout(resolve, 150, 'waiting')),
  ])) === 'waiting'

test('guests cannot play against others', async () => {
  const response = await app.inject({
    method: 'POST',
    url: '/api/versus',
    payload: OPTIONS,
  })
  expect(response.statusCode).toBe(401)
})

test('only players who want the same game meet, and nobody meets themselves', async () => {
  const ada = await player('Ada')
  const bob = await player('Bob')
  expect(
    await Promise.all([ada.search(), bob.search({ mode: 'guess' })]),
  ).toEqual([undefined, undefined])
  expect(await Promise.all([ada.search(), ada.search()])).toEqual([
    undefined,
    undefined,
  ])
  const response = await ada.call('POST', '/api/versus', {
    ...OPTIONS,
    category: 'volcano',
  })
  expect(response.statusCode).toBe(400)
})

test('both get the same ten places, and names only of who agreed', async () => {
  const [ada, bob] = [await player('Ada'), await player('Bob', false)]
  for (const { call } of [ada, bob]) {
    await call('PATCH', '/api/me', { avatar: 'island' })
  }
  const [a, b] = await pair(ada, bob, { mode: 'guess' })
  expect(a).toMatchObject({ rounds: 10, timed: true, mode: 'guess' })
  expect(a.imageUrls).toHaveLength(10)
  expect(a.opponent).toBeUndefined()
  expect(a.opponentAvatar).toBeUndefined()
  expect(b.opponent).toBe('Ada')
  expect(b.opponentAvatar).toBe('island')
  expect(a.gameId).not.toBe(b.gameId)
  const places = await placesOf(a)
  expect(await placesOf(b)).toEqual(places)
  expect(new Set(places).size).toBe(10)
})

test('nobody sees the round before both are there, nor the answer before both have guessed', async () => {
  const [a, b] = await pair(await player('Ada'), await player('Bob'))
  const first = ready(a, 0)
  expect(await isWaiting(first)).toBe(true)
  const second = await ready(b, 0)
  expect(await first).toEqual(second)
  expect(second.placeName).toBeTruthy()
  // Asking again does not restart the clock.
  clock += 4000
  expect((await ready(a, 0)).elapsedSeconds).toBe(4)

  const answer = guess(a, 0, far)
  expect(await isWaiting(answer)).toBe(true)
  clock += 1000
  const theirs = await guess(b, 0)
  const own = await answer
  expect(own.answer).toEqual(theirs.answer)
  expect(own.seconds).toBe(4)
  expect(own.opponent).toEqual({ score: 0, total: 0 })
  expect(theirs.opponent).toEqual({
    guess: far,
    score: own.score,
    total: own.score,
  })
  // An answer that got lost can be asked for again, but not changed.
  expect(await guess(a, 0, { lat: 0, lon: 0 })).toEqual(own)
})

test('a whole game counts for the history and its leaderboard, not for progress', async () => {
  const [ada, bob] = [await player('Ada'), await player('Bob')]
  const [a, b] = await pair(ada, bob)
  let results = await playRound(a, b, 0)
  for (let round = 1; round < 10; round++) {
    expect(results[0].end).toBeUndefined()
    // Halfway, it is nowhere yet.
    if (round === 5) expect(await ada.history()).toEqual([])
    results = await playRound(a, b, round)
  }
  const [won, lost] = results
  const total = lost.end?.opponentScore ?? 0
  expect(won.end).toEqual({
    outcome: 'won',
    forfeit: false,
    opponentScore: won.opponent?.total,
  })
  expect(lost.end).toMatchObject({ outcome: 'lost', forfeit: false })
  expect(total).toBeGreaterThan(won.end?.opponentScore ?? Infinity)

  const [saved] = await ada.history()
  expect(saved).toMatchObject({
    id: a.gameId,
    score: total,
    versus: { opponent: 'Bob', outcome: 'won' },
  })
  expect(saved?.rounds).toHaveLength(10)

  const progress = (await ada.call('GET', '/api/progress')).json<Progress>()
  expect(progress.statistics.find.games).toBe(0)
  expect(progress.achievements.some((x) => x.earned)).toBe(false)

  const leaderboard = () => findersOf(ada, 'week')
  const entry = { rank: 1, name: 'Ada', wins: 1, games: 1, isMe: true }
  expect(await leaderboard()).toEqual([entry])

  // Deleting an account takes nothing away from the opponent.
  await bob.call('DELETE', '/api/me')
  expect(await leaderboard()).toEqual([entry])
  expect((await ada.history())[0]?.versus).toEqual({
    outcome: 'won',
    opponentScore: won.end?.opponentScore,
  })
  clock += 7 * 24 * 60 * 60 * 1000
  expect(await leaderboard()).toEqual([])
})

test('leaving gives the game to the other, who can finish the round', async () => {
  const [ada, bob] = [await player('Ada'), await player('Bob')]
  const [a, b] = await pair(ada, bob)
  await playRound(a, b, 0)
  await Promise.all([ready(a, 1), ready(b, 1)])
  await leave(a)
  const { end, answer } = await guess(b, 1, far)
  expect(end).toMatchObject({ outcome: 'won', forfeit: true })
  expect(answer.name).toBeTruthy()
  expect((await ready(b, 2)).end).toEqual(end)
  const [lost] = await ada.history()
  expect(lost?.versus?.outcome).toBe('lost')
  // The places they never got to stay secret.
  expect(lost?.rounds).toHaveLength(1)
})

test('leaving between two rounds ends the game at once', async () => {
  const [a, b] = await pair(await player('Ada'), await player('Bob'))
  await playRound(a, b, 0)
  const next = ready(b, 1)
  expect(await isWaiting(next)).toBe(true)
  await leave(a)
  expect(await next).toMatchObject({ end: { outcome: 'won', forfeit: true } })
})

test('a game whose opponent never comes does not count', async () => {
  await app.close()
  app = start({ arrival: 100 })
  const bob = await player('Bob')
  const [, b] = await pair(await player('Ada'), bob)
  expect(await ready(b, 0)).toEqual({ cancelled: true })
  expect(await bob.history()).toEqual([])
})

test('whoever stays away loses time, then the game', async () => {
  await app.close()
  app = start({ ready: 100, round: 700 })
  const [ada, bob] = [await player('Ada'), await player('Bob')]
  const [a, b] = await pair(ada, bob)
  await Promise.all([ready(a, 0), ready(b, 0)])
  // Here, but without an answer in time.
  const first = await guess(b, 0, far)
  expect(first.end).toBeUndefined()
  expect(first.opponent).toEqual({ score: 0, total: 0 })
  // Not even here.
  expect((await ready(b, 1)).placeName).toBeTruthy()
  expect((await guess(b, 1, far)).end).toMatchObject({
    outcome: 'won',
    forfeit: true,
  })
  expect(await ready(a, 2)).toMatchObject({ end: { outcome: 'lost' } })
})

test('players on the leaderboard are ranked by wins, then by fewer games', async () => {
  const players = [
    await player('Ada'),
    await player('Bob'),
    await player('Cy', false),
  ]
  const ids = await db.select().from(user)
  const add = (name: string, outcome: 'won' | 'lost', count: number) =>
    db.insert(gameTable).values(
      Array.from({ length: count }, () => ({
        playerId: ids.find((u) => u.name === name)?.id ?? '',
        versusId: crypto.randomUUID(),
        outcome,
        mode: 'find' as const,
        category: 'geophysical' as const,
        timed: true,
        mapOnly: false,
        scoring: 'mixed-4',
        startedAt: new Date(NOW),
        finishedAt: new Date(NOW),
      })),
    )
  await add('Ada', 'won', 2)
  await add('Ada', 'lost', 1)
  await add('Bob', 'won', 2)
  await add('Cy', 'won', 9)
  expect(await findersOf(players[0] as Player, 'all')).toEqual([
    { rank: 1, name: 'Bob', wins: 2, games: 2, isMe: false },
    { rank: 2, name: 'Ada', wins: 2, games: 3, isMe: true },
  ])
})

test('every group has places of all levels for ten different names', () => {
  for (const mode of ['guess', 'find'] as const) {
    for (const category of [
      'geophysical',
      'administrative',
      'geohistorical',
    ] as const) {
      const picked = pickVersus({ mode, category })
      expect(new Set(picked.map(nameToFind)).size).toBe(10)
      // Also for players who have seen it all.
      const all = locations.map((l) => l.id)
      expect(pickVersus({ mode, category }, all)).toHaveLength(10)
    }
  }
})

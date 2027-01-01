import {
  CHALLENGE_LEVELS,
  type ChallengeOptions,
  type GameOptions,
  type GameStart,
  type Leaderboard,
  type LeaderboardEntry,
  MAX_AVATAR_LENGTH,
  type Me,
  type PastGame,
  SCORING_VERSIONS,
} from '@game/core'
import { eq, inArray } from 'drizzle-orm'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'
import {
  account,
  challenge as challengeTable,
  game as gameTable,
  round as roundTable,
  user,
} from './db/schema.ts'
import { findLocation } from './locations/index.ts'

const { db } = await openDatabase()
const google = { clientId: 'client', clientSecret: 'secret' }
/** A Wednesday. */
const NOW = Date.UTC(2027, 0, 13, 12)
let clock = NOW
const app = createApp({ db, google, now: () => clock })

/** The Google account that signs in next. */
let profile: { sub: string; name: string; email: string }

const base64 = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString('base64url')

beforeEach(async () => {
  clock = NOW
  await db.delete(user)
  profile = { sub: '1', name: 'Ada', email: 'ada@example.com' }
  // Stands in for Google, which trades a code for the player's profile.
  vi.stubGlobal('fetch', async (input: string | URL | Request) => {
    const url = input instanceof Request ? input.url : String(input)
    if (url !== 'https://oauth2.googleapis.com/token') {
      throw new Error(`Unexpected request to ${url}`)
    }
    const claims = {
      ...profile,
      email_verified: true,
      picture: 'https://example.com/ada.jpg',
    }
    return Response.json({
      access_token: 'google-access-token',
      token_type: 'Bearer',
      expires_in: 3600,
      id_token: `${base64({ alg: 'RS256' })}.${base64(claims)}.signature`,
    })
  })
})
afterEach(() => vi.unstubAllGlobals())

/** Keeps cookies as a browser does, also when told to drop them. */
function browser() {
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
  const play = async (options: GameOptions = {}) => {
    const game = (await call('POST', '/api/games', options)).json<GameStart>()
    await playAll(game)
    return game.gameId
  }
  const playAll = async (game: GameStart, perfectly = false) => {
    const rounds = await db
      .select()
      .from(roundTable)
      .where(eq(roundTable.gameId, game.gameId))
    for (let i = 0; i < game.rounds; i++) {
      const url = `/api/games/${game.gameId}/rounds/${i}`
      await call('POST', `${url}/start`)
      const id = rounds.find((r) => r.number === i)?.placeId ?? ''
      const { lat, lon } = findLocation(id) ?? {}
      const place = perfectly && { lat, lon }
      await call('POST', `${url}/guess`, { guess: place || { lat: 1, lon: 1 } })
    }
  }
  const challenge = async (
    score?: number,
    options: Partial<ChallengeOptions> = {},
    games = 5,
  ) => {
    const body = { category: 'geophysical', ...options }
    const started = (await call('POST', '/api/challenges', body)).json<
      GameStart[]
    >()
    for (const game of started.slice(0, games)) {
      await playAll(game, true)
      clock += 1
    }
    const [saved] = await db
      .select()
      .from(challengeTable)
      .innerJoin(gameTable, eq(gameTable.challengeId, challengeTable.id))
      .where(eq(gameTable.id, started[0]?.gameId ?? ''))
    if (!saved) throw new Error('No challenge was saved')
    if (score !== undefined) {
      await db
        .update(challengeTable)
        .set({ score })
        .where(eq(challengeTable.id, saved.challenge.id))
    }
    return { started, saved: saved.challenge }
  }
  const signIn = async () => {
    const { url } = (await call('POST', '/api/sign-in')).json()
    const state = new URL(url).searchParams.get('state')
    return call('GET', `/api/auth/callback/google?code=abc&state=${state}`)
  }
  const me = async () => (await call('GET', '/api/me')).json<Me>()
  const games = async () =>
    (await call('GET', '/api/history')).json<PastGame[]>().map((g) => g.id)
  const change = (changes: object) => call('PATCH', '/api/me', changes)
  const leaderboard = async ({
    mode = 'guess',
    category = 'geophysical',
    period = 'week',
  } = {}) => {
    const all = (await call('GET', `/api/leaderboards?period=${period}`)).json<
      Leaderboard<LeaderboardEntry>[]
    >()
    expect(all).toHaveLength(6)
    const found = all.find((b) => b.mode === mode && b.category === category)
    return found?.entries ?? []
  }
  return {
    call,
    play,
    playAll,
    challenge,
    signIn,
    me,
    games,
    change,
    leaderboard,
  }
}

test('sends the player to Google and back', async () => {
  const player = browser()
  const { url } = (await player.call('POST', '/api/sign-in')).json()
  const { origin, searchParams } = new URL(url)
  expect(origin).toBe('https://accounts.google.com')
  expect(searchParams.get('redirect_uri')).toBe(
    'http://localhost:5173/api/auth/callback/google',
  )
  const back = await player.signIn()
  expect(back.statusCode).toBe(302)
  expect(back.headers.location).toBe('/')
  expect(await player.me()).toEqual({ name: 'Ada', canSignIn: true })
})

test('a guest keeps their games when signing up, and leaves no guest', async () => {
  const player = browser()
  const first = await player.play()
  expect(await player.me()).toEqual({ canSignIn: true })
  await player.signIn()
  expect(await player.games()).toEqual([first])
  const users = await db.select().from(user)
  expect(users.map((u) => u.name)).toEqual(['Ada'])
})

test('games of a second device join the same account', async () => {
  const phone = browser()
  const laptop = browser()
  const first = await phone.play()
  await phone.signIn()
  clock += 60_000
  const second = await laptop.play()
  await laptop.signIn()
  expect(await laptop.games()).toEqual([second, first])
  expect(await phone.games()).toEqual([second, first])
})

test('someone else signing in does not get these games', async () => {
  const ada = browser()
  await ada.play()
  await ada.signIn()
  await ada.call('POST', '/api/sign-out')
  expect(await ada.me()).toEqual({ canSignIn: true })
  expect(await ada.games()).toEqual([])
  profile = { sub: '2', name: 'Grace', email: 'grace@example.com' }
  await ada.signIn()
  expect((await ada.me()).name).toBe('Grace')
  expect(await ada.games()).toEqual([])
})

test('a nickname survives signing in again, and can be dropped', async () => {
  const player = browser()
  await player.signIn()
  // With an invisible character, which could imitate another name.
  await player.change({ nickname: '  The\u200b   Countess ' })
  await player.call('POST', '/api/sign-out')
  await player.signIn()
  expect(await player.me()).toEqual({
    name: 'Ada',
    nickname: 'The Countess',
    canSignIn: true,
  })
  const dropped = await player.change({ nickname: ' \u200b ' })
  expect(dropped.json()).toEqual({ name: 'Ada', canSignIn: true })
  const long = await player.change({ nickname: 'x'.repeat(41) })
  expect(long.statusCode).toBe(400)
})

/** Signs in as someone new, plays a challenge and gives it this score. */
async function rival(
  name: string,
  score: number,
  options?: Partial<ChallengeOptions>,
) {
  profile = { sub: name, name, email: `${name}@example.com` }
  const player = browser()
  await player.signIn()
  await player.challenge(score, options)
  return player
}
const listing = (entries: LeaderboardEntry[]) =>
  entries.map((e) => `${e.rank} ${e.name} ${e.score}`)

test('clearing the history deletes only the games of that player', async () => {
  const ada = await rival('Ada', 900)
  const grace = await rival('Grace', 700)
  for (const player of [ada, grace]) await player.change({ listed: true })
  expect((await ada.call('DELETE', '/api/history')).statusCode).toBe(204)
  expect((await ada.call('GET', '/api/history')).json()).toEqual([])
  const { achievements, statistics } = (
    await ada.call('GET', '/api/progress')
  ).json()
  expect(achievements.some((a: { count: number }) => a.count > 0)).toBe(false)
  expect(statistics.guess.games).toBe(0)
  expect(listing(await ada.leaderboard())).toEqual(['1 Grace 700'])
  expect((await grace.call('GET', '/api/history')).json().length).toBe(5)
  // Still signed in, and ready to play again.
  expect((await ada.call('GET', '/api/me')).json()).toMatchObject({
    name: 'Ada',
  })
  await ada.play()
  // Someone who never played has nothing to delete.
  expect((await browser().call('DELETE', '/api/history')).statusCode).toBe(204)
})

test('a challenge is five games, harder and harder, scored at its end', async () => {
  const guest = browser()
  const { started, saved: halfway } = await guest.challenge(undefined, {}, 4)
  expect(started.length).toBe(5)
  expect(halfway).toMatchObject({ finishedAt: null, score: null })

  clock += 60_000
  const { started: games, saved } = await guest.challenge()
  const ids = games.map((g) => g.gameId)
  const rounds = await db
    .select()
    .from(roundTable)
    .where(inArray(roundTable.gameId, ids))
  expect(new Set(rounds.map((r) => r.placeId)).size).toBe(25)
  const history = (await guest.call('GET', '/api/history')).json<PastGame[]>()
  const mine = history.filter((g) => ids.includes(g.id))
  expect(mine.length).toBe(5)
  expect(new Set(mine.map((g) => g.challengeId)).size).toBe(1)
  expect(mine[0]?.challengeId).toBeTruthy()
  expect(mine.map((g) => g.difficulty)).toEqual(
    // The latest first.
    CHALLENGE_LEVELS.map((l) => l.difficulty).reverse(),
  )
  expect(saved.score).toBe(5000)
  expect(saved.score).toBe(mine.reduce((sum, g) => sum + g.score, 0))
  expect(saved.finishedAt).toEqual(new Date(clock - 1))

  // It follows a guest who signs in.
  await guest.signIn()
  await guest.change({ listed: true })
  expect(listing(await guest.leaderboard())).toEqual([`1 Ada ${saved.score}`])
})

test('the history never cuts a challenge in two', async () => {
  const guest = browser()
  const { saved } = await guest.challenge()
  await db.insert(gameTable).values(
    Array.from({ length: 48 }, () => ({
      playerId: saved.playerId,
      mode: 'guess' as const,
      timed: true,
      mapOnly: false,
      scoring: SCORING_VERSIONS.mixed,
      startedAt: new Date(NOW + 60_000),
      finishedAt: new Date(NOW + 60_000),
    })),
  )
  const history = (await guest.call('GET', '/api/history')).json<PastGame[]>()
  expect(history).toHaveLength(53)
  expect(history.filter((g) => g.challengeId === saved.id)).toHaveLength(5)
})

test('a challenge ends with the first game that has too few points', async () => {
  const player = browser()
  const start = (game?: GameStart) =>
    player.call('POST', `/api/games/${game?.gameId}/rounds/0/start`)
  const { started } = await player.challenge(undefined, {}, 1)
  // None can be skipped.
  expect((await start(started[2])).statusCode).toBe(409)
  await player.playAll(started[1] as GameStart)
  expect((await start(started[2])).statusCode).toBe(409)
  const [saved] = await db.select().from(challengeTable)
  const [medium] = await db
    .select()
    .from(gameTable)
    .where(eq(gameTable.id, started[1]?.gameId ?? ''))
  expect(medium?.score).toBeLessThan(700)
  // What was scored counts.
  expect(saved?.score).toBe(1000 + (medium?.score ?? 0))
  expect(saved?.finishedAt).not.toBeNull()
})

test.each([{}, { category: 'lake' }])(
  'there is no challenge with %o',
  async (options) => {
    const response = await browser().call('POST', '/api/challenges', options)
    expect(response.statusCode).toBe(400)
  },
)

test('nobody is on a leaderboard before agreeing to it', async () => {
  const ada = await rival('Ada', 900)
  expect(await ada.leaderboard()).toEqual([])
  await ada.change({ nickname: 'Countess' })
  expect(await ada.leaderboard()).toEqual([])
  await ada.change({ listed: true })
  expect(await ada.leaderboard()).toEqual([
    {
      rank: 1,
      name: 'Countess',
      score: 900,
      // Its last game ends a little later than the first.
      finishedAt: new Date(clock - 1).toISOString(),
      isMe: true,
    },
  ])
  await ada.change({ nickname: '' })
  // For guests too, without anything else about the player.
  const response = await browser().call('GET', '/api/leaderboards?period=all')
  expect(listing(response.json()[0].entries)).toEqual(['1 Ada 900'])
  expect(response.body).not.toMatch(/example\.com|Id/)
  await ada.change({ listed: false })
  expect(await ada.leaderboard()).toEqual([])
})

test('ranks the best challenge of each player, per group and mode', async () => {
  const ada = await rival('Ada', 900)
  await ada.challenge(950)
  // Neither a game on its own, nor a challenge left halfway.
  await ada.play()
  await db.update(gameTable).set({ score: 999 })
  await ada.challenge(999, {}, 4)
  // Nor one without time limits.
  await ada.challenge(999, { timed: false })
  await ada.change({ listed: true })
  const grace = await rival('Grace', 920)
  await grace.change({ listed: true })
  await (await rival('Finder', 700, { mode: 'find' })).change({ listed: true })
  const admin = await rival('Admin', 990, {
    category: 'administrative',
  })
  await admin.change({ listed: true })
  const entries = await grace.leaderboard()
  expect(listing(entries)).toEqual(['1 Ada 950', '2 Grace 920'])
  expect(entries.map((e) => e.isMe)).toEqual([false, true])
  expect(listing(await grace.leaderboard({ mode: 'find' }))).toEqual([
    '1 Finder 700',
  ])
  // Points of older scorings do not compare.
  await db.update(challengeTable).set({ scoring: 'distance-time-1' })
  expect(await grace.leaderboard()).toEqual([])
})

test('a new week starts on Monday, but all time stays', async () => {
  clock = Date.UTC(2027, 0, 10, 23, 59)
  const ada = await rival('Ada', 900)
  await ada.change({ listed: true })
  expect((await ada.leaderboard()).length).toBe(1)
  clock = Date.UTC(2027, 0, 11)
  expect(await ada.leaderboard()).toEqual([])
  expect((await ada.leaderboard({ period: 'all' })).length).toBe(1)
})

test('players below the top still see their own rank', async () => {
  const ada = await rival('Ada', 1)
  await ada.change({ listed: true })
  await db.insert(user).values(
    Array.from({ length: 25 }, (_, i) => ({
      id: `other-${i}`,
      name: `Other ${i}`,
      email: `${i}@example.com`,
      listed: true,
    })),
  )
  await db.insert(challengeTable).values(
    Array.from({ length: 25 }, (_, i) => ({
      playerId: `other-${i}`,
      mode: 'guess' as const,
      category: 'geophysical' as const,
      scoring: SCORING_VERSIONS.mixed,
      startedAt: new Date(NOW),
      finishedAt: new Date(NOW),
      score: 100 + i,
    })),
  )
  const entries = await ada.leaderboard()
  expect(entries.length).toBe(11)
  expect(listing(entries.slice(0, 1))).toEqual(['1 Other 24 124'])
  expect(listing(entries.slice(-1))).toEqual(['26 Ada 1'])
  expect((await browser().leaderboard()).length).toBe(10)
})

test('deleting the account deletes everything about the player', async () => {
  const player = browser()
  await player.play()
  await player.challenge()
  await player.signIn()
  const response = await player.call('DELETE', '/api/me')
  expect(response.statusCode).toBe(204)
  expect(await player.me()).toEqual({ canSignIn: true })
  for (const table of [
    'user',
    'session',
    'account',
    'game',
    'round',
    'challenge',
  ]) {
    const { rows } = await db.execute(`select * from "${table}"`)
    expect(rows, table).toEqual([])
  }
})

test('guests cannot join the leaderboards, nor delete', async () => {
  const guest = browser()
  await guest.play()
  expect((await guest.change({ listed: true })).statusCode).toBe(401)
  expect((await guest.call('DELETE', '/api/me')).statusCode).toBe(401)
})

test('keeps neither the tokens nor the picture from Google', async () => {
  await browser().signIn()
  const [saved] = await db.select().from(account)
  expect(saved).toMatchObject({
    providerId: 'google',
    accountId: '1',
    accessToken: null,
    idToken: null,
  })
  expect((await db.select().from(user))[0]?.image).toBeNull()
})

test.each([
  ['cancelled', 'error=access_denied'],
  ['forged', 'code=abc&state=made-up'],
  ['without anything', ''],
])('a sign-in that is %s leads back to the menu', async (_, query) => {
  const player = browser()
  const game = await player.play()
  const response = await player.call(
    'GET',
    `/api/auth/callback/google?${query}`,
  )
  expect(response.statusCode).toBe(302)
  expect(response.headers.location).toMatch(
    /^(http:\/\/localhost:5173)?\/\?sign-in=failed/,
  )
  expect(await player.games()).toEqual([game])
})

test('another browser cannot finish a sign-in', async () => {
  const { url } = (await browser().call('POST', '/api/sign-in')).json()
  const state = new URL(url).searchParams.get('state')
  const victim = browser()
  await victim.call('GET', `/api/auth/callback/google?code=abc&state=${state}`)
  expect(await victim.me()).toEqual({ canSignIn: true })
})

test('other routes of Better Auth are closed', async () => {
  const paths = ['sign-up/email', 'sign-in/anonymous', 'update-user']
  for (const path of paths) {
    const response = await browser().call('POST', `/api/auth/${path}`, {})
    expect(response.statusCode).toBe(404)
  }
})

test('without Google keys there are only guests', async () => {
  const guestsOnly = createApp({ db })
  const me = await guestsOnly.inject('/api/me')
  expect(me.json()).toEqual({ canSignIn: false })
  const response = await guestsOnly.inject({
    method: 'POST',
    url: '/api/sign-in',
  })
  expect(response.statusCode).toBe(404)
})

test('keeps a drawing or a small photo as the picture of the player', async () => {
  const player = browser()
  await player.play()
  // Guests have no profile.
  expect((await player.change({ avatar: 'volcano' })).statusCode).toBe(401)
  await player.signIn()
  const photo = 'data:image/jpeg;base64,/9j/4AAQ'
  for (const avatar of ['volcano', photo]) {
    expect((await player.change({ avatar })).json<Me>().avatar).toBe(avatar)
    expect((await player.me()).avatar).toBe(avatar)
  }
  // Other changes leave it alone.
  await player.change({ nickname: 'Countess' })
  expect((await player.me()).avatar).toBe(photo)
  for (const avatar of [
    'unknown',
    'https://example.com/me.jpg',
    'data:image/svg+xml;base64,PHN2Zz4=',
    'data:image/jpeg;base64,PHN2Zz4=',
    `${photo}${'A'.repeat(MAX_AVATAR_LENGTH)}`,
  ]) {
    expect((await player.change({ avatar })).statusCode).toBe(400)
  }
  await player.change({ avatar: '' })
  expect(await player.me()).not.toHaveProperty('avatar')
})

test('others see the picture only of players on the leaderboards', async () => {
  const ada = await rival('Ada', 900)
  const guest = browser()
  const shown = async () => (await guest.leaderboard())[0]?.avatar
  await ada.change({ avatar: 'volcano', listed: true })
  expect(await shown()).toBe('volcano')

  const photo = Buffer.from([0xff, 0xd8, 0xff, 0xe0, 1, 2])
  const avatar = `data:image/jpeg;base64,${photo.toString('base64')}`
  await ada.change({ avatar })
  const address = (await shown()) ?? ''
  expect(address).toMatch(/^\/api\/photos\/[0-9a-f]{32}$/)
  const sent = await guest.call('GET', address)
  expect(sent.headers['content-type']).toBe('image/jpeg')
  expect(sent.rawPayload).toEqual(photo)

  await ada.change({ listed: false })
  expect(await shown()).toBeUndefined()
  expect((await guest.call('GET', address)).statusCode).toBe(404)
  expect((await guest.call('GET', '/api/photos/unknown')).statusCode).toBe(404)
})

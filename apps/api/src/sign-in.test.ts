import {
  type GameOptions,
  type GameStart,
  type LeaderboardEntry,
  type Me,
  type PastGame,
  SCORING_VERSIONS,
} from '@game/core'
import { eq } from 'drizzle-orm'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'
import { account, game as gameTable, user } from './db/schema.ts'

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
    for (let i = 0; i < game.rounds; i++) {
      const url = `/api/games/${game.gameId}/rounds/${i}`
      await call('POST', `${url}/start`)
      await call('POST', `${url}/guess`, { guess: { lat: 1, lon: 1 } })
    }
    return game.gameId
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
  const leaderboard = async (
    query = 'mode=guess&difficulty=medium&period=week',
  ) =>
    (await call('GET', `/api/leaderboard?${query}`)).json<LeaderboardEntry[]>()
  return { call, play, signIn, me, games, change, leaderboard }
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

/** Signs in as someone new, plays a game and gives it this score. */
async function rival(name: string, score: number, options?: GameOptions) {
  profile = { sub: name, name, email: `${name}@example.com` }
  const player = browser()
  await player.signIn()
  const id = await player.play(options)
  await db.update(gameTable).set({ score }).where(eq(gameTable.id, id))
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
  expect((await grace.call('GET', '/api/history')).json().length).toBe(1)
  // Still signed in, and ready to play again.
  expect((await ada.call('GET', '/api/me')).json()).toMatchObject({
    name: 'Ada',
  })
  await ada.play()
  // Someone who never played has nothing to delete.
  expect((await browser().call('DELETE', '/api/history')).statusCode).toBe(204)
})

test('nobody is on a leaderboard before agreeing to it', async () => {
  const ada = await rival('Ada', 9000)
  expect(await ada.leaderboard()).toEqual([])
  await ada.change({ nickname: 'Countess' })
  expect(await ada.leaderboard()).toEqual([])
  await ada.change({ listed: true })
  expect(await ada.leaderboard()).toEqual([
    {
      rank: 1,
      name: 'Countess',
      score: 9000,
      finishedAt: new Date(NOW).toISOString(),
      isMe: true,
    },
  ])
  await ada.change({ nickname: '' })
  // For guests too, without anything else about the player.
  const response = await browser().call(
    'GET',
    '/api/leaderboard?mode=guess&difficulty=medium&period=all',
  )
  expect(listing(response.json())).toEqual(['1 Ada 9000'])
  expect(response.body).not.toMatch(/example\.com|Id/)
  await ada.change({ listed: false })
  expect(await ada.leaderboard()).toEqual([])
})

test('ranks the best timed game of each player, per difficulty', async () => {
  const ada = await rival('Ada', 9000)
  const second = await ada.play()
  await db
    .update(gameTable)
    .set({ score: 12_000 })
    .where(eq(gameTable.id, second))
  await ada.change({ listed: true })
  const grace = await rival('Grace', 10_000)
  await grace.change({ listed: true })
  await (await rival('Finder', 7000, { mode: 'find' })).change({ listed: true })
  const lakes = await rival('Lakes', 25_000, { category: 'lake' })
  await lakes.change({ listed: true })
  const hard = await rival('Hard', 25_000, { difficulty: 'hard' })
  await hard.change({ listed: true })
  const entries = await grace.leaderboard()
  expect(listing(entries)).toEqual(['1 Ada 12000', '2 Grace 10000'])
  expect(entries.map((e) => e.isMe)).toEqual([false, true])
  expect(
    listing(await grace.leaderboard('mode=find&difficulty=medium&period=week')),
  ).toEqual(['1 Finder 7000'])
  expect(
    listing(await grace.leaderboard('mode=guess&difficulty=hard&period=week')),
  ).toEqual(['1 Hard 25000'])
  // Points of older scorings do not compare.
  await db.update(gameTable).set({ scoring: 'distance-time-1' })
  expect(await grace.leaderboard()).toEqual([])
})

test('a new week starts on Monday, but all time stays', async () => {
  clock = Date.UTC(2027, 0, 10, 23, 59)
  const ada = await rival('Ada', 9000)
  await ada.change({ listed: true })
  expect((await ada.leaderboard()).length).toBe(1)
  clock = Date.UTC(2027, 0, 11)
  expect(await ada.leaderboard()).toEqual([])
  expect(
    (await ada.leaderboard('mode=guess&difficulty=medium&period=all')).length,
  ).toBe(1)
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
  await db.insert(gameTable).values(
    Array.from({ length: 25 }, (_, i) => ({
      playerId: `other-${i}`,
      mode: 'guess' as const,
      difficulty: 'medium' as const,
      timed: true,
      mapOnly: false,
      scoring: SCORING_VERSIONS.mixed,
      startedAt: new Date(NOW),
      finishedAt: new Date(NOW),
      score: 1000 + i,
    })),
  )
  const entries = await ada.leaderboard()
  expect(entries.length).toBe(21)
  expect(listing(entries.slice(0, 1))).toEqual(['1 Other 24 1024'])
  expect(listing(entries.slice(-1))).toEqual(['26 Ada 1'])
  expect((await browser().leaderboard()).length).toBe(20)
})

test('deleting the account deletes everything about the player', async () => {
  const player = browser()
  await player.play()
  await player.signIn()
  const response = await player.call('DELETE', '/api/me')
  expect(response.statusCode).toBe(204)
  expect(await player.me()).toEqual({ canSignIn: true })
  for (const table of ['user', 'session', 'account', 'game', 'round']) {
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

import type { GameStart, Me, PastGame } from '@game/core'
import { afterEach, beforeEach, expect, test, vi } from 'vitest'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'
import { account, user } from './db/schema.ts'

const { db } = await openDatabase()
const google = { clientId: 'client', clientSecret: 'secret' }
const app = createApp({ db, google })

/** The Google account that signs in next. */
let profile: { sub: string; name: string; email: string }

const base64 = (value: object) =>
  Buffer.from(JSON.stringify(value)).toString('base64url')

beforeEach(async () => {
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
  const play = async () => {
    const game = (await call('POST', '/api/games', {})).json<GameStart>()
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
  return { call, play, signIn, me, games }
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

test('a chosen name survives signing in again', async () => {
  const player = browser()
  await player.signIn()
  const response = await player.call('PATCH', '/api/me', {
    name: '  Countess ',
  })
  expect(response.json()).toEqual({ name: 'Countess' })
  await player.call('POST', '/api/sign-out')
  await player.signIn()
  expect((await player.me()).name).toBe('Countess')
})

test.each(['', '   ', 'x'.repeat(41)])(
  'refuses the name "%s"',
  async (name) => {
    const player = browser()
    await player.signIn()
    const response = await player.call('PATCH', '/api/me', { name })
    expect(response.statusCode).toBe(400)
  },
)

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

test('guests cannot rename or delete', async () => {
  const guest = browser()
  await guest.play()
  const rename = await guest.call('PATCH', '/api/me', { name: 'Ada' })
  expect(rename.statusCode).toBe(401)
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

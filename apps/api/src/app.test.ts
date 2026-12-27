import {
  DIFFICULTIES,
  type GameOptions,
  type GameStart,
  MENU_CATEGORIES,
  ROUNDS_PER_GAME,
} from '@game/core'
import { expect, test } from 'vitest'
import { createApp } from './app.ts'
import type { Location } from './locations/index.ts'
import { pickLocations } from './pick-locations.ts'

const place = (id: string): Location => ({
  id,
  name: 'Secret Place',
  category: 'nature',
  difficulty: 'easy',
  lat: 12.345,
  lon: 67.891,
  widthKm: 10,
})

const leak = /secret|12\.345|67\.891|nature/i

async function startGame(readImage = async () => Buffer.from('jpeg')) {
  const clock = { now: 1_000_000 }
  const app = createApp({
    pickLocations: () => ['secret-1', 'secret-2', 'secret-3'].map(place),
    readImage,
    now: () => clock.now,
  })
  const response = await app.inject({
    method: 'POST',
    url: '/api/games',
    payload: {},
  })
  const game = response.json<GameStart>()
  const post = (path: string, payload?: object) =>
    app.inject({
      method: 'POST',
      url: `/api/games/${game.gameId}/rounds/${path}`,
      ...(payload && { payload }),
    })
  const image = (round: number) =>
    app.inject({ url: `/api/games/${game.gameId}/rounds/${round}/image` })
  return { app, clock, response, game, post, image }
}

const perfect = { lat: 12.345, lon: 67.891 }

test('nothing sent before the guess reveals the answer', async () => {
  const { response, game, post, image } = await startGame()
  expect(response.statusCode).toBe(201)
  expect(Object.keys(game).sort()).toEqual(['gameId', 'imageUrls'])
  const invalidGuess = await post('0/guess', { lat: 91, lon: 0 })
  expect(invalidGuess.statusCode).toBe(400)
  const replies = [
    response,
    await image(0),
    await post('0/start'),
    invalidGuess,
    await post('1/guess', perfect),
  ]
  for (const r of replies) {
    expect(r.body + JSON.stringify(r.headers)).not.toMatch(leak)
  }
})

test('a missing image does not reveal the answer', async () => {
  const { image } = await startGame(async () => {
    throw new Error('ENOENT secret-1.jpg')
  })
  const response = await image(0)
  expect(response.statusCode).toBe(500)
  expect(response.body).not.toMatch(leak)
})

test('only the current and next images can be loaded', async () => {
  const { post, image } = await startGame()
  expect((await image(1)).statusCode).toBe(200)
  expect((await image(2)).statusCode).toBe(404)
  await post('0/start')
  await post('0/guess', perfect)
  expect((await image(2)).statusCode).toBe(200)
})

test('times a round from its start, which cannot be reset', async () => {
  const { clock, post } = await startGame()
  clock.now += 60_000
  expect((await post('0/start')).statusCode).toBe(204)
  clock.now += 50_000
  await post('0/start')
  const guess = await post('0/guess', perfect)
  expect(guess.json()).toMatchObject({
    distanceMeters: 0,
    seconds: 50,
    accuracyPoints: 4000,
    timeBonus: 500,
    score: 4500,
    answer: { name: 'Secret Place' },
  })
})

test('rounds must be started, played in order and guessed once', async () => {
  const { post } = await startGame()
  expect((await post('0/guess', perfect)).statusCode).toBe(409)
  expect((await post('1/start')).statusCode).toBe(409)
  for (const round of [0, 1, 2]) {
    expect((await post(`${round}/start`)).statusCode).toBe(204)
    expect((await post(`${round}/guess`, perfect)).statusCode).toBe(200)
    expect((await post(`${round}/guess`, perfect)).statusCode).toBe(409)
  }
  expect((await post('3/start')).statusCode).toBe(409)
})

test('rejects unknown games and options', async () => {
  const { app } = await startGame()
  const missing = await app.inject({
    method: 'POST',
    url: '/api/games/unknown/rounds/0/start',
  })
  expect(missing.statusCode).toBe(404)
  const invalid = await app.inject({
    method: 'POST',
    url: '/api/games',
    payload: { category: 'planet' },
  })
  expect(invalid.statusCode).toBe(400)
})

const options: GameOptions[] = [undefined, ...MENU_CATEGORIES].flatMap(
  (category) =>
    [undefined, ...DIFFICULTIES].map((difficulty) => ({
      ...(category && { category }),
      ...(difficulty && { difficulty }),
    })),
)

test.each(options)('picks different matching places for %o', (option) => {
  const picked = pickLocations(option)
  expect(new Set(picked.map((l) => l.id)).size).toBe(ROUNDS_PER_GAME)
  for (const l of picked) expect(l).toMatchObject(option)
})

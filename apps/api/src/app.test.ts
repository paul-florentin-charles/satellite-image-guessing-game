import { webcrypto } from 'node:crypto'
import { brotliDecompressSync, gunzipSync } from 'node:zlib'
import {
  CHALLENGE_LEVELS,
  categoriesOf,
  DIFFICULTIES,
  GAME_MODES,
  type GameOptions,
  type GameStart,
  GROUPS,
  type PastGame,
  type Progress,
  type RevealedPlace,
  ROUNDS_PER_GAME,
  TOPICS,
  TUTORIAL_PLACES,
} from '@game/core'
import { eq, sql } from 'drizzle-orm'
import { expect, test } from 'vitest'
import { createApp } from './app.ts'
import { openDatabase } from './db/database.ts'
import { game as gameTable, round as roundTable } from './db/schema.ts'
import { type Location, locations, nameToFind } from './locations/index.ts'
import type { PickRequest } from './pick-locations.ts'
import { pickChallenge, pickLocations } from './pick-locations.ts'

const place = (id: string): Location => ({
  id,
  name: 'Secret Place',
  article: 'Secret Article',
  category: 'desert',
  difficulty: { guess: 'easy', find: 'easy' },
  lat: 12.345,
  lon: 67.891,
  widthKm: 10,
})

/** Starting Postgres takes a second, so all tests share it. */
const { db } = await openDatabase()

const leak = /secret|12\.345|67\.891|desert/i

async function startGame(
  readImage = async () => Buffer.from('jpeg'),
  options: GameOptions = {},
) {
  const clock = { now: 1_000_000 }
  const app = createApp({
    db,
    pickLocations: () => ['secret-1', 'secret-2', 'secret-3'].map(place),
    findPlace: place,
    readImage,
    // A disc of 100 km around the pin.
    getShape: () => ({
      type: 'line',
      lines: [[[67.891, 12.345]]],
      marginKm: 100,
    }),
    now: () => clock.now,
  })
  const response = await app.inject({
    method: 'POST',
    url: '/api/games',
    payload: options,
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

const perfect = { guess: { lat: 12.345, lon: 67.891 } }

test('nothing sent before the guess reveals the answer', async () => {
  const { response, game, post, image } = await startGame()
  expect(response.statusCode).toBe(201)
  expect(Object.keys(game).sort()).toEqual([
    'gameId',
    'imageUrls',
    'mode',
    'rounds',
    'timed',
  ])
  const invalidGuess = await post('0/guess', { guess: { lat: 91, lon: 0 } })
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

test('the image can only be opened once the clock runs', async () => {
  const { post, image } = await startGame()
  const locked = await image(0)
  expect(locked.body).not.toContain('jpeg')
  // Its size would tell images apart.
  expect(locked.rawPayload.length).toBe(512 * 1024 + 16)
  expect((await post('1/start')).body).not.toContain('Key')

  // As the browser does it.
  const open = async (data: Buffer, base64: string) => {
    const key = await webcrypto.subtle.importKey(
      'raw',
      Buffer.from(base64, 'base64'),
      'AES-GCM',
      false,
      ['decrypt'],
    )
    const iv = new Uint8Array(12)
    return Buffer.from(
      await webcrypto.subtle.decrypt({ name: 'AES-GCM', iv }, key, data),
    ).toString('latin1', 0, 4)
  }
  const start = (await post('0/start')).json()
  expect(Object.keys(start)).toEqual(['imageKey'])
  expect(await open(locked.rawPayload, start.imageKey)).toBe('jpeg')
  // Each round has its own key.
  const next = (await image(1)).rawPayload
  await expect(open(next, start.imageKey)).rejects.toThrow()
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
  expect((await post('0/start')).statusCode).toBe(200)
  clock.now += 35_000
  await post('0/start')
  const guess = await post('0/guess', perfect)
  expect(guess.json()).toMatchObject({
    distanceMeters: 0,
    seconds: 35,
    accuracyPoints: 133,
    timeBonus: 17,
    score: 150,
    multiplier: 1,
    answer: { name: 'Secret Place', article: 'Secret Article' },
  })
})

test('a guess sent as time runs out counts, a later one does not', async () => {
  const { clock, post } = await startGame()
  await post('0/start')
  clock.now += 61_000
  expect((await post('0/guess', perfect)).json()).toMatchObject({
    seconds: 60,
    score: 133,
  })
  await post('1/start')
  clock.now += 66_000
  expect((await post('1/guess', perfect)).json()).toMatchObject({
    distanceMeters: null,
    score: 0,
    answer: { name: 'Secret Place' },
  })
})

test.each([
  ['medium', 60],
  ['hard', 45],
  ['very-hard', 30],
  ['extreme', 20],
] as const)(
  'a round lasts its own time in %s games: %i s',
  async (difficulty, limit) => {
    const { clock, post } = await startGame(undefined, { difficulty })
    await post('0/start')
    clock.now += (limit + 5) * 1000
    expect((await post('0/guess', perfect)).json()).toMatchObject({
      distanceMeters: 0,
      seconds: limit,
    })
    await post('1/start')
    clock.now += (limit + 6) * 1000
    expect((await post('1/guess', perfect)).json()).toMatchObject({
      distanceMeters: null,
      seconds: limit,
    })
  },
)

test('running out of time without a pin scores 0', async () => {
  const { clock, post } = await startGame()
  await post('0/start')
  clock.now += 60_000
  const guess = await post('0/guess', {})
  expect(guess.json()).toMatchObject({ distanceMeters: null, score: 0 })
})

test('without a timer, slow guesses can still score everything', async () => {
  const { clock, game, post } = await startGame(undefined, {
    difficulty: 'easy',
  })
  expect(game.timed).toBe(false)
  await post('0/start')
  clock.now += 600_000
  expect((await post('0/guess', perfect)).json()).toMatchObject({
    accuracyPoints: 167,
    timeBonus: 0,
    score: 167,
  })
})

test('time limits can be turned off for any level', async () => {
  const { clock, game, post } = await startGame(undefined, {
    difficulty: 'extreme',
    timed: false,
  })
  expect(game.timed).toBe(false)
  await post('0/start')
  clock.now += 600_000
  expect((await post('0/guess', perfect)).json().distanceMeters).toBe(0)
})

test('rounds must be started, played in order and guessed once', async () => {
  const { post } = await startGame()
  expect((await post('0/guess', perfect)).statusCode).toBe(409)
  expect((await post('1/start')).statusCode).toBe(409)
  for (const round of [0, 1, 2]) {
    expect((await post(`${round}/start`)).statusCode).toBe(200)
    expect((await post(`${round}/guess`, perfect)).statusCode).toBe(200)
    expect((await post(`${round}/guess`, perfect)).statusCode).toBe(409)
  }
  expect((await post('3/start')).statusCode).toBe(409)
})

test('finding a place reveals nothing but its name', async () => {
  const { response, game, post, image } = await startGame(undefined, {
    mode: 'find',
  })
  expect(game).toMatchObject({ mode: 'find', imageUrls: [] })
  const noImage = await image(0)
  expect(noImage.statusCode).toBe(404)
  // Not even the name before the clock runs, nor that of the next round.
  for (const r of [response, noImage, await post('1/start')]) {
    expect(r.body + JSON.stringify(r.headers)).not.toMatch(leak)
  }
  const start = await post('0/start')
  expect(start.json()).toEqual({ placeName: 'Secret Place' })
  expect(JSON.stringify(start.headers)).not.toMatch(leak)
})

test('anywhere on the place to find is perfect', async () => {
  const { post } = await startGame(undefined, {
    mode: 'find',
    difficulty: 'easy',
  })
  await post('0/start')
  const inside = { lat: 12.9, lon: 67.891 }
  expect((await post('0/guess', { guess: inside })).json()).toMatchObject({
    distanceMeters: 0,
    nearest: inside,
    score: 167,
    answer: { shape: { marginKm: 100 } },
  })
  await post('1/start')
  const outside = (
    await post('1/guess', { guess: { lat: 14.345, lon: 67.891 } })
  ).json()
  // Two degrees north, less the 100 km of the place itself.
  expect(outside.distanceMeters).toBeGreaterThan(121_000)
  expect(outside.distanceMeters).toBeLessThan(121_500)
  expect(outside.nearest.lat).toBeCloseTo(13.249, 2)
})

test('any stretch of a river to find counts, so none is named', async () => {
  const nile: Location = {
    ...place('r'),
    category: 'river',
    name: 'Nile at Qena, Egypt',
  }
  const app = createApp({
    db,
    pickLocations: () => [nile],
    findPlace: () => nile,
  })
  const game = (
    await app.inject({
      method: 'POST',
      url: '/api/games',
      payload: { mode: 'find' },
    })
  ).json<GameStart>()
  const start = await app.inject({
    method: 'POST',
    url: `/api/games/${game.gameId}/rounds/0/start`,
  })
  expect(start.json()).toEqual({
    placeName: 'Nile, Egypt, Sudan, South Sudan, Ethiopia and others',
  })
})

test.each([
  ['very-hard', 'Hamersley Range'],
  ['hard', 'Hamersley Range'],
  ['medium', 'Hamersley Range, Australia'],
  [undefined, 'Hamersley Range, Australia'],
] as const)('a %s game asks for %s', async (difficulty, placeName) => {
  const range = { ...place('m'), name: 'Hamersley Range, Australia' }
  const app = createApp({
    db,
    pickLocations: () => [range],
    findPlace: () => range,
  })
  const { gameId } = (
    await app.inject({
      method: 'POST',
      url: '/api/games',
      payload: { mode: 'find', ...(difficulty && { difficulty }) },
    })
  ).json<GameStart>()
  const url = `/api/games/${gameId}/rounds/0`
  const start = await app.inject({ method: 'POST', url: `${url}/start` })
  expect(start.json()).toEqual({ placeName })
  // The answer has it in every case.
  const guess = await app.inject({
    method: 'POST',
    url: `${url}/guess`,
    payload: { guess: { lat: 0, lon: 0 } },
  })
  expect(guess.body).toContain('Hamersley Range, Australia')
})

test('the answer to a named river is not a stretch of it either', async () => {
  const player = browser(createApp({ db }))
  await player.playGame({ mode: 'find', category: 'river' })
  await player.playGame({ category: 'river' })
  const [guess, find] = (await player.history()).map((g) =>
    g.rounds.map((r) => r.answer.name),
  )
  for (const name of find ?? []) expect(name).not.toContain(' at ')
  for (const name of guess ?? []) expect(name).toContain(' at ')
})

test('images of places can be asked by their id, and nothing else', async () => {
  const asked: unknown[] = []
  const app = createApp({
    db,
    readImage: async (...request) => {
      asked.push(request)
      return Buffer.from('jpeg')
    },
  })
  const status = async (url: string) => (await app.inject({ url })).statusCode
  expect(await status('/api/places/city-porto-portugal/thumbnail')).toBe(200)
  expect(await status('/api/places/city-porto-portugal/huge')).toBe(400)
  expect(await status('/api/places/unknown/full')).toBe(404)
  expect(await status('/api/places/..%2F..%2F.env/full')).toBe(404)
  expect(asked).toEqual([['city-porto-portugal', 'thumbnail']])
})

test('a lesson tells all about its places, new ones first', async () => {
  const app = createApp({ db })
  const lesson = async (seen: string[]) =>
    (
      await app.inject({
        method: 'POST',
        url: '/api/lessons',
        payload: { category: 'river', difficulty: 'hard', seen },
      })
    ).json<RevealedPlace[]>()
  const first = await lesson([])
  expect(first.length).toBe(ROUNDS_PER_GAME)
  for (const { name, shape, category } of first) {
    expect(name).toMatch(/, /)
    expect(name).not.toContain(' at ')
    expect(shape).toBeDefined()
    expect(category).toBe('river')
  }
  const ids = first.map((p) => p.id)
  for (const { id } of await lesson(ids)) expect(ids).not.toContain(id)

  const again = await app.inject({
    url: `/api/places?ids=${ids.join(',')},unknown`,
  })
  expect(again.json()).toEqual(first)
})

test('the places of the tutorial exist', () => {
  for (const id of Object.values(TUTORIAL_PLACES)) {
    expect(locations.some((l) => l.id === id)).toBe(true)
  }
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

test('places already seen come back only after all the others', () => {
  const options = { category: 'city', difficulty: 'easy' } as const
  const total = locations.filter(
    (l) => l.category === 'city' && l.difficulty.guess === 'easy',
  ).length
  const seen: string[] = []
  while (seen.length + ROUNDS_PER_GAME <= total) {
    seen.push(...pickLocations({ ...options, seen }).map((l) => l.id))
  }
  expect(new Set(seen).size).toBe(seen.length)

  // Not enough new ones left: the rest were seen longest ago.
  const next = pickLocations({ ...options, seen }).map((l) => l.id)
  expect(new Set(next).size).toBe(ROUNDS_PER_GAME)
  const fresh = next.filter((id) => !seen.includes(id))
  expect(fresh.length).toBe(total - seen.length)
  const latest = seen.slice(Math.ceil(seen.length / 2))
  expect(next.filter((id) => latest.includes(id))).toEqual([])
})

test('a game never asks for the same river or forest twice', () => {
  const amazon = locations.filter((l) => nameToFind(l) === 'Amazon Rainforest')
  expect(amazon.length).toBe(3)
  // Leaves few other places, so that repeats would be likely.
  const others = locations.filter((l) => l.category === 'forest').slice(8)
  const seen = others.filter((l) => !amazon.includes(l)).map((l) => l.id)
  for (let i = 0; i < 50; i++) {
    const names = pickLocations({ category: 'forest', seen }).map(nameToFind)
    expect(new Set(names).size).toBe(ROUNDS_PER_GAME)
  }
})

const options = GAME_MODES.flatMap((mode) =>
  [undefined, ...TOPICS].flatMap((category) =>
    [undefined, ...DIFFICULTIES].map((difficulty) => ({
      mode,
      ...(category && { category }),
      ...(difficulty && { difficulty }),
    })),
  ),
)

test.each(options)('picks different matching places for %o', (option) => {
  const picked = pickLocations(option)
  expect(new Set(picked.map((l) => l.id)).size).toBe(ROUNDS_PER_GAME)
  const { mode, category, difficulty } = option
  for (const l of picked) {
    if (category) expect(categoriesOf(category)).toContain(l.category)
    if (!difficulty) continue
    // Only this category is too small for the two hardest levels.
    const allowed =
      category === 'landmark' && ['very-hard', 'extreme'].includes(difficulty)
        ? ['very-hard', 'extreme']
        : [difficulty]
    expect(allowed).toContain(l.difficulty[mode])
  }
})

/** Plays whole games as one browser would, keeping its cookies. */
function browser(app: ReturnType<typeof createApp>) {
  let cookie = ''
  const call = async (
    method: 'GET' | 'POST',
    url: string,
    payload?: object,
  ) => {
    const response = await app.inject({
      method,
      url,
      headers: cookie ? { cookie } : {},
      ...(payload && { payload }),
    })
    const cookies = [response.headers['set-cookie'] ?? []].flat()
    if (cookies.length > 0) {
      cookie = cookies.map((c) => c.split(';')[0]).join('; ')
    }
    return response
  }
  const playGame = async (gameOptions: GameOptions, rounds = Infinity) => {
    const game = (
      await call('POST', '/api/games', gameOptions)
    ).json<GameStart>()
    const ids: string[] = []
    for (let i = 0; i < Math.min(rounds, game.rounds); i++) {
      const url = `/api/games/${game.gameId}/rounds/${i}`
      await call('POST', `${url}/start`)
      const result = await call('POST', `${url}/guess`, perfect)
      ids.push(result.json().answer.id)
    }
    return ids
  }
  const history = async () =>
    (await call('GET', '/api/history')).json<PastGame[]>()
  const progress = async () =>
    (await call('GET', '/api/progress')).json<Progress>()
  return { playGame, history, progress }
}

test('a guest keeps a history of finished games, which nobody else sees', async () => {
  const app = createApp({ db })
  const player = browser(app)
  expect(await player.history()).toEqual([])
  await player.playGame({ category: 'lake', difficulty: 'easy' })
  await player.playGame({ mode: 'find', difficulty: 'easy' })
  // Left halfway.
  await player.playGame({}, 2)

  const games = await player.history()
  expect(games.length).toBe(2)
  expect(games[0]).toMatchObject({ mode: 'find', difficulty: 'easy' })
  expect(games[1]).toMatchObject({ category: 'lake', timed: false })
  for (const { score, rounds } of games) {
    expect(rounds.length).toBe(ROUNDS_PER_GAME)
    expect(score).toBe(rounds.reduce((sum, r) => sum + r.score, 0))
  }
  expect(await browser(app).history()).toEqual([])
})

test('progress counts finished games of this player only', async () => {
  const app = createApp({ db })
  const player = browser(app)
  const earned = async () =>
    (await player.progress()).achievements.flatMap((a) => a.earned ?? [])
  // Left before the end: it must not tell what was in it.
  await player.playGame({ category: 'sea' }, 4)
  expect(await earned()).toEqual([])
  expect((await player.progress()).statistics.guess.rounds).toBe(0)

  await player.playGame({ category: 'sea' })
  const [game] = await player.history()
  expect((await earned())[0]?.gameId).toBe(game?.id)
  const { guess, find } = (await player.progress()).statistics
  expect(guess).toMatchObject({
    games: 1,
    bestScore: game?.score,
    groups: [
      {
        group: 'geophysical',
        rounds: ROUNDS_PER_GAME,
        categories: [{ category: 'sea', rounds: ROUNDS_PER_GAME }],
      },
    ],
  })
  expect(find.games).toBe(0)
  expect((await browser(app).progress()).statistics.guess.games).toBe(0)
})

test('good guesses raise the points round after round', async () => {
  const { post } = await startGame(undefined, { difficulty: 'easy' })
  const scores: [number, number][] = []
  for (const round of [0, 1, 2]) {
    await post(`${round}/start`)
    const { score, multiplier } = (await post(`${round}/guess`, perfect)).json()
    scores.push([multiplier, score])
  }
  expect(scores).toEqual([
    [1, 167],
    [1.1, 183],
    [1.2, 200],
  ])
})

test('older games keep the scoring they were played with', async () => {
  const player = browser(createApp({ db }))
  await player.playGame({})
  const [recent] = await player.history()
  expect(recent?.scoring).toBe('mixed')
  expect(recent?.rounds[0]?.multiplier).toBe(1)
  await db
    .update(gameTable)
    .set({ scoring: 'mixed-1' })
    .where(eq(gameTable.id, recent?.id ?? ''))
  expect((await player.history())[0]?.rounds[0]?.multiplier).toBe(0.6)
  await db
    .update(gameTable)
    .set({ scoring: 'distance-time-1' })
    .where(eq(gameTable.id, recent?.id ?? ''))
  const [old] = await player.history()
  expect(old?.scoring).toBe('classic')
  expect(old?.rounds[0]).not.toHaveProperty('multiplier')
})

test('games do not repeat places a guest has seen in the same mode', async () => {
  const app = createApp({ db })
  const player = browser(app)
  const options = { category: 'island', difficulty: 'easy' } as const
  const first = [
    ...(await player.playGame(options)),
    ...(await player.playGame(options)),
    ...(await player.playGame(options)),
  ]
  expect(new Set(first).size).toBe(first.length)
})

test('each mode remembers its own places, the latest last', async () => {
  const requests: PickRequest[] = []
  const app = createApp({
    db,
    findPlace: place,
    pickLocations: (request) => {
      requests.push(request)
      return ['b', 'a'].map(place)
    },
  })
  const player = browser(app)
  await player.playGame({})
  await player.playGame({ mode: 'find' })
  await player.playGame({})
  expect(requests.map((r) => r.seen)).toEqual([[], [], ['b', 'a']])
})

test('a game goes on after the server restarts', async () => {
  const first = createApp({ db })
  const { gameId } = (
    await first.inject({ method: 'POST', url: '/api/games', payload: {} })
  ).json<GameStart>()
  await first.close()
  const response = await createApp({ db }).inject({
    method: 'POST',
    url: `/api/games/${gameId}/rounds/0/start`,
  })
  expect(response.statusCode).toBe(200)
})

test('of two guesses at once, only one counts', async () => {
  const { post } = await startGame()
  await post('0/start')
  const both = await Promise.all([
    post('0/guess', perfect),
    post('0/guess', perfect),
  ])
  expect(both.map((r) => r.statusCode).sort()).toEqual([200, 409])
})

test('a database error does not reveal the answer', async () => {
  const app = createApp({
    db,
    pickLocations: () => [place('secret-1')],
    findPlace: place,
  })
  await db.execute(sql`alter table ${roundTable} rename to away`)
  const response = await app
    .inject({ method: 'POST', url: '/api/games', payload: {} })
    .finally(() => db.execute(sql`alter table away rename to ${roundTable}`))
  expect(response.statusCode).toBe(500)
  expect(response.body).not.toMatch(leak)
})

test('names and articles come in the language of the player', async () => {
  const nile = locations.find((l) => l.id === 'river-nile-at-qena-egypt')
  if (!nile) throw new Error('No Nile')
  const app = createApp({ db, pickLocations: () => [nile] })
  const headers = { 'accept-language': 'fr-CA,fr;q=0.8,en;q=0.5' }
  const play = async (difficulty: 'medium' | 'hard') => {
    const created = await app.inject({
      method: 'POST',
      url: '/api/games',
      headers,
      payload: { mode: 'find', difficulty },
    })
    const url = `/api/games/${created.json<GameStart>().gameId}/rounds/0`
    const start = await app.inject({
      method: 'POST',
      url: `${url}/start`,
      headers,
    })
    const guess = await app.inject({
      method: 'POST',
      url: `${url}/guess`,
      headers,
      payload: { guess: { lat: 0, lon: 0 } },
    })
    return { start: start.json(), answer: guess.json().answer }
  }
  const { start, answer } = await play('medium')
  expect(start).toEqual({
    placeName: "Nil, Égypte, Soudan, Soudan du Sud, Éthiopie et d'autres",
  })
  expect(answer).toMatchObject({
    name: 'Nil',
    article: 'Nil',
    articleLanguage: 'fr',
  })
  // The country stays hidden in every language, and so does the article.
  expect((await play('hard')).start).toEqual({ placeName: 'Nil' })

  const lesson = await app.inject({
    url: `/api/places?ids=${nile.id}`,
    headers: { 'accept-language': 'de' },
  })
  expect(lesson.json<RevealedPlace[]>()[0]).toMatchObject({
    article: 'Nile',
    articleLanguage: 'en',
  })
  // For results shown before the language changed.
  const again = await app.inject({
    url: `/api/places?ids=${nile.id}&mode=find`,
    headers,
  })
  expect(again.json<RevealedPlace[]>()[0]?.name).toBe(answer.name)
})

test.each(
  GROUPS.flatMap((category) => GAME_MODES.map((mode) => ({ category, mode }))),
)('a challenge gets harder without a name twice for %o', (options) => {
  const first = pickChallenge(options)
  // Also when places have to come back.
  const again = pickChallenge(
    options,
    locations.map((l) => l.id),
  )
  for (const games of [first, again]) {
    expect(new Set(games.flat().map(nameToFind)).size).toBe(25)
    for (const [i, { difficulty }] of CHALLENGE_LEVELS.entries()) {
      expect(games[i]?.map((l) => l.difficulty[options.mode])).toEqual(
        Array(ROUNDS_PER_GAME).fill(difficulty),
      )
    }
  }
})

test('scenarios tell their whole story, with images', async () => {
  const { app } = await startGame()
  const get = (url: string) => app.inject({ url })
  const [first] = (await get('/api/scenarios')).json()
  const scenario = (await get(`/api/scenarios/${first.id}`)).json()
  expect(scenario.stops).toHaveLength(first.stopCount)
  const { id } = scenario.stops[0]
  expect((await get(`/api/places/${id}/full`)).statusCode).toBe(200)
  expect((await get('/api/scenarios/none')).statusCode).toBe(404)
})

test('long texts are compressed as the browser accepts, images never', async () => {
  const app = createApp({ db, readImage: async () => Buffer.alloc(5000) })
  const get = (url: string, encodings?: string) =>
    app.inject({
      url,
      headers: encodings ? { 'accept-encoding': encodings } : {},
    })
  const url = '/api/scenarios/odyssey'
  const plain = await get(url)
  expect(plain.headers['content-encoding']).toBeUndefined()

  const brotli = await get(url, 'gzip, deflate, br')
  expect(brotli.headers['content-encoding']).toBe('br')
  expect(brotli.headers['content-length']).toBe(
    String(brotli.rawPayload.length),
  )
  expect(brotliDecompressSync(brotli.rawPayload).toString()).toBe(plain.body)

  const gzip = await get(url, 'gzip;q=1.0, br;q=0')
  expect(gzip.headers['content-encoding']).toBe('gzip')
  expect(gunzipSync(gzip.rawPayload).toString()).toBe(plain.body)

  for (const other of ['/api/me', '/api/places/city-paris-france/full']) {
    const response = await get(other, 'br')
    expect(response.statusCode).toBe(200)
    expect(response.headers['content-encoding']).toBeUndefined()
  }
})

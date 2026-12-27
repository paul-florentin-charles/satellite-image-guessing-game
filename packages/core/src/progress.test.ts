import { expect, test } from 'vitest'
import {
  achievements,
  type PlayedGame,
  type PlayedRound,
  progress,
  statistics,
} from './progress.ts'

let made = 0
const round = (values: Partial<PlayedRound> = {}): PlayedRound => ({
  placeId: `place-${++made}`,
  category: 'lake',
  distanceMeters: 500_000,
  seconds: 20,
  score: 3000,
  ...values,
})
const game = (values: Partial<PlayedGame> = {}): PlayedGame => ({
  id: `game-${++made}`,
  mode: 'guess',
  timed: true,
  mapOnly: false,
  finishedAt: new Date(made * 60_000).toISOString(),
  score: 10_000,
  rounds: [round(), round()],
  ...values,
})
const find = (games: PlayedGame[], id: string) =>
  achievements(games).find((a) => a.id === id)
const earned = (games: PlayedGame[]) =>
  achievements(games)
    .filter((a) => a.earned)
    .map((a) => a.id)

test('a new player has earned nothing', () => {
  const { achievements: all, statistics: stats } = progress([])
  expect(all.filter((a) => a.earned || a.count > 0)).toEqual([])
  expect(new Set(all.map((a) => a.id)).size).toBe(all.length)
  expect(stats.guess).toEqual({
    games: 0,
    rounds: 0,
    averageScore: 0,
    averageMeters: null,
    averageSeconds: 0,
    bestTimed: null,
    bestUntimed: null,
    categories: [],
  })
})

test('an achievement belongs to the game that completed it', () => {
  const games = Array.from({ length: 12 }, () => game())
  expect(find(games.slice(0, 9), 'games-10')).toMatchObject({ count: 9 })
  expect(find(games.slice(0, 9), 'games-10')?.earned).toBeUndefined()
  const tenth = games[9] as PlayedGame
  // More games do not move it, nor push the count past the goal.
  expect(find(games, 'games-10')).toMatchObject({
    count: 10,
    earned: { gameId: tenth.id, at: tenth.finishedAt },
  })
})

test('being close only counts in the right mode', () => {
  const rounds = [round({ distanceMeters: 0 }), round({ distanceMeters: 9000 })]
  expect(earned([game({ rounds })])).toEqual([
    'first-game',
    'within-10-km',
    'within-1-km',
  ])
  expect(earned([game({ mode: 'find', rounds })])).toEqual([
    'first-game',
    'found-1',
  ])
})

test('a clean sweep needs every place of the game', () => {
  const hit = () => round({ distanceMeters: 0 })
  const miss = game({ mode: 'find', rounds: [hit(), round()] })
  const sweep = game({ mode: 'find', rounds: [hit(), hit()] })
  expect(find([miss], 'found-all')?.earned).toBeUndefined()
  expect(find([miss, sweep], 'found-all')?.earned?.gameId).toBe(sweep.id)
})

test('running out of time is not a quick guess', () => {
  const none = round({ distanceMeters: null, seconds: 1, score: 0 })
  expect(find([game({ rounds: [none] })], 'quick')?.count).toBe(0)
  const quick = round({ distanceMeters: 99_000, seconds: 4.9 })
  expect(find([game({ rounds: [quick] })], 'quick')?.earned).toBeDefined()
})

test('scores count for the kind of game they were made in', () => {
  const score = 15_000
  expect(earned([game({ score })])).toEqual(['first-game', 'score-15000'])
  expect(earned([game({ score, difficulty: 'hard' })])).toContain('hard-15000')
  expect(earned([game({ score, mapOnly: true })])).toContain('map-only-15000')
  expect(earned([game({ score, mapOnly: true, mode: 'find' })])).not.toContain(
    'map-only-15000',
  )
})

test('the same place or category counts once', () => {
  const same = { placeId: 'same' }
  const games = [
    game({ category: 'lake', rounds: [round(same), round(same)] }),
    game({ category: 'lake', rounds: [round(same)] }),
    game({ rounds: [round()] }),
  ]
  expect(find(games, 'places-100')?.count).toBe(2)
  expect(find(games, 'categories-5')?.count).toBe(1)
})

test('statistics keep modes and timers apart', () => {
  const games = [
    game({
      score: 9000,
      rounds: [
        round({ distanceMeters: 100, score: 4000, seconds: 10 }),
        round({ distanceMeters: null, score: 0, seconds: 60 }),
        round({ category: 'city', distanceMeters: 300, score: 5000 }),
      ],
    }),
    game({ score: 12_000, timed: false, rounds: [] }),
    game({ mode: 'find', score: 20_000 }),
  ]
  expect(statistics(games, 'guess')).toEqual({
    games: 2,
    rounds: 3,
    averageScore: 3000,
    averageMeters: 200,
    averageSeconds: 30,
    bestTimed: 9000,
    bestUntimed: 12_000,
    categories: [
      { category: 'city', rounds: 1, averageScore: 5000, averageMeters: 300 },
      { category: 'lake', rounds: 2, averageScore: 2000, averageMeters: 100 },
    ],
  })
})

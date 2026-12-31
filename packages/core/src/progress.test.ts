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
  widthKm: 20,
  category: 'lake',
  distanceMeters: 500_000,
  seconds: 20,
  ...values,
})
const game = (values: Partial<PlayedGame> = {}): PlayedGame => ({
  id: `game-${++made}`,
  mode: 'guess',
  timed: true,
  scoring: 'mixed',
  mapOnly: false,
  finishedAt: new Date(made * 60_000).toISOString(),
  score: 300,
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
    bestScore: null,
    groups: [],
    levels: [],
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
    'all-within-250-km',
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
  const none = round({ distanceMeters: null, seconds: 1 })
  expect(find([game({ rounds: [none] })], 'quick')?.count).toBe(0)
  const quick = round({ distanceMeters: 99_000, seconds: 4.9 })
  expect(find([game({ rounds: [quick] })], 'quick')?.earned).toBeDefined()
})

test('scores count for the kind of game they were made in', () => {
  const score = 500
  expect(earned([game({ score })])).toEqual(['first-game', 'score-500'])
  // Earned before the scoring changed, so it stays.
  expect(earned([game({ score, scoring: 'classic' })])).toContain('score-500')
  expect(earned([game({ score, scoring: 'mixed-low' })])).toContain('score-500')
  expect(earned([game({ score, difficulty: 'hard' })])).toContain('hard-500')
  expect(earned([game({ score, difficulty: 'very-hard' })])).toEqual(
    expect.arrayContaining(['hard-500', 'very-hard-500']),
  )
  expect(earned([game({ score, difficulty: 'hard' })])).not.toContain(
    'very-hard-500',
  )
  expect(earned([game({ score, mapOnly: true })])).toContain('map-only-500')
  expect(earned([game({ score, mapOnly: true, mode: 'find' })])).not.toContain(
    'map-only-500',
  )
})

test('the same place or category counts once', () => {
  const same = { placeId: 'same' }
  const games = [
    game({ category: 'lake', rounds: [round(same), round(same)] }),
    game({ category: 'lake', rounds: [round(same)] }),
    game({ rounds: [round()] }),
    // Of several categories.
    game({ category: 'geophysical', rounds: [] }),
  ]
  expect(find(games, 'places-100')?.count).toBe(2)
  expect(find(games, 'categories-5')?.count).toBe(1)
})

test('score achievements only count games with their scoring', () => {
  const score = 900
  expect(earned([game({ score, scoring: 'combo' })])).toEqual(['first-game'])
  expect(earned([game({ score, scoring: 'precision' })])).toEqual([
    'first-game',
    'precision-600',
  ])
})

test('what can no longer be earned only shows to those who have it', () => {
  expect(find([game()], 'precision-600')).toBeUndefined()
  const old = game({ scoring: 'precision', score: 600 })
  expect(find([old, game()], 'precision-600')?.earned?.gameId).toBe(old.id)
})

test('a steady hand needs every image of a game', () => {
  const near = () => round({ distanceMeters: 250_000 })
  const steady = (values: Partial<PlayedGame>) =>
    find([game(values)], 'all-within-250-km')?.earned
  expect(steady({ rounds: [near(), near()] })).toBeDefined()
  expect(steady({ rounds: [near(), round()] })).toBeUndefined()
  expect(steady({ mode: 'find', rounds: [near()] })).toBeUndefined()
})

test('the combo achievement needs a round played at the full multiplier', () => {
  const near = () => round({ distanceMeters: 1000 })
  const combo = (rounds: PlayedRound[]) =>
    find([game({ rounds })], 'combo-full')
  expect(combo([near(), near(), near(), near()])?.count).toBe(3)
  expect(combo([near(), near(), near(), near(), round()])?.earned).toBeDefined()
  const far = () => round({ distanceMeters: 5_000_000 })
  expect(combo([near(), near(), far(), near(), near()])?.count).toBe(2)
  // Kept from when guesses within 1,000 km were good enough.
  const wide = Array.from({ length: 5 }, () => round())
  expect(combo(wide)?.count).toBe(0)
  expect(earned([game({ rounds: wide, scoring: 'mixed-wide' })])).toContain(
    'combo-full',
  )
})

test('statistics keep modes apart, and the best score to the current scoring', () => {
  const games = [
    game({
      score: 300,
      rounds: [
        round({ distanceMeters: 0, seconds: 10 }),
        round({ distanceMeters: null, seconds: 60 }),
        round({ category: 'sea', distanceMeters: 3000, seconds: 60 }),
        round({ category: 'city', distanceMeters: 0, seconds: 35 }),
      ],
    }),
    game({ score: 400, timed: false, rounds: [] }),
    game({ score: 950, scoring: 'combo', rounds: [] }),
    game({ mode: 'find', score: 700 }),
  ]
  expect(statistics(games, 'guess')).toEqual({
    games: 3,
    rounds: 4,
    averageScore: (167 + 0 + 132 + 150) / 4,
    averageMeters: 1000,
    averageSeconds: 41.25,
    bestScore: 400,
    groups: [
      {
        group: 'geophysical',
        rounds: 3,
        averageScore: (167 + 0 + 132) / 3,
        // Only of the two rounds with a guess.
        averageMeters: 1500,
        categories: [
          {
            category: 'sea',
            rounds: 1,
            averageScore: 132,
            averageMeters: 3000,
          },
          { category: 'lake', rounds: 2, averageScore: 83.5, averageMeters: 0 },
        ],
      },
      {
        group: 'administrative',
        rounds: 1,
        averageScore: 150,
        averageMeters: 0,
        categories: [
          { category: 'city', rounds: 1, averageScore: 150, averageMeters: 0 },
        ],
      },
    ],
  })
})

test('statistics are split by level, only those played', () => {
  const { guess, find } = progress([
    game({ difficulty: 'hard', score: 200 }),
    game({ difficulty: 'easy', score: 800, rounds: [round()] }),
    game({ difficulty: 'easy', score: 600, rounds: [round()] }),
    // From when a game could mix all levels.
    game({ score: 900 }),
    game({ mode: 'find', difficulty: 'extreme' }),
  ]).statistics
  expect(guess.games).toBe(4)
  expect(
    guess.levels.map((l) => [l.difficulty, l.games, l.rounds, l.bestScore]),
  ).toEqual([
    ['easy', 2, 2, 800],
    ['hard', 1, 2, 200],
  ])
  expect(find.levels.map((l) => l.difficulty)).toEqual(['extreme'])
})

test('averages compare games scored differently', () => {
  const averageScore = (values: Partial<PlayedGame>) =>
    statistics([game({ ...values, rounds: [round()] })], 'guess').averageScore
  expect(averageScore({ scoring: 'precision' })).toBe(averageScore({}))
  expect(averageScore({ timed: false })).toBeGreaterThan(averageScore({}))
})

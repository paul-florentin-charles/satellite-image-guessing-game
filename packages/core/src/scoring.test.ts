import { expect, test } from 'vitest'
import { type GameMode, ROUNDS_PER_GAME } from './game.ts'
import {
  comboMultiplier,
  MAX_GAME_SCORE,
  maxScore,
  SCORING_VERSIONS,
  SCORINGS,
  type Scoring,
  scoreGuess,
  scoreRound,
  scoringOf,
} from './scoring.ts'

/** The points of each round of a game with these distances. */
function play(
  scoring: Scoring,
  distances: (number | null)[],
  mode: GameMode = 'guess',
  widthKm = 20,
) {
  return distances.map((distanceMeters, i) =>
    scoreRound(scoring, {
      mode,
      distanceMeters,
      seconds: 5,
      previous: distances
        .slice(0, i)
        .map((d) => ({ distanceMeters: d, widthKm })),
    }),
  )
}
const total = (rounds: { score: number }[]) =>
  rounds.reduce((sum, r) => sum + r.score, 0)

test.each(SCORINGS)('a perfect %s game gives the maximum', (scoring) => {
  const rounds = play(scoring, Array(ROUNDS_PER_GAME).fill(0))
  expect(total(rounds)).toBe(MAX_GAME_SCORE)
  for (const round of rounds) expect(round.score).toBe(maxScore(round, scoring))
})

test.each(SCORINGS)('%s gives nothing without a guess', (scoring) => {
  expect(play(scoring, [null])[0]?.score).toBe(0)
})

test.each(SCORINGS)('the saved version of %s can be read back', (scoring) => {
  expect(scoringOf(SCORING_VERSIONS[scoring])).toBe(scoring)
})

test('an unknown version is not taken for another scoring', () => {
  expect(() => scoringOf('golf-1')).toThrow('golf-1')
})

test('precision only rewards close guesses', () => {
  const points = [0, 10_000, 100_000, 1_000_000].map(
    (d) => total(play('precision', [d])) / maxScore({}, 'precision'),
  )
  expect(points.map((p) => Math.round(p * 100))).toEqual([100, 96, 67, 2])
})

test('mixed is halfway between classic and precision', () => {
  for (const distance of [0, 10_000, 500_000, 3_000_000]) {
    const [mixed, classic, precision] = (
      ['mixed', 'classic', 'precision'] as const
    ).map((s) => scoreGuess(distance, 5, s).score / maxScore({}, s)) as [
      number,
      number,
      number,
    ]
    expect(mixed).toBeCloseTo((classic + precision) / 2, 1.5)
  }
})

test.each([
  ['mixed', 'guess', 20, 5000, [1, 1.1, 1.2, 1.3, 1.4]],
  ['mixed', 'guess', 4000, 400_000, [1, 1.1, 1.2, 1.3, 1.4]],
  ['mixed', 'find', 4000, 0, [1, 1.1, 1.2, 1.3, 1.4]],
  ['mixed-near', 'guess', 4000, 5000, [1, 1.1, 1.2, 1.3, 1.4]],
  ['mixed-wide', 'find', 20, 1_000_000, [1, 1.1, 1.2, 1.3, 1.4]],
  ['mixed-low', 'guess', 20, 1_000_000, [0.6, 0.8, 1, 1.2, 1.4]],
  ['combo', 'guess', 20, 1_000_000, [0.6, 0.8, 1, 1.2, 1.4]],
] as const)(
  '%s in %s mode, %i km wide, grows within %i m and starts over beyond',
  (scoring, mode, widthKm, limit, [a, b, c, d, e]) => {
    const far = limit + 1
    const multipliers = (distances: (number | null)[]) =>
      play(scoring, distances, mode, widthKm).map((r) => r.multiplier)
    expect(multipliers([0, limit, 0, 0, 0])).toEqual([a, b, c, d, e])
    expect(multipliers([0, 0, far, 0, 0])).toEqual([a, b, c, a, b])
    expect(multipliers([0, null, 0, 0, 0])).toEqual([a, b, a, b, c])
    // It stops growing, should games ever get longer.
    expect(
      comboMultiplier(Array(20).fill({ distanceMeters: 0 }), mode, scoring),
    ).toBe(e)
  },
)

test('the multiplier is included in accuracy, speed and score', () => {
  const [, second] = play('combo', [0, 0])
  expect(second).toEqual({
    accuracyPoints: 128,
    timeBonus: 32,
    score: 160,
    multiplier: 0.8,
  })
})

test('the parts of a round add up, and never go below zero', () => {
  for (let distance = 0; distance < 3_000_000; distance += 7919) {
    for (const seconds of [1, 25, 47.3, 60]) {
      const round = scoreGuess(distance, seconds, 'mixed', 1.3)
      expect(round.accuracyPoints + round.timeBonus).toBe(round.score)
      expect(round.timeBonus).toBeGreaterThanOrEqual(0)
    }
  }
})

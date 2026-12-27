import { expect, test } from 'vitest'
import { ROUNDS_PER_GAME } from './game.ts'
import {
  COMBO_METERS,
  comboMultiplier,
  MAX_ROUND_SCORE,
  maxScore,
  SCORING_VERSIONS,
  SCORINGS,
  type Scoring,
  scoreGuess,
  scoreRound,
  scoringOf,
} from './scoring.ts'

/** The points of each round of a game with these distances. */
function play(scoring: Scoring, distances: (number | null)[], seconds = 5) {
  return distances.map((distanceMeters, i) =>
    scoreRound(scoring, {
      distanceMeters,
      seconds,
      previous: distances.slice(0, i),
    }),
  )
}
const total = (rounds: { score: number }[]) =>
  rounds.reduce((sum, r) => sum + r.score, 0)

test.each(SCORINGS)('a perfect %s game gives the same maximum', (scoring) => {
  const rounds = play(scoring, Array(ROUNDS_PER_GAME).fill(0))
  expect(total(rounds)).toBe(ROUNDS_PER_GAME * MAX_ROUND_SCORE)
  for (const round of rounds) expect(round.score).toBe(maxScore(round))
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
    (d) => total(play('precision', [d])) / MAX_ROUND_SCORE,
  )
  expect(points.map((p) => Math.round(p * 100))).toEqual([100, 96, 67, 2])
})

test('mixed is halfway between classic and precision', () => {
  for (const distance of [0, 10_000, 500_000, 3_000_000]) {
    const [mixed, classic, precision] = (
      ['mixed', 'classic', 'precision'] as const
    ).map((s) => scoreGuess(distance, 5, s).score) as [number, number, number]
    expect(Math.abs(mixed - (classic + precision) / 2)).toBeLessThan(2)
  }
})

test.each(['mixed', 'combo'] as const)(
  '%s grows with good guesses and starts over after a bad one',
  (scoring) => {
    const far = COMBO_METERS + 1
    const multipliers = (distances: (number | null)[]) =>
      play(scoring, distances).map((r) => r.multiplier)
    expect(multipliers([0, COMBO_METERS, 0, 0, 0])).toEqual([
      0.6, 0.8, 1, 1.2, 1.4,
    ])
    expect(multipliers([0, 0, far, 0, 0])).toEqual([0.6, 0.8, 1, 0.6, 0.8])
    expect(multipliers([0, null, 0, 0, 0])).toEqual([0.6, 0.8, 0.6, 0.8, 1])
    // It stops growing, should games ever get longer.
    expect(comboMultiplier(Array(20).fill(0))).toBe(1.4)
  },
)

test('the multiplier is included in accuracy, speed and score', () => {
  const [, second] = play('combo', [0, 0])
  expect(second).toEqual({
    accuracyPoints: 3200,
    timeBonus: 800,
    score: 4000,
    multiplier: 0.8,
  })
})

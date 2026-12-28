import type { GameMode } from './game.ts'

/**
 * New games are mixed: half the accuracy is for being roughly right, half for
 * being close, and good guesses in a row raise the points. The others are what
 * it replaced, for the games saved with them:
 * mixed-wide: the same, but any guess within 1,000 km was good.
 * mixed-low: like mixed-wide, but starting below the full points.
 * classic: only the first half.
 * precision: only the second half.
 * combo: classic, with the points that rise.
 */
export const SCORINGS = [
  'mixed',
  'mixed-wide',
  'mixed-low',
  'classic',
  'precision',
  'combo',
] as const

export type Scoring = (typeof SCORINGS)[number]

/**
 * Saved with each game. When the points of a scoring system change, give it
 * a new version, and keep the old one in SCORING_OF.
 */
export const SCORING_VERSIONS: Record<Scoring, string> = {
  mixed: 'mixed-3',
  'mixed-wide': 'mixed-2',
  'mixed-low': 'mixed-1',
  classic: 'distance-time-1',
  precision: 'precision-1',
  combo: 'combo-1',
}

const SCORING_OF: Record<string, Scoring | undefined> = {
  'mixed-3': 'mixed',
  'mixed-2': 'mixed-wide',
  'mixed-1': 'mixed-low',
  'distance-time-1': 'classic',
  'precision-1': 'precision',
  'combo-1': 'combo',
}

export function scoringOf(version: string): Scoring {
  const scoring = SCORING_OF[version]
  if (!scoring) throw new Error(`Unknown scoring version "${version}"`)
  return scoring
}

export const MAX_ROUND_SCORE = 5000
const MAX_TIME_BONUS = 1000

/** Length of a round in a timed game. */
export const ROUND_SECONDS = 60

/** Accuracy falls to about 37% at each distance. Several are averaged. */
const FALLOFFS: Record<Scoring, number[]> = {
  mixed: [1_500_000, 250_000],
  'mixed-wide': [1_500_000, 250_000],
  'mixed-low': [1_500_000, 250_000],
  classic: [1_500_000],
  precision: [250_000],
  combo: [1_500_000],
}
const FULL_BONUS_SECONDS = 10

/**
 * What a combo needs from every guess: a click on the place itself, or right
 * next to the centre of the image.
 */
export const COMBO_METERS: Record<GameMode, number> = { guess: 5000, find: 0 }
const WIDE_COMBO_METERS = 1_000_000

const comboMeters = (mode: GameMode, scoring: Scoring) =>
  scoring === 'mixed' ? COMBO_METERS[mode] : WIDE_COMBO_METERS

/** By number of good guesses just before. */
export const COMBO_MULTIPLIERS = [1, 1.1, 1.2, 1.3, 1.4]
const LOW_MULTIPLIERS = [0.6, 0.8, 1, 1.2, 1.4]
const MULTIPLIERS: Record<Scoring, number[] | undefined> = {
  mixed: COMBO_MULTIPLIERS,
  'mixed-wide': COMBO_MULTIPLIERS,
  'mixed-low': LOW_MULTIPLIERS,
  classic: undefined,
  precision: undefined,
  combo: LOW_MULTIPLIERS,
}

export interface RoundScore {
  accuracyPoints: number
  timeBonus: number
  score: number
  /** In games with combos. Already included in the points. */
  multiplier?: number
}

/**
 * The time bonus is scaled by accuracy, so a fast random guess earns little.
 * Without a time, as in games with no timer, accuracy gives all the points.
 */
export function scoreGuess(
  distanceMeters: number,
  seconds?: number,
  scoring: Scoring = 'mixed',
  multiplier = 1,
): RoundScore {
  const falloffs = FALLOFFS[scoring]
  const shares = falloffs.map((meters) => Math.exp(-distanceMeters / meters))
  const accuracy =
    (shares.reduce((sum, share) => sum + share, 0) / shares.length) * multiplier
  if (seconds === undefined) {
    const score = Math.round(MAX_ROUND_SCORE * accuracy)
    return { accuracyPoints: score, timeBonus: 0, score }
  }
  const timeLeft =
    (ROUND_SECONDS - seconds) / (ROUND_SECONDS - FULL_BONUS_SECONDS)
  const speed = Math.min(1, Math.max(0, timeLeft))
  const accuracyPoints = Math.round(
    (MAX_ROUND_SCORE - MAX_TIME_BONUS) * accuracy,
  )
  const timeBonus = Math.round(MAX_TIME_BONUS * accuracy * speed)
  return { accuracyPoints, timeBonus, score: accuracyPoints + timeBonus }
}

/** Null when time ran out before a guess was made. */
type Distance = number | null

/** How many of the latest guesses, without a break, were good. */
export function comboLength(
  distances: Distance[],
  mode: GameMode,
  scoring: Scoring = 'mixed',
): number {
  const limit = comboMeters(mode, scoring)
  const last = distances.findLastIndex((d) => d === null || d > limit)
  return distances.length - 1 - last
}

export const hasCombos = (scoring: Scoring) =>
  MULTIPLIERS[scoring] !== undefined

/**
 * What the next round counts for, after rounds with these distances.
 * Undefined in games without combos.
 */
export function comboMultiplier(
  previous: Distance[],
  mode: GameMode,
  scoring: Scoring = 'mixed',
): number | undefined {
  const multipliers = MULTIPLIERS[scoring]
  const length = comboLength(previous, mode, scoring)
  return multipliers?.[Math.min(length, multipliers.length - 1)]
}

interface RoundToScore {
  mode: GameMode
  distanceMeters: Distance
  /** Leave out in games with no timer. */
  seconds?: number | undefined
  /** Distances of the earlier rounds of the game, in order. */
  previous: Distance[]
}

export function scoreRound(
  scoring: Scoring,
  { mode, distanceMeters, seconds, previous }: RoundToScore,
): RoundScore {
  const multiplier = comboMultiplier(previous, mode, scoring)
  const points =
    distanceMeters === null
      ? { accuracyPoints: 0, timeBonus: 0, score: 0 }
      : scoreGuess(distanceMeters, seconds, scoring, multiplier)
  return { ...points, ...(multiplier !== undefined && { multiplier }) }
}

/** The most points a round can give. */
export const maxScore = ({ multiplier = 1 }: Pick<RoundScore, 'multiplier'>) =>
  Math.round(MAX_ROUND_SCORE * multiplier)

/** What a perfect game gives. */
export const maxGameScore = (rounds: number, scoring: Scoring = 'mixed') =>
  Array.from({ length: rounds }, (_, round) =>
    maxScore({
      multiplier: comboMultiplier(Array(round).fill(0), 'find', scoring) ?? 1,
    }),
  ).reduce((sum, score) => sum + score, 0)

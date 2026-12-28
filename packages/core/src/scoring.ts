import { GAMES_PER_CHALLENGE, type GameMode, ROUNDS_PER_GAME } from './game.ts'

/**
 * New games are mixed: half the accuracy is for being roughly right, half for
 * being close, and good guesses in a row raise the points. The others are what
 * it replaced, for the games saved with them:
 * mixed-near: the same, but only guesses within 5 km of an image were good.
 * mixed-wide: the same, but any guess within 1,000 km was good.
 * mixed-low: like mixed-wide, but starting below the full points.
 * classic: only the first half.
 * precision: only the second half.
 * combo: classic, with the points that rise.
 */
export const SCORINGS = [
  'mixed',
  'mixed-near',
  'mixed-wide',
  'mixed-low',
  'classic',
  'precision',
  'combo',
] as const

export type Scoring = (typeof SCORINGS)[number]

/**
 * Saved with each game. When the points of a scoring system change, give it
 * a new version, and keep the old one in SCORING_OF. Or, when all points only
 * change in proportion, convert the saved ones in a migration.
 */
export const SCORING_VERSIONS: Record<Scoring, string> = {
  mixed: 'mixed-4',
  'mixed-near': 'mixed-3',
  'mixed-wide': 'mixed-2',
  'mixed-low': 'mixed-1',
  classic: 'distance-time-1',
  precision: 'precision-1',
  combo: 'combo-1',
}

const SCORING_OF: Record<string, Scoring | undefined> = {
  'mixed-4': 'mixed',
  'mixed-3': 'mixed-near',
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

/** What a perfect game gives, whatever its scoring. */
export const MAX_GAME_SCORE = 1000
export const MAX_CHALLENGE_SCORE = GAMES_PER_CHALLENGE * MAX_GAME_SCORE
/** Of the points of a round. The rest is for accuracy. */
const SPEED_PART = 0.2

/**
 * When nothing is left of the time bonus. The same at all levels, also where
 * rounds are shorter, so that the same guess always gives the same points.
 */
export const NO_BONUS_SECONDS = 60

/** Accuracy falls to about 37% at each distance. Several are averaged. */
const FALLOFFS: Record<Scoring, number[]> = {
  mixed: [1_500_000, 250_000],
  'mixed-near': [1_500_000, 250_000],
  'mixed-wide': [1_500_000, 250_000],
  'mixed-low': [1_500_000, 250_000],
  classic: [1_500_000],
  precision: [250_000],
  combo: [1_500_000],
}
const FULL_BONUS_SECONDS = 10

/**
 * What a combo needs from every guess on an image: this close to its centre,
 * or within this part of its width if that is more.
 */
export const COMBO_KM = 5
export const COMBO_WIDTH_PART = 0.1
const WIDE_COMBO_KM = 1000

/** A round already played, as far as combos need it. */
export interface ComboRound {
  /** Null when time ran out before a guess was made. */
  distanceMeters: number | null
  /** Ground width of the image. */
  widthKm?: number | undefined
}

function comboMeters(mode: GameMode, scoring: Scoring, widthKm = 0): number {
  if (scoring !== 'mixed' && scoring !== 'mixed-near') {
    return WIDE_COMBO_KM * 1000
  }
  // Only a click on the place itself.
  if (mode === 'find') return 0
  const part = scoring === 'mixed' ? COMBO_WIDTH_PART : 0
  return Math.max(COMBO_KM, widthKm * part) * 1000
}

/** By number of good guesses just before. */
export const COMBO_MULTIPLIERS = [1, 1.1, 1.2, 1.3, 1.4]
const LOW_MULTIPLIERS = [0.6, 0.8, 1, 1.2, 1.4]
const MULTIPLIERS: Record<Scoring, number[] | undefined> = {
  mixed: COMBO_MULTIPLIERS,
  'mixed-near': COMBO_MULTIPLIERS,
  'mixed-wide': COMBO_MULTIPLIERS,
  'mixed-low': LOW_MULTIPLIERS,
  classic: undefined,
  precision: undefined,
  combo: LOW_MULTIPLIERS,
}

/** The most points of a round that nothing multiplies. */
function baseScore(scoring: Scoring) {
  const multipliers = MULTIPLIERS[scoring] ?? Array(ROUNDS_PER_GAME).fill(1)
  return (
    MAX_GAME_SCORE /
    multipliers.slice(0, ROUNDS_PER_GAME).reduce((sum, m) => sum + m, 0)
  )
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
  const accuracy = shares.reduce((sum, share) => sum + share, 0) / shares.length
  const points = baseScore(scoring) * multiplier * accuracy
  if (seconds === undefined) {
    const score = Math.round(points)
    return { accuracyPoints: score, timeBonus: 0, score }
  }
  const timeLeft =
    (NO_BONUS_SECONDS - seconds) / (NO_BONUS_SECONDS - FULL_BONUS_SECONDS)
  const speed = Math.min(1, Math.max(0, timeLeft))
  const accuracyPoints = Math.round(points * (1 - SPEED_PART))
  // Not both parts rounded: a perfect round could miss a point.
  const score = Math.round(points * (1 - SPEED_PART + SPEED_PART * speed))
  return { accuracyPoints, timeBonus: score - accuracyPoints, score }
}

/** How many of the latest guesses, without a break, were good. */
export function comboLength(
  rounds: ComboRound[],
  mode: GameMode,
  scoring: Scoring = 'mixed',
): number {
  const last = rounds.findLastIndex(
    ({ distanceMeters, widthKm }) =>
      distanceMeters === null ||
      distanceMeters > comboMeters(mode, scoring, widthKm),
  )
  return rounds.length - 1 - last
}

export const hasCombos = (scoring: Scoring) =>
  MULTIPLIERS[scoring] !== undefined

/**
 * What the next round counts for, after these.
 * Undefined in games without combos.
 */
export function comboMultiplier(
  previous: ComboRound[],
  mode: GameMode,
  scoring: Scoring = 'mixed',
): number | undefined {
  const multipliers = MULTIPLIERS[scoring]
  const length = comboLength(previous, mode, scoring)
  return multipliers?.[Math.min(length, multipliers.length - 1)]
}

interface RoundToScore {
  mode: GameMode
  distanceMeters: number | null
  /** Leave out in games with no timer. */
  seconds?: number | undefined
  /** The earlier rounds of the game, in order. */
  previous: ComboRound[]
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
export const maxScore = (
  { multiplier = 1 }: Pick<RoundScore, 'multiplier'> = {},
  scoring: Scoring = 'mixed',
) => Math.round(baseScore(scoring) * multiplier)

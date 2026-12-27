/**
 * classic: the closer and the faster, the better.
 * precision: the same, but only close guesses earn much.
 * combo: classic points, worth more after each good guess in a row.
 * A perfect game gives the same total in all of them.
 */
export const SCORINGS = ['classic', 'precision', 'combo'] as const

export type Scoring = (typeof SCORINGS)[number]

/**
 * Saved with each game. When the points of a scoring system change, give it
 * a new version, and keep the old one in SCORING_OF.
 */
export const SCORING_VERSIONS: Record<Scoring, string> = {
  classic: 'distance-time-1',
  precision: 'precision-1',
  combo: 'combo-1',
}

const SCORING_OF: Record<string, Scoring | undefined> = {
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

/** Distance at which accuracy falls to about 37%. */
const FALLOFF_METERS = 1_500_000
const PRECISION_FALLOFF_METERS = 250_000
const FULL_BONUS_SECONDS = 10

/** What a combo needs from every guess. */
export const COMBO_METERS = 1_000_000
/** By number of good guesses just before. Averages 1 over a perfect game. */
export const COMBO_MULTIPLIERS = [0.6, 0.8, 1, 1.2, 1.4] as const

export interface RoundScore {
  accuracyPoints: number
  timeBonus: number
  score: number
  /** In combo games only. Already included in the points. */
  multiplier?: number
}

/**
 * The time bonus is scaled by accuracy, so a fast random guess earns little.
 * Without a time, as in games with no timer, accuracy gives all the points.
 */
export function scoreGuess(
  distanceMeters: number,
  seconds?: number,
  falloffMeters = FALLOFF_METERS,
  multiplier = 1,
): RoundScore {
  const accuracy = Math.exp(-distanceMeters / falloffMeters) * multiplier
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
export function comboLength(distances: Distance[]): number {
  const last = distances.findLastIndex((d) => d === null || d > COMBO_METERS)
  return distances.length - 1 - last
}

/** What the next round counts for, after rounds with these distances. */
export const comboMultiplier = (previous: Distance[]): number =>
  COMBO_MULTIPLIERS[
    Math.min(comboLength(previous), COMBO_MULTIPLIERS.length - 1)
  ] ?? 1

interface RoundToScore {
  distanceMeters: Distance
  /** Leave out in games with no timer. */
  seconds?: number | undefined
  /** Distances of the earlier rounds of the game, in order. */
  previous: Distance[]
}

export function scoreRound(
  scoring: Scoring,
  { distanceMeters, seconds, previous }: RoundToScore,
): RoundScore {
  const multiplier = scoring === 'combo' ? comboMultiplier(previous) : undefined
  const points =
    distanceMeters === null
      ? { accuracyPoints: 0, timeBonus: 0, score: 0 }
      : scoreGuess(
          distanceMeters,
          seconds,
          scoring === 'precision' ? PRECISION_FALLOFF_METERS : FALLOFF_METERS,
          multiplier,
        )
  return { ...points, ...(multiplier !== undefined && { multiplier }) }
}

/** The most points a round can give. */
export const maxScore = ({ multiplier = 1 }: Pick<RoundScore, 'multiplier'>) =>
  Math.round(MAX_ROUND_SCORE * multiplier)

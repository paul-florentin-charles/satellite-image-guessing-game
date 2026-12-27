/** Saved with each game. Change it whenever the points would change. */
export const SCORING = 'distance-time-1'

export const MAX_ROUND_SCORE = 5000
const MAX_TIME_BONUS = 1000

/** Length of a round in a timed game. */
export const ROUND_SECONDS = 60

/** Distance at which accuracy falls to about 37%. */
const FALLOFF_METERS = 1_500_000
const FULL_BONUS_SECONDS = 10

export interface RoundScore {
  accuracyPoints: number
  timeBonus: number
  score: number
}

/**
 * The time bonus is scaled by accuracy, so a fast random guess earns little.
 * Without a time, as in games with no timer, accuracy gives all the points.
 */
export function scoreGuess(
  distanceMeters: number,
  seconds?: number,
): RoundScore {
  const accuracy = Math.exp(-distanceMeters / FALLOFF_METERS)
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

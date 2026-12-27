export const MAX_ACCURACY_POINTS = 4000
export const MAX_TIME_BONUS = 1000
export const MAX_ROUND_SCORE = MAX_ACCURACY_POINTS + MAX_TIME_BONUS

/** Distance at which accuracy falls to about 37%. */
const FALLOFF_METERS = 2_000_000
const FULL_BONUS_SECONDS = 10
const NO_BONUS_SECONDS = 90

export interface RoundScore {
  accuracyPoints: number
  timeBonus: number
  score: number
}

/**
 * The time bonus is scaled by accuracy, so a fast random guess earns little.
 */
export function scoreGuess(
  distanceMeters: number,
  seconds: number,
): RoundScore {
  const accuracy = Math.exp(-distanceMeters / FALLOFF_METERS)
  const timeLeft =
    (NO_BONUS_SECONDS - seconds) / (NO_BONUS_SECONDS - FULL_BONUS_SECONDS)
  const speed = Math.min(1, Math.max(0, timeLeft))
  const accuracyPoints = Math.round(MAX_ACCURACY_POINTS * accuracy)
  const timeBonus = Math.round(MAX_TIME_BONUS * accuracy * speed)
  return { accuracyPoints, timeBonus, score: accuracyPoints + timeBonus }
}

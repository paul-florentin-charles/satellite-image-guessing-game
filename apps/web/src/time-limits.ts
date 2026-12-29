import type { GameOptions } from '@game/core'

const KEY = 'no-time-limits'

/**
 * Not everyone can play against a clock, so the player can turn it off for
 * all levels. Remembered for the next visit.
 */
export const hasTimeLimits = () => localStorage.getItem(KEY) !== 'true'

/** For the server, which knows when a guess comes too late. */
export const withTimeLimits = <T extends GameOptions>(options: T): T =>
  hasTimeLimits() ? options : { ...options, timed: false }

export function setTimeLimits(value: boolean) {
  if (value) localStorage.removeItem(KEY)
  else localStorage.setItem(KEY, 'true')
}

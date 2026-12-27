import type { Coordinates } from './geo.ts'
import type { RoundScore } from './scoring.ts'

export const ROUNDS_PER_GAME = 5

export type Category =
  | 'city'
  | 'lake'
  | 'mountain'
  | 'peak'
  | 'volcano'
  | 'island'
  | 'delta'
  | 'landmark'
  | 'nature'

export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const

export type Difficulty = (typeof DIFFICULTIES)[number]

/**
 * Categories with their own button in the menu. Each needs at least
 * ROUNDS_PER_GAME places per difficulty, which a test in apps/api checks.
 * Places of other categories only appear in mixed games.
 */
export const MENU_CATEGORIES = [
  'city',
  'lake',
  'mountain',
  'peak',
  'volcano',
  'island',
  'delta',
] as const satisfies Category[]

export type MenuCategory = (typeof MENU_CATEGORIES)[number]

export interface GameOptions {
  /** Leave out to mix all categories. */
  category?: MenuCategory
  /** Leave out to mix all difficulties. */
  difficulty?: Difficulty
  /** Leave out or set to true for a countdown of ROUND_SECONDS per round. */
  timed?: boolean
}

/** Sent before the guesses: must never contain anything identifying a place. */
export interface GameStart {
  gameId: string
  timed: boolean
  /** One per round, in order. */
  imageUrls: string[]
}

export interface GuessRequest {
  /** Leave out when time ran out without a pin on the map. */
  guess?: Coordinates
}

/** Sent after a guess. */
export interface RoundResult extends RoundScore {
  /** Null when time ran out before a guess was made. */
  distanceMeters: number | null
  seconds: number
  answer: Coordinates & { name: string; category: Category }
}

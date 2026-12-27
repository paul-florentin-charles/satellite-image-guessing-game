import type { Coordinates } from './geo.ts'
import type { RoundScore } from './scoring.ts'

export const ROUNDS_PER_GAME = 5

/**
 * In menu order. Each needs at least ROUNDS_PER_GAME places per difficulty,
 * which a test in apps/api checks.
 */
export const CATEGORIES = [
  'city',
  'monument',
  'lake',
  'river',
  'mountain',
  'peak',
  'volcano',
  'island',
  'peninsula',
  'delta',
  'desert',
  'forest',
] as const

export type Category = (typeof CATEGORIES)[number]

export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const

export type Difficulty = (typeof DIFFICULTIES)[number]

export interface GameOptions {
  /** Leave out to mix all categories. */
  category?: Category
  /** Leave out to mix all difficulties. */
  difficulty?: Difficulty
  /** Leave out or set to true for a countdown of ROUND_SECONDS per round. */
  timed?: boolean
}

export interface StartRequest extends GameOptions {
  /** Ids of places the player already knows, the latest last. */
  seen?: string[]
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
  answer: Coordinates & {
    id: string
    name: string
    category: Category
    /** Title of its English Wikipedia article. */
    article: string
  }
}

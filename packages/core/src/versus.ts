import type { CategoryGroup, Difficulty, GameMode, GameStart } from './game.ts'
import type { Coordinates } from './geo.ts'

/** A game against another player: the same places, at the same time. */
export const ROUNDS_PER_VERSUS = 10

/** At every level, and also for players who turned time limits off. */
export const VERSUS_SECONDS = 30

/**
 * Its places are of any level, so the map cannot follow theirs without telling
 * something about them. It always has what this level has.
 */
export const VERSUS_RULES: Difficulty = 'medium'

/** The next round starts by itself this long after an answer. */
export const VERSUS_BREAK_SECONDS = 12

export interface VersusOptions {
  mode: GameMode
  category: CategoryGroup
}

export interface VersusStart extends GameStart {
  /** Left out when the opponent does not want to be shown. */
  opponent?: string
  /** A drawing, or the address of a photo. Left out with the name. */
  opponentAvatar?: string
}

/** For the player it is sent to. */
export const OUTCOMES = ['won', 'lost', 'drawn'] as const

export type Outcome = (typeof OUTCOMES)[number]

export interface VersusEnd {
  outcome: Outcome
  /** Someone left before the end, and lost by that, whatever the points. */
  forfeit: boolean
  /** The opponent's points. */
  opponentScore: number
}

/** What the opponent did in a round, sent once both have answered. */
export interface OpponentRound {
  /** Left out when time ran out without one. */
  guess?: Coordinates
  score: number
  /** All their points so far. */
  total: number
}

/** A versus game in the player's history. */
export interface PastVersus {
  /** Left out when hidden, or when the account no longer exists. */
  opponent?: string
  outcome: Outcome
  opponentScore: number
}

export const outcomeOf = (own: number, opponent: number): Outcome =>
  own === opponent ? 'drawn' : own > opponent ? 'won' : 'lost'

/** Everyone can see these. */
export interface VersusEntry {
  /** From 1. */
  rank: number
  name: string
  /** As in the other leaderboards. */
  avatar?: string
  wins: number
  /** Finished games, those won included. */
  games: number
  isMe: boolean
}

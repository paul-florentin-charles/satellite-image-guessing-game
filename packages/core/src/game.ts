import type { Coordinates } from './geo.ts'
import type { Language } from './language.ts'
import type { RoundScore, Scoring } from './scoring.ts'
import type { Shape } from './shape.ts'
import type { OpponentRound, PastVersus, VersusEnd } from './versus.ts'

export const ROUNDS_PER_GAME = 5

/**
 * guess: name the spot shown on a satellite image, by pinning it on the map.
 * find: the other way round, click a named place. Anywhere on it is perfect.
 */
export const GAME_MODES = ['guess', 'find'] as const

export type GameMode = (typeof GAME_MODES)[number]

/**
 * In menu order. Each category needs at least ROUNDS_PER_GAME places per
 * difficulty of each mode, which a test in apps/api checks.
 */
export const CATEGORY_GROUPS = {
  geophysical: [
    'sea',
    'lake',
    'river',
    'delta',
    'mountain',
    'peak',
    'volcano',
    'plateau',
    'plain',
    'island',
    'peninsula',
    'desert',
    'forest',
  ],
  administrative: ['country', 'region', 'city'],
  geohistorical: ['monument', 'ancient-city', 'battle', 'disaster', 'landmark'],
} as const

export type CategoryGroup = keyof typeof CATEGORY_GROUPS

export type Category = (typeof CATEGORY_GROUPS)[CategoryGroup][number]

export const CATEGORIES: readonly Category[] =
  Object.values(CATEGORY_GROUPS).flat()

export const GROUPS = Object.keys(CATEGORY_GROUPS) as CategoryGroup[]

/** What a game can be about: one category, or all those of a group. */
export type Topic = Category | CategoryGroup

export const isGroup = (topic: Topic): topic is CategoryGroup =>
  topic in CATEGORY_GROUPS

export const TOPICS: readonly Topic[] = [...GROUPS, ...CATEGORIES]

export const categoriesOf = (topic: Topic): readonly Category[] =>
  isGroup(topic) ? CATEGORY_GROUPS[topic] : [topic]

export const DIFFICULTIES = [
  'easy',
  'medium',
  'hard',
  'very-hard',
  'extreme',
] as const

export type Difficulty = (typeof DIFFICULTIES)[number]

export const DEFAULT_DIFFICULTY: Difficulty = 'medium'

/** Whether the map to guess on can also show satellite images. */
export const hasSatelliteView = (difficulty: Difficulty) =>
  difficulty !== 'very-hard' && difficulty !== 'extreme'

/** Whether the map to guess on can show borders, and names if allowed. */
export const hasBorders = (difficulty: Difficulty) => difficulty !== 'extreme'

/** Whether the place to find is named with its country. */
export const COUNTRY_SHOWN: Record<Difficulty, boolean> = {
  easy: true,
  medium: true,
  hard: false,
  'very-hard': false,
  extreme: false,
}

/** How long a round lasts. Without a countdown when undefined. */
export const ROUND_SECONDS: Record<Difficulty, number | undefined> = {
  easy: undefined,
  medium: 60,
  hard: 45,
  'very-hard': 30,
  extreme: 20,
}

export const isTimed = (difficulty: Difficulty) =>
  ROUND_SECONDS[difficulty] !== undefined

export interface GameOptions {
  /** Leave out to guess places from images. */
  mode?: GameMode
  /** Leave out to mix all categories. */
  category?: Topic | undefined
  /** Leave out for DEFAULT_DIFFICULTY. Missing in old games that mixed all. */
  difficulty?: Difficulty
  /** False to play without time limits, whatever the difficulty. */
  timed?: boolean
}

/**
 * The games of a challenge, in order. With fewer points than it takes to pass,
 * the challenge ends. Nothing comes after the last one.
 */
export const CHALLENGE_LEVELS: readonly {
  difficulty: Difficulty
  pass: number
}[] = [
  { difficulty: 'easy', pass: 800 },
  { difficulty: 'medium', pass: 700 },
  { difficulty: 'hard', pass: 600 },
  { difficulty: 'very-hard', pass: 500 },
  { difficulty: 'extreme', pass: 0 },
]

export const GAMES_PER_CHALLENGE = CHALLENGE_LEVELS.length

/** Harder and harder games in a row, for the leaderboards. */
export interface ChallengeOptions extends Omit<GameOptions, 'difficulty'> {
  category: CategoryGroup
}

/** Places to learn about, picked like those of a game. */
export interface LessonRequest extends GameOptions {
  /** Ids of places already learned, the latest last. */
  seen?: string[]
}

/** Sent before the guesses: must never contain anything identifying a place. */
export interface GameStart {
  gameId: string
  mode: GameMode
  timed: boolean
  rounds: number
  /**
   * One per round, in order. Encrypted until the round starts. Empty when
   * looking for named places.
   */
  imageUrls: string[]
}

/** Sent when the clock starts, and not before: it is what the round asks. */
export interface RoundStart {
  /** Opens the image. */
  imageKey?: string
  /** The place to find, in that mode only. */
  placeName?: string
  /** Against another player, the clock may already run. */
  elapsedSeconds?: number
  /** Against another player: the game is over, so there is no round. */
  end?: VersusEnd
  /** The other player never came, so the game does not count. */
  cancelled?: true
}

export interface GuessRequest {
  /** Leave out when time ran out without a pin on the map. */
  guess?: Coordinates
}

/** Easy to recognise, one per mode. */
export const TUTORIAL_PLACES: Record<GameMode, string> = {
  guess: 'peninsula-italian-peninsula',
  find: 'island-madagascar',
}

/** All about a place that is no secret, or no longer. */
export interface RevealedPlace extends Coordinates {
  id: string
  name: string
  category: Category
  /** Title of its Wikipedia article. */
  article: string
  /** The player's, or English when there is no article in it. */
  articleLanguage: Language
  /** Ground width of its image. */
  widthKm: number
  /** Left out when an image had to be guessed: only its centre counted. */
  shape?: Shape
}

/** Sent after a guess. */
export interface RoundResult extends RoundScore {
  /** Null when time ran out before a guess was made. */
  distanceMeters: number | null
  /** Where the distance is measured to. The guess itself when it is on it. */
  nearest?: Coordinates
  seconds: number
  answer: RevealedPlace
  /** Only against another player. */
  opponent?: OpponentRound
  /** With the last round against another player. */
  end?: VersusEnd
}

/** A round in the player's history. */
export interface PastRound extends RoundScore {
  distanceMeters: number | null
  seconds: number
  answer: Pick<RevealedPlace, 'id' | 'name' | 'article' | 'articleLanguage'>
}

export interface PastGame extends GameOptions {
  id: string
  mode: GameMode
  timed: boolean
  scoring: Scoring
  /** The same for all games of one challenge. */
  challengeId?: string
  /** Whether it was against another player, and how it ended. */
  versus?: PastVersus
  /** ISO date and time. */
  startedAt: string
  score: number
  rounds: PastRound[]
}

export const MAX_NAME_LENGTH = 40

/** What players can change about themselves. */
export interface ProfileChanges {
  /** Empty to go back to the name from Google. */
  nickname?: string
  listed?: boolean
  /** Empty to go back to the first letter of the name. */
  avatar?: string
}

export const LEADERBOARD_PERIODS = ['week', 'all'] as const

export type LeaderboardPeriod = (typeof LEADERBOARD_PERIODS)[number]

/** One for each kind of game that can be compared. */
export interface Leaderboard<Entry> {
  mode: GameMode
  category: CategoryGroup
  /** The best first. */
  entries: Entry[]
}

/** Everyone can see these. */
export interface LeaderboardEntry {
  /** From 1. */
  rank: number
  name: string
  /** A drawing, or the address of a photo. */
  avatar?: string
  score: number
  /** ISO date and time. */
  finishedAt: string
  isMe: boolean
}

/** Drawings to choose a profile picture from, by what they show. */
export const AVATARS = [
  'mountain',
  'volcano',
  'island',
  'desert',
  'forest',
  'river',
  'sea',
  'city',
  'monument',
  'ancient-city',
  'battle',
  'landmark',
] as const satisfies Category[]

export type AvatarDrawing = (typeof AVATARS)[number]

/** Of a picture of their own, as a data address. It is made small first. */
export const MAX_AVATAR_LENGTH = 60_000

/** What the browser knows about who is playing. */
export interface Me {
  /** From Google. Only for players who signed in. Guests have none. */
  name?: string
  /** Shown instead of the name, if the player chose one. */
  nickname?: string
  /** Whether to appear on the leaderboards. Undefined until they answered. */
  listed?: boolean
  /** One of the drawings, or a picture of their own. Others see it with the name. */
  avatar?: string
  /** False when this server has no sign-in set up. */
  canSignIn: boolean
}

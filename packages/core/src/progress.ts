import {
  CATEGORIES,
  type Category,
  type Difficulty,
  type GameMode,
} from './game.ts'
import {
  COMBO_MULTIPLIERS,
  comboLength,
  hasCombos,
  SCORINGS,
  type Scoring,
  scoreGuess,
} from './scoring.ts'

/** A finished game, as far as achievements and statistics need it. */
export interface PlayedGame {
  id: string
  mode: GameMode
  category?: Category
  difficulty?: Difficulty
  timed: boolean
  scoring: Scoring
  /** Without the satellite view, which used to be a choice. */
  mapOnly: boolean
  /** ISO date and time. */
  finishedAt: string
  score: number
  rounds: PlayedRound[]
}

export interface PlayedRound {
  placeId: string
  /** Of the place, also in a mixed game. */
  category: Category
  /** Null when time ran out before a guess was made. */
  distanceMeters: number | null
  seconds: number
}

export interface Achievement {
  /** Permanent. */
  id: string
  name: string
  description: string
  /** What the count must reach. */
  goal: number
  count: number
  /** Undefined until earned. */
  earned?: { at: string; gameId: string }
}

interface Rule extends Omit<Achievement, 'count' | 'earned'> {
  /** It can no longer be earned: shown only to players who have it. */
  retired?: true
  /** Must never go down as games are added. */
  count: (games: PlayedGame[]) => number
}

const distinct = (values: unknown[]) => new Set(values).size

const roundsOf = (games: PlayedGame[], mode?: GameMode) =>
  games.filter((g) => !mode || g.mode === mode).flatMap((g) => g.rounds)

const countWithin = (rounds: PlayedRound[], meters: number) =>
  rounds.filter((r) => r.distanceMeters !== null && r.distanceMeters <= meters)
    .length

const bestScore = (games: PlayedGame[]) =>
  Math.max(0, ...games.map((g) => g.score))

const withScoring = (games: PlayedGame[], scoring: Scoring) =>
  games.filter((g) => g.scoring === scoring)

/** Of games in the current scoring, or in what came before it. */
const bestMain = (games: PlayedGame[]) =>
  bestScore(
    games.filter((g) =>
      ['mixed', 'mixed-wide', 'mixed-low', 'classic'].includes(g.scoring),
    ),
  )

/** The longest combo built up before a round, so one that paid off. */
const longestCombo = (games: PlayedGame[]) =>
  Math.max(
    0,
    ...games
      .filter((g) => hasCombos(g.scoring))
      .flatMap(({ mode, scoring, rounds }) =>
        rounds.map((_, i) =>
          comboLength(
            rounds.slice(0, i).map((r) => r.distanceMeters),
            mode,
            scoring,
          ),
        ),
      ),
  )

/**
 * Achievements are worked out from the saved games every time, so a new one
 * also counts past games. For the same reason, making one harder takes it
 * away from players who have it: add another one instead.
 */
const RULES: Rule[] = [
  {
    id: 'first-game',
    name: 'Lift-off',
    description: 'Finish a game',
    goal: 1,
    count: (games) => games.length,
  },
  {
    id: 'games-10',
    name: 'In orbit',
    description: 'Finish 10 games',
    goal: 10,
    count: (games) => games.length,
  },
  {
    id: 'games-50',
    name: 'Space station',
    description: 'Finish 50 games',
    goal: 50,
    count: (games) => games.length,
  },
  {
    id: 'both-modes',
    name: 'Both ways round',
    description: 'Finish a game from images and one from names',
    goal: 2,
    count: (games) => distinct(games.map((g) => g.mode)),
  },
  {
    id: 'categories-5',
    name: 'Curious',
    description: 'Finish a game in 5 different categories',
    goal: 5,
    count: (games) => distinct(games.flatMap((g) => g.category ?? [])),
  },
  {
    // Not "every category": there will be more of them.
    id: 'categories-13',
    name: 'Geographer',
    description: 'Finish a game in 13 different categories',
    goal: 13,
    count: (games) => distinct(games.flatMap((g) => g.category ?? [])),
  },
  {
    id: 'places-100',
    name: 'Explorer',
    description: 'Discover 100 different places',
    goal: 100,
    count: (games) => distinct(roundsOf(games).map((r) => r.placeId)),
  },
  {
    id: 'places-400',
    name: 'Globetrotter',
    description: 'Discover 400 different places',
    goal: 400,
    count: (games) => distinct(roundsOf(games).map((r) => r.placeId)),
  },
  {
    id: 'within-10-km',
    name: 'Bullseye',
    description: 'Guess within 10 km from an image',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'guess'), 10_000),
  },
  {
    id: 'within-1-km',
    name: 'Pinpoint',
    description: 'Guess within 1 km from an image',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'guess'), 1000),
  },
  {
    id: 'found-1',
    name: 'Found it',
    description: 'Click right on a place from its name',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'find'), 0),
  },
  {
    id: 'found-50',
    name: 'Living atlas',
    description: 'Click right on 50 places from their names',
    goal: 50,
    count: (games) => countWithin(roundsOf(games, 'find'), 0),
  },
  {
    id: 'found-all',
    name: 'Clean sweep',
    description: 'Click right on every place of a game',
    goal: 1,
    count: (games) =>
      games.filter(
        (g) =>
          g.mode === 'find' && countWithin(g.rounds, 0) === g.rounds.length,
      ).length,
  },
  {
    id: 'quick',
    name: 'Shooting star',
    description: 'Guess within 100 km in less than 5 seconds',
    goal: 1,
    count: (games) =>
      countWithin(
        roundsOf(games).filter((r) => r.seconds < 5),
        100_000,
      ),
  },
  {
    id: 'score-15000',
    name: 'Navigator',
    description: 'Score 15,000 points in a game',
    goal: 15_000,
    count: bestMain,
  },
  {
    id: 'score-22500',
    name: 'Cartographer',
    description: 'Score 22,500 points in a game',
    goal: 22_500,
    count: bestMain,
  },
  {
    id: 'score-27500',
    name: 'Human satellite',
    description: 'Score 27,500 points in a game',
    goal: 27_500,
    count: bestMain,
  },
  {
    id: 'hard-15000',
    name: 'Off the beaten track',
    description: 'Score 15,000 points in a hard or very hard game',
    goal: 15_000,
    count: (games) =>
      bestMain(
        games.filter(
          (g) => g.difficulty === 'hard' || g.difficulty === 'very-hard',
        ),
      ),
  },
  {
    id: 'very-hard-15000',
    name: 'Terra incognita',
    description: 'Score 15,000 points in a very hard game',
    goal: 15_000,
    count: (games) =>
      bestMain(games.filter((g) => g.difficulty === 'very-hard')),
  },
  {
    id: 'map-only-15000',
    name: 'Old school',
    description: 'Score 15,000 points from images, without the satellite view',
    goal: 15_000,
    count: (games) =>
      bestMain(games.filter((g) => g.mapOnly && g.mode === 'guess')),
  },
  {
    id: 'precision-15000',
    name: 'Eagle eye',
    description: 'Score 15,000 points in a precision game',
    retired: true,
    goal: 15_000,
    count: (games) => bestScore(withScoring(games, 'precision')),
  },
  {
    id: 'all-within-250-km',
    name: 'Steady hand',
    description: 'Guess within 250 km of every image of a game',
    goal: 1,
    count: (games) =>
      games.filter(
        (g) =>
          g.mode === 'guess' &&
          countWithin(g.rounds, 250_000) === g.rounds.length,
      ).length,
  },
  {
    id: 'combo-full',
    name: 'On fire',
    description: `Reach the ×${COMBO_MULTIPLIERS.at(-1)} multiplier`,
    goal: COMBO_MULTIPLIERS.length - 1,
    count: longestCombo,
  },
]

/** Games in the order they were finished. */
export function achievements(games: PlayedGame[]): Achievement[] {
  return RULES.flatMap(({ count, retired, ...rule }) => {
    const reached = count(games)
    if (retired && reached < rule.goal) return []
    const progress = { ...rule, count: Math.min(reached, rule.goal) }
    if (reached < rule.goal) return progress
    // The first game that was enough. The count never goes down, so halve.
    let low = 1
    let high = games.length
    while (low < high) {
      const middle = Math.floor((low + high) / 2)
      if (count(games.slice(0, middle)) >= rule.goal) high = middle
      else low = middle + 1
    }
    const game = games[low - 1] as PlayedGame
    return { ...progress, earned: { at: game.finishedAt, gameId: game.id } }
  })
}

interface RoundStatistics {
  rounds: number
  /** In the current scoring, whatever the game had, without the multiplier. */
  averageScore: number
  /** Of the rounds with a guess. Null without any. */
  averageMeters: number | null
}

export interface Statistics extends RoundStatistics {
  games: number
  /** Only for scorings played. Without a timer, all points are for accuracy. */
  best: { scoring: Scoring; timed: number | null; untimed: number | null }[]
  averageSeconds: number
  /** Only categories played, in menu order. */
  categories: ({ category: Category } & RoundStatistics)[]
}

type TimedRound = PlayedRound & { timed: boolean }

const average = (values: number[]) =>
  values.length > 0
    ? values.reduce((sum, value) => sum + value, 0) / values.length
    : null

/** Calculated again, to compare rounds of games scored differently. */
const comparablePoints = ({ distanceMeters, seconds, timed }: TimedRound) =>
  distanceMeters === null
    ? 0
    : scoreGuess(distanceMeters, timed ? seconds : undefined).score

const roundStatistics = (rounds: TimedRound[]): RoundStatistics => ({
  rounds: rounds.length,
  averageScore: average(rounds.map(comparablePoints)) ?? 0,
  averageMeters: average(rounds.flatMap((r) => r.distanceMeters ?? [])),
})

/**
 * One mode at a time: distances are to the centre of the image in one, and
 * to the edge of the place in the other.
 */
export function statistics(all: PlayedGame[], mode: GameMode): Statistics {
  const games = all.filter((g) => g.mode === mode)
  const rounds = games.flatMap(({ timed, rounds }) =>
    rounds.map((r) => ({ ...r, timed })),
  )
  const best = (played: PlayedGame[], timed: boolean) => {
    const matching = played.filter((g) => g.timed === timed)
    return matching.length > 0 ? bestScore(matching) : null
  }
  return {
    ...roundStatistics(rounds),
    games: games.length,
    best: SCORINGS.flatMap((scoring) => {
      const played = withScoring(games, scoring)
      if (played.length === 0) return []
      return {
        scoring,
        timed: best(played, true),
        untimed: best(played, false),
      }
    }),
    averageSeconds: average(rounds.map((r) => r.seconds)) ?? 0,
    categories: CATEGORIES.flatMap((category) => {
      const own = rounds.filter((r) => r.category === category)
      return own.length > 0 ? [{ category, ...roundStatistics(own) }] : []
    }),
  }
}

/** Everything the player's progress page shows. */
export interface Progress {
  achievements: Achievement[]
  statistics: Record<GameMode, Statistics>
}

export const progress = (games: PlayedGame[]): Progress => ({
  achievements: achievements(games),
  statistics: {
    guess: statistics(games, 'guess'),
    find: statistics(games, 'find'),
  },
})

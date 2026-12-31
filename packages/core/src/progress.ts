import {
  type Category,
  type CategoryGroup,
  categoriesOf,
  DIFFICULTIES,
  type Difficulty,
  type GameMode,
  GROUPS,
  isGroup,
  type Topic,
} from './game.ts'
import {
  COMBO_MULTIPLIERS,
  comboLength,
  hasCombos,
  type Scoring,
  scoreGuess,
} from './scoring.ts'

/** A finished game, as far as achievements and statistics need it. */
export interface PlayedGame {
  id: string
  mode: GameMode
  category?: Topic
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
  /** Ground width of its image. */
  widthKm: number
  /** Of the place, also in a mixed game. */
  category: Category
  /** Null when time ran out before a guess was made. */
  distanceMeters: number | null
  seconds: number
}

const isVeryHard = ({ difficulty }: PlayedGame) =>
  difficulty === 'very-hard' || difficulty === 'extreme'

/** Permanent. The web app has their names, in every language. */
export type AchievementId =
  | 'first-game'
  | 'games-10'
  | 'games-50'
  | 'both-modes'
  | 'categories-5'
  | 'categories-13'
  | 'places-100'
  | 'places-400'
  | 'within-10-km'
  | 'within-1-km'
  | 'found-1'
  | 'found-50'
  | 'found-all'
  | 'quick'
  | 'score-500'
  | 'score-750'
  | 'score-900'
  | 'hard-500'
  | 'very-hard-500'
  | 'map-only-500'
  | 'precision-600'
  | 'all-within-250-km'
  | 'combo-full'

export interface Achievement {
  id: AchievementId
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

/** Mixes do not count: neither all, nor those of a group. */
const categoriesPlayed = (games: PlayedGame[]) =>
  distinct(
    games.flatMap(({ category }) =>
      category && !isGroup(category) ? category : [],
    ),
  )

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
      ['mixed', 'mixed-near', 'mixed-wide', 'mixed-low', 'classic'].includes(
        g.scoring,
      ),
    ),
  )

/** The longest combo built up before a round, so one that paid off. */
const longestCombo = (games: PlayedGame[]) =>
  Math.max(
    0,
    ...games
      .filter((g) => hasCombos(g.scoring))
      .flatMap(({ mode, scoring, rounds }) =>
        rounds.map((_, i) => comboLength(rounds.slice(0, i), mode, scoring)),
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
    goal: 1,
    count: (games) => games.length,
  },
  {
    id: 'games-10',
    goal: 10,
    count: (games) => games.length,
  },
  {
    id: 'games-50',
    goal: 50,
    count: (games) => games.length,
  },
  {
    id: 'both-modes',
    goal: 2,
    count: (games) => distinct(games.map((g) => g.mode)),
  },
  {
    id: 'categories-5',
    goal: 5,
    count: categoriesPlayed,
  },
  {
    // Not "every category": there will be more of them.
    id: 'categories-13',
    goal: 13,
    count: categoriesPlayed,
  },
  {
    id: 'places-100',
    goal: 100,
    count: (games) => distinct(roundsOf(games).map((r) => r.placeId)),
  },
  {
    id: 'places-400',
    goal: 400,
    count: (games) => distinct(roundsOf(games).map((r) => r.placeId)),
  },
  {
    id: 'within-10-km',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'guess'), 10_000),
  },
  {
    id: 'within-1-km',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'guess'), 1000),
  },
  {
    id: 'found-1',
    goal: 1,
    count: (games) => countWithin(roundsOf(games, 'find'), 0),
  },
  {
    id: 'found-50',
    goal: 50,
    count: (games) => countWithin(roundsOf(games, 'find'), 0),
  },
  {
    id: 'found-all',
    goal: 1,
    count: (games) =>
      games.filter(
        (g) =>
          g.mode === 'find' && countWithin(g.rounds, 0) === g.rounds.length,
      ).length,
  },
  {
    id: 'quick',
    goal: 1,
    count: (games) =>
      countWithin(
        roundsOf(games).filter((r) => r.seconds < 5),
        100_000,
      ),
  },
  {
    id: 'score-500',
    goal: 500,
    count: bestMain,
  },
  {
    id: 'score-750',
    goal: 750,
    count: bestMain,
  },
  {
    id: 'score-900',
    goal: 900,
    count: bestMain,
  },
  {
    id: 'hard-500',
    goal: 500,
    count: (games) =>
      bestMain(games.filter((g) => g.difficulty === 'hard' || isVeryHard(g))),
  },
  {
    id: 'very-hard-500',
    goal: 500,
    count: (games) => bestMain(games.filter(isVeryHard)),
  },
  {
    id: 'map-only-500',
    goal: 500,
    count: (games) =>
      bestMain(games.filter((g) => g.mapOnly && g.mode === 'guess')),
  },
  {
    id: 'precision-600',
    retired: true,
    goal: 600,
    count: (games) => bestScore(withScoring(games, 'precision')),
  },
  {
    id: 'all-within-250-km',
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

export interface RoundStatistics {
  rounds: number
  /** In the current scoring, whatever the game had, without the multiplier. */
  averageScore: number
  /** Of the rounds with a guess. Null without any. */
  averageMeters: number | null
}

export interface GroupStatistics extends RoundStatistics {
  group: CategoryGroup
  /** Only categories played, in menu order. */
  categories: ({ category: Category } & RoundStatistics)[]
}

export interface Statistics extends RoundStatistics {
  games: number
  /** In the current scoring only: the others gave other points. */
  bestScore: number | null
  averageSeconds: number
  /** Only groups played, in menu order. */
  groups: GroupStatistics[]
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
export function statistics(
  all: PlayedGame[],
  mode: GameMode,
  difficulty?: Difficulty,
): Statistics {
  const games = all.filter(
    (g) =>
      g.mode === mode &&
      (difficulty === undefined || g.difficulty === difficulty),
  )
  const rounds = games.flatMap(({ timed, rounds }) =>
    rounds.map((r) => ({ ...r, timed })),
  )
  const current = withScoring(games, 'mixed')
  return {
    ...roundStatistics(rounds),
    games: games.length,
    bestScore: current.length > 0 ? bestScore(current) : null,
    averageSeconds: average(rounds.map((r) => r.seconds)) ?? 0,
    groups: GROUPS.flatMap((group) => {
      const categories = categoriesOf(group).flatMap((category) => {
        const own = rounds.filter((r) => r.category === category)
        return own.length > 0 ? [{ category, ...roundStatistics(own) }] : []
      })
      if (categories.length === 0) return []
      // Not from the averages: rounds without a guess have no distance.
      const inGroup = rounds.filter((r) =>
        categoriesOf(group).includes(r.category),
      )
      return [{ group, ...roundStatistics(inGroup), categories }]
    }),
  }
}

export interface ModeStatistics extends Statistics {
  /**
   * Only levels played, the easiest first. Early games of all levels at once
   * are in none.
   */
  levels: ({ difficulty: Difficulty } & Statistics)[]
}

const modeStatistics = (
  games: PlayedGame[],
  mode: GameMode,
): ModeStatistics => ({
  ...statistics(games, mode),
  levels: DIFFICULTIES.map((difficulty) => ({
    difficulty,
    ...statistics(games, mode, difficulty),
  })).filter((level) => level.games > 0),
})

/** Everything the player's progress page shows. */
export interface Progress {
  achievements: Achievement[]
  statistics: Record<GameMode, ModeStatistics>
}

export const progress = (games: PlayedGame[]): Progress => ({
  achievements: achievements(games),
  statistics: {
    guess: modeStatistics(games, 'guess'),
    find: modeStatistics(games, 'find'),
  },
})

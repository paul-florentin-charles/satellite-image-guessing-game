import {
  type Category,
  COMBO_METERS,
  COMBO_MULTIPLIERS,
  DEFAULT_DIFFICULTY,
  type Difficulty,
  type GameMode,
  type GameOptions,
  type Scoring,
} from '@game/core'

export const CATEGORY_LABELS: Record<Category, string> = {
  city: 'Cities',
  monument: 'Famous monuments',
  sea: 'Seas and gulfs',
  lake: 'Lakes',
  river: 'Rivers',
  mountain: 'Mountain ranges',
  peak: 'Mountain peaks',
  volcano: 'Volcanoes',
  island: 'Islands',
  peninsula: 'Peninsulas',
  delta: 'Deltas and estuaries',
  desert: 'Deserts',
  forest: 'Forests',
}

export const MODE_LABELS: Record<GameMode, string> = {
  guess: 'From images',
  find: 'From names',
}

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
  'very-hard': 'Very hard',
}

/** What each level consists of. */
export const DIFFICULTY_HELP: Record<GameMode, Record<Difficulty, string>> = {
  guess: {
    easy: 'The best known places. The map has a satellite view to compare with.',
    medium: 'Well known places. The map has a satellite view to compare with.',
    hard: 'Less known places. The map has a satellite view to compare with.',
    'very-hard': 'Places few people know. No satellite view on the map.',
  },
  find: {
    easy: 'The best known places, with their country. The map has a satellite view.',
    medium:
      'Well known places, with their country. The map has a satellite view.',
    hard: 'Less known places, without their country. The map has a satellite view.',
    'very-hard':
      'Places few people know, without their country. No satellite view on the map.',
  },
}

/** What a game was started with, without its mode. */
export const describeOptions = ({
  category,
  difficulty = DEFAULT_DIFFICULTY,
  timed,
}: GameOptions) =>
  [
    category ? CATEGORY_LABELS[category] : 'Mix of everything',
    DIFFICULTY_LABELS[difficulty],
    ...(timed === false ? ['No timer'] : []),
  ].join(' · ')

/** Only the first is still played. */
export const SCORING_LABELS: Record<Scoring, string> = {
  mixed: 'Current scoring',
  'mixed-wide': 'Easier combo scoring',
  'mixed-low': 'First mixed scoring',
  classic: 'Classic scoring',
  precision: 'Precision scoring',
  combo: 'Combo scoring',
}

const comboHelp = (goodGuess: string) =>
  `${goodGuess} raises the points of the next round, from ×${COMBO_MULTIPLIERS[0]} to ×${COMBO_MULTIPLIERS.at(-1)}. Any other starts over.`

export const COMBO_HELP: Record<GameMode, string> = {
  guess: comboHelp(
    `Every guess within ${COMBO_METERS.guess / 1000} km of the target`,
  ),
  find: comboHelp('Every click on the place itself'),
}

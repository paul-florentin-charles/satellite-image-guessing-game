import {
  type Category,
  COMBO_KM,
  COMBO_MULTIPLIERS,
  COMBO_WIDTH_PART,
  DEFAULT_DIFFICULTY,
  type Difficulty,
  type GameMode,
  type GameOptions,
  isTimed,
  ROUND_SECONDS,
  type Scoring,
} from '@game/core'

export const CATEGORY_LABELS: Record<Category, string> = {
  city: 'Cities',
  monument: 'Famous monuments',
  landmark: 'Historical landmarks',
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
    easy: 'The best known places. No timer.',
    medium: `Well known places, ${ROUND_SECONDS} seconds per round.`,
    hard: `Less known places, ${ROUND_SECONDS} seconds per round.`,
    'very-hard': `Places few people know, ${ROUND_SECONDS} seconds per round. No satellite view on the map.`,
  },
  find: {
    easy: 'The best known places, with their country. No timer.',
    medium: `Well known places, with their country. ${ROUND_SECONDS} seconds per round.`,
    hard: `Less known places, without their country. ${ROUND_SECONDS} seconds per round.`,
    'very-hard': `Places few people know, without their country. ${ROUND_SECONDS} seconds per round, and no satellite view on the map.`,
  },
}

/** What a game was started with, without its mode. */
export const describeOptions = ({
  category,
  difficulty = DEFAULT_DIFFICULTY,
}: GameOptions) =>
  [
    category ? CATEGORY_LABELS[category] : 'Mix of everything',
    DIFFICULTY_LABELS[difficulty],
    ...(isTimed(difficulty) ? [] : ['No timer']),
  ].join(' · ')

/** Only the first is still played. */
export const SCORING_LABELS: Record<Scoring, string> = {
  mixed: 'Current scoring',
  'mixed-near': 'Stricter combo scoring',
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
    `Every guess within ${COMBO_KM} km of the target, or ${COMBO_WIDTH_PART * 100}% of the width of a large image,`,
  ),
  find: comboHelp('Every click on the place itself'),
}

import {
  type Category,
  type CategoryGroup,
  COMBO_KM,
  COMBO_MULTIPLIERS,
  COMBO_WIDTH_PART,
  COUNTRY_SHOWN,
  DEFAULT_DIFFICULTY,
  type Difficulty,
  type GameMode,
  type GameOptions,
  hasSatelliteView,
  isTimed,
  ROUND_SECONDS,
  type Scoring,
} from '@game/core'

export const CATEGORY_LABELS: Record<Category, string> = {
  country: 'Countries',
  region: 'States and regions',
  city: 'Cities',
  monument: 'Famous monuments',
  'ancient-city': 'Ancient cities',
  battle: 'Battles',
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

export const GROUP_LABELS: Record<CategoryGroup, string> = {
  geophysical: 'Geophysical',
  administrative: 'Administrative',
  geohistorical: 'Geohistorical',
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

const KNOWN_PLACES: Record<Difficulty, string> = {
  easy: 'The best known places.',
  medium: 'Well known places.',
  hard: 'Less known places.',
  'very-hard': 'Places few people know.',
}

/** What a level consists of, in one mode or in both. */
export function difficultyHelp(
  difficulty: Difficulty,
  { mode, category }: Pick<GameOptions, 'mode' | 'category'> = {},
) {
  const country = COUNTRY_SHOWN[difficulty] ? 'with' : 'without'
  return [
    KNOWN_PLACES[difficulty],
    ...(mode === 'guess' || category === 'country'
      ? []
      : [`Names come ${country} their country.`]),
    ...(hasSatelliteView(difficulty) ? [] : ['The map has no satellite view.']),
    isTimed(difficulty)
      ? `${ROUND_SECONDS} seconds per round.`
      : 'No timer and no leaderboard.',
  ].join(' ')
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

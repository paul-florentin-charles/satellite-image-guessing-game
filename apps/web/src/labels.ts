import {
  type Category,
  COMBO_METERS,
  COMBO_MULTIPLIERS,
  type Difficulty,
  type GameMode,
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

/** Only the first is still played. */
export const SCORING_LABELS: Record<Scoring, string> = {
  mixed: 'Current scoring',
  'mixed-low': 'First mixed scoring',
  classic: 'Classic scoring',
  precision: 'Precision scoring',
  combo: 'Combo scoring',
}

export const COMBO_HELP = `Every guess within ${(COMBO_METERS / 1000).toLocaleString('en')} km raises the points of the next round, from ×${COMBO_MULTIPLIERS[0]} to ×${COMBO_MULTIPLIERS.at(-1)}. A miss starts over.`

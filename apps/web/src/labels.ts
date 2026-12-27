import {
  type Category,
  COMBO_METERS,
  COMBO_MULTIPLIERS,
  type Difficulty,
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

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

export const SCORING_LABELS: Record<Scoring, string> = {
  classic: 'Classic',
  precision: 'Precision',
  combo: 'Combo',
}

export const SCORING_HELP: Record<Scoring, string> = {
  classic: 'The closer, the more points.',
  precision: 'Only close guesses earn much: beyond 1,000 km, next to nothing.',
  combo: `Every guess within ${(COMBO_METERS / 1000).toLocaleString('en')} km raises the points of the next round, from ×${COMBO_MULTIPLIERS[0]} to ×${COMBO_MULTIPLIERS.at(-1)}. A miss starts over.`,
}

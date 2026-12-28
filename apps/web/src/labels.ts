import {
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
} from '@game/core'
import { formatMultiplier, t } from './language.ts'

export const categoryLabel = (category: GameOptions['category']) =>
  category ? t.categories[category] : t.mix

/** What a level consists of, in one mode or in both. */
export function difficultyHelp(
  difficulty: Difficulty,
  { mode, category }: Pick<GameOptions, 'mode' | 'category'> = {},
) {
  const help = t.difficultyHelp
  return [
    help.places[difficulty],
    ...(mode === 'guess' || category === 'country'
      ? []
      : [COUNTRY_SHOWN[difficulty] ? help.withCountry : help.withoutCountry]),
    ...(hasSatelliteView(difficulty) ? [] : [help.noSatellite]),
    isTimed(difficulty) ? help.seconds(ROUND_SECONDS) : help.noTimer,
  ].join(' ')
}

/** What a game was started with, without its mode. */
export const describeOptions = ({
  category,
  difficulty = DEFAULT_DIFFICULTY,
}: GameOptions) =>
  [
    categoryLabel(category),
    t.difficulties[difficulty],
    ...(isTimed(difficulty) ? [] : [t.noTimer]),
  ].join(' · ')

export function comboHelp(mode: GameMode) {
  const from = formatMultiplier(COMBO_MULTIPLIERS[0] ?? 1)
  const to = formatMultiplier(COMBO_MULTIPLIERS.at(-1) ?? 1)
  return mode === 'guess'
    ? t.comboHelp.guess(COMBO_KM, COMBO_WIDTH_PART * 100, from, to)
    : t.comboHelp.find(from, to)
}

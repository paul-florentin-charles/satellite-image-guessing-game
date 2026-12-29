import {
  COMBO_KM,
  COMBO_MULTIPLIERS,
  COMBO_WIDTH_PART,
  COUNTRY_SHOWN,
  DEFAULT_DIFFICULTY,
  type Difficulty,
  type GameMode,
  type GameOptions,
  hasBorders,
  hasSatelliteView,
  isGroup,
  isTimed,
  ROUND_SECONDS,
} from '@game/core'
import { formatMultiplier, t } from './language.ts'

export function categoryLabel(category: GameOptions['category']) {
  if (!category) return t.mix
  return isGroup(category) ? t.groups[category] : t.categories[category]
}

/** What a level consists of, in one mode or in both. */
export function difficultyHelp(
  difficulty: Difficulty,
  {
    mode,
    category,
    timed = true,
  }: Pick<GameOptions, 'mode' | 'category' | 'timed'> = {},
) {
  const help = t.difficultyHelp
  const seconds = timed ? ROUND_SECONDS[difficulty] : undefined
  return [
    help.places[difficulty],
    ...(mode === 'guess' || category === 'country'
      ? []
      : [COUNTRY_SHOWN[difficulty] ? help.withCountry : help.withoutCountry]),
    ...(hasSatelliteView(difficulty) ? [] : [help.noSatellite]),
    ...(hasBorders(difficulty) ? [] : [help.noBorders]),
    seconds === undefined ? help.noTimer : help.seconds(seconds),
  ].join(' ')
}

/** What a game was started with, without its mode. */
export const describeOptions = ({
  category,
  difficulty = DEFAULT_DIFFICULTY,
  timed = isTimed(difficulty),
}: GameOptions) =>
  [
    categoryLabel(category),
    t.difficulties[difficulty],
    ...(timed ? [] : [t.noTimer]),
  ].join(' · ')

export function comboHelp(mode: GameMode) {
  const from = formatMultiplier(COMBO_MULTIPLIERS[0] ?? 1)
  const to = formatMultiplier(COMBO_MULTIPLIERS.at(-1) ?? 1)
  return mode === 'guess'
    ? t.comboHelp.guess(COMBO_KM, COMBO_WIDTH_PART * 100, from, to)
    : t.comboHelp.find(from, to)
}

import {
  type Category,
  type Coordinates,
  type Difficulty,
  type GameMode,
  shapeLength,
} from '@game/core'
import { COUNTRIES } from './countries.ts'
import fameData from './fame.json' with { type: 'json' }
import { shapes } from './shapes.ts'

export interface Location extends Coordinates {
  /**
   * Unique and permanent. Also the image file name, so never send it before
   * the guess.
   */
  id: string
  name: string
  /** Title of its English Wikipedia article. */
  article: string
  category: Category
  /** Per mode: a wide image does not help to find a name on the map. */
  difficulty: Record<GameMode, Difficulty>
  /** Ground width of the image. */
  widthKm: number
}

/** How well known a place is. Written by: npm run fame */
export interface Fame {
  /** The English Wikipedia article measured. */
  article: string
  dailyReaders: number
  /** Number of languages with an article about it. */
  languages: number
}

export const fame: Record<string, Fame | undefined> = fameData

const SIZE_WEIGHT = 0.15

/**
 * Higher is easier. Mostly how well known the place is: being ten times as
 * large counts for less than having twice the readers, or languages.
 */
function easiness(id: string, sizeKm: number): number {
  const { dailyReaders = 0, languages = 0 } = fame[id] ?? {}
  return (
    Math.log2(dailyReaders + 1) +
    Math.log2(languages + 1) +
    Math.log2(sizeKm) * SIZE_WEIGHT
  )
}

/**
 * A place gets the first level that it fits: in the easiest part of its
 * category, and known well enough whatever its category, by daily readers.
 * Or it is so well known that nothing harder would do.
 */
const LEVELS: {
  level: Difficulty
  part: number
  atLeast: number
  alwaysFrom: number
}[] = [
  { level: 'easy', part: 0.3, atLeast: 200, alwaysFrom: Infinity },
  { level: 'medium', part: 0.6, atLeast: 50, alwaysFrom: 700 },
  { level: 'hard', part: 0.8, atLeast: 0, alwaysFrom: 300 },
]

/** The difficulty of each id, from how much easier than others it is. */
function rank(easiness: Map<string, number>): Map<string, Difficulty> {
  const sorted = [...easiness].sort(([, a], [, b]) => b - a)
  return new Map(
    sorted.map(([id], index) => {
      const readers = fame[id]?.dailyReaders ?? 0
      const fit = LEVELS.find(
        ({ part, atLeast, alwaysFrom }) =>
          readers >= alwaysFrom ||
          (index / sorted.length < part && readers >= atLeast),
      )
      return [id, fit?.level ?? 'very-hard']
    }),
  )
}

function placeKm(id: string): number {
  const shape = shapes[id]
  // A new place has no shape yet.
  return Math.max(1, shape ? shapeLength(shape) / 1000 : 0)
}

/** The coordinates are where the pin goes: the centre of the image. */
type Row = [
  /** Never change it: the history of players refers to it. */
  id: string,
  name: string,
  lat: number,
  lon: number,
  widthKm: number,
  /** Leave out to link to the article its fame is measured from. */
  article?: string,
]

/**
 * The difficulty is relative to the category, so that each one has places for
 * every difficulty. The two hardest levels are smaller, to keep out places
 * that many people know.
 */
export function places(category: Category, rows: Row[]): Location[] {
  const guess = rank(
    new Map(rows.map(([id, , , , widthKm]) => [id, easiness(id, widthKm)])),
  )
  const find = rank(
    new Map(rows.map(([id]) => [id, easiness(id, placeKm(id))])),
  )
  return rows.map(([id, name, lat, lon, widthKm, ownArticle]) => ({
    id,
    name,
    article: ownArticle ?? fame[id]?.article ?? name,
    category,
    lat,
    lon,
    widthKm,
    difficulty: {
      guess: guess.get(id) ?? 'very-hard',
      find: find.get(id) ?? 'very-hard',
    },
  }))
}

/**
 * What to ask for when the place has to be found by name. Any stretch of the
 * Nile or part of the Amazon rainforest counts, so none is singled out.
 */
export function nameToFind({ category, name }: Location): string {
  if (category === 'river') return name.replace(/ at .*/, '')
  if (category === 'forest') return name.replace(/ (near|in) .*/, '')
  return name
}

const COUNTRY_SHOWN: Record<Difficulty, boolean> = {
  easy: true,
  medium: true,
  hard: false,
  'very-hard': false,
}

/** What the player reads. In harder games, the country would help too much. */
export function prompt(place: Location, difficulty: Difficulty): string {
  const name = nameToFind(place)
  if (!COUNTRY_SHOWN[difficulty]) return withoutCountry(name)
  const countries = COUNTRIES[name]
  return countries ? `${name}, ${countries}` : name
}

/** What tells places apart stays: "Isabela, Galápagos". */
export const withoutCountry = (name: string): string =>
  // The last part, or a list such as "Venezuela, Guyana and Brazil".
  name.replace(/, [^,]*(, [^,]* and [^,]*)?$/, '')

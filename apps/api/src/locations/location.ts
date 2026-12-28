import {
  type Category,
  type Coordinates,
  type Difficulty,
  type GameMode,
  shapeLength,
} from '@game/core'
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

/**
 * Higher is easier. Twice the readers, or twice the languages, counts as
 * much as being four times as large.
 */
function easiness(id: string, sizeKm: number): number {
  const { dailyReaders = 0, languages = 0 } = fame[id] ?? {}
  return (
    Math.log2(dailyReaders + 1) +
    Math.log2(languages + 1) +
    Math.log2(sizeKm) / 2
  )
}

/** The part of each category that is this hard, or easier. */
const UP_TO: [Difficulty, number][] = [
  ['easy', 0.3],
  ['medium', 0.6],
  ['hard', 0.8],
  ['very-hard', 1],
]

/** The difficulty of each id, from how much easier than others it is. */
function rank(easiness: Map<string, number>): Map<string, Difficulty> {
  const sorted = [...easiness].sort(([, a], [, b]) => b - a)
  return new Map(
    sorted.map(([id], index) => {
      const level = UP_TO.find(([, part]) => index / sorted.length < part)
      return [id, level?.[0] ?? 'very-hard']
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

/**
 * For very hard games, where the country would help too much. What tells
 * places apart stays: "Isabela, Galápagos".
 */
export const withoutCountry = (name: string): string =>
  // The last part, or a list such as "Venezuela, Guyana and Brazil".
  name.replace(/, [^,]*(, [^,]* and [^,]*)?$/, '')

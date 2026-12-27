import {
  type Category,
  type Coordinates,
  DIFFICULTIES,
  type Difficulty,
} from '@game/core'
import fameData from './fame.json' with { type: 'json' }

export interface Location extends Coordinates {
  /** Unique; also the image file name, so never send it before the guess. */
  id: string
  name: string
  /** Title of its English Wikipedia article. */
  article: string
  category: Category
  difficulty: Difficulty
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
 * much as an image four times as wide.
 */
function easiness(id: string, widthKm: number): number {
  const { dailyReaders = 0, languages = 0 } = fame[id] ?? {}
  return (
    Math.log2(dailyReaders + 1) +
    Math.log2(languages + 1) +
    Math.log2(widthKm) / 2
  )
}

/** The coordinates are where the pin goes: the centre of the image. */
type Row = [
  name: string,
  lat: number,
  lon: number,
  widthKm: number,
  /** Leave out to link to the article its fame is measured from. */
  article?: string,
]

const toId = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/**
 * The difficulty is relative to the category: its easiest third is easy, and
 * so on. This way every category has places for each difficulty.
 */
export function places(category: Category, rows: Row[]): Location[] {
  return rows
    .map(([name, lat, lon, widthKm, ownArticle]) => {
      const id = `${category}-${toId(name)}`
      const article = ownArticle ?? fame[id]?.article ?? name
      return { id, name, article, category, lat, lon, widthKm }
    })
    .sort((a, b) => easiness(b.id, b.widthKm) - easiness(a.id, a.widthKm))
    .map((place, rank) => ({
      ...place,
      difficulty: DIFFICULTIES[
        Math.floor((rank / rows.length) * DIFFICULTIES.length)
      ] as Difficulty,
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

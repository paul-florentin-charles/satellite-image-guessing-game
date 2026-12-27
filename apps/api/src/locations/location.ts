import type { Category, Coordinates, Difficulty } from '@game/core'

export interface Location extends Coordinates {
  /** Unique; also the image file name, so never send it to the client. */
  id: string
  name: string
  category: Category
  difficulty: Difficulty
  /** Ground width of the image. */
  widthKm: number
}

/** The coordinates are where the pin goes: the centre of the image. */
type Row = [name: string, lat: number, lon: number, widthKm: number]

const toId = (name: string) =>
  name
    .normalize('NFD')
    .replace(/\p{Mark}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

export function places(
  category: Category,
  rows: Partial<Record<Difficulty, Row[]>>,
): Location[] {
  return (Object.keys(rows) as Difficulty[]).flatMap((difficulty) =>
    (rows[difficulty] ?? []).map(([name, lat, lon, widthKm]) => ({
      id: `${category}-${toId(name)}`,
      name,
      category,
      difficulty,
      lat,
      lon,
      widthKm,
    })),
  )
}

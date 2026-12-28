import { randomInt } from 'node:crypto'
import { categoriesOf, type GameOptions, ROUNDS_PER_GAME } from '@game/core'
import { type Location, locations, nameToFind } from './locations/index.ts'

export interface PickRequest extends GameOptions {
  /** Ids of places the player already knows, the latest last. */
  seen?: string[]
  /** Leave out for those of one game. */
  count?: number
}

function pickRandom(pool: Location[], count: number): Location[] {
  let rest = [...pool]
  const picked: Location[] = []
  while (picked.length < count && rest.length > 0) {
    const place = rest[randomInt(rest.length)] as Location
    picked.push(place)
    // Also drops other parts of the same river or forest.
    rest = rest.filter((l) => nameToFind(l) !== nameToFind(place))
  }
  return picked
}

/**
 * Different random places. New places come first; once the
 * player has seen them all, the ones seen longest ago come back.
 */
export function pickLocations({
  mode = 'guess',
  category,
  difficulty,
  seen = [],
  count = ROUNDS_PER_GAME,
}: PickRequest): Location[] {
  const categories = category && categoriesOf(category)
  const matching = locations.filter(
    (l) =>
      (!categories || categories.includes(l.category)) &&
      (!difficulty || l.difficulty[mode] === difficulty),
  )
  const seenAt = new Map(seen.map((id, index) => [id, index]))
  const picked = pickRandom(
    matching.filter((l) => !seenAt.has(l.id)),
    count,
  )
  const missing = count - picked.length
  if (missing === 0) return picked

  const names = new Set(picked.map(nameToFind))
  const oldestFirst = matching
    .filter((l) => seenAt.has(l.id) && !names.has(nameToFind(l)))
    .sort((a, b) => (seenAt.get(a.id) ?? 0) - (seenAt.get(b.id) ?? 0))
  // Half of them rather than just enough, so that games do not come back in
  // the same order.
  const half = Math.ceil(oldestFirst.length / 2)
  return [
    ...picked,
    ...pickRandom(oldestFirst.slice(0, Math.max(half, missing)), missing),
  ]
}

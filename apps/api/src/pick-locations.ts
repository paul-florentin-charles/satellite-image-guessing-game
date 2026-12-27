import { randomInt } from 'node:crypto'
import { type GameOptions, ROUNDS_PER_GAME } from '@game/core'
import { type Location, locations } from './locations/index.ts'

/** Different random places for one game. */
export function pickLocations({
  category,
  difficulty,
}: GameOptions): Location[] {
  const pool = locations.filter(
    (l) =>
      (!category || l.category === category) &&
      (!difficulty || l.difficulty === difficulty),
  )
  const picked: Location[] = []
  while (picked.length < ROUNDS_PER_GAME && pool.length > 0) {
    picked.push(...pool.splice(randomInt(pool.length), 1))
  }
  return picked
}

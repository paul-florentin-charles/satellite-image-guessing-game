import { CATEGORIES, DIFFICULTIES, ROUNDS_PER_GAME } from '@game/core'
import { expect, test } from 'vitest'
import { locations } from './index.ts'

test('location ids are unique and safe as file names', () => {
  const ids = locations.map((l) => l.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
})

test.each(locations)('$name has usable coordinates and width', (l) => {
  // Web Mercator, used for the images, stops near 85 degrees.
  expect(Math.abs(l.lat)).toBeLessThan(80)
  expect(Math.abs(l.lon)).toBeLessThanOrEqual(180)
  // Closer than this, the imagery (10 m per pixel) looks blurry.
  expect(l.widthKm).toBeGreaterThanOrEqual(8)
})

test.each(CATEGORIES.flatMap((c) => DIFFICULTIES.map((d) => [c, d] as const)))(
  'there are enough places for a %s game on %s',
  (category, difficulty) => {
    const matching = locations.filter(
      (l) => l.category === category && l.difficulty === difficulty,
    )
    expect(matching.length).toBeGreaterThanOrEqual(ROUNDS_PER_GAME)
  },
)

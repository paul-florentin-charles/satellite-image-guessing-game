import {
  CATEGORIES,
  DIFFICULTIES,
  nearestInShape,
  ROUNDS_PER_GAME,
  type Shape,
} from '@game/core'
import { expect, test } from 'vitest'
import { locations } from './index.ts'
import { fame, places } from './location.ts'
import { shapes } from './shapes.ts'

test('location ids are unique and safe as file names', () => {
  const ids = locations.map((l) => l.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
})

test('no place has been renumbered or removed', () => {
  // Players' histories refer to these ids. They stay in fame.json.
  const ids = new Set(locations.map((l) => l.id))
  expect(Object.keys(fame).filter((id) => !ids.has(id))).toEqual([])
})

test.each(locations)('$name has usable coordinates and width', (l) => {
  // Web Mercator, used for the images, stops near 85 degrees.
  expect(Math.abs(l.lat)).toBeLessThan(80)
  expect(Math.abs(l.lon)).toBeLessThanOrEqual(180)
  // Closer than this, the imagery (10 m per pixel) looks blurry.
  expect(l.widthKm).toBeGreaterThanOrEqual(8)
  expect(fame[l.id], 'run: npm run fame').toBeDefined()
  expect(shapes[l.id], 'run: npm run shapes').toBeDefined()
  const { distanceMeters } = nearestInShape(l, shapes[l.id] as Shape)
  expect(distanceMeters, 'its shape is elsewhere').toBeLessThan(5000)
})

test('famous places and wide images are easier', () => {
  const [first, second, third] = places('city', [
    ['city-porto-portugal', 'Porto, Portugal', 0, 0, 16],
    ['city-paris-france', 'Paris, France', 0, 0, 12],
    ['city-porto-portugal', 'Porto, Portugal', 0, 0, 100],
  ])
  expect(first).toMatchObject({ name: 'Paris, France', difficulty: 'easy' })
  expect(second).toMatchObject({ widthKm: 100, difficulty: 'medium' })
  expect(third).toMatchObject({ widthKm: 16, difficulty: 'hard' })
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

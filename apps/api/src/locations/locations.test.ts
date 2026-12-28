import {
  CATEGORIES,
  DIFFICULTIES,
  GAME_MODES,
  nearestInShape,
  ROUNDS_PER_GAME,
  type Shape,
} from '@game/core'
import { expect, test } from 'vitest'
import { locations, nameToFind, withoutCountry } from './index.ts'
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
  const [porto, paris, wide] = places('city', [
    ['city-porto-portugal', 'Porto, Portugal', 0, 0, 16],
    ['city-paris-france', 'Paris, France', 0, 0, 12],
    ['city-bordeaux-france', 'Bordeaux, France', 0, 0, 1000],
  ])
  expect(paris?.difficulty.guess).toBe('easy')
  expect(wide?.difficulty.guess).toBe('medium')
  expect(porto?.difficulty.guess).toBe('hard')
})

test('only the country is left out', () => {
  expect(withoutCountry('Nuuk, Greenland')).toBe('Nuuk')
  expect(withoutCountry('Savu Sea')).toBe('Savu Sea')
  expect(withoutCountry('Isabela, Galápagos, Ecuador')).toBe(
    'Isabela, Galápagos',
  )
  expect(withoutCountry('Mount Roraima, Venezuela, Guyana and Brazil')).toBe(
    'Mount Roraima',
  )
})

test('very hard names are clear without their country', () => {
  const bare = (l: (typeof locations)[number]) => withoutCountry(nameToFind(l))
  for (const place of locations) {
    if (place.difficulty.find !== 'very-hard') continue
    const others = locations.filter(
      (l) => bare(l) === bare(place) && nameToFind(l) !== nameToFind(place),
    )
    expect(others.map((l) => l.name)).toEqual([])
  }
})

test('the image makes no difference to finding a name', () => {
  const [small, wide] = [8, 5000].map((widthKm) =>
    places('city', [
      ['city-porto-portugal', 'Porto, Portugal', 0, 0, widthKm],
      ['city-bordeaux-france', 'Bordeaux, France', 0, 0, 100],
    ]).map((l) => l.difficulty.find),
  )
  expect(small).toEqual(wide)
})

test('large places are easier to find by name', () => {
  const levels = locations.filter((l) => l.category === 'sea')
  const order = (id: string) =>
    DIFFICULTIES.indexOf(
      levels.find((l) => l.id === id)?.difficulty.find ?? 'easy',
    )
  expect(order('sea-mediterranean-sea')).toBeLessThan(order('sea-gulf-of-suez'))
})

test.each(
  GAME_MODES.flatMap((m) =>
    CATEGORIES.flatMap((c) => DIFFICULTIES.map((d) => [c, d, m] as const)),
  ),
)(
  'there are enough places for a %s game on %s in %s mode',
  (category, difficulty, mode) => {
    const matching = locations.filter(
      (l) => l.category === category && l.difficulty[mode] === difficulty,
    )
    expect(new Set(matching.map(nameToFind)).size).toBeGreaterThanOrEqual(
      ROUNDS_PER_GAME,
    )
  },
)

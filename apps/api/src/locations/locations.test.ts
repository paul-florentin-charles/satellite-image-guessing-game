import {
  CATEGORIES,
  COUNTRY_SHOWN,
  DIFFICULTIES,
  GAME_DIFFICULTIES,
  GAME_MODES,
  nearestInShape,
  ROUNDS_PER_GAME,
  type Shape,
} from '@game/core'
import { expect, test } from 'vitest'
import { fitsLevel } from '../pick-locations.ts'
import { COUNTRIES } from './countries.ts'
import { locations, nameToFind, prompt, withoutCountry } from './index.ts'
import { fame, PLAIN_IMAGES, places } from './location.ts'
import { shapes } from './shapes.ts'

test('location ids are unique and safe as file names', () => {
  const ids = locations.map((l) => l.id)
  expect(new Set(ids).size).toBe(ids.length)
  for (const id of ids) expect(id).toMatch(/^[a-z0-9-]+$/)
})

test('the places with a plain image exist', () => {
  const ids = new Set(locations.map((l) => l.id))
  expect([...PLAIN_IMAGES].filter((id) => !ids.has(id))).toEqual([])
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
  // About as well known as each other.
  const levels = (sfaxKm: number, otherKm: number) =>
    places('city', [
      ['city-sfax-tunisia', 'Sfax', 0, 0, sfaxKm],
      ['city-aktau-kazakhstan', 'Other', 0, 0, otherKm],
      ['city-paris-france', 'Paris, France', 0, 0, 12],
    ]).map((l) => l.difficulty.guess)
  expect(levels(10, 5000)).toEqual(['hard', 'medium', 'easy'])
  expect(levels(5000, 10)).toEqual(['medium', 'hard', 'easy'])
})

test('how well known a place is limits its difficulty', () => {
  for (const { id, name, category, difficulty } of locations) {
    // All of them are well read: only their order counts.
    if (category === 'country') continue
    const readers = fame[id]?.dailyReaders ?? 0
    if (PLAIN_IMAGES.has(id)) {
      expect(['hard', 'very-hard', 'extreme'], name).toContain(difficulty.guess)
    }
    for (const mode of GAME_MODES) {
      if (mode === 'guess' && PLAIN_IMAGES.has(id)) continue
      const level = difficulty[mode]
      const order = DIFFICULTIES.indexOf(level)
      if (readers >= 700) expect(order, name).toBeLessThanOrEqual(1)
      if (readers >= 300) expect(order, name).toBeLessThanOrEqual(2)
      if (readers < 200) expect(order, name).toBeGreaterThanOrEqual(1)
      if (readers < 50) expect(order, name).toBeGreaterThanOrEqual(2)
    }
  }
})

test('only the country is left out', () => {
  expect(withoutCountry('Waterloo (1815), Belgium')).toBe('Waterloo (1815)')
  expect(withoutCountry('Nuuk, Greenland')).toBe('Nuuk')
  expect(withoutCountry('Savu Sea')).toBe('Savu Sea')
  expect(withoutCountry('Isabela, Galápagos, Ecuador')).toBe(
    'Isabela, Galápagos',
  )
  expect(withoutCountry('Mount Roraima, Venezuela, Guyana and Brazil')).toBe(
    'Mount Roraima',
  )
  expect(
    withoutCountry(
      'Dinaric Alps, Croatia, Bosnia and Herzegovina, Serbia and others',
    ),
  ).toBe('Dinaric Alps')
})

/** Nothing to add to these. */
const COUNTRY_ITSELF = [
  'Singapore',
  'Iceland',
  'Madagascar',
  'Cuba',
  'Sri Lanka',
  'Cyprus',
  'Jamaica',
  'Malta',
  'Taiwan',
  'Mauritius',
  'Barbados',
  'Rock of Gibraltar',
]

test('easy and medium names have their countries', () => {
  const names = new Set(locations.map(nameToFind))
  expect(Object.keys(COUNTRIES).filter((name) => !names.has(name))).toEqual([])
  const without = locations.filter(
    (l) => l.category !== 'country' && !prompt(l, 'medium').includes(','),
  )
  expect(without.map(nameToFind).sort()).toEqual([...COUNTRY_ITSELF].sort())
  // Not twice.
  for (const name of Object.keys(COUNTRIES)) expect(name).not.toContain(',')
})

test('hard and very hard names are clear without their country', () => {
  const bare = (l: (typeof locations)[number]) => withoutCountry(nameToFind(l))
  for (const place of locations) {
    if (COUNTRY_SHOWN[place.difficulty.find]) continue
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
    CATEGORIES.flatMap((c) => GAME_DIFFICULTIES.map((d) => [c, d, m] as const)),
  ),
)(
  'there are enough places for a %s game on %s in %s mode',
  (category, difficulty, mode) => {
    const matching = locations.filter(
      (l) => l.category === category && fitsLevel(l, mode, difficulty),
    )
    expect(new Set(matching.map(nameToFind)).size).toBeGreaterThanOrEqual(
      ROUNDS_PER_GAME,
    )
  },
)

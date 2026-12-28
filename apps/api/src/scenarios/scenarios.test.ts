import { nearestInShape } from '@game/core'
import { expect, test } from 'vitest'
import { findLocation } from '../locations/index.ts'
import { findScenario, scenarioSummaries } from './index.ts'

const scenarios = scenarioSummaries.flatMap(({ id }) => findScenario(id) ?? [])
const stops = scenarios.flatMap((s) =>
  s.stops.map((stop) => ({ ...stop, view: s.view })),
)

test('ids are unique, also among the places of the game', () => {
  const ids = stops.map((s) => s.id)
  expect(new Set(ids).size).toBe(ids.length)
  expect(ids.filter((id) => findLocation(id))).toEqual([])
})

test.each(stops)('$id can be found', ({ view, ...stop }) => {
  const [west, south, east, north] = view
  expect(nearestInShape(stop, stop.shape).distanceMeters).toBe(0)
  for (const [lon, lat] of [[stop.lon, stop.lat] as const, ...stop.route]) {
    expect(lon).toBeGreaterThan(west)
    expect(lon).toBeLessThan(east)
    expect(lat).toBeGreaterThan(south)
    expect(lat).toBeLessThan(north)
  }
  // The clues must not give the answer away.
  const name = stop.name.replace(/,.*/, '')
  if (name !== stop.title) {
    expect([...stop.story, stop.quest, stop.hint].join()).not.toContain(name)
  }
})

import { LANGUAGES, nearestInShape } from '@game/core'
import { expect, test } from 'vitest'
import { findLocation } from '../locations/index.ts'
import { findScenario, scenarioStops, scenarioSummaries } from './index.ts'

const ids = scenarioSummaries('en').map((s) => s.id)

test('ids are unique, also among the places of the game', () => {
  const stopIds = scenarioStops.map((s) => s.id)
  expect(new Set(stopIds).size).toBe(stopIds.length)
  expect(stopIds.filter((id) => findLocation(id))).toEqual([])
})

const versions = ids.flatMap((id) => LANGUAGES.map((l) => [id, l] as const))

test.each(versions)('%s can be followed in %s', (id, language) => {
  const scenario = findScenario(id, language)
  const english = findScenario(id, 'en')
  if (!scenario || !english) throw new Error('missing')
  const [west, south, east, north] = scenario.view
  expect(scenario.stops).toHaveLength(english.stops.length)

  scenario.stops.forEach((stop, i) => {
    const original = english.stops[i]
    expect(stop.story).toHaveLength(original?.story.length ?? 0)
    expect(stop.outcome).toHaveLength(original?.outcome.length ?? 0)
    expect(stop.quest.split('**'), stop.id).toHaveLength(3)
    expect(stop.sources.length, stop.id).toBeGreaterThan(1)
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
      const clues = [...stop.story, stop.quest, stop.hint].join()
      expect(clues).not.toContain(name)
    }
  })
})

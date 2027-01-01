import { existsSync } from 'node:fs'
import { LANGUAGES, type Language, nearestInShape, PERIODS } from '@game/core'
import { expect, test } from 'vitest'
import { findLocation } from '../locations/index.ts'
import { findScenario, scenarioStops, scenarioSummaries } from './index.ts'
import { sunshine } from './sunshine.ts'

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
  expect(scenario.travellers?.length).toBe(english.travellers?.length)

  // Each note once, in the order of reading.
  const read = [
    ...scenario.intro,
    ...scenario.stops.flatMap((s) => [
      ...s.story,
      s.quest,
      ...s.outcome,
      s.place,
    ]),
    ...scenario.ending,
  ].join()
  const marks = [...read.matchAll(/\[\^(\d+)\]/g)].map((m) => Number(m[1]))
  expect(marks).toEqual(scenario.notes.map((_, i) => i + 1))

  scenario.stops.forEach((stop, i) => {
    const original = english.stops[i]
    expect(stop.story).toHaveLength(original?.story.length ?? 0)
    expect(stop.outcome).toHaveLength(original?.outcome.length ?? 0)
    expect(stop.quest.split('**'), stop.id).toHaveLength(3)
    expect(stop.sources.length, stop.id).toBeGreaterThan(1)
    const labels = stop.sources.map((source) => source.label)
    expect(new Set(labels).size, stop.id).toBe(labels.length)
    for (const source of stop.sources) {
      expect([language, 'en']).toContain(source.language)
    }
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
      for (const [, number] of clues.matchAll(/\[\^(\d+)\]/g)) {
        expect(scenario.notes[Number(number) - 1]?.text).not.toContain(name)
      }
    }
  })
})

test('each traveller to Vinland has a route of their own', () => {
  const stops = findScenario('vinland', 'en')?.stops ?? []
  const starts = stops.filter((stop) => stop.route.length === 0)
  expect(starts.map((stop) => stop.title)).toEqual([
    'Jæren',
    'Eyrar',
    'Hvalsey',
  ])
  // Leif sets out from his father's farm, not from where Bjarni arrived.
  const home = stops.find((stop) => stop.title === 'Brattahlíð')
  const leif = stops.find((stop) => stop.traveller === 2)
  expect(leif?.route[0]).toEqual([home?.lon, home?.lat])
})

test('each voyage of Cartier begins in Saint-Malo', () => {
  const stops = findScenario('cartier', 'en')?.stops ?? []
  const home = stops[0]
  for (const traveller of [1, 2]) {
    const first = stops.find((stop) => stop.traveller === traveller)
    expect(first?.route[0]).toEqual([home?.lon, home?.lat])
  }
})

test('three voyages of Columbus begin in ports of Spain, the last in Cádiz', () => {
  const stops = findScenario('columbus', 'en')?.stops ?? []
  const starts = stops.filter((stop) => stop.route.length === 0)
  expect(starts.map((stop) => stop.title)).toEqual([
    'Palos',
    'Cádiz',
    'Sanlúcar',
    'Valladolid',
  ])
  const cadiz = stops.find((stop) => stop.id === 'columbus-cadiz')
  const last = stops.find((stop) => stop.traveller === 3)
  expect(last?.route[0]).toEqual([cadiz?.lon, cadiz?.lat])
})

test('the last fight of Blackbeard is where he was already, without a line', () => {
  const stops = findScenario('teach', 'en')?.stops ?? []
  const starts = stops.filter((stop) => stop.route.length === 0)
  expect(starts.map((stop) => stop.title)).toEqual([
    'Port Royal',
    'The last fight',
  ])
  const home = stops.find((stop) => stop.id === 'teach-hampton')
  expect(home?.route[0]).toEqual([starts[1]?.lon, starts[1]?.lat])
})

test('two trips of Marco Polo begin in Khanbaliq', () => {
  const stops = findScenario('polo', 'en')?.stops ?? []
  const court = stops.find((stop) => stop.id === 'polo-khanbaliq')
  for (const traveller of [2, 3]) {
    const first = stops.find((stop) => stop.traveller === traveller)
    expect(first?.route[0]).toEqual([court?.lon, court?.lat])
  }
})

// Not through the list, from which it may be hidden.
test('each city of the tour has the color of its country', () => {
  const countries = Object.values(sunshine.stops).map(
    (stop) => sunshine.texts.en.travellers?.[stop.traveller ?? -1],
  )
  expect(countries).toEqual([
    ...Array(7).fill('United States'),
    'Canada',
    'United States',
    'England',
  ])
  // One journey all the same: each city follows from the one before.
  expect(Object.values(sunshine.stops).some((stop) => 'from' in stop)).toBe(
    false,
  )
})

test('the list goes from the oldest story to the latest, by period', () => {
  const periods = scenarioSummaries('en').map((s) => PERIODS.indexOf(s.period))
  expect(periods).toEqual(periods.toSorted((a, b) => a - b))
  expect(ids[0]).toBe('odyssey')
})

test('links to the article about a picture, in English if need be', () => {
  const linked = (id: string) =>
    scenarioSummaries('it').find((s) => s.id === id)?.painting
  expect(linked('alexander')).toEqual({
    article: 'Battaglia di Isso (mosaico)',
    articleLanguage: 'it',
  })
  expect(linked('vinland')).toMatchObject({ articleLanguage: 'en' })
  expect(linked('cartier')).toEqual({
    url: expect.stringMatching(/^https:\/\/commons\.wikimedia\.org\/wiki\//),
  })
})

test('links to the article about the story itself', () => {
  for (const { id, article, painting } of scenarioSummaries('en')) {
    expect(article, id).not.toBe('')
    expect(painting, id).not.toMatchObject({ article })
  }
  expect(scenarioSummaries('fr').find((s) => s.id === 'mozart')).toMatchObject({
    article: 'Tournée européenne de la famille Mozart',
    articleLanguage: 'fr',
  })
})

test('each scenario has a painting and music for the list', () => {
  const folder = new URL('../../../web/public/', import.meta.url)
  for (const id of ids) {
    for (const file of [`scenarios/${id}.webp`, `sounds/${id}-intro.mp3`]) {
      expect(existsSync(new URL(file, folder)), file).toBe(true)
    }
  }
})

test('each stop has a picture, with its page', () => {
  const folder = new URL('../../../web/public/scenarios/', import.meta.url)
  for (const id of ids) {
    for (const { id: stop, picture } of findScenario(id, 'en')?.stops ?? []) {
      expect(existsSync(new URL(`${stop}.webp`, folder)), stop).toBe(true)
      expect(picture.credit, stop).not.toBe('')
      expect(picture.url).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\//)
    }
  }
})

test('a scenario with sounds has one for each of its parts', () => {
  const folder = new URL('../../../web/public/sounds/', import.meta.url)
  for (const id of ids) {
    const scenario = findScenario(id, 'en')
    if (!scenario?.hasSounds) continue
    const stops = scenario.stops.map((stop) => stop.id)
    for (const name of [`${id}-intro`, ...stops, `${id}-ending`]) {
      expect(existsSync(new URL(`${name}.mp3`, folder)), name).toBe(true)
    }
  }
})

test('music with a name has one for each part', () => {
  for (const [id, language] of versions) {
    const scenario = findScenario(id, language)
    if (!scenario?.music) continue
    const parts = [
      `${id}-intro`,
      ...scenario.stops.map((stop) => stop.id),
      `${id}-ending`,
    ]
    expect(Object.keys(scenario.music).sort()).toEqual(parts.sort())
  }
})

test('sources are in the language of the player, or else in English', () => {
  const pages = (language: Language) => {
    const [troy, ismaros] = findScenario('odyssey', language)?.stops ?? []
    return [troy?.sources[0]?.url, ismaros?.sources.at(-1)?.url]
  }
  expect(pages('es')).toEqual([
    'https://es.wikisource.org/wiki/La_Odisea_(Luis_Segal%C3%A1_y_Estalella)/Canto_VIII',
    'https://es.wikipedia.org/wiki/Mar%C3%B3n_(mitolog%C3%ADa)',
  ])
  expect(pages('ca')).toEqual([
    'https://en.wikisource.org/wiki/The_Odyssey_(Butler)/Book_VIII',
    'https://ca.wikipedia.org/wiki/Mar%C3%B3',
  ])
})

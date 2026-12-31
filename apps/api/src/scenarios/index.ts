import { readFileSync } from 'node:fs'
import type {
  Coordinates,
  Language,
  Picture,
  Scenario,
  ScenarioStop,
  ScenarioSummary,
  Shape,
} from '@game/core'
import { shapes } from '../locations/shapes.ts'
import { alexander } from './alexander.ts'
import { cartier } from './cartier.ts'
import { mozart } from './mozart.ts'
import { withNotes } from './notes.ts'
import { odyssey } from './odyssey.ts'
import { polo } from './polo.ts'
import { type ScenarioData, type StopData, stopId } from './scenario.ts'
import { sourcesIn } from './sources.ts'
import { vinland } from './vinland.ts'

/** Written by: npm run scenario-shapes */
const outlines: Record<string, Shape | undefined> = JSON.parse(
  readFileSync(new URL('./shapes.json', import.meta.url), 'utf8'),
)

/** By the id of the stop. The files are in the public folder of the web app. */
const pictures: Record<string, Picture | undefined> = JSON.parse(
  readFileSync(new URL('./pictures.json', import.meta.url), 'utf8'),
)

const scenarios: ScenarioData[] = [
  odyssey,
  alexander,
  vinland,
  polo,
  cartier,
  mozart,
]

export interface PicturedStop extends Coordinates {
  id: string
  widthKm: number
}

/** Of all scenarios, for their images. */
export const scenarioStops: PicturedStop[] = scenarios.flatMap((scenario) =>
  Object.entries(scenario.stops).map(([key, stop]) => ({
    id: stopId(scenario.id, key),
    lat: stop.lat,
    lon: stop.lon,
    widthKm: stop.widthKm,
  })),
)

/** To look up their outlines. */
export const scenarioIslands = scenarios.flatMap((scenario) =>
  Object.entries(scenario.stops).flatMap(([key, stop]) =>
    'island' in stop
      ? [{ id: stopId(scenario.id, key), island: stop.island }]
      : [],
  ),
)

const stopIds = new Set(scenarioStops.map((stop) => stop.id))

export const isStop = (id: string) => stopIds.has(id)

function shapeOf(id: string, stop: StopData): Shape {
  if ('radiusKm' in stop) {
    const lines: [number, number][][] = [[[stop.lon, stop.lat]]]
    return { type: 'line', lines, marginKm: stop.radiusKm }
  }
  const shape = 'shapeOf' in stop ? shapes[stop.shapeOf] : outlines[id]
  if (!shape) throw new Error(`${id} has no outline`)
  return shape
}

function pictureOf(id: string): Picture {
  const picture = pictures[id]
  if (!picture) throw new Error(`${id} has no picture`)
  return picture
}

/** With the point where it starts. */
function routeTo(scenario: ScenarioData, key: string): ScenarioStop['route'] {
  const keys = Object.keys(scenario.stops)
  const stop = scenario.stops[key]
  const from =
    stop?.from === undefined ? keys[keys.indexOf(key) - 1] : stop.from
  const start = from && scenario.stops[from]
  return stop && start ? [[start.lon, start.lat], ...stop.route] : []
}

function describe(scenario: ScenarioData, language: Language): Scenario {
  const { id } = scenario
  const texts = scenario.texts[language]
  const { title, travellers } = texts
  const { intro, ending, stops, notes } = withNotes(
    texts,
    scenario.notes,
    language,
  )
  return {
    id,
    title,
    intro,
    introSources: sourcesIn(scenario.introSources, language),
    ending,
    endingSources: sourcesIn(scenario.endingSources, language),
    view: scenario.view,
    foundKm: scenario.foundKm,
    ...(scenario.hasSounds && { hasSounds: true }),
    ...(scenario.music && {
      music: Object.fromEntries(
        Object.entries(scenario.music).map(([key, piece]) => [
          stopId(id, key),
          piece[language],
        ]),
      ),
    }),
    ...(travellers && { travellers }),
    notes,
    stops: Object.entries(scenario.stops).flatMap(([key, stop]) => {
      const texts = stops[key]
      if (!texts) return []
      const { lat, lon, widthKm, articles, traveller } = stop
      const article = articles[language]
      const placed: ScenarioStop = {
        ...texts,
        id: stopId(id, key),
        lat,
        lon,
        widthKm,
        shape: shapeOf(stopId(id, key), stop),
        article: article ?? articles.en,
        articleLanguage: article ? language : 'en',
        sources: sourcesIn(stop.sources, language),
        picture: pictureOf(stopId(id, key)),
        ...(traveller !== undefined && { traveller }),
        route: routeTo(scenario, key),
      }
      return [placed]
    }),
  }
}

/** They never change, so each is put together once. */
const described = new Map<string, Scenario>()

export function findScenario(
  id: string,
  language: Language,
): Scenario | undefined {
  const scenario = scenarios.find((s) => s.id === id)
  if (!scenario) return
  const key = `${id}/${language}`
  const found = described.get(key) ?? describe(scenario, language)
  described.set(key, found)
  return found
}

export const scenarioSummaries = (language: Language): ScenarioSummary[] =>
  scenarios.map(({ id, stops, texts }) => ({
    id,
    title: texts[language].title,
    ...(texts[language].dates && { dates: texts[language].dates }),
    summary: texts[language].summary,
    stopCount: Object.keys(stops).length,
  }))

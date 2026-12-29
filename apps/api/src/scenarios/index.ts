import type {
  Coordinates,
  Language,
  Scenario,
  ScenarioStop,
  ScenarioSummary,
  Shape,
} from '@game/core'
import { alexander } from './alexander.ts'
import { odyssey } from './odyssey.ts'
import { type ScenarioData, type StopData, stopId } from './scenario.ts'
import shapesData from './shapes.json' with { type: 'json' }
import { sourcesIn } from './sources.ts'
import { vinland } from './vinland.ts'

/** Written by: npm run scenario-shapes */
const outlines = shapesData as unknown as Record<string, Shape | undefined>

const scenarios: ScenarioData[] = [odyssey, alexander, vinland]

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
  const shape = outlines[id]
  if (!shape) throw new Error(`${id} has no outline`)
  return shape
}

export function findScenario(
  id: string,
  language: Language,
): Scenario | undefined {
  const scenario = scenarios.find((s) => s.id === id)
  if (!scenario) return
  const { title, intro, ending, stops } = scenario.texts[language]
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
    stops: Object.entries(scenario.stops).flatMap(([key, stop]) => {
      const texts = stops[key]
      if (!texts) return []
      const { lat, lon, widthKm, articles, route } = stop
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
        route,
      }
      return [placed]
    }),
  }
}

export const scenarioSummaries = (language: Language): ScenarioSummary[] =>
  scenarios.map(({ id, stops, texts }) => ({
    id,
    title: texts[language].title,
    summary: texts[language].summary,
    stopCount: Object.keys(stops).length,
  }))

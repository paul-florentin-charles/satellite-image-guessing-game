import { readFileSync } from 'node:fs'
import type {
  Coordinates,
  Language,
  Period,
  Picture,
  Scenario,
  ScenarioStop,
  ScenarioSummary,
  Shape,
} from '@game/core'
import { shapes } from '../locations/shapes.ts'
import { alexander } from './alexander.ts'
import { cartier } from './cartier.ts'
import { columbus } from './columbus.ts'
import { mozart } from './mozart.ts'
import { withNotes } from './notes.ts'
import { odyssey } from './odyssey.ts'
import { polo } from './polo.ts'
import { type ScenarioData, type StopData, stopId } from './scenario.ts'
import { sourcesIn } from './sources.ts'
import { sunshine } from './sunshine.ts'
import { teach } from './teach.ts'
import { vinland } from './vinland.ts'

/** Written by: npm run scenario-shapes */
const outlines: Record<string, Shape | undefined> = JSON.parse(
  readFileSync(new URL('./shapes.json', import.meta.url), 'utf8'),
)

/** By the id of the stop. The files are in the public folder of the web app. */
const pictures: Record<string, Picture | undefined> = JSON.parse(
  readFileSync(new URL('./pictures.json', import.meta.url), 'utf8'),
)

/** The oldest story first. */
const scenarios: ScenarioData[] = [
  odyssey,
  alexander,
  vinland,
  polo,
  columbus,
  cartier,
  teach,
  mozart,
  sunshine,
].sort((a, b) => a.year - b.year)

/** Hidden ones keep their images, outlines and tests. */
const shown = scenarios.filter((s) => !s.hidden)

/** As historians usually divide the history of Europe. */
function periodOf(year: number): Period {
  if (year < 476) return 'antiquity'
  if (year < 1492) return 'middle-ages'
  return year < 1789 ? 'early-modern' : 'modern'
}

/** In this language, or else in English. */
const articleFor = (
  articles: { en: string } & Partial<Record<Language, string>>,
  language: Language,
) => ({
  article: articles[language] ?? articles.en,
  articleLanguage: articles[language] ? language : ('en' as const),
})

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
    ...(scenario.songs && {
      songs: Object.fromEntries(
        Object.entries(scenario.songs).map(([key, song]) => [
          stopId(id, key),
          song,
        ]),
      ),
    }),
    ...(travellers && { travellers }),
    notes,
    stops: Object.entries(scenario.stops).flatMap(([key, stop]) => {
      const texts = stops[key]
      if (!texts) return []
      const { lat, lon, widthKm, articles, traveller } = stop
      const placed: ScenarioStop = {
        ...texts,
        id: stopId(id, key),
        lat,
        lon,
        widthKm,
        shape: shapeOf(stopId(id, key), stop),
        ...articleFor(articles, language),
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
  const scenario = shown.find((s) => s.id === id)
  if (!scenario) return
  const key = `${id}/${language}`
  const found = described.get(key) ?? describe(scenario, language)
  described.set(key, found)
  return found
}

export const scenarioSummaries = (language: Language): ScenarioSummary[] =>
  shown.map(({ id, year, article, painting, stops, texts }) => ({
    id,
    period: periodOf(year),
    ...articleFor(article, language),
    painting:
      typeof painting === 'string'
        ? { url: painting }
        : articleFor(painting, language),
    title: texts[language].title,
    ...(texts[language].dates && { dates: texts[language].dates }),
    summary: texts[language].summary,
    stopCount: Object.keys(stops).length,
  }))

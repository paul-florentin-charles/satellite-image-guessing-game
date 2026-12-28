import type { Scenario, ScenarioSummary, Shape } from '@game/core'
import { odyssey } from './odyssey.ts'
import type { ScenarioText } from './scenario.ts'
import shapesData from './shapes.json' with { type: 'json' }

/** Written by: npm run scenario-shapes */
const outlines = shapesData as unknown as Record<string, Shape | undefined>

export const scenarioTexts: ScenarioText[] = [odyssey]

const withShapes = ({
  summary: _,
  stops,
  ...scenario
}: ScenarioText): Scenario => ({
  ...scenario,
  stops: stops.map((text) => {
    if ('radiusKm' in text) {
      const { radiusKm: marginKm, ...stop } = text
      const lines: [number, number][][] = [[[stop.lon, stop.lat]]]
      return { ...stop, shape: { type: 'line', lines, marginKm } }
    }
    const { island: __, ...stop } = text
    const shape = outlines[stop.id]
    if (!shape) throw new Error(`${stop.id} has no outline`)
    return { ...stop, shape }
  }),
})

const scenarios = new Map(scenarioTexts.map((s) => [s.id, withShapes(s)]))

export const findScenario = (id: string) => scenarios.get(id)

export const scenarioSummaries: ScenarioSummary[] = scenarioTexts.map(
  ({ id, title, summary, stops }) => ({
    id,
    title,
    summary,
    stopCount: stops.length,
  }),
)

const stops = new Map(
  scenarioTexts.flatMap((s) => s.stops).map((stop) => [stop.id, stop]),
)

/** For its image. */
export const findStop = (id: string) => stops.get(id)

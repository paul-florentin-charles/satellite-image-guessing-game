import type { Scenario, ScenarioStop } from '@game/core'

/** Its shape is a disc, or the outline of its island in shapes.json. */
type StopText = Omit<ScenarioStop, 'shape'> &
  ({ radiusKm: number } | { island: true })

export interface ScenarioText extends Omit<Scenario, 'stops'> {
  summary: string
  stops: StopText[]
}

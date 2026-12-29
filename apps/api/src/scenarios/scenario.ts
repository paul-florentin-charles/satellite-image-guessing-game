import type { Coordinates, Language, Scenario, ScenarioStop } from '@game/core'
import type { SourceData } from './sources.ts'

/** What does not depend on the language. */
export type StopData = Coordinates & {
  widthKm: number
  /** Titles of its Wikipedia articles, where there is one. */
  articles: { en: string } & Partial<Record<Language, string>>
  sources: SourceData[]
  /** Only for the first stop, there is none. */
  route: ScenarioStop['route']
} & (
    | { radiusKm: number }
    /**
     * Its outline is in shapes.json. Type and number in OpenStreetMap, such
     * as R957835 for a relation.
     */
    | { island: string }
  )

export type StopTexts = Pick<
  ScenarioStop,
  | 'name'
  | 'title'
  | 'source'
  | 'summary'
  | 'story'
  | 'quest'
  | 'hint'
  | 'outcome'
  | 'place'
>

export interface ScenarioTexts<Stop extends string = string> {
  title: string
  /** For the player to choose from. */
  summary: string
  intro: string[]
  ending: string[]
  stops: Record<Stop, StopTexts>
}

export interface ScenarioData<Stop extends string = string> {
  id: string
  view: Scenario['view']
  foundKm: Scenario['foundKm']
  /** Leave out if none. They are made by tools/scenario-sounds. */
  hasSounds?: true
  introSources: SourceData[]
  endingSources: SourceData[]
  /** In order. */
  stops: Record<Stop, StopData>
  texts: Record<Language, ScenarioTexts<Stop>>
}

/** Of its image and outline. */
export const stopId = (scenarioId: string, stop: string) =>
  `${scenarioId}-${stop}`

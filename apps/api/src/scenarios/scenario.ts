import type { Coordinates, Language, Scenario, ScenarioStop } from '@game/core'
import type { SourceData } from './sources.ts'

type Articles = { en: string } & Partial<Record<Language, string>>

/** What does not depend on the language. */
export type StopData = Coordinates & {
  widthKm: number
  /** Titles of its Wikipedia articles, where there is one. */
  articles: Articles
  sources: SourceData[]
  /** Around the land since the stop before. */
  route: ScenarioStop['route']
  /**
   * The stop where the way there starts, if not the one before. Null if there
   * is no way there, because a journey begins.
   */
  from?: string | null
  /** Index in the travellers of the texts. */
  traveller?: number
} & (
    | { radiusKm: number }
    /**
     * Its outline is in shapes.json. Type and number in OpenStreetMap, such
     * as R957835 for a relation.
     */
    | { island: string }
    /** Its outline is that of this place of the game. */
    | { shapeOf: string }
  )

type StopTexts = Pick<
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

/** Someone or something the player may not know. */
export interface NoteData {
  articles: Articles
  texts: Record<
    Language,
    {
      /** As in the story: the note is put behind it, the first time. */
      term: string
      text: string
      /** If the term alone does not say what the note is about. */
      title?: string
    }
  >
}

export interface ScenarioTexts<Stop extends string = string> {
  title: string
  /** When it happened, perhaps roughly. Left out for a legend. */
  dates?: string
  /** For the player to choose from. */
  summary: string
  intro: string[]
  ending: string[]
  /** If several people made journeys of their own. */
  travellers?: string[]
  stops: Record<Stop, StopTexts>
}

export interface ScenarioData<Stop extends string = string> {
  id: string
  /** When it begins, negative before Christ. A legend: when it is set. */
  year: number
  /** Kept, but shown to nobody: not in the list, and its address leads nowhere. */
  hidden?: true
  /** Wikipedia's about the story as a whole. */
  article: Articles
  /**
   * About its picture in the list: Wikipedia articles, or the address of its
   * page on Wikimedia Commons if it has none of its own.
   */
  painting: Articles | string
  view: Scenario['view']
  foundKm: Scenario['foundKm']
  /** Leave out if none. They are made by tools/scenario-sounds. */
  hasSounds?: true
  /** What the music is, to name it while it plays. */
  music?: Record<Stop | 'intro' | 'ending', Record<Language, string>>
  /**
   * Tracks on Spotify that its own player plays instead, for music that is not
   * ours to copy. Our sounds stay for when it cannot.
   */
  songs?: Record<Stop | 'intro' | 'ending', string>
  introSources: SourceData[]
  endingSources: SourceData[]
  notes: NoteData[]
  /** In order. */
  stops: Record<Stop, StopData>
  texts: Record<Language, ScenarioTexts<Stop>>
}

/** Of its image and outline. */
export const stopId = (scenarioId: string, stop: string) =>
  `${scenarioId}-${stop}`

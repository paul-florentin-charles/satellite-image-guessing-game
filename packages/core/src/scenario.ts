import type { Coordinates } from './geo.ts'
import type { Language } from './language.ts'
import type { Position, Shape } from './shape.ts'

/** Of history, in order. */
export const PERIODS = [
  'antiquity',
  'middle-ages',
  'early-modern',
  'modern',
] as const

export type Period = (typeof PERIODS)[number]

/** For the player to choose from, the oldest first. */
export interface ScenarioSummary {
  id: string
  period: Period
  /** Title of Wikipedia's about the story. */
  article: string
  articleLanguage: Language
  /** Where to read about the picture in the list. */
  painting: Pick<Note, 'article' | 'articleLanguage'> | { url: string }
  title: string
  /** When it happened, perhaps roughly. Left out for a legend. */
  dates?: string
  summary: string
  stopCount: number
}

/** Where a part of the story can be read. */
export interface Source {
  label: string
  url: string
  /** Of the page: English if there is none in the player's language. */
  language: Language
}

/** A work of art in the public domain. */
export interface Picture {
  credit: string
  url: string
}

/** Who, where or what something in the story is. */
export interface Note {
  title: string
  /** A sentence or two. */
  text: string
  /** Title of its Wikipedia article. */
  article: string
  /** The player's, or English when there is no article in it. */
  articleLanguage: Language
}

/** One place of the story, which the player has to find. */
export interface ScenarioStop extends Coordinates {
  id: string
  /** As it is called today. */
  name: string
  /** Title of its Wikipedia article. */
  article: string
  /** The player's, or English when there is no article in it. */
  articleLanguage: Language
  /** Ground width of its image. */
  widthKm: number
  shape: Shape
  /** As it is called in the story. */
  title: string
  /** The part of the book, for instance. */
  source: string
  /** What happened there, in a sentence, to look back at it. */
  summary: string
  /** What leads there, in paragraphs. */
  story: string[]
  /** What to find, with a first clue. */
  quest: string
  /** After a miss. */
  hint: string
  /** What happened there, once found. */
  outcome: string[]
  /** Why it is thought to be there, and how sure that is. */
  place: string
  /** Of the story and of its place. */
  sources: Source[]
  /** Shown behind the text: who made it, and its page. */
  picture: Picture
  /** Index in the travellers of the scenario, if it has any. */
  traveller?: number
  /**
   * The way there, around the land in between, with the point it starts from.
   * Empty where a journey begins.
   */
  route: Position[]
}

/** A story told from place to place. It has no secrets and gives no points. */
export interface Scenario {
  id: string
  title: string
  intro: string[]
  introSources: Source[]
  ending: string[]
  endingSources: Source[]
  /** The part of the world where it happens. */
  view: [west: number, south: number, east: number, north: number]
  /**
   * Close enough to go on with the story: many places are vague, and it is
   * harder to aim on a map that shows more.
   */
  foundKm: number
  /** One for each stop, one for the intro and one for the ending. */
  hasSounds?: true
  /** Names of the pieces of music, by the name of the sound. */
  music?: Record<string, string>
  /** Tracks on Spotify that play instead, by the name of the sound. */
  songs?: Record<string, string>
  /** By name, if several made journeys of their own. */
  travellers?: string[]
  /**
   * Numbered from 1 in the texts, as "[^1]" behind what they are about, where
   * it is mentioned first.
   */
  notes: Note[]
  stops: ScenarioStop[]
}

/** Then the place is shown. */
export const ATTEMPTS_PER_STOP = 2

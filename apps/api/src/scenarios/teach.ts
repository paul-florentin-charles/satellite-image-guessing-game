import type { ScenarioData } from './scenario.ts'
import {
  duffus,
  governors,
  herriot,
  pyrates,
  smithsonian,
  teachDocuments,
  teachLife,
  wikipedia,
  wreckHistory,
} from './sources.ts'
import { ca } from './teach/ca.ts'
import { en } from './teach/en.ts'
import { es } from './teach/es.ts'
import { fr } from './teach/fr.ts'
import { it } from './teach/it.ts'
import { music } from './teach/music.ts'
import { notes } from './teach/notes.ts'
import { stops, type TeachStop } from './teach/stops.ts'

/** Told after witnesses. What only the book of 1724 says is told as such. */
export const teach: ScenarioData<TeachStop> = {
  id: 'teach',
  year: 1716,
  article: {
    en: 'Blackbeard',
    fr: 'Barbe Noire',
    es: 'Barbanegra',
    ca: 'Barbanegra',
    it: 'Barbanera',
  },
  painting: 'https://commons.wikimedia.org/wiki/File:Capture-of-Blackbeard.jpg',
  view: [-89.5, 12, -58.5, 39.6],
  foundKm: 50,
  hasSounds: true,
  music,
  introSources: [
    pyrates,
    teachDocuments,
    governors('no. 298, 551, 556, 800'),
    herriot,
    teachLife,
  ],
  endingSources: [
    wreckHistory,
    duffus(1),
    smithsonian,
    wikipedia({
      en: "Queen Anne's Revenge",
      fr: "Queen Anne's Revenge",
      es: 'Venganza de la Reina Ana',
      it: "Queen Anne's Revenge",
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

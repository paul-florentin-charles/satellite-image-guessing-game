import { ca } from './mozart/ca.ts'
import { en } from './mozart/en.ts'
import { es } from './mozart/es.ts'
import { fr } from './mozart/fr.ts'
import { it } from './mozart/it.ts'
import { music } from './mozart/music.ts'
import { notes } from './mozart/notes.ts'
import { type MozartStop, stops } from './mozart/stops.ts'
import type { ScenarioData } from './scenario.ts'
import { english, jahn, mozartTour, wikipedia } from './sources.ts'

/** Told after the letters of the father and the memories of the sister. */
export const mozart: ScenarioData<MozartStop> = {
  id: 'mozart',
  year: 1763,
  painting: {
    en: 'Portraits of Mozart',
  },
  view: [-3, 44.6, 15.5, 53.4],
  // The map shows less than that of the Odyssey, and the towns are close.
  foundKm: 40,
  hasSounds: true,
  music,
  introSources: [
    jahn('19–24'),
    mozartTour,
    wikipedia({
      en: 'Nannerl Notenbuch',
      fr: 'Nannerl Notenbuch',
      es: 'Nannerl Notenbuch',
      ca: 'Nannerl Notenbuch',
    }),
  ],
  endingSources: [
    mozartTour,
    wikipedia({
      en: 'Maria Anna Mozart',
      fr: 'Maria Anna Mozart',
      es: 'Maria Anna Mozart',
      ca: 'Maria Anna Mozart',
      it: 'Maria Anna Mozart',
    }),
    english(
      'finebooks',
      'https://www.finebooksmagazine.com/news/mozarts-letters-and-early-composition-manuscripts-go-show',
    ),
    wikipedia({
      en: 'Wolfgang Amadeus Mozart',
      fr: 'Wolfgang Amadeus Mozart',
      es: 'Wolfgang Amadeus Mozart',
      ca: 'Wolfgang Amadeus Mozart',
      it: 'Wolfgang Amadeus Mozart',
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

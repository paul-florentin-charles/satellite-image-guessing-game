import { ca } from './odyssey/ca.ts'
import { en } from './odyssey/en.ts'
import { es } from './odyssey/es.ts'
import { fr } from './odyssey/fr.ts'
import { it } from './odyssey/it.ts'
import { notes } from './odyssey/notes.ts'
import { type OdysseyStop, stops } from './odyssey/stops.ts'
import type { ScenarioData } from './scenario.ts'
import { odysseyGeography, strabo, wikipedia } from './sources.ts'

/** Told after Homer. */
export const odyssey: ScenarioData<OdysseyStop> = {
  id: 'odyssey',
  year: -1200,
  article: {
    en: 'Odyssey',
    fr: 'Odyssée',
    es: 'Odisea',
    ca: 'Odissea',
    it: 'Odissea',
  },
  painting: {
    en: 'Ulysses and the Sirens (Waterhouse)',
    fr: 'Ulysse et les Sirènes (Waterhouse)',
    es: 'Ulises y las sirenas (cuadro de John William Waterhouse)',
    ca: 'Ulisses i les sirenes (Waterhouse)',
  },
  view: [6, 32.5, 28, 43],
  foundKm: 50,
  hasSounds: true,
  introSources: [
    wikipedia({
      en: 'Odyssey',
      fr: 'Odyssée',
      es: 'Odisea',
      ca: 'Odissea',
      it: 'Odissea',
    }),
    odysseyGeography,
  ],
  endingSources: [strabo('1.2.15', '1B1')],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

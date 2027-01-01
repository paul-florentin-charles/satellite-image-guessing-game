import { ca } from './alexander/ca.ts'
import { en } from './alexander/en.ts'
import { es } from './alexander/es.ts'
import { fr } from './alexander/fr.ts'
import { it } from './alexander/it.ts'
import { notes } from './alexander/notes.ts'
import { type AlexanderStop, stops } from './alexander/stops.ts'
import type { ScenarioData } from './scenario.ts'
import { arrian, plutarch, wikipedia } from './sources.ts'

/** Told after Arrian and Plutarch. */
export const alexander: ScenarioData<AlexanderStop> = {
  id: 'alexander',
  year: -356,
  article: {
    en: 'Alexander the Great',
    fr: 'Alexandre le Grand',
    es: 'Alejandro Magno',
    ca: 'Alexandre el Gran',
    it: 'Alessandro Magno',
  },
  painting: {
    en: 'Alexander Mosaic',
    fr: "Mosaïque d'Alexandre",
    es: 'Mosaico de Issos',
    ca: "Mosaic d'Alexandre",
    it: 'Battaglia di Isso (mosaico)',
  },
  view: [19, 21.5, 79, 46],
  // The map shows three times as much as that of the Odyssey.
  foundKm: 80,
  hasSounds: true,
  introSources: [
    wikipedia({
      en: 'Alexander the Great',
      fr: 'Alexandre le Grand',
      es: 'Alejandro Magno',
      ca: 'Alexandre el Gran',
      it: 'Alessandro Magno',
    }),
    wikipedia({
      en: 'Arrian',
      fr: 'Arrien',
      es: 'Flavio Arriano',
      ca: 'Flavi Arrià',
      it: 'Arriano',
    }),
  ],
  endingSources: [
    arrian(7, 28),
    plutarch(75, 77),
    wikipedia({
      en: 'Tomb of Alexander the Great',
      fr: "Tombeau d'Alexandre le Grand",
      es: 'Tumba de Alejandro Magno',
      ca: "Tomba d'Alexandre el Gran",
      it: 'Tomba di Alessandro Magno',
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

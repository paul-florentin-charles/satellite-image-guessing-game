import { ca } from './polo/ca.ts'
import { en } from './polo/en.ts'
import { es } from './polo/es.ts'
import { fr } from './polo/fr.ts'
import { it } from './polo/it.ts'
import { music } from './polo/music.ts'
import { notes } from './polo/notes.ts'
import { type PoloStop, stops } from './polo/stops.ts'
import type { ScenarioData } from './scenario.ts'
import { marcoPolo, poloBook, poloLife, wikipedia } from './sources.ts'

/** Told after the book that Marco Polo dictated in prison. */
export const polo: ScenarioData<PoloStop> = {
  id: 'polo',
  year: 1271,
  article: {
    en: 'The Travels of Marco Polo',
    fr: 'Le Livre de Marco Polo',
    es: 'Los viajes de Marco Polo',
    ca: 'Els viatges de Marco Polo',
    it: 'Il Milione',
  },
  painting: {
    en: 'Livre des merveilles (BNF Fr2810)',
    fr: 'Livre des merveilles (BNF Fr2810)',
    it: 'Livre des merveilles (BNF Fr2810)',
  },
  view: [5, -1, 124, 48],
  foundKm: 80,
  hasSounds: true,
  music,
  introSources: [
    marcoPolo({ en: [1, 0, 1], fr: [1, 1], it: 'I' }),
    poloBook,
    poloLife,
  ],
  endingSources: [
    poloLife,
    poloBook,
    wikipedia({
      en: 'Catalan Atlas',
      fr: 'Atlas catalan',
      es: 'Atlas catalán',
      ca: 'Atles català',
      it: 'Atlante catalano',
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

import type { ScenarioData } from './scenario.ts'
import { english, sunshineTour, wikipedia } from './sources.ts'
import { ca } from './sunshine/ca.ts'
import { en } from './sunshine/en.ts'
import { es } from './sunshine/es.ts'
import { fr } from './sunshine/fr.ts'
import { it } from './sunshine/it.ts'
import { notes } from './sunshine/notes.ts'
import { type SunshineStop, stops } from './sunshine/stops.ts'

/**
 * A concert tour of 2026, for private use. About a living person: only the
 * shows and the music, nothing about private life. To hide it from the list,
 * add `hidden: true`.
 */
export const sunshine: ScenarioData<SunshineStop> = {
  id: 'sunshine',
  year: 2026,
  painting: {
    en: 'Impression, Sunrise',
    fr: 'Impression, Soleil levant',
    es: 'Impresión, sol naciente',
    ca: 'Impressió, sol naixent',
    it: 'Impressione, levar del sole',
  },
  view: [-127, 22, 5, 57],
  foundKm: 50,
  hasSounds: true,
  introSources: [
    sunshineTour,
    wikipedia({
      en: 'Eternal Sunshine (album)',
      fr: 'Eternal Sunshine',
      es: 'Eternal Sunshine',
      it: 'Eternal Sunshine',
    }),
    english(
      'variety',
      'https://variety.com/2026/music/news/ariana-grande-concert-review-eternal-sunshine-tour-oakland-1236768845/',
    ),
  ],
  endingSources: [
    sunshineTour,
    english(
      'roughdraft',
      'https://roughdraftatlanta.com/2026/07/10/ariana-grande-eternal-sunshine-tour/',
    ),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

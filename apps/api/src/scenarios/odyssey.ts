import { ca } from './odyssey/ca.ts'
import { en } from './odyssey/en.ts'
import { es } from './odyssey/es.ts'
import { fr } from './odyssey/fr.ts'
import { it } from './odyssey/it.ts'
import { type OdysseyStop, stops } from './odyssey/stops.ts'
import type { ScenarioData } from './scenario.ts'
import { strabo, wikipedia } from './sources.ts'

/** Told after Homer. */
export const odyssey: ScenarioData<OdysseyStop> = {
  id: 'odyssey',
  view: [6, 32.5, 28, 43],
  introSources: [wikipedia('Odyssey'), wikipedia('Geography of the Odyssey')],
  endingSources: [strabo('1.2.15', '1B1')],
  stops,
  texts: { en, fr, es, ca, it },
}

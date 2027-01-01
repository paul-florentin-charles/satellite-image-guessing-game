import { ca } from './columbus/ca.ts'
import { en } from './columbus/en.ts'
import { es } from './columbus/es.ts'
import { fr } from './columbus/fr.ts'
import { it } from './columbus/it.ts'
import { music } from './columbus/music.ts'
import { notes } from './columbus/notes.ts'
import { type ColumbusStop, stops } from './columbus/stops.ts'
import type { ScenarioData } from './scenario.ts'
import {
  chanca,
  columbusJournal,
  columbusLetter,
  columbusLife,
  columbusVoyages,
  wikipedia,
} from './sources.ts'

/** Told after his journal and letters, and those who sailed with him. */
export const columbus: ScenarioData<ColumbusStop> = {
  id: 'columbus',
  year: 1492,
  article: {
    en: 'Voyages of Christopher Columbus',
    fr: 'Voyages de Christophe Colomb',
    es: 'Cristóbal Colón',
    ca: 'Cristòfor Colom',
    it: 'Viaggi di Cristoforo Colombo',
  },
  painting: { en: 'Landing of Columbus', it: 'Lo sbarco di Colombo' },
  view: [-90, 3, 8, 47],
  foundKm: 50,
  hasSounds: true,
  music,
  introSources: [
    columbusJournal('1492-10-12'),
    chanca,
    columbusLetter(1500),
    columbusLetter(1503),
    columbusLife,
    columbusVoyages,
  ],
  endingSources: [
    columbusLife,
    wikipedia({
      en: 'Taíno',
      fr: 'Taïnos',
      es: 'Taíno',
      ca: 'Taïnos',
      it: 'Taino (popolo)',
    }),
    wikipedia({
      en: 'Amerigo Vespucci',
      fr: 'Amerigo Vespucci',
      es: 'Américo Vespucio',
      ca: 'Amerigo Vespucci',
      it: 'Amerigo Vespucci',
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

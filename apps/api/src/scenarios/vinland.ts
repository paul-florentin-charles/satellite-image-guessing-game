import type { ScenarioData } from './scenario.ts'
import { wikipedia } from './sources.ts'
import { ca } from './vinland/ca.ts'
import { en } from './vinland/en.ts'
import { es } from './vinland/es.ts'
import { fr } from './vinland/fr.ts'
import { it } from './vinland/it.ts'
import { notes } from './vinland/notes.ts'
import { stops, type VinlandStop } from './vinland/stops.ts'

/** Told after the two sagas about Greenland and Vinland. */
export const vinland: ScenarioData<VinlandStop> = {
  id: 'vinland',
  year: 960,
  article: {
    en: 'Norse settlement of North America',
    fr: 'Colonies vikings en Amérique',
    es: 'Asentamientos vikingos en Groenlandia y Terranova',
    ca: "Exploració nòrdica d'Amèrica",
    it: "Colonizzazione vichinga dell'America",
  },
  painting: {
    en: 'Leiv Eirikson Discovering America',
    es: 'Leiv Erikson Descubriendo América',
  },
  view: [-78, 45, 14, 70],
  // About as wide as the map of Alexander.
  foundKm: 80,
  hasSounds: true,
  introSources: [
    wikipedia({
      en: 'Saga of the Greenlanders',
      fr: 'Grœnlendinga saga',
      es: 'Saga Grœnlendinga',
      ca: 'Saga dels Groenlandesos',
      it: 'Grœnlendinga saga',
    }),
    wikipedia({
      en: 'Saga of Erik the Red',
      fr: "Saga d'Erik le Rouge",
      es: 'Saga de Erik el Rojo',
      ca: "Saga d'Eric el Roig",
      it: 'Saga di Erik il Rosso',
    }),
  ],
  endingSources: [
    wikipedia({
      en: 'Hvalsey Church',
      fr: 'Église de Hvalsey',
      es: 'Iglesia de Hvalsey',
      ca: 'Església de Hvalsey',
    }),
    wikipedia({
      en: 'Galvano Fiamma',
      fr: 'Galvano Fiamma',
      es: 'Galvano Fiamma',
      it: 'Galvano Fiamma',
    }),
    wikipedia({
      en: "L'Anse aux Meadows",
      fr: "L'Anse aux Meadows",
      es: "L'Anse aux Meadows",
      ca: "L'Anse aux Meadows",
      it: "L'Anse aux Meadows",
    }),
    wikipedia({
      en: 'Norse settlement of North America',
      fr: 'Colonies vikings en Amérique',
      es: 'Asentamientos vikingos en Groenlandia y Terranova',
      ca: "Exploració nòrdica d'Amèrica",
      it: "Colonizzazione vichinga dell'America",
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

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
  article: {
    en: 'Mozart family grand tour',
    fr: 'Tournée européenne de la famille Mozart',
    es: 'Viaje de la familia Mozart',
    ca: 'El gran viatge de la família Mozart',
    it: 'Viaggio in Europa della famiglia Mozart',
  },
  painting:
    'https://commons.wikimedia.org/wiki/File:Louis_Carrogis_dit_Carmontelle_-_Portrait_de_Wolfgang_Amadeus_Mozart_(Salzbourg,_1756-Vienne,_1791)_jouant_%C3%A0_Paris_avec_son_p%C3%A8re_Jean..._-_Google_Art_Project.jpg',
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

import { ca } from './cartier/ca.ts'
import { en } from './cartier/en.ts'
import { es } from './cartier/es.ts'
import { fr } from './cartier/fr.ts'
import { it } from './cartier/it.ts'
import { music } from './cartier/music.ts'
import { notes } from './cartier/notes.ts'
import { type CartierStop, stops } from './cartier/stops.ts'
import type { ScenarioData } from './scenario.ts'
import {
  cartierLife,
  cartierVoyage,
  donnaconaLife,
  leacock,
  robervalVoyage,
  wikipedia,
} from './sources.ts'

/** Told after the accounts of the voyages, by Cartier or his companions. */
export const cartier: ScenarioData<CartierStop> = {
  id: 'cartier',
  year: 1534,
  article: {
    en: 'Jacques Cartier',
    fr: 'Jacques Cartier',
    es: 'Jacques Cartier',
    ca: 'Jacques Cartier',
    it: 'Jacques Cartier',
  },
  painting:
    'https://commons.wikimedia.org/wiki/File:L_arrivee_de_Jacques_Cartier_a_Stadacone_en_1535.jpg',
  view: [-76, 43, 1, 54.5],
  // Most of it happens on one river, where the places are close together.
  foundKm: 40,
  hasSounds: true,
  music,
  introSources: [
    cartierVoyage(1534),
    cartierVoyage(1535),
    cartierVoyage(1541),
    leacock('I–IX'),
    cartierLife,
  ],
  endingSources: [
    cartierLife,
    donnaconaLife,
    robervalVoyage,
    wikipedia({
      en: 'St. Lawrence Iroquoians',
      fr: 'Iroquoiens du Saint-Laurent',
    }),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

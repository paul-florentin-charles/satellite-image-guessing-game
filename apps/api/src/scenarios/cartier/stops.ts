import type { ScenarioStop } from '@game/core'
import type { StopData } from '../scenario.ts'
import {
  cartierLife,
  cartierVoyage,
  donnaconaLife,
  leacock,
  robervalVoyage,
  wikipedia,
} from '../sources.ts'

type Route = ScenarioStop['route']

// The voyages often follow the same water. They share these points, so that
// their lines lie on each other there. Each list leads to the west.

const CHANNEL: Route = [
  [-2.6, 48.95],
  [-5.2, 49.1],
]
/** Around the north of Newfoundland, to Blanc-Sablon. */
const STRAIT: Route = [
  [-55.6, 51.72],
  [-56.2, 51.62],
  [-56.75, 51.38],
]
/** Along the north shore of the gulf. */
const NORTH_SHORE: Route = [
  [-57.5, 51.22],
  [-58.3, 50.85],
  [-59.8, 50.1],
  [-61.8, 49.95],
  [-62.8, 50.12],
]
/** Past Anticosti and Sept-Îles. */
const TO_THE_RIVER: Route = [
  [-63.5, 50.13],
  [-64.6, 50.1],
  [-65.4, 50.0],
  [-66.2, 49.95],
  [-66.8, 49.5],
  [-67.4, 49.12],
]
const ESTUARY: Route = [
  [-68.3, 48.83],
  [-69.1, 48.42],
  [-69.5, 48.17],
]
const TO_COUDRES: Route = [
  [-69.6, 48.05],
  [-69.83, 47.79],
  [-70.05, 47.6],
  [-70.22, 47.46],
]
/** Beside the island, for those who do not stop there. */
const COUDRES: Route = [[-70.34, 47.37]]
const TO_ORLEANS: Route = [
  [-70.45, 47.32],
  [-70.58, 47.15],
  [-70.75, 47.02],
]
const TO_QUEBEC: Route = [
  [-70.98, 46.862],
  [-71.15, 46.835],
  [-71.2, 46.805],
]
const TO_CAP_ROUGE: Route = [[-71.29, 46.745]]
const TO_LAKE: Route = [
  [-71.4, 46.725],
  [-71.6, 46.68],
  [-71.87, 46.65],
  [-72.03, 46.565],
  [-72.24, 46.485],
  [-72.38, 46.41],
  [-72.53, 46.325],
  [-72.68, 46.25],
]
const LAKE: Route = [[-72.83, 46.2]]
const TO_MONTREAL: Route = [
  [-73.0, 46.13],
  [-73.13, 46.055],
  [-73.21, 45.97],
  [-73.27, 45.87],
  [-73.41, 45.73],
  [-73.48, 45.63],
  [-73.53, 45.54],
]
/** South of Anticosti and past Brion, to the ocean. This one leads east. */
const TO_THE_OCEAN: Route = [
  [-66.8, 49.3],
  [-65.4, 49.42],
  [-64.0, 49.1],
  [-63.2, 48.65],
  [-62.0, 48.0],
  [-60.7, 47.55],
  [-59.6, 47.2],
]

const back = (route: Route): Route => route.toReversed()

const DOWN_THE_RIVER: Route = [
  ...back(TO_QUEBEC),
  ...back(TO_ORLEANS),
  ...COUDRES,
  ...back(TO_COUDRES),
  ...back(ESTUARY),
  ...TO_THE_OCEAN,
]

/** The texts say how sure each one is. The route is a likely one. */
export const stops = {
  'saint-malo': {
    traveller: 0,
    lat: 48.6494,
    lon: -2.0261,
    widthKm: 14,
    radiusKm: 6,
    articles: {
      en: 'Saint-Malo',
      fr: 'Saint-Malo',
      es: 'Saint-Malo',
      ca: 'Sant-Maloù',
      it: 'Saint-Malo',
    },
    sources: [
      cartierVoyage(1534),
      cartierLife,
      wikipedia({
        en: 'Saint-Malo',
        fr: 'Saint-Malo',
        es: 'Saint-Malo',
        ca: 'Sant-Maloù',
        it: 'Saint-Malo',
      }),
    ],
    route: [],
  },
  bonavista: {
    traveller: 0,
    lat: 48.69,
    lon: -53.095,
    widthKm: 20,
    radiusKm: 8,
    articles: {
      en: 'Cape Bonavista',
      fr: 'Cap Bonavista',
      es: 'Bonavista (Terranova y Labrador)',
      it: 'Capo Bonavista',
    },
    sources: [
      cartierVoyage(1534),
      leacock('II'),
      wikipedia({
        en: 'Cape Bonavista',
        fr: 'Cap Bonavista',
        it: 'Capo Bonavista',
      }),
    ],
    route: [...CHANNEL, [-12, 48.9], [-30, 48.2], [-46, 48.3]],
  },
  'funk-island': {
    traveller: 0,
    lat: 49.7564,
    lon: -53.1832,
    widthKm: 5,
    radiusKm: 1,
    articles: { en: 'Funk Island', fr: 'Île Funk' },
    sources: [
      cartierVoyage(1534),
      wikipedia({ en: 'Funk Island', fr: 'Île Funk' }),
      wikipedia({
        en: 'Great auk',
        fr: 'Grand Pingouin',
        es: 'Pinguinus impennis',
        ca: 'Gavot gegant',
        it: 'Pinguinus impennis',
      }),
    ],
    route: [[-52.7, 49.15]],
  },
  'blanc-sablon': {
    traveller: 0,
    lat: 51.42,
    lon: -57.14,
    widthKm: 22,
    radiusKm: 8,
    articles: {
      en: 'Blanc-Sablon',
      fr: 'Blanc-Sablon',
      es: 'Blanc-Sablon (Quebec)',
      it: 'Blanc-Sablon',
    },
    sources: [
      cartierVoyage(1534),
      leacock('II'),
      wikipedia({
        en: 'Blanc-Sablon',
        fr: 'Blanc-Sablon',
        es: 'Blanc-Sablon (Quebec)',
        it: 'Blanc-Sablon',
      }),
    ],
    route: [[-53.4, 50.4], [-54.9, 51.5], ...STRAIT],
  },
  brion: {
    traveller: 0,
    lat: 47.79,
    lon: -61.468,
    widthKm: 14,
    radiusKm: 8,
    articles: { en: 'Brion Island', fr: 'Île Brion', es: 'Isla Brion' },
    sources: [
      cartierVoyage(1534),
      wikipedia({ en: 'Brion Island', fr: 'Île Brion', es: 'Isla Brion' }),
      wikipedia({
        en: 'Magdalen Islands',
        fr: 'Îles de la Madeleine',
        es: 'Islas de la Magdalena',
        ca: 'Illes de la Magdalena',
        it: 'Isole della Maddalena',
      }),
    ],
    route: [
      [-57.9, 50.75],
      [-58.7, 49.6],
      [-59.7, 48.35],
      [-60.6, 47.95],
    ],
  },
  'prince-edward': {
    traveller: 0,
    lat: 46.8,
    lon: -64.1,
    widthKm: 60,
    island: 'R3958665',
    articles: {
      en: 'Prince Edward Island',
      fr: 'Île-du-Prince-Édouard',
      es: 'Isla del Príncipe Eduardo',
      ca: 'Illa del Príncep Eduard',
      it: 'Isola del Principe Edoardo',
    },
    sources: [
      cartierVoyage(1534),
      leacock('III'),
      wikipedia({
        en: 'Prince Edward Island',
        fr: 'Île-du-Prince-Édouard',
        es: 'Isla del Príncipe Eduardo',
        ca: 'Illa del Príncep Eduard',
        it: 'Isola del Principe Edoardo',
      }),
    ],
    route: [
      [-62.2, 47.65],
      [-62.5, 47.1],
      [-63.4, 46.8],
    ],
  },
  chaleur: {
    traveller: 0,
    lat: 47.98,
    lon: -65.3,
    widthKm: 75,
    radiusKm: 40,
    articles: {
      en: 'Chaleur Bay',
      fr: 'Baie des Chaleurs',
      es: 'Bahía Chaleur',
      ca: 'Badia dels Chaleurs',
      it: 'Baia dei Calori',
    },
    sources: [
      cartierVoyage(1534),
      leacock('III'),
      wikipedia({
        en: 'Chaleur Bay',
        fr: 'Baie des Chaleurs',
        es: 'Bahía Chaleur',
        ca: 'Badia dels Chaleurs',
        it: 'Baia dei Calori',
      }),
    ],
    route: [
      [-63.93, 46.93],
      [-63.9, 47.12],
      [-64.1, 47.5],
      [-64.25, 47.85],
      [-64.3, 48.08],
    ],
  },
  gaspe: {
    traveller: 0,
    lat: 48.835,
    lon: -64.45,
    widthKm: 26,
    radiusKm: 9,
    articles: {
      en: 'Gaspé, Quebec',
      fr: 'Gaspé (ville)',
      es: 'Gaspé',
      ca: 'Gaspé',
      it: 'Gaspé',
    },
    sources: [
      cartierVoyage(1534),
      donnaconaLife,
      wikipedia({
        en: 'Gaspé, Quebec',
        fr: 'Gaspé (ville)',
        es: 'Gaspé',
        ca: 'Gaspé',
        it: 'Gaspé',
      }),
    ],
    route: [
      [-64.3, 48.08],
      [-63.95, 48.45],
      [-64.05, 48.72],
    ],
  },
  anticosti: {
    traveller: 0,
    lat: 49.86,
    lon: -64.15,
    widthKm: 60,
    island: 'R3889836',
    articles: {
      en: 'Anticosti Island',
      fr: "Île d'Anticosti",
      es: 'Isla de Anticosti',
      ca: 'Anticosti',
      it: "Isola d'Anticosti",
    },
    sources: [
      cartierVoyage(1534),
      leacock('III'),
      wikipedia({
        en: 'Anticosti Island',
        fr: "Île d'Anticosti",
        es: 'Isla de Anticosti',
        ca: 'Anticosti',
        it: "Isola d'Anticosti",
      }),
    ],
    route: [
      [-64.05, 48.72],
      [-63.4, 48.95],
      [-62.3, 48.88],
      [-61.5, 48.98],
      [-61.4, 49.25],
      [-62.2, 49.55],
      [-63.2, 49.87],
      [-63.95, 50.0],
    ],
  },
  'saint-laurent': {
    traveller: 1,
    from: 'saint-malo',
    lat: 50.245,
    lon: -63.13,
    widthKm: 26,
    radiusKm: 12,
    articles: {
      en: 'Mingan Archipelago National Park Reserve',
      fr: "Réserve de parc national de l'Archipel-de-Mingan",
      es: 'Reserva parque nacional Archipiélago de Mingan',
    },
    sources: [
      cartierVoyage(1535),
      leacock('IV'),
      cartierLife,
      wikipedia({
        en: 'Gulf of St. Lawrence',
        fr: 'Golfe du Saint-Laurent',
        es: 'Golfo de San Lorenzo',
        ca: 'Golf de Sant Llorenç',
        it: 'Golfo di San Lorenzo',
      }),
    ],
    route: [
      ...CHANNEL,
      [-12, 49.7],
      [-30, 50],
      [-46, 49.9],
      [-52.3, 49.95],
      [-53.4, 50.4],
      [-54.9, 51.5],
      ...STRAIT,
      ...NORTH_SHORE,
    ],
  },
  saguenay: {
    traveller: 1,
    lat: 48.13,
    lon: -69.71,
    widthKm: 22,
    radiusKm: 7,
    articles: {
      en: 'Tadoussac',
      fr: 'Tadoussac',
      es: 'Tadoussac',
      ca: 'Tadoussac',
      it: 'Tadoussac',
    },
    sources: [
      cartierVoyage(1535),
      leacock('IV'),
      wikipedia({
        en: 'Kingdom of Saguenay',
        fr: 'Royaume de Saguenay',
        es: 'Reino de Saguenay',
        ca: 'Regne de Saguenay',
        it: 'Regno di Saguenay',
      }),
      wikipedia({
        en: 'Saguenay River',
        fr: 'Rivière Saguenay',
        es: 'Río Saguenay',
        ca: 'Riu Saguenay',
        it: 'Saguenay (fiume)',
      }),
    ],
    route: [...TO_THE_RIVER, ...ESTUARY],
  },
  coudres: {
    traveller: 1,
    lat: 47.4,
    lon: -70.38,
    widthKm: 24,
    radiusKm: 6,
    articles: {
      en: "L'Isle-aux-Coudres",
      fr: "L'Isle-aux-Coudres",
      es: "L'Isle-aux-Coudres",
      it: "L'Isle-aux-Coudres",
    },
    sources: [
      cartierVoyage(1535),
      leacock('IV'),
      wikipedia({
        en: "L'Isle-aux-Coudres",
        fr: "L'Isle-aux-Coudres",
        es: "L'Isle-aux-Coudres",
        it: "L'Isle-aux-Coudres",
      }),
    ],
    route: TO_COUDRES,
  },
  orleans: {
    traveller: 1,
    lat: 46.905,
    lon: -70.925,
    widthKm: 46,
    island: 'R13509048',
    articles: {
      en: "Île d'Orléans",
      fr: "Île d'Orléans",
      es: 'Isla de Orleans',
      it: 'Isola di Orléans',
    },
    sources: [
      cartierVoyage(1535),
      leacock('IV–V'),
      wikipedia({
        en: 'Name of Canada',
        fr: 'Nom du Canada',
        es: 'Toponimia de Canadá',
      }),
      wikipedia({
        en: "Île d'Orléans",
        fr: "Île d'Orléans",
        es: 'Isla de Orleans',
        it: 'Isola di Orléans',
      }),
    ],
    route: TO_ORLEANS,
  },
  lake: {
    traveller: 1,
    lat: 46.2,
    lon: -72.83,
    widthKm: 42,
    radiusKm: 15,
    articles: { en: 'Lake Saint Pierre', fr: 'Lac Saint-Pierre' },
    sources: [
      cartierVoyage(1535),
      leacock('VI'),
      wikipedia({ en: 'Lake Saint Pierre', fr: 'Lac Saint-Pierre' }),
    ],
    route: [...TO_QUEBEC, ...TO_CAP_ROUGE, ...TO_LAKE],
  },
  hochelaga: {
    traveller: 1,
    lat: 45.505,
    lon: -73.578,
    widthKm: 20,
    radiusKm: 6,
    articles: {
      en: 'Montreal',
      fr: 'Montréal',
      es: 'Montreal',
      ca: 'Montreal',
      it: 'Montréal',
    },
    sources: [
      cartierVoyage(1535),
      leacock('VI'),
      wikipedia({
        en: 'Hochelaga (village)',
        fr: 'Hochelaga (village)',
        it: 'Hochelaga',
      }),
      wikipedia({
        en: 'Mount Royal',
        fr: 'Mont Royal',
        es: 'Monte Royal',
        it: 'Mount Royal',
      }),
    ],
    route: TO_MONTREAL,
  },
  stadacona: {
    traveller: 1,
    lat: 46.825,
    lon: -71.235,
    widthKm: 18,
    radiusKm: 6,
    articles: {
      en: 'Quebec City',
      fr: 'Québec (ville)',
      es: 'Quebec (ciudad)',
      ca: 'Ciutat de Quebec',
      it: 'Québec (città)',
    },
    sources: [
      cartierVoyage(1535),
      donnaconaLife,
      cartierLife,
      wikipedia({ en: 'Stadacona', fr: 'Stadaconé', it: 'Stadacona' }),
      wikipedia({ en: 'Aneda', fr: 'Annedda' }),
    ],
    route: [
      ...back(TO_MONTREAL),
      ...LAKE,
      ...back(TO_LAKE),
      ...TO_CAP_ROUGE,
      [-71.2, 46.805],
    ],
  },
  'saint-pierre': {
    traveller: 1,
    lat: 46.778,
    lon: -56.19,
    widthKm: 16,
    radiusKm: 6,
    articles: {
      en: 'Saint Pierre Island',
      fr: 'Île Saint-Pierre (Saint-Pierre-et-Miquelon)',
      es: 'Isla de San Pedro (San Pedro y Miquelón)',
      it: 'Isola Saint-Pierre',
    },
    sources: [
      cartierVoyage(1535),
      cartierLife,
      donnaconaLife,
      wikipedia({
        en: 'Saint Pierre and Miquelon',
        fr: 'Saint-Pierre-et-Miquelon',
        es: 'San Pedro y Miquelón',
        ca: 'Saint-Pierre i Miquelon',
        it: 'Saint-Pierre e Miquelon',
      }),
    ],
    route: [...DOWN_THE_RIVER, [-58, 46.85], [-56.6, 46.65]],
  },
  quirpon: {
    traveller: 2,
    from: 'saint-malo',
    lat: 51.59,
    lon: -55.445,
    widthKm: 14,
    radiusKm: 5,
    articles: { en: 'Quirpon', fr: 'Île Quirpon' },
    sources: [
      cartierVoyage(1541),
      cartierVoyage(1534),
      leacock('VIII'),
      cartierLife,
    ],
    route: [...CHANNEL, [-12, 50.4], [-30, 51.7], [-46, 52], [-53.5, 51.95]],
  },
  charlesbourg: {
    traveller: 2,
    lat: 46.7476,
    lon: -71.3409,
    widthKm: 12,
    radiusKm: 4,
    articles: {
      en: 'Charlesbourg-Royal',
      fr: 'Charlesbourg-Royal',
      it: 'Charlesbourg-Royal',
    },
    sources: [
      cartierVoyage(1541),
      donnaconaLife,
      wikipedia({
        en: 'Charlesbourg-Royal',
        fr: 'Charlesbourg-Royal',
        it: 'Charlesbourg-Royal',
      }),
    ],
    route: [
      ...STRAIT,
      ...NORTH_SHORE,
      ...TO_THE_RIVER,
      ...ESTUARY,
      ...TO_COUDRES,
      ...COUDRES,
      ...TO_ORLEANS,
      ...TO_QUEBEC,
      ...TO_CAP_ROUGE,
    ],
  },
  lachine: {
    traveller: 2,
    lat: 45.42,
    lon: -73.595,
    widthKm: 12,
    radiusKm: 4,
    articles: {
      en: 'Lachine Rapids',
      fr: 'Rapides de Lachine',
      es: 'Cataratas de Lachine',
    },
    sources: [
      cartierVoyage(1541),
      leacock('VIII'),
      wikipedia({
        en: 'Lachine Rapids',
        fr: 'Rapides de Lachine',
        es: 'Cataratas de Lachine',
      }),
    ],
    route: [...TO_LAKE, ...LAKE, ...TO_MONTREAL, [-73.53, 45.44]],
  },
  'st-johns': {
    traveller: 2,
    // He was back at his fort before he sailed home.
    from: 'charlesbourg',
    lat: 47.565,
    lon: -52.705,
    widthKm: 14,
    radiusKm: 6,
    articles: {
      en: "St. John's, Newfoundland and Labrador",
      fr: 'Saint-Jean de Terre-Neuve',
      es: 'San Juan de Terranova',
      ca: "Saint John's (Terranova i Labrador)",
      it: "Saint John's (Canada)",
    },
    sources: [
      robervalVoyage,
      leacock('IX'),
      cartierLife,
      wikipedia({
        en: 'Jean-François Roberval',
        fr: 'Jean-François de La Rocque de Roberval',
        es: 'Jean-François de la Rocque de Roberval',
        it: 'Jean-François de La Rocque de Roberval',
      }),
    ],
    route: [
      ...TO_CAP_ROUGE,
      ...DOWN_THE_RIVER,
      [-58, 46.6],
      [-55.8, 46.35],
      [-53.6, 46.25],
      [-52.6, 46.65],
      [-52.4, 47.3],
    ],
  },
} satisfies Record<string, StopData>

export type CartierStop = keyof typeof stops

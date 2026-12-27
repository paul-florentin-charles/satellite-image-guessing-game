import type { Category, Position } from '@game/core'

/** How to get the shape of a place. */
export type Rule =
  /** All Natural Earth regions with this name, or the part inside a box. */
  | {
      region: string
      box?: [west: number, south: number, east: number, north: number]
    }
  /** A Natural Earth sea, bay or estuary, or the part inside a box. */
  | {
      sea: string
      box?: [west: number, south: number, east: number, north: number]
    }
  /** Relations of OpenStreetMap, for example the border of a national park. */
  | { osm: number[] }
  /** The land around the pin, up to the coast. */
  | { island: true }
  /** Hand-drawn. "coast" cuts it to the coastline around the pin, or to all. */
  | { outline: Position[]; coast?: true | 'all' }
  /** Hand-drawn around an estuary: only the water in it counts. */
  | { water: Position[] }
  /** Hand-drawn: everything within km of a line. */
  | { along: Position[]; km: number }
  /** A disc around the pin. */
  | { radiusKm: number }

/** Radius of the disc, for categories with no better source. */
export const DEFAULT_RADIUS: Partial<
  Record<Category, (widthKm: number) => number>
> = {
  monument: () => 0.5,
  peak: () => 5,
  volcano: () => 10,
}

const radii = (category: Category, sizes: Record<string, number>) =>
  Object.fromEntries(
    Object.entries(sizes).map(([slug, radiusKm]) => [
      `${category}-${slug}`,
      { radiusKm },
    ]),
  )

/** Any part of the rainforest counts. */
const AMAZON: Rule = {
  outline: [
    [-50, 0.5],
    [-51.5, 4.2],
    [-54, 5.8],
    [-58, 6.8],
    [-60.5, 8.3],
    [-63, 6.3],
    [-67, 5.5],
    [-70, 3.2],
    [-74, 2.3],
    [-76.8, 0.5],
    [-78, -2.5],
    [-78.2, -5.5],
    [-76, -9],
    [-73, -12.5],
    [-69, -14.5],
    [-65, -16.5],
    [-62.5, -15.5],
    [-60, -13.5],
    [-55, -12.5],
    [-51.5, -11],
    [-49.5, -7.5],
    [-47, -5.5],
    [-44.5, -3.5],
    [-44.5, -1.5],
    [-48, -0.5],
  ],
  coast: 'all',
}

/** By place id. The rest follows the defaults of its category. */
export const RULES: Record<string, Rule> = {
  ...radii('monument', {
    'pyramids-of-giza-egypt': 1,
    'palace-of-versailles-france': 1.5,
    'golden-gate-bridge-united-states': 1.4,
    'angkor-wat-cambodia': 1,
    'hoover-dam-united-states': 0.6,
    'teotihuacan-mexico': 1.8,
    'chichen-itza-mexico': 1,
    'petra-jordan': 2,
    'three-gorges-dam-china': 1.5,
    'pompeii-italy': 0.8,
    'schonbrunn-palace-austria': 0.8,
    'kennedy-space-center-united-states': 8,
    'itaipu-dam-brazil-and-paraguay': 3,
    'aswan-dam-egypt': 2,
    'karnak-egypt': 0.8,
    'valley-of-the-kings-egypt': 0.8,
    'palm-jumeirah-united-arab-emirates': 2.7,
    'great-wall-of-china-at-badaling-china': 2.5,
    'terracotta-army-china': 0.8,
    'tikal-guatemala': 1.5,
    'nazca-lines-peru': 8,
  }),
  ...radii('peak', {
    'sugarloaf-mountain-brazil': 0.7,
    'rock-of-gibraltar': 2.5,
    'half-dome-united-states': 1.5,
    'matterhorn-switzerland-and-italy': 3,
    'eiger-switzerland': 3,
    'denali-united-states': 15,
    'mount-olympus-greece': 12,
    'mount-elbrus-russia': 9,
    'mount-kenya-kenya': 20,
    'mount-logan-canada': 18,
    'mount-kinabalu-malaysia': 10,
    'nanga-parbat-pakistan': 12,
    'annapurna-nepal': 15,
    'monte-rosa-switzerland-and-italy': 7,
    'aconcagua-argentina': 8,
    'pikes-peak-united-states': 8,
  }),
  ...radii('volcano', {
    'mount-vesuvius-italy': 7,
    'mount-etna-italy': 20,
    'mount-fuji-japan': 16,
    'kilimanjaro-tanzania': 30,
    'mauna-loa-hawaii-united-states': 40,
    'mount-teide-tenerife-spain': 13,
    'santorini-greece': 9,
    'yellowstone-caldera-united-states': 32,
    'haleakala-hawaii-united-states': 18,
    'campi-flegrei-italy': 7,
    'krakatoa-indonesia': 6,
    'piton-de-la-fournaise-reunion': 9,
    'stromboli-italy': 2.3,
    'taal-philippines': 14,
    'mount-tambora-indonesia': 25,
    'mount-ararat-turkey': 16,
    'mount-cameroon-cameroon': 22,
    'mount-shasta-united-states': 14,
    'paricutin-mexico': 3,
    'arenal-volcano-costa-rica': 5,
    'sakurajima-japan': 6,
    'ol-doinyo-lengai-tanzania': 5,
    'mount-aso-japan': 13,
    'katla-iceland': 14,
    'erta-ale-ethiopia': 15,
    'mount-pelee-martinique': 7,
  }),

  'mountain-patagonian-andes-chile-and-argentina': {
    region: 'ANDES',
    box: [-80, -57, -60, -39],
  },
  'mountain-andes-bolivia-and-chile': {
    region: 'ANDES',
    box: [-80, -27, -60, -14],
  },
  'mountain-rocky-mountains-colorado-united-states': {
    region: 'ROCKY MOUNTAINS',
    box: [-109.1, 36.9, -102, 41],
  },
  'mountain-rocky-mountains-canada': {
    region: 'ROCKY MOUNTAINS',
    box: [-140, 49, -100, 70],
  },
  'mountain-atlas-mountains-morocco': {
    region: 'ATLAS MOUNTAINS',
    box: [-12, 28, -1.7, 36],
  },
  'mountain-great-dividing-range-australia': { region: 'GREAT DIVIDING RANGE' },
  'mountain-massif-central-france': { region: 'Massif Central' },
  'mountain-dolomites-italy': {
    outline: [
      [11.4, 46],
      [11.4, 46.7],
      [12.5, 46.75],
      [12.5, 46.2],
      [11.9, 46],
    ],
  },
  'mountain-western-ghats-india': {
    along: [
      [73.9, 20.9],
      [73.6, 19],
      [73.8, 17],
      [74.6, 15],
      [75.2, 13.5],
      [75.8, 12],
      [76.4, 11.2],
      [77, 9.9],
      [77.3, 8.6],
    ],
    km: 35,
  },
  'mountain-tatra-mountains-slovakia-and-poland': {
    along: [
      [19.75, 49.22],
      [20.25, 49.2],
    ],
    km: 12,
  },
  'mountain-sierra-nevada-spain': {
    along: [
      [-3.5, 37.05],
      [-2.8, 37.1],
    ],
    km: 14,
  },
  'mountain-cordillera-blanca-peru': {
    along: [
      [-77.9, -8.6],
      [-77.3, -9.9],
    ],
    km: 15,
  },

  'peninsula-iberian-peninsula-spain-and-portugal': {
    region: 'PENÍNSULA IBÉRICA',
  },
  'peninsula-nova-scotia-canada': { region: 'Nova Scotia' },
  'peninsula-peloponnese-greece': { region: 'Pelopónnisos' },
  'peninsula-italian-peninsula': {
    outline: [
      [8.5, 44.6],
      [12.6, 44.6],
      [19, 41.5],
      [19, 37],
      [15, 37.5],
      [9.5, 42],
      [8.5, 44],
    ],
    coast: true,
  },
  'peninsula-anatolia-turkey': {
    outline: [
      [25.9, 39.9],
      [26.2, 40.1],
      [26.7, 40.42],
      [27.5, 40.65],
      [28.9, 40.95],
      [29.05, 41.1],
      [29.15, 41.25],
      [30, 42.3],
      [35, 42.5],
      [41.6, 41.8],
      [41.5, 41.4],
      [40, 39.5],
      [38.5, 38],
      [36.9, 37.2],
      [36.6, 36.2],
      [35.8, 35.7],
      [32, 35.8],
      [29, 35.9],
      [27, 36.4],
      [25.9, 38],
    ],
    coast: true,
  },
  'peninsula-cornwall-united-kingdom': {
    outline: [
      [-6, 49.7],
      [-4.15, 49.9],
      [-4.15, 50.3],
      [-4.2, 50.5],
      [-4.35, 50.75],
      [-4.5, 50.93],
      [-4.8, 51.1],
      [-6, 50.6],
    ],
    coast: true,
  },
  'peninsula-brittany-france': {
    outline: [
      [-5.5, 47.1],
      [-2.5, 47.1],
      [-1.3, 47.3],
      [-1.1, 48.5],
      [-1.55, 48.65],
      [-1.8, 49],
      [-5.5, 49],
    ],
    coast: true,
  },
  'peninsula-sinai-egypt': {
    outline: [
      [32.56, 29.9],
      [32.35, 30.5],
      [32.3, 31.4],
      [34.2, 31.4],
      [34.93, 29.5],
      [34.75, 29],
      [34.6, 28.3],
      [34.5, 27.6],
      [34.1, 27.6],
      [33.6, 28],
      [33.1, 28.6],
      [32.75, 29.3],
    ],
    coast: true,
  },
  'peninsula-jutland-denmark': {
    outline: [
      [7.9, 54.3],
      [10.2, 54.35],
      [10.05, 54.9],
      [9.72, 55.4],
      [10, 55.6],
      [11.2, 56.3],
      [10.9, 57.9],
      [7.9, 57.6],
    ],
    coast: true,
  },
  'peninsula-cape-cod-united-states': {
    outline: [
      [-70.75, 41.5],
      [-70.62, 41.75],
      [-70.5, 41.8],
      [-70.3, 42.15],
      [-69.8, 42.15],
      [-69.8, 41.5],
    ],
    coast: true,
  },
  'peninsula-istria-croatia-and-slovenia': {
    outline: [
      [13.5, 45.65],
      [13.8, 45.62],
      [14.25, 45.45],
      [14.35, 45.3],
      [14.2, 44.9],
      [13.7, 44.6],
      [13.3, 45.3],
    ],
    coast: true,
  },
  // The coastline data ignores the Great Lakes, so this one is all by hand.
  'peninsula-upper-peninsula-of-michigan-united-states': {
    outline: [
      [-90.4, 46.56],
      [-89.2, 46.85],
      [-88.4, 47.37],
      [-87.7, 47.42],
      [-88.2, 46.95],
      [-87.4, 46.5],
      [-86.6, 46.45],
      [-85, 46.77],
      [-84.6, 46.46],
      [-84.1, 46.2],
      [-83.9, 45.97],
      [-84.75, 45.9],
      [-85.6, 46.08],
      [-86.6, 45.87],
      [-87, 45.75],
      [-87.6, 45.1],
      [-87.85, 45.35],
      [-88.1, 45.9],
      [-89.1, 46.13],
    ],
  },
  'peninsula-delmarva-peninsula-united-states': {
    outline: [
      [-75.55, 39.55],
      [-75.8, 39.6],
      [-76.05, 39.45],
      [-76.25, 38.95],
      [-76.4, 38.6],
      [-76.1, 38.1],
      [-75.95, 37.5],
      [-76.05, 37.1],
      [-75.6, 37.1],
      [-74.9, 38.4],
      [-75, 38.8],
      [-75.35, 39.2],
    ],
    coast: true,
  },
  'peninsula-gallipoli-turkey': {
    outline: [
      [26.1, 40],
      [26.2, 40.04],
      [26.4, 40.17],
      [26.7, 40.42],
      [26.95, 40.55],
      [26.8, 40.65],
      [26.2, 40.35],
      [26, 40.1],
    ],
    coast: true,
  },
  'peninsula-salento-italy': {
    outline: [
      [17.2, 40.4],
      [17.95, 40.75],
      [18.7, 40.3],
      [18.5, 39.7],
      [17.9, 39.9],
      [17.1, 40.25],
    ],
    coast: true,
  },
  'peninsula-chalkidiki-greece': {
    outline: [
      [22.8, 40.5],
      [23.4, 40.65],
      [23.8, 40.7],
      [24.5, 40.3],
      [24.4, 40],
      [23.6, 39.85],
      [22.7, 40.2],
    ],
    coast: true,
  },
  'peninsula-cotentin-peninsula-france': {
    outline: [
      [-1.65, 49.1],
      [-1.2, 49.3],
      [-1.1, 49.5],
      [-1.2, 49.8],
      [-2, 49.8],
      [-2, 49.1],
    ],
    coast: true,
  },
  'peninsula-izu-peninsula-japan': {
    outline: [
      [138.85, 35.1],
      [139.1, 35.1],
      [139.2, 34.9],
      [139, 34.5],
      [138.7, 34.5],
      [138.7, 34.95],
    ],
    coast: true,
  },
  'peninsula-eyre-peninsula-australia': {
    outline: [
      [133.8, -32.2],
      [135.5, -32.3],
      [137.75, -32.5],
      [137.7, -32.8],
      [137.4, -33.5],
      [136.3, -34.9],
      [135.8, -35.2],
      [134.8, -33.9],
      [133.7, -32.8],
    ],
    coast: true,
  },
  'peninsula-gargano-italy': {
    outline: [
      [15.35, 41.95],
      [15.35, 41.75],
      [15.7, 41.62],
      [16, 41.6],
      [16.3, 41.7],
      [16.3, 42],
      [15.6, 42],
    ],
    coast: true,
  },
  'peninsula-sn-fellsnes-iceland': {
    outline: [
      [-22.2, 64.75],
      [-22, 65.05],
      [-22.6, 65.15],
      [-24.2, 65],
      [-24.2, 64.65],
      [-22.6, 64.7],
    ],
    coast: true,
  },
  'peninsula-dingle-peninsula-ireland': {
    outline: [
      [-9.75, 52.12],
      [-9.75, 52.28],
      [-10, 52.35],
      [-10.6, 52.35],
      [-10.6, 52.05],
      [-10, 52.1],
    ],
    coast: true,
  },
  'peninsula-cape-peninsula-south-africa': {
    outline: [
      [18.28, -33.9],
      [18.45, -33.9],
      [18.48, -34.1],
      [18.52, -34.4],
      [18.28, -34.4],
    ],
    coast: true,
  },
  'peninsula-cap-bon-tunisia': {
    outline: [
      [10.4, 36.75],
      [10.6, 36.4],
      [10.9, 36.4],
      [11.2, 36.8],
      [11.15, 37.15],
      [10.7, 37],
    ],
    coast: true,
  },
  'peninsula-paraguana-peninsula-venezuela': {
    outline: [
      [-70.4, 11.7],
      [-69.85, 11.6],
      [-69.7, 11.6],
      [-69.6, 12.3],
      [-70.4, 12.3],
    ],
    coast: true,
  },

  // As it was before it dried up.
  'lake-aral-sea-kazakhstan-and-uzbekistan': {
    outline: [
      [59, 46.3],
      [61.2, 46.7],
      [61.6, 45.6],
      [60.9, 44.4],
      [59.9, 43.6],
      [58.4, 43.8],
      [58.3, 45.4],
    ],
  },

  'river-st-lawrence-river-at-quebec-city-canada': {
    sea: 'Saint Lawrence River',
  },

  // The lagoon and its ring of islets, not just the island in the middle.
  ...radii('island', { 'bora-bora-french-polynesia': 6 }),

  ...radii('desert', {
    'uluru-australia': 2.5,
    'salar-de-uyuni-bolivia': 60,
    'richat-structure-sahara-mauritania': 22,
    'monument-valley-united-states': 12,
    'wadi-rum-jordan': 25,
    'bonneville-salt-flats-united-states': 12,
    'tabernas-desert-spain': 12,
    'great-sand-dunes-united-states': 10,
  }),
  'desert-karoo-south-africa': { region: 'Great Karroo' },
  'desert-great-basin-desert-united-states': { region: 'GREAT BASIN' },
  'desert-ennedi-plateau-sahara-chad': { region: 'Ennedi Plat.' },
  'desert-mojave-desert-united-states': {
    outline: [
      [-117.9, 34.5],
      [-116, 34.1],
      [-114.6, 34.6],
      [-114.5, 36.2],
      [-115.5, 36.9],
      [-117.5, 36.8],
      [-118.2, 35.6],
      [-118.8, 34.9],
    ],
  },
  'desert-death-valley-united-states': {
    along: [
      [-117.2, 36.7],
      [-116.85, 36.2],
      [-116.65, 35.8],
    ],
    km: 12,
  },
  'desert-siwa-oasis-egypt': {
    along: [
      [25.2, 29.25],
      [25.9, 29.15],
    ],
    km: 10,
  },
  'desert-patagonian-desert-argentina': {
    outline: [
      [-70.5, -39],
      [-67, -39],
      [-65, -41],
      [-65, -43],
      [-66, -46],
      [-67.5, -47],
      [-66, -48],
      [-69, -52],
      [-71.5, -51],
      [-71.3, -45],
      [-70.8, -41],
    ],
    coast: true,
  },
  'desert-lencois-maranhenses-brazil': {
    along: [
      [-43.3, -2.5],
      [-42.85, -2.6],
    ],
    km: 14,
  },
  'desert-nafud-desert-saudi-arabia': {
    outline: [
      [39.2, 28.8],
      [41, 29.3],
      [43, 28.2],
      [42.2, 27.6],
      [40, 27.7],
    ],
  },
  'desert-badain-jaran-desert-china': {
    outline: [
      [100.2, 40.5],
      [101, 41.8],
      [103, 41.6],
      [104.2, 40.8],
      [102.8, 39.6],
      [101, 39.5],
    ],
  },
  'desert-great-sand-sea-egypt-and-libya': {
    outline: [
      [22.5, 29.6],
      [25.8, 29.1],
      [26.5, 27],
      [25.8, 25],
      [25, 25.5],
      [24.6, 27.5],
      [22.5, 28.3],
    ],
  },
  'desert-sechura-desert-peru': {
    along: [
      [-80.6, -5.3],
      [-80.2, -6.3],
    ],
    km: 45,
  },
  'desert-erg-chebbi-morocco': {
    along: [
      [-3.98, 31.25],
      [-4, 31.05],
    ],
    km: 4,
  },

  'delta-rio-de-la-plata-argentina-and-uruguay': { sea: 'Río de la Plata' },
  'delta-chesapeake-bay-united-states': { sea: 'Chesapeake Bay' },
  'delta-san-francisco-bay-united-states': { sea: 'San Francisco Bay' },
  'delta-delaware-bay-united-states': { sea: 'Delaware Bay' },
  'delta-st-lawrence-estuary-canada': {
    sea: 'Saint Lawrence River',
    box: [-71.3, 46, -64, 51],
  },
  'delta-okavango-delta-botswana': { osm: [349348] },
  'delta-rhine-and-meuse-delta-netherlands': {
    outline: [
      [3.4, 51.35],
      [4.3, 51.5],
      [5.9, 51.7],
      [6.1, 51.95],
      [5, 52.1],
      [4.1, 52.1],
      [3.4, 51.7],
    ],
    coast: 'all',
  },
  'delta-orinoco-delta-venezuela': {
    outline: [
      [-62.6, 8.6],
      [-61, 8.2],
      [-59.9, 8.5],
      [-60.8, 9.5],
      [-62.3, 10],
    ],
    coast: 'all',
  },
  'delta-yellow-river-delta-china': {
    outline: [
      [118.35, 37.55],
      [118.2, 38.15],
      [118.9, 38.4],
      [119.5, 38],
      [119.5, 37.5],
      [119.1, 37.25],
      [118.7, 37.35],
    ],
    coast: 'all',
  },
  'delta-colorado-river-delta-mexico': {
    outline: [
      [-115.1, 32.5],
      [-115.4, 32.3],
      [-115.1, 31.75],
      [-114.7, 31.55],
      [-114.55, 31.75],
      [-114.8, 32.4],
    ],
    coast: 'all',
  },
  'delta-godavari-delta-india': {
    outline: [
      [81.77, 17],
      [82.4, 16.85],
      [82.5, 16.5],
      [81.9, 16.1],
      [81.5, 16.2],
      [81.5, 16.6],
    ],
    coast: 'all',
  },
  'delta-vistula-delta-poland': {
    outline: [
      [18.8, 53.9],
      [18.65, 54.45],
      [19.5, 54.45],
      [19.45, 54.1],
      [19.1, 53.95],
    ],
    coast: 'all',
  },
  'delta-mackenzie-delta-canada': {
    outline: [
      [-134, 67.6],
      [-135.3, 68],
      [-136.6, 68.9],
      [-135.5, 69.5],
      [-133.7, 69.6],
      [-133.6, 68.6],
    ],
    coast: 'all',
  },
  'delta-rhone-delta-france': {
    outline: [
      [4.63, 43.7],
      [4.2, 43.6],
      [4.05, 43.4],
      [4.9, 43.25],
      [4.95, 43.45],
    ],
    coast: 'all',
  },
  'delta-yukon-delta-united-states': {
    outline: [
      [-163.2, 61.9],
      [-163.2, 63.1],
      [-164.3, 63.3],
      [-165.4, 62.6],
      [-166.3, 61.6],
      [-164.8, 61.6],
    ],
    coast: 'all',
  },
  'delta-po-delta-italy': {
    outline: [
      [12.1, 44.97],
      [12.35, 45.2],
      [12.6, 45],
      [12.6, 44.8],
      [12.2, 44.6],
      [12.1, 44.75],
    ],
    coast: 'all',
  },
  'delta-krishna-delta-india': {
    outline: [
      [80.6, 16.5],
      [81.2, 16.35],
      [81.3, 15.95],
      [80.9, 15.6],
      [80.4, 15.8],
      [80.55, 16.2],
    ],
    coast: 'all',
  },
  'delta-parana-delta-argentina': {
    outline: [
      [-60.5, -32.1],
      [-60, -32.8],
      [-59.2, -33.3],
      [-58.45, -33.6],
      [-58.35, -34.2],
      [-58.55, -34.45],
      [-59.2, -34.1],
      [-60.2, -33.3],
      [-60.7, -32.7],
    ],
  },
  'delta-ebro-delta-spain': {
    outline: [
      [0.55, 40.72],
      [0.72, 40.84],
      [0.95, 40.75],
      [0.75, 40.5],
      [0.55, 40.58],
    ],
    coast: 'all',
  },
  'delta-red-river-delta-vietnam': {
    outline: [
      [105.4, 21.3],
      [106, 21.2],
      [106.75, 21],
      [106.9, 20.6],
      [106.3, 19.9],
      [105.85, 19.9],
      [105.8, 20.6],
    ],
    coast: 'all',
  },
  'delta-senegal-river-delta-senegal-and-mauritania': {
    outline: [
      [-15.7, 16.5],
      [-16.1, 16.75],
      [-16.6, 16.5],
      [-16.6, 15.9],
      [-16.35, 15.95],
      [-16.1, 16.3],
    ],
    coast: 'all',
  },
  'delta-k-z-l-rmak-delta-turkey': {
    outline: [
      [35.85, 41.45],
      [35.85, 41.8],
      [36.2, 41.8],
      [36.25, 41.4],
      [36, 41.4],
    ],
    coast: 'all',
  },
  'delta-selenga-delta-russia': {
    outline: [
      [106.35, 52.05],
      [106.1, 52.25],
      [106.25, 52.4],
      [106.7, 52.42],
      [106.95, 52.2],
      [106.75, 52.05],
    ],
  },
  'delta-mahakam-delta-indonesia': {
    outline: [
      [117.2, -0.55],
      [117.6, -0.2],
      [117.75, -0.6],
      [117.5, -1.1],
      [117.2, -0.95],
    ],
    coast: 'all',
  },
  'delta-pearl-river-delta-china': {
    outline: [
      [112.7, 23],
      [113.3, 23.3],
      [114.1, 23],
      [114.2, 22.5],
      [113.9, 22.15],
      [113.4, 22.05],
      [112.9, 22.3],
    ],
  },
  'delta-yangtze-estuary-china': {
    water: [
      [120.5, 31.9],
      [120.9, 32.15],
      [121.9, 31.85],
      [122.1, 31.4],
      [121.95, 30.9],
      [121.4, 31.3],
      [120.9, 31.6],
    ],
  },
  'delta-thames-estuary-united-kingdom': {
    water: [
      [0.35, 51.4],
      [0.35, 51.55],
      [0.9, 51.65],
      [1.3, 51.65],
      [1.3, 51.35],
      [0.85, 51.3],
    ],
  },
  'delta-elbe-estuary-germany': {
    water: [
      [9.55, 53.7],
      [9.6, 53.85],
      [9, 54.03],
      [8.6, 54.05],
      [8.55, 53.85],
      [9, 53.75],
      [9.3, 53.75],
    ],
  },
  'delta-seine-estuary-france': {
    water: [
      [0.6, 49.35],
      [0.6, 49.52],
      [0, 49.52],
      [0, 49.36],
    ],
  },
  'delta-severn-estuary-united-kingdom': {
    water: [
      [-2.5, 51.75],
      [-2.9, 51.65],
      [-3.45, 51.42],
      [-3.45, 51.18],
      [-2.9, 51.2],
      [-2.5, 51.55],
    ],
  },
  'delta-loire-estuary-france': {
    water: [
      [-1.6, 47.15],
      [-1.6, 47.35],
      [-2.35, 47.35],
      [-2.35, 47.1],
    ],
  },
  'delta-gironde-estuary-france': {
    water: [
      [-0.5, 44.95],
      [-0.5, 45.25],
      [-0.9, 45.7],
      [-1.25, 45.65],
      [-1.22, 45.55],
      [-1.08, 45.45],
      [-0.85, 45.2],
      [-0.65, 44.95],
    ],
  },
  'delta-humber-estuary-united-kingdom': {
    water: [
      [-0.8, 53.65],
      [-0.75, 53.78],
      [0, 53.72],
      [0.13, 53.6],
      [0.1, 53.5],
      [-0.3, 53.55],
    ],
  },
  'delta-puget-sound-united-states': {
    water: [
      [-123.2, 47.35],
      [-123.1, 47],
      [-122.3, 47],
      [-122.1, 47.9],
      [-122.3, 48.45],
      [-122.65, 48.4],
      [-122.8, 48.15],
      [-122.6, 47.9],
      [-122.95, 47.7],
    ],
  },
  'delta-tagus-estuary-portugal': {
    water: [
      [-9.35, 38.6],
      [-9.35, 38.75],
      [-9.1, 38.8],
      [-8.95, 39],
      [-8.85, 39],
      [-8.8, 38.7],
      [-9, 38.6],
    ],
  },
  'delta-betsiboka-delta-madagascar': {
    water: [
      [46.1, -15.65],
      [46.45, -15.65],
      [46.65, -16.1],
      [46.5, -16.35],
      [46.2, -16.1],
    ],
  },
  'forest-borneo-rainforest': { island: true },
  'forest-yakushima-japan': { island: true },
  'forest-ardennes-belgium-luxembourg-and-france': { region: 'Ardennes' },
  'forest-congo-rainforest-dr-congo': {
    outline: [
      [10, 4],
      [18, 4],
      [26, 3.5],
      [30, 2],
      [29, -2],
      [24, -4.5],
      [18, -4],
      [11, -3],
      [9.5, 0],
    ],
    coast: true,
  },
  'forest-black-forest-germany': { osm: [3255371] },
  'forest-olympic-national-forest-united-states': { osm: [163767, 163769] },
  'forest-great-smoky-mountains-united-states': { osm: [2131838] },
  'forest-bia-owieza-forest-poland-and-belarus': {
    osm: [252148, 4096466, 14705359],
  },
  'forest-gir-forest-india': { osm: [9403363, 21061186] },
  'forest-harz-germany': { osm: [3734731] },
  'forest-new-forest-united-kingdom': { osm: [2678988] },
  'forest-redwood-national-park-united-states': { osm: [215231] },
  'forest-bwindi-impenetrable-forest-uganda': { osm: [934542] },
  'forest-khao-yai-thailand': { osm: [2971358] },
  'forest-thuringian-forest-germany': { osm: [2901217] },
  'forest-vienna-woods-austria': { osm: [2450802] },
  'forest-iguacu-atlantic-forest-brazil-and-argentina': {
    osm: [2639206, 3519998],
  },
  'forest-el-yunque-puerto-rico': { osm: [14175177] },
  'forest-bavarian-forest-germany': { osm: [611246] },
  'forest-daintree-rainforest-australia': { osm: [8478278] },
  'forest-manu-rainforest-peru': { osm: [11256967] },
  'forest-gunung-leuser-indonesia': { osm: [19979673] },
  'forest-taman-negara-malaysia': { osm: [2790347] },
  'forest-tai-forest-ivory-coast': { osm: [3588120] },
  'forest-darien-forest-panama': { osm: [3256775] },
  'forest-yasuni-rainforest-ecuador': { osm: [207723] },
  'forest-ituri-rainforest-dr-congo': { osm: [401017] },
  'forest-compiegne-forest-france': { osm: [3332038] },
  'forest-nyungwe-forest-rwanda': { osm: [1707121] },
  'forest-tijuca-forest-brazil': { osm: [1124490] },
  'forest-waipoua-forest-new-zealand': { osm: [3031364] },
  'forest-kakamega-forest-kenya': { osm: [14351764] },
  'forest-mabira-forest-uganda': { osm: [4450892] },
  'forest-orleans-forest-france': { osm: [17213374] },
  'forest-sundarbans-bangladesh-and-india': { osm: [14937802] },
  'forest-fontainebleau-forest-france': {
    outline: [
      [2.56, 48.4],
      [2.62, 48.47],
      [2.7, 48.47],
      [2.77, 48.41],
      [2.76, 48.36],
      [2.68, 48.33],
      [2.58, 48.36],
    ],
  },
  'forest-forest-of-dean-united-kingdom': {
    outline: [
      [-2.68, 51.73],
      [-2.62, 51.86],
      [-2.45, 51.86],
      [-2.48, 51.75],
      [-2.58, 51.7],
    ],
  },
  'forest-sherwood-forest-united-kingdom': {
    outline: [
      [-1.15, 53.12],
      [-1.15, 53.27],
      [-0.97, 53.27],
      [-1, 53.12],
    ],
  },
  'forest-aokigahara-japan': {
    outline: [
      [138.59, 35.47],
      [138.63, 35.5],
      [138.68, 35.49],
      [138.69, 35.45],
      [138.66, 35.42],
      [138.61, 35.44],
    ],
  },
  'forest-monteverde-cloud-forest-costa-rica': {
    outline: [
      [-84.85, 10.4],
      [-84.72, 10.4],
      [-84.66, 10.27],
      [-84.75, 10.2],
      [-84.84, 10.25],
    ],
  },
  'forest-landes-forest-france': {
    outline: [
      [-1.5, 43.6],
      [-0.3, 44.1],
      [-0.4, 44.5],
      [-1.1, 45.5],
      [-1.5, 45.5],
    ],
    coast: true,
  },
  'forest-tarkine-australia': {
    outline: [
      [144.5, -41.1],
      [145.3, -41.05],
      [145.75, -41.45],
      [145.6, -41.85],
      [145.2, -42],
      [144.7, -41.7],
    ],
    coast: true,
  },
  'forest-valdivian-rainforest-chile': {
    outline: [
      [-74.5, -37.5],
      [-71.6, -37.5],
      [-71.5, -41],
      [-71.8, -44],
      [-72.3, -47.5],
      [-76, -47.5],
    ],
    coast: true,
  },
  'forest-tongass-national-forest-alaska-united-states': {
    outline: [
      [-136.8, 58.2],
      [-135.5, 59.4],
      [-133.5, 58.4],
      [-131.8, 57],
      [-130.1, 55.9],
      [-130.1, 54.9],
      [-131.5, 54.7],
      [-133.5, 54.6],
      [-135.4, 56.2],
    ],
    coast: 'all',
  },
  'forest-great-bear-rainforest-canada': {
    outline: [
      [-130.6, 54.7],
      [-129.2, 54.9],
      [-127.5, 53.3],
      [-126.3, 52.3],
      [-125.3, 50.7],
      [-126.5, 50.4],
      [-128, 51.1],
      [-128.8, 52],
      [-130.4, 53.4],
    ],
    coast: 'all',
  },
  'forest-amazon-rainforest-near-manaus-brazil': AMAZON,
  'forest-amazon-rainforest-in-rondonia-brazil': AMAZON,
  'forest-amazon-rainforest-near-iquitos-peru': AMAZON,
}

/**
 * Natural Earth river numbers. Needed where a river changes name on the way,
 * or where another river is nearer to the pin.
 */
export const RIVER_NUMBERS: Record<string, number[]> = {
  // With the White and the Blue Nile.
  'river-nile-at-qena-egypt': [4, 14, 16, 17, 19, 73, 85],
  'river-nile-at-khartoum-sudan': [4, 14, 16, 17, 19, 73, 85],
  'river-danube-at-the-iron-gates-serbia-and-romania': [25, 38],
  'river-mississippi-river-at-memphis-united-states': [3, 156],
  'river-amazon-river-at-santarem-brazil': [2],
  'river-congo-river-at-kinshasa-dr-congo': [43, 45],
  'river-yellow-river-at-baotou-china': [66, 95],
  'river-rhine-at-the-loreley-germany': [105, 140, 150, 151],
  'river-yangtze-at-chongqing-china': [1, 15, 18],
  'river-euphrates-at-deir-ez-zor-syria': [62, 65, 69],
  'river-indus-river-at-sukkur-pakistan': [56, 63],
  'river-brahmaputra-river-at-guwahati-india': [42, 47, 51],
  'river-mekong-at-phnom-penh-cambodia': [40, 46],
  'river-columbia-river-at-bonneville-united-states': [64, 103],
  'river-dnieper-at-kyiv-ukraine': [116, 121],
  'river-tigris-at-baghdad-iraq': [120, 135],
  'river-amur-at-khabarovsk-russia': [72, 93],
  'river-lena-river-at-yakutsk-russia': [12, 21, 22],
  'river-ob-river-at-surgut-russia': [24, 114],
  'river-yukon-river-at-dawson-city-canada': [53],
  'river-murray-river-at-renmark-australia': [54, 97],
  'river-yenisei-at-krasnoyarsk-russia': [113, 145],
  'river-tagus-at-toledo-spain': [165, 198],
  'river-orange-river-at-vioolsdrif-south-africa-and-namibia': [98, 222],
}

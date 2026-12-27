import type { Category, Position } from '@game/core'

/** How to get the shape of a place. */
export type Rule =
  /** All Natural Earth regions with this name, or the part inside a box. */
  | {
      region: string
      box?: [west: number, south: number, east: number, north: number]
    }
  /** A Natural Earth sea, bay or estuary. */
  | { sea: string }
  /** The land around the pin, up to the coast. */
  | { island: true }
  /** Hand-drawn. "coast" cuts it to the real coastline. */
  | { outline: Position[]; coast?: true }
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
  // The images were framed around the whole thing.
  delta: (widthKm) => 0.3 * widthKm,
  forest: (widthKm) => 0.35 * widthKm,
}

const radii = (category: Category, sizes: Record<string, number>) =>
  Object.fromEntries(
    Object.entries(sizes).map(([slug, radiusKm]) => [
      `${category}-${slug}`,
      { radiusKm },
    ]),
  )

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

  'delta-rio-de-la-plata-argentina-and-uruguay': { sea: 'Río de la Plata' },
  'delta-chesapeake-bay-united-states': { sea: 'Chesapeake Bay' },
  'delta-san-francisco-bay-united-states': { sea: 'San Francisco Bay' },
  'delta-delaware-bay-united-states': { sea: 'Delaware Bay' },
  'delta-st-lawrence-estuary-canada': { sea: 'Saint Lawrence River' },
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
  },
  'delta-orinoco-delta-venezuela': {
    outline: [
      [-62.6, 8.6],
      [-61, 8.2],
      [-59.9, 8.5],
      [-60.8, 9.5],
      [-62.3, 10],
    ],
  },
  'delta-yangtze-estuary-china': {
    along: [
      [120.9, 31.85],
      [121.3, 31.7],
      [121.9, 31.3],
    ],
    km: 20,
  },
  'delta-thames-estuary-united-kingdom': {
    along: [
      [0.4, 51.46],
      [0.75, 51.49],
      [1.2, 51.55],
    ],
    km: 9,
  },
  'delta-elbe-estuary-germany': {
    along: [
      [9.4, 53.8],
      [9.1, 53.9],
      [8.7, 53.95],
    ],
    km: 8,
  },
  'delta-seine-estuary-france': {
    along: [
      [0.5, 49.45],
      [0.1, 49.43],
    ],
    km: 6,
  },
  'delta-puget-sound-united-states': {
    along: [
      [-122.45, 48.1],
      [-122.4, 47.6],
      [-122.5, 47.2],
    ],
    km: 15,
  },
  'delta-severn-estuary-united-kingdom': {
    along: [
      [-2.6, 51.6],
      [-3, 51.4],
      [-3.4, 51.3],
    ],
    km: 10,
  },
  'delta-pearl-river-delta-china': {
    along: [
      [113.5, 22.9],
      [113.7, 22.4],
      [113.9, 22.1],
    ],
    km: 30,
  },
  'delta-loire-estuary-france': {
    along: [
      [-1.7, 47.23],
      [-2.2, 47.27],
    ],
    km: 6,
  },
  'delta-parana-delta-argentina': {
    along: [
      [-59.5, -33.7],
      [-58.6, -34.2],
    ],
    km: 22,
  },
  'delta-gironde-estuary-france': {
    along: [
      [-0.6, 45.05],
      [-0.8, 45.35],
      [-1.1, 45.57],
    ],
    km: 7,
  },
  'delta-humber-estuary-united-kingdom': {
    along: [
      [-0.6, 53.7],
      [-0.2, 53.65],
      [0.1, 53.57],
    ],
    km: 7,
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

  'forest-borneo-rainforest': { island: true },
  'forest-yakushima-japan': { island: true },
  'forest-ardennes-belgium-luxembourg-and-france': { region: 'Ardennes' },
  'forest-bavarian-forest-germany': { region: 'Böhmerwald' },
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
  'forest-sundarbans-bangladesh-and-india': {
    outline: [
      [88.2, 22.3],
      [89.9, 22.4],
      [89.9, 21.8],
      [88.2, 21.6],
    ],
  },
  'forest-black-forest-germany': {
    along: [
      [7.95, 47.7],
      [8.2, 48.4],
      [8.45, 48.85],
    ],
    km: 20,
  },
  'forest-harz-germany': {
    along: [
      [10.35, 51.85],
      [11.15, 51.62],
    ],
    km: 16,
  },
  'forest-thuringian-forest-germany': {
    along: [
      [10.3, 50.95],
      [11, 50.5],
    ],
    km: 12,
  },
  'forest-tongass-national-forest-alaska-united-states': {
    along: [
      [-135.8, 58.8],
      [-133, 56.5],
      [-130.8, 55.2],
    ],
    km: 80,
  },
  'forest-great-bear-rainforest-canada': {
    along: [
      [-129.8, 54.5],
      [-127, 51.5],
    ],
    km: 70,
  },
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

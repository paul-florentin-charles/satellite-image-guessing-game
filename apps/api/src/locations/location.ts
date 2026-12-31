import {
  type Category,
  COUNTRY_SHOWN,
  type Coordinates,
  type Difficulty,
  type GameMode,
  shapeLength,
} from '@game/core'
import { COUNTRIES } from './countries.ts'
import fameData from './fame.json' with { type: 'json' }
import { shapes } from './shapes.ts'

export interface Location extends Coordinates {
  /**
   * Unique and permanent. Also the image file name, so never send it before
   * the guess.
   */
  id: string
  name: string
  /** Title of its English Wikipedia article. */
  article: string
  category: Category
  /** Per mode: a wide image does not help to find a name on the map. */
  difficulty: Record<GameMode, Difficulty>
  /** Ground width of the image. */
  widthKm: number
}

/** How well known a place is. Written by: npm run fame */
export interface Fame {
  /** The English Wikipedia article measured. */
  article: string
  dailyReaders: number
  /** Number of languages with an article about it. */
  languages: number
  /**
   * Readers who came from a search engine in a month, and articles from which
   * readers followed a link to it: the geometric mean of six languages.
   */
  searches: number
  mentions: number
}

export const fame: Record<string, Fame | undefined> = fameData

/**
 * How well known a place is, on one scale for all categories: 1 more is about
 * twice as well known. Searches count most, as they are what people ask for by
 * themselves. English readers count least: they are mostly American.
 */
export function known(id: string): number {
  const { searches, mentions, languages, dailyReaders } =
    fame[id] ?? NOT_MEASURED
  return (
    Math.log2(searches + 1) * 0.45 +
    Math.log2(mentions + 1) * 0.2 +
    Math.log2(languages + 1) * 0.2 +
    Math.log2(dailyReaders + 1) * 0.15
  )
}

const NOT_MEASURED = { searches: 0, mentions: 0, languages: 0, dailyReaders: 0 }

/** Being ten times as large counts as much as being twice as well known. */
const SIZE_WEIGHT = 0.3

/** Higher is easier. A large city is no easier than a small one. */
const easiness = (id: string, category: Category, sizeKm: number): number =>
  known(id) + (category === 'city' ? 0 : Math.log2(sizeKm) * SIZE_WEIGHT)

/** For a town by a river that is not one of our cities. */
const SMALL_TOWN = 5

/**
 * What helps to recognise the image. That of a river shows one stretch, so the
 * town there counts as much as the river: Vienna for "Danube at Vienna".
 */
function easinessOfImage(id: string, category: Category, widthKm: number) {
  // Behind the others, not to take the few easy places from them.
  if (PLAIN_IMAGES.has(id)) return easiness(id, category, widthKm) - 3
  if (category !== 'river') return easiness(id, category, widthKm)
  const town = id.replace(/^river-.*?-at-/, 'city-')
  return (known(id) + (fame[town] ? known(town) : SMALL_TOWN)) / 2
}

/**
 * A place gets the first level that it fits: in the easiest part of its
 * category, and known well enough whatever its category. Or it is so well
 * known that nothing harder would do.
 */
const LEVELS: {
  level: Difficulty
  part: number
  atLeast: number
  alwaysFrom: number
}[] = [
  { level: 'easy', part: 0.12, atLeast: 6.4, alwaysFrom: 10 },
  { level: 'medium', part: 0.37, atLeast: 5, alwaysFrom: 8.8 },
  { level: 'hard', part: 0.67, atLeast: 0, alwaysFrom: 7.5 },
  { level: 'very-hard', part: 0.85, atLeast: 0, alwaysFrom: Infinity },
]

/** Fewer would come back in every game. */
const FEWEST = 14

/**
 * Everyone searches for every country, even for the ones few could place. So
 * only the order counts, and more of them are easy.
 */
const COUNTRY_PARTS: Partial<Record<Difficulty, number>> = {
  easy: 0.2,
  medium: 0.5,
  hard: 0.75,
  'very-hard': 0.9,
}

/** The difficulty of each id, from how much easier than others it is. */
function rank(
  easiness: Map<string, number>,
  category: Category,
): Map<string, Difficulty> {
  const sorted = [...easiness].sort(([, a], [, b]) => b - a)
  return new Map(
    sorted.map(([id], index) => {
      const share = index / sorted.length
      const fit = LEVELS.find(({ level, part, atLeast, alwaysFrom }) =>
        category === 'country'
          ? share < (COUNTRY_PARTS[level] ?? 1)
          : known(id) >= alwaysFrom ||
            (known(id) >= atLeast &&
              (share < part || (level === 'easy' && index < FEWEST))),
      )
      return [id, fit?.level ?? 'extreme']
    }),
  )
}

/**
 * Famous names whose image shows only fields or small towns, like many others.
 * Never easier than hard to guess from it.
 */
export const PLAIN_IMAGES = new Set([
  'plateau-ozarks-united-states',
  'plateau-fouta-djallon-guinea',
  'plain-salisbury-plain-united-kingdom',
  'landmark-somme-battlefield-france',
  'landmark-verdun-france',
  'landmark-waterloo-belgium',
  'landmark-austerlitz-czech-republic',
  'landmark-borodino-russia',
  'landmark-cannae-italy',
  'landmark-teutoburg-forest-battlefield-germany',
  'landmark-sparta-greece',
  'landmark-mycenae-greece',
  'landmark-hastings-battlefield-united-kingdom',
  'landmark-agincourt-france',
  'landmark-gettysburg-united-states',
  'landmark-antietam-united-states',
  'landmark-little-bighorn-united-states',
  'landmark-wounded-knee-united-states',
  'landmark-monte-cassino-italy',
  'landmark-passchendaele-belgium',
  'landmark-alesia-france',
  'landmark-olympia-greece',
  'landmark-crecy-france',
  'landmark-bannockburn-united-kingdom',
  'landmark-bosworth-field-united-kingdom',
  'landmark-grunwald-poland',
  'landmark-mohacs-hungary',
  'landmark-poltava-ukraine',
  'landmark-sedan-france',
  'landmark-isandlwana-south-africa',
  'landmark-plassey-india',
  'landmark-nalanda-india',
  'landmark-xanadu-china',
  'landmark-karakorum-mongolia',
  'landmark-megiddo-israel',
  'landmark-manzikert-turkey',
  'landmark-tunguska-russia',
  'ancient-city-uruk-iraq',
  'ancient-city-harappa-pakistan',
  'disaster-spitak-earthquake-armenia',
  'disaster-tangshan-earthquake-china',
  'disaster-muzaffarabad-earthquake-pakistan',
  'disaster-wenchuan-earthquake-china',
  'disaster-huaxian-earthquake-china',
  'disaster-bhuj-earthquake-india',
  'disaster-armero-mudflow-colombia',
  'disaster-lake-nyos-disaster-cameroon',
  'disaster-johnstown-flood-united-states',
  'disaster-greenville-flood-united-states',
  'disaster-peshtigo-fire-united-states',
  'disaster-kinglake-bushfire-australia',
  'disaster-paradise-wildfire-united-states',
  'disaster-dust-bowl-united-states',
  'disaster-korem-famine-ethiopia',
  'landmark-katyn-russia',
  'landmark-srebrenica-bosnia-and-herzegovina',
  'landmark-compiegne-france',
  'landmark-guernica-spain',
  'landmark-appomattox-court-house-united-states',
  'landmark-titusville-oil-well-united-states',
  'landmark-spindletop-united-states',
  'landmark-reggane-algeria',
  'landmark-lockerbie-united-kingdom',
  'landmark-la-isabela-dominican-republic',
  'landmark-canossa-italy',
  'landmark-varennes-france',
  'landmark-oradour-sur-glane-france',
  'landmark-lidice-czech-republic',
  'landmark-treblinka-poland',
  'landmark-lascaux-france',
  'landmark-cave-of-altamira-spain',
  'landmark-sterkfontein-south-africa',
  'landmark-monte-verde-chile',
  'landmark-sutton-hoo-united-kingdom',
  'landmark-my-lai-vietnam',
  'landmark-cu-chi-tunnels-vietnam',
  'landmark-choeung-ek-cambodia',
  'landmark-jonestown-guyana',
  'landmark-la-higuera-bolivia',
  'landmark-glenrowan-australia',
  'landmark-woodstock-festival-united-states',
  'battle-rzhev-russia',
  'battle-bir-hakeim-libya',
  'battle-remagen-germany',
  'battle-hurtgen-forest-germany',
  'battle-tannenberg-poland',
  'battle-chemin-des-dames-france',
  'battle-cambrai-france',
  'battle-belleau-wood-france',
  'battle-eylau-russia',
  'battle-arcole-italy',
  'battle-valmy-france',
  'battle-berezina-belarus',
  'battle-bailen-spain',
  'battle-fontenoy-belgium',
  'battle-malplaquet-france',
  'battle-almansa-spain',
  'battle-naseby-united-kingdom',
  'battle-boyne-ireland',
  'battle-flodden-united-kingdom',
  'battle-towton-united-kingdom',
  'battle-stamford-bridge-united-kingdom',
  'battle-poitiers-france',
  'battle-bouvines-france',
  'battle-las-navas-de-tolosa-spain',
  'battle-aljubarrota-portugal',
  'battle-pharsalus-greece',
  'battle-plataea-greece',
  'battle-leuctra-greece',
  'battle-kadesh-syria',
  'battle-ain-jalut-israel',
  'battle-chaldiran-iran',
  'battle-kulikovo-russia',
  'battle-lexington-united-states',
  'battle-saratoga-united-states',
  'battle-bull-run-united-states',
  'battle-shiloh-united-states',
  'battle-chickamauga-united-states',
  'battle-carabobo-venezuela',
  'battle-tuyuti-paraguay',
  'battle-blood-river-south-africa',
  'battle-rorkes-drift-south-africa',
  'battle-alcacer-quibir-morocco',
  'battle-long-tan-vietnam',
  'battle-tours-france',
  'disaster-chillan-earthquake-chile',
  'disaster-new-madrid-earthquakes-united-states',
  'disaster-irpinia-earthquake-italy',
  'disaster-amizmiz-earthquake-morocco',
  'disaster-killari-earthquake-india',
  'disaster-haiyuan-earthquake-china',
  'disaster-st-francis-dam-failure-united-states',
  'disaster-morbi-flood-india',
  'disaster-teresopolis-mudslides-brazil',
  'disaster-joplin-tornado-united-states',
  'disaster-murphysboro-tornado-united-states',
  'disaster-hinckley-fire-united-states',
  'disaster-skibbereen-famine-ireland',
  'disaster-aberfan-disaster-united-kingdom',
  'river-thames-at-oxford-united-kingdom',
  'river-severn-at-shrewsbury-united-kingdom',
  'river-trent-at-nottingham-united-kingdom',
  'river-meuse-at-dinant-belgium',
  'river-moselle-at-bernkastel-kues-germany',
  'river-main-at-wurzburg-germany',
  'river-loire-at-saumur-france',
  'river-vltava-at-cesky-krumlov-czech-republic',
  'river-danube-at-passau-germany',
  'river-vistula-at-krakow-poland',
  'river-elbe-at-magdeburg-germany',
  'river-sutlej-at-bahawalpur-pakistan',
  'forest-teutoburg-forest-germany',
  'forest-pando-united-states',
  'forest-congaree-united-states',
  'forest-ashdown-forest-united-kingdom',
  'forest-pisgah-national-forest-united-states',
  'peak-mount-mitchell-united-states',
  'peak-mount-marcy-united-states',
  'peak-huangshan-china',
  'peak-adams-peak-sri-lanka',
  'peak-fansipan-vietnam',
  'peak-scafell-pike-united-kingdom',
  'peak-pico-duarte-dominican-republic',
  'peak-devils-tower-united-states',
  'desert-darvaza-gas-crater-turkmenistan',
  'region-iowa-united-states',
  'region-arkansas-united-states',
  'region-tennessee-united-states',
  'region-kansas-united-states',
  'region-oklahoma-united-states',
  'region-nebraska-united-states',
  'region-hesse-germany',
  'region-brandenburg-germany',
  'region-guizhou-china',
  'region-hunan-china',
  'region-hubei-china',
])

const fromImage = (id: string, level: Difficulty): Difficulty =>
  PLAIN_IMAGES.has(id) && ['easy', 'medium'].includes(level) ? 'hard' : level

function placeKm(id: string): number {
  const shape = shapes[id]
  // A new place has no shape yet.
  return Math.max(1, shape ? shapeLength(shape) / 1000 : 0)
}

/** The coordinates are where the pin goes: the centre of the image. */
type Row = [
  /** Never change it: the history of players refers to it. */
  id: string,
  name: string,
  lat: number,
  lon: number,
  widthKm: number,
  /** Leave out to link to the article its fame is measured from. */
  article?: string,
]

/**
 * The difficulty is relative to the category, so that each one has places for
 * every difficulty. The hardest levels are smaller, to keep out places
 * that many people know.
 */
export function places(category: Category, rows: Row[]): Location[] {
  const guess = rank(
    new Map(
      rows.map(([id, , , , widthKm]) => [
        id,
        easinessOfImage(id, category, widthKm),
      ]),
    ),
    category,
  )
  const find = rank(
    new Map(rows.map(([id]) => [id, easiness(id, category, placeKm(id))])),
    category,
  )
  return rows.map(([id, name, lat, lon, widthKm, ownArticle]) => ({
    id,
    name,
    article: ownArticle ?? fame[id]?.article ?? name,
    category,
    lat,
    lon,
    widthKm,
    difficulty: {
      guess: fromImage(id, guess.get(id) ?? 'extreme'),
      find: find.get(id) ?? 'extreme',
    },
  }))
}

/**
 * What to ask for when the place has to be found by name. Any stretch of the
 * Nile or part of the Amazon rainforest counts, so none is singled out.
 */
export function nameToFind({ category, name }: Location): string {
  if (category === 'river') return name.replace(/ at .*/, '')
  if (category === 'forest') return name.replace(/ (near|in) .*/, '')
  return name
}

/** What the player reads. In harder games, the country would help too much. */
export function prompt(place: Location, difficulty: Difficulty): string {
  const name = nameToFind(place)
  if (!COUNTRY_SHOWN[difficulty]) return withoutCountry(name)
  const countries = COUNTRIES[name]
  return countries ? `${name}, ${countries}` : name
}

/** What tells places apart stays: "Isabela, Galápagos". */
export const withoutCountry = (name: string): string =>
  // The last part, or a list such as "Venezuela, Guyana and Brazil".
  name.replace(/, [^,]*((, [^,]*)*, [^,]* and [^,]*)?$/, '')

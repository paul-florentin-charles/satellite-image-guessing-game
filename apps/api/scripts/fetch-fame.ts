// Measures how well known each location is, from its English Wikipedia
// article: daily readers and the number of languages it exists in. The result
// feeds the difficulty. Locations already measured are kept; use --force to
// measure them all again.
import { readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { setTimeout as sleep } from 'node:timers/promises'
import { distanceMeters } from '@game/core'
import { type Location, locations } from '../src/locations/index.ts'
import type { Fame } from '../src/locations/location.ts'

/**
 * For places whose article is not simply their name up to the first comma,
 * year or "at".
 * Deltas and estuaries use their river, unless their own
 * article is well read: few are.
 */
const ARTICLES: Record<string, string> = {
  'landmark-tunguska-russia': 'Tunguska event',
  'landmark-fukushima-daiichi-japan': 'Fukushima nuclear accident',
  'landmark-roswell-united-states': 'Roswell incident',
  'landmark-san-salvador-island-the-bahamas': 'San Salvador Island',
  'landmark-three-mile-island-united-states': 'Three Mile Island accident',
  'landmark-promontory-summit-united-states':
    'Golden Spike National Historical Park',
  'ancient-city-cyrene-libya': 'Cyrene, Libya',
  'ancient-city-mesa-verde-united-states': 'Mesa Verde National Park',
  'country-georgia': 'Georgia (country)',
  'country-micronesia': 'Federated States of Micronesia',
  'country-dr-congo': 'Democratic Republic of the Congo',
  'region-victoria-australia': 'Victoria (state)',
  'region-galicia-spain': 'Galicia (Spain)',
  'region-basque-country-spain': 'Basque Country (autonomous community)',
  'region-lapland-finland': 'Lapland (Finland)',
  'region-canterbury-new-zealand': 'Canterbury Region',
  'region-acre-brazil': 'Acre (state)',
  'region-chihuahua-mexico': 'Chihuahua (state)',
  'region-tyrol-austria': 'Tyrol (federal state)',
  'region-limpopo-south-africa': 'Limpopo',
  'region-santa-cruz-province-argentina': 'Santa Cruz Province, Argentina',
  'region-loreto-department-peru': 'Department of Loreto',
  'region-chukotka-russia': 'Chukotka Autonomous Okrug',
  'region-nakhchivan-azerbaijan': 'Nakhchivan Autonomous Republic',
  // The event rather than the town of today.
  'landmark-dunkirk-france': 'Dunkirk evacuation',
  'landmark-arnhem-netherlands': 'Battle of Arnhem',
  'landmark-bastogne-belgium': 'Siege of Bastogne',
  'landmark-monte-cassino-italy': 'Battle of Monte Cassino',
  'landmark-anzio-italy': 'Battle of Anzio',
  'landmark-el-alamein-egypt': 'Second Battle of El Alamein',
  'landmark-tobruk-libya': 'Siege of Tobruk',
  'landmark-prokhorovka-russia': 'Battle of Prokhorovka',
  'landmark-peleliu-palau': 'Battle of Peleliu',
  'landmark-los-alamos-united-states': 'Los Alamos National Laboratory',
  'landmark-trinity-site-united-states': 'Trinity (nuclear test)',
  'landmark-chernobyl-ukraine': 'Chernobyl disaster',
  'landmark-peenemunde-germany': 'Peenemünde Army Research Center',
  'landmark-verdun-france': 'Battle of Verdun',
  'landmark-somme-battlefield-france': 'Battle of the Somme',
  'landmark-passchendaele-belgium': 'Battle of Passchendaele',
  'landmark-vimy-ridge-france': 'Battle of Vimy Ridge',
  'landmark-anzac-cove-turkey': 'ANZAC Cove',
  'landmark-caporetto-slovenia': 'Battle of Caporetto',
  'landmark-waterloo-belgium': 'Battle of Waterloo',
  'landmark-austerlitz-czech-republic': 'Battle of Austerlitz',
  'landmark-borodino-russia': 'Battle of Borodino',
  'landmark-cape-trafalgar-spain': 'Battle of Trafalgar',
  'landmark-marengo-italy': 'Battle of Marengo',
  'landmark-wagram-austria': 'Battle of Wagram',
  'landmark-aboukir-bay-egypt': 'Battle of the Nile',
  'landmark-actium-greece': 'Battle of Actium',
  'landmark-marathon-greece': 'Battle of Marathon',
  'landmark-thermopylae-greece': 'Battle of Thermopylae',
  'landmark-salamis-strait-greece': 'Battle of Salamis',
  'landmark-cannae-italy': 'Battle of Cannae',
  'landmark-alesia-france': 'Battle of Alesia',
  'landmark-teutoburg-forest-battlefield-germany':
    'Battle of the Teutoburg Forest',
  'landmark-olympia-greece': 'Olympia, Greece',
  'landmark-chaeronea-greece': 'Battle of Chaeronea (338 BC)',
  'landmark-megiddo-israel': 'Tel Megiddo',
  'landmark-hastings-battlefield-united-kingdom': 'Battle of Hastings',
  'landmark-agincourt-france': 'Battle of Agincourt',
  'landmark-crecy-france': 'Battle of Crécy',
  'landmark-bannockburn-united-kingdom': 'Battle of Bannockburn',
  'landmark-culloden-united-kingdom': 'Battle of Culloden',
  'landmark-bosworth-field-united-kingdom': 'Battle of Bosworth Field',
  'landmark-grunwald-poland': 'Battle of Grunwald',
  'landmark-manzikert-turkey': 'Battle of Manzikert',
  'landmark-horns-of-hattin-israel': 'Battle of Hattin',
  'landmark-mohacs-hungary': 'Battle of Mohács',
  'landmark-poltava-ukraine': 'Battle of Poltava',
  'landmark-lutzen-germany': 'Battle of Lützen (1632)',
  'landmark-rocroi-france': 'Battle of Rocroi',
  'landmark-blenheim-germany': 'Battle of Blenheim',
  'landmark-balaklava-ukraine': 'Battle of Balaclava',
  'landmark-sedan-france': 'Battle of Sedan',
  'landmark-solferino-italy': 'Battle of Solferino',
  'landmark-gettysburg-united-states': 'Battle of Gettysburg',
  'landmark-antietam-united-states': 'Battle of Antietam',
  'landmark-little-bighorn-united-states': 'Battle of the Little Bighorn',
  'landmark-yorktown-united-states': 'Siege of Yorktown',
  'landmark-jamestown-united-states': 'Jamestown, Virginia',
  'landmark-the-alamo-united-states': 'Battle of the Alamo',
  'landmark-vicksburg-united-states': 'Siege of Vicksburg',
  'landmark-wounded-knee-united-states': 'Wounded Knee Massacre',
  'landmark-bay-of-pigs-cuba': 'Bay of Pigs Invasion',
  'landmark-ayacucho-peru': 'Battle of Ayacucho',
  'landmark-boyaca-bridge-colombia': 'Battle of Boyacá',
  'landmark-cajamarca-peru': 'Battle of Cajamarca',
  'landmark-goose-green-falkland-islands': 'Battle of Goose Green',
  'landmark-plains-of-abraham-canada': 'Battle of the Plains of Abraham',
  'landmark-isandlwana-south-africa': 'Battle of Isandlwana',
  'landmark-spion-kop-south-africa': 'Battle of Spion Kop',
  'landmark-adwa-ethiopia': 'Battle of Adwa',
  'landmark-dien-bien-phu-vietnam': 'Battle of Dien Bien Phu',
  'landmark-khe-sanh-vietnam': 'Siege of Khe Sanh',
  'landmark-sekigahara-japan': 'Battle of Sekigahara',
  'landmark-bridge-on-the-river-kwai-thailand': 'Burma Railway',
  'landmark-plassey-india': 'Battle of Plassey',
  'landmark-panipat-india': 'First Battle of Panipat',
  'landmark-haldighati-india': 'Battle of Haldighati',
  'landmark-nalanda-india': 'Nalanda mahavihara',
  'landmark-red-cliffs-china': 'Battle of Red Cliffs',
  'landmark-marco-polo-bridge-china': 'Marco Polo Bridge incident',
  'landmark-xanadu-china': 'Shangdu',
  'landmark-port-arthur-australia': 'Port Arthur, Tasmania',
  'landmark-waitangi-new-zealand': 'Treaty of Waitangi',
  'landmark-kokoda-papua-new-guinea': 'Kokoda Track campaign',
  'city-encarnacion-paraguay': 'Encarnación, Paraguay',
  'city-cuenca-ecuador': 'Cuenca, Ecuador',
  'city-chita-russia': 'Chita, Zabaykalsky Krai',
  'city-santarem-brazil': 'Santarém, Pará',
  'city-duluth-united-states': 'Duluth, Minnesota',
  'city-darwin-australia': 'Darwin, Northern Territory',
  'desert-painted-desert-united-states': 'Painted Desert (Arizona)',
  'forest-paimpont-forest-france': 'Paimpont forest',
  'monument-my-son-vietnam': 'Mỹ Sơn Sanctuary',
  'city-cartagena-colombia': 'Cartagena, Colombia',
  'lake-lake-albert-uganda-and-dr-congo': 'Lake Albert (Africa)',
  'lake-mar-chiquita-argentina': 'Mar Chiquita Lake (Córdoba)',
  'river-don-at-rostov-on-don-russia': 'Don (river)',
  'river-rio-negro-at-novo-airao-brazil': 'Rio Negro (Amazon)',
  'river-kura-at-tbilisi-georgia': 'Kura (South Caucasus river)',
  'river-salween-at-mawlamyine-myanmar': 'Salween River',
  'river-kolyma-at-srednekolymsk-russia': 'Kolyma (river)',
  'volcano-mount-meru-tanzania': 'Mount Meru (Tanzania)',
  'volcano-mount-nemrut-turkey': 'Nemrut (volcano)',
  'volcano-santa-maria-guatemala': 'Santa María (volcano)',
  'island-bougainville-papua-new-guinea': 'Bougainville Island',
  'island-sao-tome': 'São Tomé Island',
  'delta-dnieper-estuary-ukraine': 'Dnieper',
  'delta-gambia-estuary-the-gambia': 'Gambia River',
  'delta-shannon-estuary-ireland': 'River Shannon',
  'delta-mouth-of-the-congo-dr-congo-and-angola': 'Congo River',
  'delta-parnaiba-delta-brazil': 'Parnaíba River',
  'delta-pechora-delta-russia': 'Pechora (river)',
  'delta-rufiji-delta-tanzania': 'Rufiji River',
  'delta-kura-delta-azerbaijan': 'Kura (South Caucasus river)',
  'delta-terek-delta-russia': 'Terek (river)',
  'delta-evros-delta-greece-and-turkey': 'Maritsa',
  'delta-mouth-of-the-shatt-al-arab-iraq-and-iran': 'Shatt al-Arab',
  'delta-mahanadi-delta-india': 'Mahanadi',
  'delta-fly-river-delta-papua-new-guinea': 'Fly River',
  'delta-saloum-delta-senegal': 'Saloum',
  'delta-ogooue-delta-gabon': 'Ogooué River',
  'delta-copper-river-delta-united-states': 'Copper River (Alaska)',
  'delta-kuban-delta-russia': 'Kuban (river)',
  'delta-indigirka-delta-russia': 'Indigirka',
  'forest-grunewald-germany': 'Grunewald (forest)',
  'forest-salonga-forest-dr-congo': 'Salonga National Park',
  'forest-korup-forest-cameroon': 'Korup National Park',
  'forest-ranomafana-forest-madagascar': 'Ranomafana National Park',
  'forest-masoala-forest-madagascar': 'Masoala National Park',
  'forest-kibale-forest-uganda': 'Kibale National Park',
  'forest-kakum-forest-ghana': 'Kakum National Park',
  'forest-lope-forest-gabon': 'Lopé National Park',
  'forest-sinharaja-forest-sri-lanka': 'Sinharaja Forest Reserve',
  'forest-chiribiquete-forest-colombia': 'Chiribiquete National Park',
  'forest-braulio-carrillo-forest-costa-rica': 'Braulio Carrillo National Park',
  'forest-muir-woods-united-states': 'Muir Woods National Monument',
  'forest-knysna-forest-south-africa': 'Knysna–Amatole montane forests',
  'desert-etosha-pan-namibia': 'Etosha pan',
  'river-po-at-cremona-italy': 'Po (river)',
  'mountain-sierra-nevada-spain': 'Sierra Nevada (Spain)',
  'monument-christ-the-redeemer-brazil': 'Christ the Redeemer (statue)',
  'delta-severn-estuary-united-kingdom': 'River Severn',
  'delta-vistula-delta-poland': 'Vistula',
  'delta-k-z-l-rmak-delta-turkey': 'Kızılırmak River',
  'delta-godavari-delta-india': 'Godavari River',
  'delta-krishna-delta-india': 'Krishna River',
  'delta-colorado-river-delta-mexico': 'Colorado River',
  'delta-yangtze-estuary-china': 'Yangtze',
  'delta-senegal-river-delta-senegal-and-mauritania': 'Senegal River',
  'delta-parana-delta-argentina': 'Paraná River',
  'desert-great-sand-dunes-united-states':
    'Great Sand Dunes National Park and Preserve',
  'desert-lencois-maranhenses-brazil': 'Lençóis Maranhenses National Park',
  'forest-redwood-national-park-united-states':
    'Redwood National and State Parks',
  'forest-compiegne-forest-france': 'Forest of Compiègne',
  'forest-orleans-forest-france': 'Forest of Orléans',
  'volcano-katla-iceland': 'Katla (volcano)',
  'forest-el-yunque-puerto-rico': 'El Yunque National Forest',
  'forest-darien-forest-panama': 'Darién National Park',
  'forest-manu-rainforest-peru': 'Manú National Park',
  'forest-yasuni-rainforest-ecuador': 'Yasuní National Park',
  'forest-khao-yai-thailand': 'Khao Yai National Park',
  'forest-gunung-leuser-indonesia': 'Gunung Leuser National Park',
  'forest-gir-forest-india': 'Gir National Park',
  'forest-amazon-rainforest-near-iquitos-peru': 'Iquitos',
  'forest-amazon-rainforest-in-rondonia-brazil': 'Rondônia',
  'peninsula-italian-peninsula': 'Italy',
  'monument-pyramids-of-giza-egypt': 'Great Pyramid of Giza',
  'city-new-york-united-states': 'New York City',
  'city-washington-d-c-united-states': 'Washington, D.C.',
  'mountain-patagonian-andes-chile-and-argentina': 'Patagonia',
  'volcano-taal-philippines': 'Taal Volcano',
  'volcano-villarrica-chile': 'Villarrica (volcano)',
  'island-newfoundland-canada': 'Newfoundland (island)',
  'island-isabela-galapagos-ecuador': 'Isabela Island (Galápagos)',
  'island-sao-miguel-azores-portugal': 'São Miguel Island',
  'peninsula-sinai-egypt': 'Sinai Peninsula',
  'desert-sahara-grand-erg-oriental-algeria': 'Sahara',
  'desert-white-sands-united-states': 'White Sands National Park',
  'forest-borneo-rainforest': 'Borneo',
  'forest-congo-rainforest-dr-congo': 'Congo Basin',
  'forest-iguacu-atlantic-forest-brazil-and-argentina': 'Iguaçu National Park',
  'forest-amazon-rainforest-near-manaus-brazil': 'Amazon rainforest',
  'forest-landes-forest-france': 'Landes forest',
  'forest-monteverde-cloud-forest-costa-rica':
    'Monteverde Cloud Forest Reserve',
  'forest-bwindi-impenetrable-forest-uganda':
    'Bwindi Impenetrable National Park',
  'forest-valdivian-rainforest-chile': 'Valdivian temperate forests',
  'forest-tai-forest-ivory-coast': 'Taï National Park',
  'forest-olympic-national-forest-united-states': 'Olympic National Park',
  'delta-nile-delta-egypt': 'Nile',
  'delta-mississippi-delta-united-states': 'Mississippi River',
  'delta-ganges-delta-bangladesh-and-india': 'Ganges',
  'delta-mouth-of-the-amazon-brazil': 'Amazon River',
  'delta-thames-estuary-united-kingdom': 'River Thames',
  'delta-po-delta-italy': 'Po (river)',
  'delta-danube-delta-romania-and-ukraine': 'Danube',
  'delta-tagus-estuary-portugal': 'Tagus',
  'delta-seine-estuary-france': 'Seine',
  'delta-rhone-delta-france': 'Rhône',
  'delta-gironde-estuary-france': 'Garonne',
  'delta-ebro-delta-spain': 'Ebro',
  'delta-rhine-and-meuse-delta-netherlands': 'Rhine',
  'delta-volga-delta-russia': 'Volga',
  'delta-mekong-delta-vietnam': 'Mekong',
  'delta-niger-delta-nigeria': 'Niger River',
  'delta-elbe-estuary-germany': 'Elbe',
  'delta-st-lawrence-estuary-canada': 'St. Lawrence River',
  'delta-loire-estuary-france': 'Loire',
  'delta-lena-delta-russia': 'Lena (river)',
  'delta-yukon-delta-united-states': 'Yukon River',
  'delta-irrawaddy-delta-myanmar': 'Irrawaddy River',
  'delta-orinoco-delta-venezuela': 'Orinoco',
  'delta-yellow-river-delta-china': 'Yellow River',
  'delta-indus-delta-pakistan': 'Indus River',
  'delta-betsiboka-delta-madagascar': 'Betsiboka River',
  'delta-zambezi-delta-mozambique': 'Zambezi',
  'delta-red-river-delta-vietnam': 'Red River (Asia)',
  'delta-mahakam-delta-indonesia': 'Mahakam River',
  'delta-selenga-delta-russia': 'Selenga River',
  'delta-mackenzie-delta-canada': 'Mackenzie River',
}

const BATCH = 50
const ATTEMPTS = 5
const fameFile = new URL('../src/locations/fame.json', import.meta.url)

interface Page {
  title: string
  missing?: boolean
  pageprops?: { wikibase_item?: string; disambiguation?: string }
  coordinates?: { lat: number; lon: number }[]
  pageviews?: Record<string, number | null>
}

interface QueryResponse {
  continue?: Record<string, string>
  query: {
    normalized?: { from: string; to: string }[]
    redirects?: { from: string; to: string }[]
    pages: Page[]
  }
}

async function get<T>(
  host: string,
  params: Record<string, string>,
  attempt = 1,
): Promise<T> {
  const query = new URLSearchParams({
    format: 'json',
    formatversion: '2',
    ...params,
  })
  const response = await fetch(`https://${host}/w/api.php?${query}`, {
    headers: { 'user-agent': 'node-script/1.0' },
    signal: AbortSignal.timeout(60_000),
  })
  if (response.status === 429 && attempt < ATTEMPTS) {
    const seconds = Number(response.headers.get('retry-after')) || 10
    console.log(`${host} asks to wait ${seconds} s`)
    await sleep(seconds * 1000)
    return get(host, params, attempt + 1)
  }
  if (!response.ok) throw new Error(`${host} answered ${response.status}`)
  // Stay well below the rate limit.
  await sleep(500)
  return (await response.json()) as T
}

const articleOf = ({ id, name }: Location) =>
  ARTICLES[id] ?? name.replace(/(,| at | \((AD )?\d).*/, '')

function median(values: number[]): number {
  const sorted = values.toSorted((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)] ?? 0
}

/** The article's pages by requested title, following redirects. */
async function fetchPages(titles: string[]): Promise<Map<string, Page>> {
  const pages = new Map<string, Page>()
  const renamed = new Map<string, string>()
  let next: Record<string, string> | undefined = {}
  while (next) {
    const { query, ...rest }: QueryResponse = await get('en.wikipedia.org', {
      action: 'query',
      redirects: '1',
      prop: 'pageprops|coordinates|pageviews',
      colimit: 'max',
      titles: titles.join('|'),
      ...next,
    })
    for (const { from, to } of [
      ...(query.normalized ?? []),
      ...(query.redirects ?? []),
    ]) {
      renamed.set(from, to)
    }
    for (const page of query.pages) {
      pages.set(page.title, { ...pages.get(page.title), ...page })
    }
    next = rest.continue
  }
  const resolve = (title: string): string => {
    const to = renamed.get(title)
    return to ? resolve(to) : title
  }
  return new Map(
    titles.flatMap((title) => {
      const page = pages.get(resolve(title))
      return page ? [[title, page] as const] : []
    }),
  )
}

async function fetchLanguages(items: string[]): Promise<Map<string, number>> {
  const { entities } = await get<{
    entities: Record<string, { sitelinks?: Record<string, unknown> }>
  }>('www.wikidata.org', {
    action: 'wbgetentities',
    props: 'sitelinks',
    ids: items.join('|'),
  })
  const notLanguages = /^(commons|species|meta|wikidata|abstract|sources)wiki$/
  return new Map(
    Object.entries(entities).map(([item, { sitelinks = {} }]) => [
      item,
      Object.keys(sitelinks).filter(
        (site) => site.endsWith('wiki') && !notLanguages.test(site),
      ).length,
    ]),
  )
}

const force = process.argv.includes('--force')
const known: Record<string, Fame> = JSON.parse(readFileSync(fameFile, 'utf8'))
const fame = new Map(
  Object.entries(known).filter(([id]) => locations.some((l) => l.id === id)),
)
const todo = locations.filter((l) => force || !fame.has(l.id))
console.log(`${todo.length} of ${locations.length} places to measure`)

for (let i = 0; i < todo.length; i += BATCH) {
  const batch = todo.slice(i, i + BATCH)
  const pages = await fetchPages([...new Set(batch.map(articleOf))])
  const items = [...pages.values()].flatMap(
    (page) => page.pageprops?.wikibase_item ?? [],
  )
  const languages = await fetchLanguages([...new Set(items)])
  for (const location of batch) {
    const page = pages.get(articleOf(location))
    const item = page?.pageprops?.wikibase_item
    if (!page || !item || page.pageprops?.disambiguation !== undefined) {
      console.error(`${location.id}: no article "${articleOf(location)}"`)
      process.exitCode = 1
      continue
    }
    const at = page.coordinates?.[0]
    const km = at && distanceMeters(at, location) / 1000
    // An article chosen by hand is taken as right.
    // Neither do rivers: their article gives the source or the mouth.
    const chosen = location.id in ARTICLES || location.category === 'river'
    if (
      !chosen &&
      (km === undefined || km > Math.max(30, location.widthKm / 2))
    ) {
      console.warn(
        `${location.id}: check "${page.title}", ${km === undefined ? 'which has no coordinates' : `${Math.round(km)} km away`}`,
      )
    }
    fame.set(location.id, {
      article: page.title,
      // The median ignores days when the place was in the news.
      dailyReaders: median(
        Object.values(page.pageviews ?? {}).flatMap((views) => views ?? []),
      ),
      languages: languages.get(item) ?? 0,
    })
  }
}

const sorted = [...fame].sort(([a], [b]) => (a < b ? -1 : 1))
await writeFile(
  fameFile,
  `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`,
)

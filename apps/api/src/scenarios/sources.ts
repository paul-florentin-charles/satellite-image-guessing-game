import { LANGUAGES, type Language, type Source } from '@game/core'

/** A name that is not translated, such as that of a newspaper. */
const everywhere = (name: string): Record<Language, string> => ({
  en: name,
  fr: name,
  es: name,
  ca: name,
  it: name,
})

/** As they are called in each language. Titles of modern works stay as is. */
const WORKS = {
  odyssey: {
    en: 'Homer, Odyssey',
    fr: 'Homère, Odyssée',
    es: 'Homero, Odisea',
    ca: 'Homer, Odissea',
    it: 'Omero, Odissea',
  },
  strabo: {
    en: 'Strabo, Geography',
    fr: 'Strabon, Géographie',
    es: 'Estrabón, Geografía',
    ca: 'Estrabó, Geografia',
    it: 'Strabone, Geografia',
  },
  herodotus: {
    en: 'Herodotus, Histories',
    fr: 'Hérodote, Histoires',
    es: 'Heródoto, Historias',
    ca: 'Heròdot, Històries',
    it: 'Erodoto, Storie',
  },
  thucydides: {
    en: 'Thucydides, The Peloponnesian War',
    fr: 'Thucydide, La Guerre du Péloponnèse',
    es: 'Tucídides, La guerra del Peloponeso',
    ca: 'Tucídides, La guerra del Peloponès',
    it: 'Tucidide, La guerra del Peloponneso',
  },
  arrian: {
    en: 'Arrian, Anabasis of Alexander',
    fr: 'Arrien, Anabase',
    es: 'Arriano, Anábasis de Alejandro',
    ca: 'Arrià, Anàbasi d’Alexandre',
    it: 'Arriano, Anabasi di Alessandro',
  },
  plutarch: {
    en: 'Plutarch, Life of Alexander',
    fr: 'Plutarque, Vie d’Alexandre',
    es: 'Plutarco, Vida de Alejandro',
    ca: 'Plutarc, Vida d’Alexandre',
    it: 'Plutarco, Vita di Alessandro',
  },
  greenlanders: {
    en: 'Saga of the Greenlanders',
    fr: 'Saga des Groenlandais',
    es: 'Saga de los groenlandeses',
    ca: 'Saga dels groenlandesos',
    it: 'Saga dei Groenlandesi',
  },
  erik: {
    en: 'Saga of Erik the Red',
    fr: 'Saga d’Érik le Rouge',
    es: 'Saga de Erik el Rojo',
    ca: 'Saga d’Eric el Roig',
    it: 'Saga di Erik il Rosso',
  },
  nature: {
    en: 'M. Kuitems et al., Nature, 2021',
    fr: 'M. Kuitems et al., Nature, 2021',
    es: 'M. Kuitems et al., Nature, 2021',
    ca: 'M. Kuitems et al., Nature, 2021',
    it: 'M. Kuitems et al., Nature, 2021',
  },
  mysteries: {
    en: 'Great Unsolved Mysteries in Canadian History',
    fr: 'Great Unsolved Mysteries in Canadian History',
    es: 'Great Unsolved Mysteries in Canadian History',
    ca: 'Great Unsolved Mysteries in Canadian History',
    it: 'Great Unsolved Mysteries in Canadian History',
  },
  heritage: {
    en: 'UNESCO World Heritage',
    fr: 'Patrimoine mondial de l’UNESCO',
    es: 'Patrimonio Mundial de la UNESCO',
    ca: 'Patrimoni Mundial de la UNESCO',
    it: 'Patrimonio mondiale dell’UNESCO',
  },
  jahn: {
    en: 'Otto Jahn, Life of Mozart',
    fr: 'Otto Jahn, Life of Mozart',
    es: 'Otto Jahn, Life of Mozart',
    ca: 'Otto Jahn, Life of Mozart',
    it: 'Otto Jahn, Life of Mozart',
  },
  barrington: {
    en: 'Daines Barrington, Philosophical Transactions, 1770',
    fr: 'Daines Barrington, Philosophical Transactions, 1770',
    es: 'Daines Barrington, Philosophical Transactions, 1770',
    ca: 'Daines Barrington, Philosophical Transactions, 1770',
    it: 'Daines Barrington, Philosophical Transactions, 1770',
  },
  finebooks: {
    en: 'Fine Books & Collections, 2026',
    fr: 'Fine Books & Collections, 2026',
    es: 'Fine Books & Collections, 2026',
    ca: 'Fine Books & Collections, 2026',
    it: 'Fine Books & Collections, 2026',
  },
  cartier: {
    en: 'Voyages of Jacques Cartier',
    fr: 'Voyages de Jacques Cartier',
    es: 'Viajes de Jacques Cartier',
    ca: 'Viatges de Jacques Cartier',
    it: 'Viaggi di Jacques Cartier',
  },
  roberval: {
    en: 'Voyage of Roberval',
    fr: 'Voyage de Roberval',
    es: 'Viaje de Roberval',
    ca: 'Viatge de Roberval',
    it: 'Viaggio di Roberval',
  },
  leacock: {
    en: 'Stephen Leacock, The Mariner of St. Malo',
    fr: 'Stephen Leacock, The Mariner of St. Malo',
    es: 'Stephen Leacock, The Mariner of St. Malo',
    ca: 'Stephen Leacock, The Mariner of St. Malo',
    it: 'Stephen Leacock, The Mariner of St. Malo',
  },
  canadians: {
    en: 'Dictionary of Canadian Biography',
    fr: 'Dictionnaire biographique du Canada',
    es: 'Dictionary of Canadian Biography',
    ca: 'Dictionary of Canadian Biography',
    it: 'Dictionary of Canadian Biography',
  },
  polo: {
    en: 'The Book of Marco Polo',
    fr: 'Marco Polo, Le Devisement du monde',
    es: 'Los viajes de Marco Polo',
    ca: 'Llibre de Marco Polo',
    it: 'Marco Polo, Il Milione',
  },
  columbusJournal: {
    en: 'Journal of Columbus',
    fr: 'Journal de Christophe Colomb',
    es: 'Diario de Cristóbal Colón',
    ca: 'Diari de Cristòfor Colom',
    it: 'Diario di Cristoforo Colombo',
  },
  columbusLetters: {
    en: 'Letters of Columbus',
    fr: 'Lettres de Christophe Colomb',
    es: 'Cartas de Cristóbal Colón',
    ca: 'Cartes de Cristòfor Colom',
    it: 'Lettere di Cristoforo Colombo',
  },
  chanca: {
    en: 'Letter of Dr Chanca, 1494',
    fr: 'Lettre du docteur Chanca, 1494',
    es: 'Carta del doctor Chanca, 1494',
    ca: 'Carta del doctor Chanca, 1494',
    it: 'Lettera del dottor Chanca, 1494',
  },
  lasCasas: {
    en: 'Las Casas, History of the Indies',
    fr: 'Las Casas, Histoire des Indes',
    es: 'Las Casas, Historia de las Indias',
    ca: 'Las Casas, Història de les Índies',
    it: 'Las Casas, Storia delle Indie',
  },
  mendez: {
    en: 'Testament of Diego Méndez, 1536',
    fr: 'Testament de Diego Méndez, 1536',
    es: 'Testamento de Diego Méndez, 1536',
    ca: 'Testament de Diego Méndez, 1536',
    it: 'Testamento di Diego Méndez, 1536',
  },
  irving: everywhere('Washington Irving, Christopher Columbus'),
  young: everywhere('Filson Young, Christopher Columbus'),
  pyrates: {
    en: 'A General History of the Pyrates, 1724',
    fr: 'Histoire générale des plus fameux pirates, 1724',
    es: 'Historia general de los piratas, 1724',
    ca: 'Història general dels pirates, 1724',
    it: 'Storia generale dei pirati, 1724',
  },
  governors: {
    en: 'Letters of the governors, 1717–1718',
    fr: 'Lettres des gouverneurs, 1717–1718',
    es: 'Cartas de los gobernadores, 1717–1718',
    ca: 'Cartes dels governadors, 1717–1718',
    it: 'Lettere dei governatori, 1717–1718',
  },
  spotswood: {
    en: 'Letters of Governor Spotswood',
    fr: 'Lettres du gouverneur Spotswood',
    es: 'Cartas del gobernador Spotswood',
    ca: 'Cartes del governador Spotswood',
    it: 'Lettere del governatore Spotswood',
  },
  bonnetTrial: {
    en: 'Trial of Stede Bonnet and his crew, 1718',
    fr: 'Procès de Stede Bonnet et de son équipage, 1718',
    es: 'Juicio de Stede Bonnet y su tripulación, 1718',
    ca: 'Judici de Stede Bonnet i la seva tripulació, 1718',
    it: 'Processo a Stede Bonnet e al suo equipaggio, 1718',
  },
  herriot: {
    en: 'Testimony of David Herriot, 1718',
    fr: 'Témoignage de David Herriot, 1718',
    es: 'Testimonio de David Herriot, 1718',
    ca: 'Testimoni de David Herriot, 1718',
    it: 'Testimonianza di David Herriot, 1718',
  },
  howard: {
    en: 'Charges against William Howard, 1718',
    fr: 'Accusation contre William Howard, 1718',
    es: 'Acusación contra William Howard, 1718',
    ca: 'Acusació contra William Howard, 1718',
    it: 'Accusa contro William Howard, 1718',
  },
  knight: {
    en: 'Council of North Carolina, 27 May 1719',
    fr: 'Conseil de Caroline du Nord, 27 mai 1719',
    es: 'Consejo de Carolina del Norte, 27 de mayo de 1719',
    ca: 'Consell de Carolina del Nord, 27 de maig de 1719',
    it: 'Consiglio della Carolina del Nord, 27 maggio 1719',
  },
  teachDocuments: {
    en: 'Documents about Blackbeard, 1717–1718',
    fr: 'Documents sur Barbe Noire, 1717–1718',
    es: 'Documentos sobre Barbanegra, 1717–1718',
    ca: 'Documents sobre Barbanegra, 1717–1718',
    it: 'Documenti su Barbanera, 1717–1718',
  },
  wreck: everywhere('Queen Anne’s Revenge Project'),
  duffus: everywhere('Kevin Duffus, Coastal Review'),
  smithsonian: everywhere('Smithsonian Magazine'),
  wikipedia: {
    en: 'Wikipedia',
    fr: 'Wikipédia',
    es: 'Wikipedia',
    ca: 'Viquipèdia',
    it: 'Wikipedia',
  },
  bradford: {
    en: 'Ernle Bradford, Ulysses Found',
    fr: 'Ernle Bradford, Ulysses Found',
    es: 'Ernle Bradford, Ulysses Found',
    ca: 'Ernle Bradford, Ulysses Found',
    it: 'Ernle Bradford, Ulysses Found',
  },
  latimes: everywhere('Los Angeles Times'),
  variety: everywhere('Variety'),
  guardian: everywhere('The Guardian'),
  deadline: everywhere('Deadline'),
  statesman: everywhere('Austin American-Statesman'),
  newtimes: everywhere('Miami New Times'),
  roughdraft: everywhere('Rough Draft Atlanta'),
  nme: everywhere('NME'),
  billboard: everywhere('Billboard'),
  billboardCanada: everywhere('Billboard Canada'),
  boston: everywhere('Boston.com'),
  wbez: everywhere('WBEZ Chicago'),
  suntimes: everywhere('Chicago Sun-Times'),
  attitude: everywhere('Attitude'),
  timeout: everywhere('Time Out London'),
} satisfies Record<string, Record<Language, string>>

interface Page {
  /** Such as book and lines. */
  part?: string | undefined
  url: string
}

export interface SourceData {
  work: keyof typeof WORKS
  /** English is for the languages that have no page of their own. */
  pages: { en: Page } & Partial<Record<Language, Page>>
}

function sourceIn({ work, pages }: SourceData, language: Language): Source {
  const page = pages[language]
  const { part, url } = page ?? pages.en
  const name = WORKS[work][language]
  return {
    label: part ? `${name}, ${part}` : name,
    url,
    language: page ? language : 'en',
  }
}

/** Once each: two parts of a book can be on one page in some languages. */
export function sourcesIn(sources: SourceData[], language: Language) {
  const found = sources.map((source) => sourceIn(source, language))
  return found.filter(
    ({ label }, i) => found.findIndex((s) => s.label === label) === i,
  )
}

/** A page that only exists in English. */
export const english = (
  work: SourceData['work'],
  url: string,
  part?: string,
): SourceData => ({ work, pages: { en: { part, url } } })

const wikiUrl = (site: string, title: string) =>
  `https://${site}.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_')).replaceAll('%2F', '/')}`

/** In the languages that have the page. */
type Titles = { en: string } & Partial<Record<Language, string>>

function pagesFor(
  titles: Titles,
  pageIn: (language: Language, title: string) => Page,
) {
  const pages: SourceData['pages'] = { en: pageIn('en', titles.en) }
  for (const language of LANGUAGES) {
    const title = titles[language]
    if (title) pages[language] = pageIn(language, title)
  }
  return pages
}

const ROMAN =
  'I II III IV V VI VII VIII IX X XI XII XIII XIV XV XVI XVII XVIII XIX XX XXI XXII XXIII XXIV XXV XXVI XXVII XXVIII XXIX'.split(
    ' ',
  )

/**
 * Translations on Wikisource that have all the books. There is none in
 * Catalan. The English and Spanish ones show the lines of the Greek text, the
 * Italian one has its own, a few lines off, and the French one has none.
 */
const ODYSSEYS: Titles = {
  en: 'The Odyssey (Butler)/Book ',
  fr: 'L’Odyssée/Traduction Leconte de Lisle/',
  es: 'La Odisea (Luis Segalá y Estalella)/Canto ',
  it: 'Odissea (Romagnoli)/Canto ',
}

/** Lines of the Greek text. The page has the whole book. */
export function odysseyBook(book: number, lines?: string): SourceData {
  const part = lines ? `${book}.${lines}` : `${book}`
  const pageIn = (language: Language, title: string): Page => ({
    part,
    url: wikiUrl(
      `${language}.wikisource`,
      title + (language === 'fr' ? book : ROMAN[book - 1]),
    ),
  })
  return { work: 'odyssey', pages: pagesFor(ODYSSEYS, pageIn) }
}

/** The page is a file of the site's edition, holding several chapters. */
export const strabo = (part: string, page: string) =>
  english(
    'strabo',
    `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/${page}*.html`,
    part,
  )

export const herodotus = (part: string, page: string) =>
  english(
    'herodotus',
    `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Herodotus/${page}*.html`,
    part,
  )

export const thucydides = (part: string) =>
  english('thucydides', 'https://www.gutenberg.org/ebooks/7142', part)

export function wikipedia(titles: Titles): SourceData {
  const pageIn = (language: Language, title: string): Page => ({
    part: `“${title}”`,
    url: wikiUrl(`${language}.wikipedia`, title),
  })
  return { work: 'wikipedia', pages: pagesFor(titles, pageIn) }
}

/**
 * On Wikisource. The page is that of the first chapter. The French
 * translation has other chapters, so it gets the whole book.
 */
export const arrian = (
  book: number,
  chapter: number,
  last?: number,
): SourceData => ({
  work: 'arrian',
  pages: {
    en: {
      part: `${book}.${chapter}${last ? `–${last}` : ''}`,
      url: wikiUrl(
        'en.wikisource',
        `The Anabasis of Alexander/Book ${ROMAN[book - 1]}/Chapter ${ROMAN[chapter - 1]}`,
      ),
    },
    fr: {
      part: `livre ${book}`,
      url: wikiUrl(
        'fr.wikisource',
        `Bibliothèque historique et militaire/Expéditions d’Alexandre/Livre ${ROMAN[book - 1]}`,
      ),
    },
  },
})

/** The chapters each page of the English edition ends with. */
const PLUTARCH_PAGES = [
  [24, 3],
  [33, 4],
  [43, 5],
  [61, 8],
  [65, 9],
  [77, 10],
] as const

/** The French translation has other chapters, so it gets no number. */
export function plutarch(chapter: number, last?: number): SourceData {
  const part = `${chapter}${last ? `–${last}` : ''}`
  const page = PLUTARCH_PAGES.find(([end]) => chapter <= end)?.[1]
  return {
    work: 'plutarch',
    pages: {
      en: {
        part,
        url: `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Plutarch/Lives/Alexander*/${page}.html`,
      },
      fr: {
        url: wikiUrl(
          'fr.wikisource',
          'Les Vies des hommes illustres/Vie d’Alexandre',
        ),
      },
      es: {
        part,
        url: `${wikiUrl('es.wikisource', 'Vidas paralelas/Alejandro')}#${chapter}`,
      },
    },
  }
}

/**
 * Both sagas, translated by Reeves (1890). Wikisource has them only in
 * English. The part is the heading to look for in the page.
 */
export const greenlanders = (heading: string) =>
  english(
    'greenlanders',
    wikiUrl('en.wikisource', 'The Finding of Wineland the Good/Chapter 3'),
    `“${heading}”`,
  )

export const erikSaga = (heading: string) =>
  english(
    'erik',
    wikiUrl('en.wikisource', 'The Finding of Wineland the Good/Chapter 2'),
    `“${heading}”`,
  )

/**
 * The first volume (1882), on Project Gutenberg. It quotes the letters of
 * Mozart's father and the memories of his sister. The pages are those of the
 * book, which the text shows in brackets.
 */
export const jahn = (pages: string) =>
  english('jahn', 'https://www.gutenberg.org/ebooks/43411', `p. ${pages}`)

/** The report of the man who tested the boy in London. */
export const barrington = english(
  'barrington',
  wikiUrl(
    'en.wikisource',
    'Philosophical Transactions of the Royal Society (1665-1886)/Volume 60/Account of a very remarkable young Musician',
  ),
)

export const mozartTour = wikipedia({
  en: 'Mozart family grand tour',
  fr: 'Tournée européenne de la famille Mozart',
  es: 'Viaje de la familia Mozart',
  ca: 'El gran viatge de la família Mozart',
  it: 'Viaggio in Europa della famiglia Mozart',
})

/** All three voyages in English, in the collection of Hakluyt (1600). */
const HAKLUYT = 'https://www.gutenberg.org/ebooks/25645'

/**
 * The accounts of the voyages, by Cartier or someone on board. The first two
 * survive in French, the third only in the English of Hakluyt.
 */
export const cartierVoyage = (year: 1534 | 1535 | 1541): SourceData => {
  const part = { 1534: '1534', 1535: '1535–1536', 1541: '1541' }[year]
  const french = { 1534: 23801, 1535: 12356, 1541: undefined }[year]
  return {
    work: 'cartier',
    pages: {
      en: { part, url: HAKLUYT },
      ...(french && {
        fr: { part, url: `https://www.gutenberg.org/ebooks/${french}` },
      }),
    },
  }
}

export const robervalVoyage = english('roberval', HAKLUYT, '1542')

/** A retelling of 1915, with the dates of all stops. */
export const leacock = (chapters: string) =>
  english('leacock', 'https://www.gutenberg.org/ebooks/4077', chapters)

const canadian = (name: string, page: string): SourceData => {
  const url = (language: 'en' | 'fr', end: string) =>
    `http://www.biographi.ca/${language}/bio/${page}_${end}.html`
  return {
    work: 'canadians',
    pages: {
      en: { part: `“${name}”`, url: url('en', '1E') },
      fr: { part: `“${name}”`, url: url('fr', '1F') },
    },
  }
}

export const cartierLife = canadian(
  'Cartier, Jacques',
  'cartier_jacques_1491_1557',
)

export const donnaconaLife = canadian('Donnacona', 'donnacona')

/** The accounts of all four voyages in English. */
const VOYAGES = 'https://www.gutenberg.org/ebooks/18571'
/** His letters in English, each followed by the Spanish original. */
const SELECT_LETTERS = 'https://www.gutenberg.org/ebooks/77820'

const dayIn = (language: Language, date: string) =>
  new Intl.DateTimeFormat(language, {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(date))

/** What Las Casas copied from the journal of the first voyage, by its days. */
export const columbusJournal = (date: string): SourceData => ({
  work: 'columbusJournal',
  pages: {
    en: { part: dayIn('en', date), url: VOYAGES },
    es: {
      part: dayIn('es', date),
      url: wikiUrl(
        'es.wikisource',
        'Diario de a bordo del primer viaje de Cristóbal Colón',
      ),
    },
  },
})

/** To the court, to a lady there, and from Jamaica. */
export const columbusLetter = (year: 1493 | 1500 | 1503): SourceData => ({
  work: 'columbusLetters',
  pages: {
    en: { part: `${year}`, url: VOYAGES },
    es: { part: `${year}`, url: SELECT_LETTERS },
  },
})

/** The physician of the second voyage. */
export const chanca: SourceData = {
  work: 'chanca',
  pages: { en: { url: VOYAGES }, es: { url: SELECT_LETTERS } },
}

/** The third voyage, from the lost journal of Columbus. */
export const lasCasas = english('lasCasas', VOYAGES, '1498')

/** One of his captains on the last voyage. */
export const mendez: SourceData = {
  work: 'mendez',
  pages: { en: { url: SELECT_LETTERS }, es: { url: SELECT_LETTERS } },
}

/** The second volume, of 1828, which follows Las Casas and his son. */
export const irving = (part: string) =>
  english('irving', 'https://www.gutenberg.org/ebooks/8519', part)

export const young = english('young', 'https://www.gutenberg.org/ebooks/4116')

export const columbusLife = wikipedia({
  en: 'Christopher Columbus',
  fr: 'Christophe Colomb',
  es: 'Cristóbal Colón',
  ca: 'Cristòfor Colom',
  it: 'Cristoforo Colombo',
})

export const columbusVoyages = wikipedia({
  en: 'Voyages of Christopher Columbus',
  fr: 'Voyages de Christophe Colomb',
  it: 'Viaggi di Cristoforo Colombo',
})

/** The book that made the legend, six years after his death. */
export const pyrates = english(
  'pyrates',
  'https://en.wikisource.org/wiki/A_General_History_of_the_Pyrates/Volume_1/Chapter_3',
)

/** With the testimony of captains he robbed, summed up. */
export const governors = (part: string) =>
  english(
    'governors',
    'https://archive.org/details/calendarofstatep17171718grea',
    part,
  )

export const spotswood = english(
  'spotswood',
  'https://archive.org/details/officialletters00spotgoog',
)

export const bonnetTrial = english(
  'bonnetTrial',
  'https://archive.org/details/acompletecollec00cobbgoog',
)

/** Master of a sloop that Teach took. Copied by Baylus Brooks. */
export const herriot = english(
  'herriot',
  'https://bcbrooks.blogspot.com/2015/07/guilty-or-innocent-depositions-of.html',
)

/** His quartermaster. */
export const howard = english(
  'howard',
  'https://archive.org/details/tylersquarterlyh01tyle',
)

/** What his crew and a man he robbed said, and the answer of Tobias Knight. */
export const knight = english(
  'knight',
  'https://docsouth.unc.edu/csr/index.php/document/csr02-0181',
)

/** Letters, newspapers and testimony, with remarks by Richard Lawrence. */
export const teachDocuments = english(
  'teachDocuments',
  'https://www.qaronline.org/media/8/open',
)

const WRECK = 'https://www.qaronline.org'
export const wreckHistory = english(
  'wreck',
  `${WRECK}/history/blackbeard`,
  'Blackbeard',
)
export const wreckConcorde = english(
  'wreck',
  `${WRECK}/history/ships-journey`,
  'La Concorde',
)
export const wreckCaesar = english(
  'wreck',
  `${WRECK}/blog/2018-04-12/day-pirate-showed-his-strength`,
  'Protestant Caesar',
)

/** On the last fight, from the papers of the navy. */
export const duffus = (part: 1 | 2) =>
  english(
    'duffus',
    `https://coastalreview.org/2020/11/${part === 1 ? 'blackbeards-final-battle-sorting-facts-fiction' : 'blackbeard-crew-were-pawns-in-failed-coup'}/`,
    `${part}`,
  )

export const smithsonian = english(
  'smithsonian',
  'https://www.smithsonianmag.com/history/a-fury-from-hellor-was-he-176073644/',
)

export const teachLife = wikipedia({
  en: 'Blackbeard',
  fr: 'Barbe Noire',
  es: 'Barbanegra',
  ca: 'Barbanegra',
  it: 'Barbanera',
})

interface PoloChapter {
  /** In the translation by Yule: its volume, book (0 is the prologue) and chapter. */
  en: [volume: 1 | 2, book: number, chapter: number]
  /** Book and chapter. */
  fr: [number, number]
  it?: string
}

/**
 * Every edition counts its chapters in its own way. The Spanish one on
 * Wikisource lacks many, so it gets the whole book.
 */
export const marcoPolo = ({ en, fr, it }: PoloChapter): SourceData => {
  const [volume, book, chapter] = en
  return {
    work: 'polo',
    pages: {
      en: {
        part: `${book || 'prologue'}.${chapter}`,
        url: `https://www.gutenberg.org/ebooks/${volume === 1 ? 10636 : 12410}`,
      },
      fr: {
        part: `${fr[0]}.${fr[1]}`,
        url: wikiUrl(
          'fr.wikisource',
          `Le Devisement du monde (français moderne)/Livre ${fr[0]}/Chapitre ${fr[1]}`,
        ),
      },
      es: { url: wikiUrl('es.wikisource', 'Los viajes de Marco Polo') },
      ...(it && {
        it: {
          part: it,
          url: wikiUrl('it.wikisource', `Il milione (Laterza, 1912)/${it}`),
        },
      }),
    },
  }
}

export const poloLife = wikipedia({
  en: 'Marco Polo',
  fr: 'Marco Polo',
  es: 'Marco Polo',
  ca: 'Marco Polo',
  it: 'Marco Polo',
})

export const poloBook = wikipedia({
  en: 'The Travels of Marco Polo',
  fr: 'Le Livre de Marco Polo',
  es: 'Los viajes de Marco Polo',
  ca: 'Els viatges de Marco Polo',
  it: 'Il Milione',
})

/** Its list of concerts is that of the promoters, with what was moved. */
export const sunshineTour = wikipedia({
  en: 'The Eternal Sunshine Tour',
  es: 'The Eternal Sunshine Tour',
  ca: 'The Eternal Sunshine Tour',
})

/** Used by several parts of the Odyssey. */
export const odysseyGeography = wikipedia({
  en: 'Geography of the Odyssey',
  it: "Geografia dell'Odissea",
})

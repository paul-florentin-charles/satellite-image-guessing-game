import type { Language, Source } from '@game/core'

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
  heritage: {
    en: 'UNESCO World Heritage',
    fr: 'Patrimoine mondial de l’UNESCO',
    es: 'Patrimonio Mundial de la UNESCO',
    ca: 'Patrimoni Mundial de la UNESCO',
    it: 'Patrimonio mondiale dell’UNESCO',
  },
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
} satisfies Record<string, Record<Language, string>>

export interface SourceData {
  work: keyof typeof WORKS
  /** Such as book and lines. */
  part?: string
  url: string
}

export const sourceIn = (
  { work, part, url }: SourceData,
  language: Language,
): Source => ({
  label: part ? `${WORKS[work][language]}, ${part}` : WORKS[work][language],
  url,
})

/** Lines of the Greek text. The page has the whole book in English. */
export const odysseyBook = (book: number, lines?: string): SourceData => ({
  work: 'odyssey',
  part: lines ? `${book}.${lines}` : `${book}`,
  url: `https://www.theoi.com/Text/HomerOdyssey${book}.html`,
})

/** The page is a file of the site's edition, holding several chapters. */
export const strabo = (part: string, page: string): SourceData => ({
  work: 'strabo',
  part,
  url: `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Strabo/${page}*.html`,
})

export const herodotus = (part: string, page: string): SourceData => ({
  work: 'herodotus',
  part,
  url: `https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Herodotus/${page}*.html`,
})

export const thucydides = (part: string): SourceData => ({
  work: 'thucydides',
  part,
  url: 'https://www.gutenberg.org/ebooks/7142',
})

export const wikipedia = (title: string): SourceData => ({
  work: 'wikipedia',
  part: `“${title}”`,
  url: `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replaceAll(' ', '_'))}`,
})

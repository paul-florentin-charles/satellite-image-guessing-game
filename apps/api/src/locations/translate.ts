import type { Language } from '@game/core'
import { locations } from './index.ts'
import type { Location } from './location.ts'
import titlesData from './titles.json' with { type: 'json' }
import { curatedNames, curatedSpots } from './translated-names.ts'

type Translated = Exclude<Language, 'en'>

/** Of the articles about the same subject in other languages. */
export type Titles = Partial<Record<Translated, string>>

/** By English article. Written by: npm run titles */
export const titles: Record<string, Titles | undefined> = titlesData

/** Their order in the curated tables. */
const COLUMN: Record<Translated, number> = { fr: 0, es: 1, ca: 2, it: 3 }

const AND_OTHERS: Record<Translated, string> = {
  fr: " et d'autres",
  es: ' y otros',
  ca: ' i altres',
  it: ' e altri',
}

const ERAS: Record<Translated, { bc: string; ad: string }> = {
  fr: { bc: 'av. J.-C.', ad: 'apr. J.-C.' },
  es: { bc: 'a. C.', ad: 'd. C.' },
  ca: { bc: 'aC', ad: 'dC' },
  it: { bc: 'a.C.', ad: 'd.C.' },
}

/** Without what tells articles apart: "Victoria (state)", "Olympia, Greece". */
const subject = (title: string) => title.replace(/( \(.*\)|,.*)$/, '')

const sameName = (a: string, b: string) =>
  a.replace(/^The /, '').toLowerCase() === b.replace(/^The /, '').toLowerCase()

/** "Nile at Qena", "Actium (31 BC)": what precedes the first comma. */
function readHead(head: string) {
  const [, main = head, years] =
    /^(.*?)(?: \(((?:AD )?\d.*)\))?$/.exec(head) ?? []
  const [, name = main, spot] = /^(.+?) ((?:at|near|in) .+)$/.exec(main) ?? []
  return { name, spot, years }
}

/** Undefined when the English name has to do. */
function translateName(
  name: string,
  article: string | undefined,
  language: Translated,
): string | undefined {
  const curated = curatedNames.get(name)?.[COLUMN[language]]
  if (curated) return curated
  // Battles link to the battle, for instance, and not to the field.
  if (!article || !sameName(subject(article), name)) return
  const title = titles[article]?.[language]
  if (!title) return
  const translated = subject(title)
  return translated.charAt(0).toUpperCase() + translated.slice(1)
}

/** Most towns keep their name. */
const AT: Record<Translated, string> = { fr: 'à', es: 'en', ca: 'a', it: 'a' }

const translateSpot = (spot: string, language: Translated) =>
  curatedSpots.get(spot)?.[COLUMN[language]] ??
  spot.replace(/^at/, AT[language])

function translateYears(years: string, language: Translated) {
  const { bc, ad } = ERAS[language]
  return years.replace(/^AD (.*)/, `$1 ${ad}`).replace(/ BC$/, ` ${bc}`)
}

/**
 * The English names of all that can follow the name of a place, longest first:
 * its countries, mostly.
 */
const articlesByName = new Map<string, string | undefined>([
  ...[...curatedNames.keys()].map((name) => [name, undefined] as const),
  ...locations.map(
    ({ name, article }) =>
      [readHead(name.replace(/,.*/, '')).name, article] as const,
  ),
  // Last, to win over cities and islands with the same name.
  ...locations
    .filter((l) => l.category === 'country')
    .map(({ name, article }) => [name, article] as const),
])

const SURROUNDINGS = new RegExp(
  `(?<=^|, |and )(${[...articlesByName.keys()]
    .sort((a, b) => b.length - a.length)
    .map((name) => name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('|')})(?=$|,| and )`,
  'g',
)

/** "Hawaii, United States", or "Greece, Bulgaria, Serbia and others". */
function translateSurroundings(text: string, language: Translated) {
  // Marks the "and" between names, as some names have their own.
  const marked = text.replace(
    SURROUNDINGS,
    (name) =>
      `<${translateName(name, articlesByName.get(name), language) ?? name}>`,
  )
  return marked
    .replace(/ and others$/, AND_OTHERS[language])
    .replace(/>,? and <(.)/g, (_, next: string) => {
      const and = { fr: 'et', es: 'y', ca: 'i', it: 'e' }[language]
      // "Jordania e Israel"
      const word = language === 'es' && /[IÍ]/.test(next) ? 'e' : and
      return ` ${word} ${next}`
    })
    .replace(/[<>]/g, '')
}

/**
 * Translates a name as shown in English: with or without its countries, or
 * the town of a river. What has no translation stays in English.
 */
export function translate(
  shown: string,
  { article }: Pick<Location, 'article'>,
  language: Language,
): string {
  if (language === 'en') return shown
  const [head = ''] = shown.split(', ')
  const { name, spot, years } = readHead(head)
  const surroundings = shown.slice(head.length + 2)
  return [
    translateName(name, article, language) ?? name,
    spot && ` ${translateSpot(spot, language)}`,
    years && ` (${translateYears(years, language)})`,
    surroundings && `, ${translateSurroundings(surroundings, language)}`,
  ]
    .filter(Boolean)
    .join('')
}

/** The article in this language if there is one, or else in English. */
export function articleIn(
  article: string,
  language: Language,
): { article: string; articleLanguage: Language } {
  const title = language === 'en' ? undefined : titles[article]?.[language]
  return title
    ? { article: title, articleLanguage: language }
    : { article, articleLanguage: 'en' }
}

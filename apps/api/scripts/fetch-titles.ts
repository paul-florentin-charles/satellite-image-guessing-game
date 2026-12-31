// Finds the articles about each place in the other languages, through
// Wikidata. Their titles also give most of the names shown to players. Places
// already done are kept; use --force to do them all again.
import { readFileSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { LANGUAGES, type Language } from '@game/core'
import { locations } from '../src/locations/index.ts'
import type { Titles } from '../src/locations/translate.ts'
import { BATCH, get } from './wikipedia.ts'

const file = new URL('../src/locations/titles.json', import.meta.url)
const others = LANGUAGES.filter((l) => l !== 'en')

/**
 * Where a language tells about the place in an article whose subject is
 * slightly different, so that Wikidata does not link the two.
 */
const CLOSEST: Record<string, Titles> = {
  'Amazon rainforest': { it: 'Amazzonia' },
  'Giza pyramid complex': { it: 'Necropoli di Giza' },
}

interface Item {
  sitelinks?: Record<string, { title: string } | undefined>
}

const articles = [...new Set(locations.map((l) => l.article))]
const known: Record<string, Titles> = process.argv.includes('--force')
  ? {}
  : JSON.parse(readFileSync(file, 'utf8'))
const titles = new Map(
  Object.entries(known).filter(([article]) => articles.includes(article)),
)
const todo = articles.filter((article) => !titles.has(article))
console.log(`${todo.length} of ${articles.length} articles to look up`)

for (let i = 0; i < todo.length; i += BATCH) {
  const batch = todo.slice(i, i + BATCH)
  const { entities } = await get<{ entities: Record<string, Item> }>(
    'www.wikidata.org',
    {
      action: 'wbgetentities',
      props: 'sitelinks',
      sites: 'enwiki',
      sitefilter: LANGUAGES.map((l) => `${l}wiki`).join('|'),
      titles: batch.join('|'),
    },
  )
  for (const { sitelinks } of Object.values(entities)) {
    const article = sitelinks?.enwiki?.title
    if (!article) continue
    const found: Titles = {}
    for (const language of others) {
      const title = sitelinks[`${language satisfies Language}wiki`]?.title
      if (title) found[language] = title
    }
    titles.set(article, { ...CLOSEST[article], ...found })
  }
  for (const article of batch) {
    if (titles.has(article)) continue
    console.error(`"${article}" is not the title of an article with an item`)
    process.exitCode = 1
  }
}

const sorted = [...titles].sort(([a], [b]) => (a < b ? -1 : 1))
await writeFile(
  file,
  `${JSON.stringify(Object.fromEntries(sorted), null, 2)}\n`,
)

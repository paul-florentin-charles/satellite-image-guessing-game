import { DIFFICULTIES, LANGUAGES } from '@game/core'
import { expect, test } from 'vitest'
import { locations, prompt } from './index.ts'
import { articleIn, titles, translate } from './translate.ts'

const others = LANGUAGES.filter((l) => l !== 'en')

/** In French, Spanish, Catalan and Italian. */
const inAll = (id: string, shown?: string) => {
  const place = locations.find((l) => l.id === id)
  if (!place) throw new Error(`No place ${id}`)
  return others.map((l) => translate(shown ?? place.name, place, l))
}

test('translates names with their countries, towns and years', () => {
  expect(inAll('river-nile-at-qena-egypt')).toEqual([
    'Nil à Qena, Égypte',
    'Nilo en Qena, Egipto',
    'Nil a Qena, Egipte',
    'Nilo a Qena, Egitto',
  ])
  expect(inAll('landmark-actium-greece')).toEqual([
    'Actium (31 av. J.-C.), Grèce',
    'Accio (31 a. C.), Grecia',
    'Àccium (31 aC), Grècia',
    'Azio (31 a.C.), Grecia',
  ])
  expect(
    inAll('river-nile-at-qena-egypt', 'Nile, Jordan, Israel and others'),
  ).toEqual([
    "Nil, Jordanie, Israël et d'autres",
    'Nilo, Jordania, Israel y otros',
    'Nil, Jordània, Israel i altres',
    'Nilo, Giordania, Israele e altri',
  ])
})

test('names with "and" of their own stay whole', () => {
  expect(
    inAll(
      'river-nile-at-qena-egypt',
      'Nile, Croatia, Bosnia and Herzegovina, and Iraq',
    ),
  ).toEqual([
    'Nil, Croatie, Bosnie-Herzégovine et Irak',
    'Nilo, Croacia, Bosnia y Herzegovina e Irak',
    'Nil, Croàcia, Bòsnia i Hercegovina i Iraq',
    'Nilo, Croazia, Bosnia ed Erzegovina e Iraq',
  ])
})

test('English stays as it is', () => {
  for (const place of locations) {
    expect(translate(place.name, place, 'en')).toBe(place.name)
  }
})

test.each(others)('every name works in %s', (language) => {
  for (const place of locations) {
    for (const difficulty of DIFFICULTIES) {
      const english = prompt(place, difficulty)
      const name = translate(english, place, language)
      // The rest of the name follows its first comma, as in English.
      expect(name.split(', ').length, name).toBeLessThanOrEqual(
        english.split(', ').length,
      )
      expect(name.includes(','), name).toBe(english.includes(','))
      expect(name, name).not.toMatch(
        /[<>|~]|^\p{Ll}| and |\d BC|AD \d|undefined/u,
      )
    }
  }
})

test.each(others)('every country has a name in %s', (language) => {
  const places = locations.filter((l) => l.category === 'country')
  expect(places.filter((l) => !titles[l.article]?.[language])).toEqual([])
})

test('all articles were looked up in the other languages', () => {
  // If not, run: npm run titles
  expect(locations.filter((l) => !titles[l.article])).toEqual([])
})

test('links to an article about the place itself, not about its region', () => {
  const amazon = locations.filter((l) => l.name.startsWith('Amazon Rainforest'))
  expect(amazon.length).toBeGreaterThan(1)
  for (const { article } of amazon) {
    expect(others.map((l) => articleIn(article, l).article)).toEqual([
      'Forêt amazonienne',
      'Selva amazónica',
      'Selva amazònica',
      'Amazzonia',
    ])
  }
})

test('links to the English article when there is no other', () => {
  expect(articleIn('Lyon', 'ca')).toEqual({
    article: 'Lió',
    articleLanguage: 'ca',
  })
  expect(articleIn('Budongo Forest', 'fr')).toEqual({
    article: 'Budongo Forest',
    articleLanguage: 'en',
  })
})

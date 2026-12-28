import { expect, test } from 'vitest'
import { formatDistance } from './geo.ts'
import { pickLanguage } from './language.ts'

test('takes the first language there is, whatever its country', () => {
  expect(pickLanguage(['fr-CA', 'en-US'])).toBe('fr')
  expect(pickLanguage(['de-DE', 'ca', 'es'])).toBe('ca')
  expect(pickLanguage([' IT'])).toBe('it')
  expect(pickLanguage(['de', '', '*'])).toBe('en')
  // Estonian and Filipino are not Spanish or French.
  expect(pickLanguage(['est', 'fil'])).toBe('en')
})

test('distances follow the language', () => {
  expect(formatDistance(1805342, 'it')).toBe('1805,3 km')
  expect(formatDistance(21805342, 'es')).toBe('21.805,3 km')
})

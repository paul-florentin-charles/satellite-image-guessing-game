// @vitest-environment jsdom
import { LANGUAGES } from '@game/core'
import { expect, test } from 'vitest'
import { TEXTS } from './language.ts'

/** Every text of a language, by its path. Those with blanks get samples. */
function flatten(value: unknown, path = ''): [string, string][] {
  if (typeof value === 'string') return [[path, value]]
  if (typeof value === 'function') {
    const text = value(...['7', '8', '9', '10'].slice(0, value.length))
    return [[path, text]]
  }
  return Object.entries(value as object).flatMap(([key, inner]) =>
    flatten(inner, `${path}.${key}`),
  )
}

const english = new Map(flatten(TEXTS.en))
const bold = (text = '') => text.split('**').length
const blanks = (text = '') => text.match(/\b(7|8|9|10)\b/g)?.sort()

// Types already make sure that none is missing.
test.each(LANGUAGES)('texts in %s have all blanks and bold parts', (l) => {
  for (const [path, text] of flatten(TEXTS[l])) {
    expect(text.trim(), path).not.toBe('')
    expect(bold(text) % 2, path).toBe(1)
    expect(bold(text), path).toBe(bold(english.get(path)))
    if (path.startsWith('.achievements')) continue
    expect(blanks(text), path).toEqual(blanks(english.get(path)))
  }
})

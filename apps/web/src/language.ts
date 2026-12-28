import {
  formatDistance as distanceIn,
  type Language,
  pickLanguage,
} from '@game/core'
import { useSyncExternalStore } from 'react'
import { ca } from './texts/ca.ts'
import { en, type Texts } from './texts/en.ts'
import { es } from './texts/es.ts'
import { fr } from './texts/fr.ts'
import { it } from './texts/it.ts'

export const TEXTS: Record<Language, Texts> = { en, fr, es, ca, it }

/** Each in its own language, for those who cannot read the current one. */
export const LANGUAGE_NAMES: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
  es: 'Español',
  ca: 'Català',
  it: 'Italiano',
}

const KEY = 'language'

/** The player's choice, or else the first we have of the system's. */
export let language = pickLanguage([
  localStorage.getItem(KEY) ?? '',
  ...navigator.languages,
])

/**
 * The texts in the current language. Read them while rendering, not when a
 * module loads: they change with the language.
 */
export let t = TEXTS[language]

const listeners = new Set<() => void>()

function show() {
  document.documentElement.lang = language
  document.title = t.title
}
show()

/** Remembered for the next visit. */
export function setLanguage(chosen: Language) {
  localStorage.setItem(KEY, chosen)
  language = chosen
  t = TEXTS[chosen]
  show()
  for (const listener of listeners) listener()
}

/** Renders again when the language changes. Only the root needs it. */
export const useLanguage = () =>
  useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => language,
  )

export const formatNumber = (value: number, decimals = 0) =>
  value.toLocaleString(language, {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })

/** "×1.4" */
export const formatMultiplier = (value = 1) =>
  `×${value.toLocaleString(language)}`

export const formatDistance = (meters: number) => distanceIn(meters, language)

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString(language, { dateStyle: 'medium' })

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString(language, {
    dateStyle: 'medium',
    timeStyle: 'short',
  })

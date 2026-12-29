import { useEffect, useRef } from 'react'
import { useLanguage } from './language.ts'

/**
 * The server translates the names of places, so a screen that has some asks
 * for them again after the language changed. What it returns shows them. Until
 * then, or if that fails, the previous ones stay.
 */
export function useNewLanguage(load: () => Promise<() => void>) {
  const language = useLanguage()
  const shown = useRef(language)

  // biome-ignore lint/correctness/useExhaustiveDependencies: only for another language
  useEffect(() => {
    if (shown.current === language) return
    let current = true
    load().then(
      (show) => {
        if (!current) return
        shown.current = language
        show()
      },
      () => {},
    )
    return () => {
      current = false
    }
  }, [language])
}

/**
 * The new value, with all parts that did not change taken from the old one.
 * Otherwise the map would move again to a place that only has another name.
 */
export function keepSame<T>(old: T, fresh: T): T {
  if (JSON.stringify(old) === JSON.stringify(fresh)) return old
  if (Array.isArray(old) && Array.isArray(fresh)) {
    return fresh.map((value, i) => keepSame(old[i], value)) as T
  }
  if (isRecord(old) && isRecord(fresh)) {
    return Object.fromEntries(
      Object.entries(fresh).map(([key, value]) => [
        key,
        keepSame(old[key], value),
      ]),
    ) as T
  }
  return fresh
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)

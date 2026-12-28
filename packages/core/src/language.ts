/** English first: it is what is left when there is no translation. */
export const LANGUAGES = ['en', 'fr', 'es', 'ca', 'it'] as const

export type Language = (typeof LANGUAGES)[number]

/** The first one we have among codes such as "fr-CA", or else English. */
export function pickLanguage(preferred: readonly string[]): Language {
  for (const code of preferred) {
    const [main] = code.trim().toLowerCase().split(/[-_]/)
    const language = LANGUAGES.find((l) => l === main)
    if (language) return language
  }
  return 'en'
}

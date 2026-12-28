import { LANGUAGES, type Language } from '@game/core'
import { forgetData } from './data.ts'
import { LANGUAGE_NAMES, language, setLanguage, t } from './language.ts'

/** From Tabler Icons (icons/LICENSE-tabler). */
const LANGUAGE_ICON = [
  'M9 6.371c0 4.418 -2.239 6.629 -5 6.629',
  'M4 6.371h7',
  'M5 9c0 2.144 2.252 3.908 6 4',
  'M12 20l4 -9l4 9',
  'M19.1 18h-6.2',
  'M6.694 3l.793 .582',
]

/** Looks like a button, but opens the browser's own list. */
export function LanguageButton() {
  return (
    <span className="icon-button language-button">
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        {LANGUAGE_ICON.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      <select
        aria-label={t.language}
        title={t.language}
        value={language}
        onChange={(event) => {
          // It has the names of places.
          forgetData()
          setLanguage(event.target.value as Language)
        }}
      >
        {LANGUAGES.map((l) => (
          <option key={l} value={l} lang={l}>
            {LANGUAGE_NAMES[l]}
          </option>
        ))}
      </select>
    </span>
  )
}

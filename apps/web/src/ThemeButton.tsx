import { useState, useSyncExternalStore } from 'react'
import { playSound } from './sounds.ts'
import { getTheme, onSystemThemeChange, setTheme } from './theme.ts'

/** From Tabler Icons (icons/LICENSE-tabler). */
const SUN = [
  'M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0',
  'M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7',
]
const MOON = [
  'M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008',
]

export function ThemeButton() {
  const theme = useSyncExternalStore(onSystemThemeChange, getTheme)
  const [, refresh] = useState({})
  const other = theme === 'dark' ? 'light' : 'dark'
  const label = `Switch to ${other} theme`
  return (
    <button
      type="button"
      className="icon-button"
      aria-label={label}
      title={label}
      onClick={() => {
        playSound('click')
        setTheme(other)
        refresh({})
      }}
    >
      <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
        {(other === 'light' ? SUN : MOON).map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </button>
  )
}

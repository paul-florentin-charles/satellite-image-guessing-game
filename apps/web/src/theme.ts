export type Theme = 'light' | 'dark'

const systemDark = matchMedia('(prefers-color-scheme: dark)')

/** The player's choice, or else the system's. index.html applies it early. */
export function getTheme(): Theme {
  const chosen = localStorage.getItem('theme')
  if (chosen === 'light' || chosen === 'dark') return chosen
  return systemDark.matches ? 'dark' : 'light'
}

/** Remembered for the next visit. */
export function setTheme(theme: Theme) {
  localStorage.setItem('theme', theme)
  document.documentElement.dataset.theme = theme
}

export function onSystemThemeChange(listener: () => void) {
  systemDark.addEventListener('change', listener)
  return () => systemDark.removeEventListener('change', listener)
}

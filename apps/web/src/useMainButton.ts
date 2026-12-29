import { useEffect, useRef } from 'react'

/** Enter does what the main button does, wherever the focus is. */
export function useMainButton() {
  const button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' || event.repeat) return
      if (document.querySelector('dialog[open]')) return
      // Focused buttons and links already react to Enter themselves.
      if (event.target instanceof Element && event.target.closest('button, a'))
        return
      button.current?.click()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])
  return button
}

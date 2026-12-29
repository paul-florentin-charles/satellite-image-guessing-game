import { type ReactNode, useEffect, useRef } from 'react'
import { t } from './language.ts'

interface Props {
  className: string
  title: string
  /** When the screen does not show its title. */
  titleHidden?: boolean
  /** The menu is the site itself. */
  isHome?: boolean
  /** For the style, during the tutorial. */
  step?: string
  children: ReactNode
}

/** When the page has just loaded, the browser starts at its top by itself. */
let loaded = false

/**
 * A whole screen. Another one does not load another page, so this does what
 * the browser would: it names the tab, and moves the focus to its start, for
 * those who use a keyboard or a screen reader.
 */
export function Screen(props: Props) {
  const { className, title, titleHidden, isHome, step, children } = props
  const main = useRef<HTMLElement>(null)

  useEffect(() => {
    if (loaded) main.current?.focus({ preventScroll: true })
    loaded = true
  }, [])

  const tabTitle = isHome ? t.title : `${title} · ${t.title}`
  useEffect(() => {
    document.title = tabTitle
  }, [tabTitle])

  return (
    <main
      ref={main}
      className={className}
      data-step={step}
      tabIndex={-1}
      aria-label={title}
    >
      {titleHidden && <h1 className="visually-hidden">{title}</h1>}
      {children}
    </main>
  )
}

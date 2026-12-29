import type { Note } from '@game/core'
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { language } from './language.ts'
import { articleUrl } from './places.ts'
import { useDismiss } from './useDismiss.ts'

interface Props {
  number: number
  note: Note
}

const MARGIN_PX = 8

/** A small number that tells who or what something is: on hover, or a tap. */
export function NoteMark({ number, note }: Props) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const root = useRef<HTMLSpanElement>(null)
  const card = useRef<HTMLSpanElement>(null)
  const open = hovered || pinned

  function close() {
    setHovered(false)
    setPinned(false)
  }
  useDismiss(open, root, close)

  // Placed on the screen, since the text around it scrolls and would cut it.
  useLayoutEffect(() => {
    const mark = root.current?.getBoundingClientRect()
    if (!open || !mark || !card.current) return
    const { width, height } = card.current.getBoundingClientRect()
    const left = mark.left + mark.width / 2 - width / 2
    const last = window.innerWidth - width - MARGIN_PX
    const above = mark.top - height
    card.current.style.left = `${Math.max(MARGIN_PX, Math.min(left, last))}px`
    card.current.style.top = `${above < MARGIN_PX ? mark.bottom : above}px`
  }, [open])

  // It would stay behind.
  // biome-ignore lint/correctness/useExhaustiveDependencies: closing does the same after every render
  useEffect(() => {
    if (!open) return
    document.addEventListener('scroll', close, true)
    window.addEventListener('resize', close)
    return () => {
      document.removeEventListener('scroll', close, true)
      window.removeEventListener('resize', close)
    }
  }, [open])

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: hovering does what the button does
    <span
      ref={root}
      className="note"
      onPointerEnter={(event) => {
        // A finger only taps.
        if (event.pointerType === 'mouse') setHovered(true)
      }}
      onPointerLeave={() => setHovered(false)}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget)) setPinned(false)
      }}
    >
      <button
        type="button"
        className="note-mark"
        aria-label={`${number} ${note.title}`}
        aria-expanded={open}
        onClick={() => setPinned(!pinned)}
      >
        {number}
      </button>
      {open && (
        <span ref={card} className="note-card">
          <span className="note-text">
            <strong>{note.title}</strong>
            {note.text}
            <a
              className="note-link"
              href={articleUrl(note)}
              hrefLang={note.articleLanguage}
              target="_blank"
              rel="noreferrer"
            >
              Wikipedia
              {note.articleLanguage !== language &&
                ` (${note.articleLanguage})`}
            </a>
          </span>
        </span>
      )}
    </span>
  )
}

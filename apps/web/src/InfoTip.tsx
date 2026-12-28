import { type ReactNode, useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { useDismiss } from './useDismiss.ts'

interface Props {
  /** For the element it explains, as "aria-describedby". */
  id: string
  label: string
  children: ReactNode
}

/** An "i" with an explanation: on hover, or on a click or tap. */
export function InfoTip({ id, label, children }: Props) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const root = useRef<HTMLSpanElement>(null)
  const open = hovered || pinned

  function close() {
    setHovered(false)
    setPinned(false)
  }
  useDismiss(open, root, close)

  return (
    <span ref={root} className="info-tip">
      <button
        type="button"
        className="info-button"
        aria-label={label}
        aria-expanded={open}
        onPointerEnter={(event) => {
          // A finger only taps.
          if (event.pointerType === 'mouse') setHovered(true)
        }}
        onPointerLeave={() => setHovered(false)}
        onClick={() => setPinned(!pinned)}
        onBlur={() => setPinned(false)}
      >
        <ButtonIcon name="info" />
      </button>
      <span id={id} className="info-text" hidden={!open}>
        {children}
      </span>
    </span>
  )
}

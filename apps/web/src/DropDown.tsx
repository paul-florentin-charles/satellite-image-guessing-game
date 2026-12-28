import { type ReactNode, useRef, useState } from 'react'
import { useDismiss } from './useDismiss.ts'

interface Props {
  /** Of the button that opens it. */
  className: string
  /** When the button shows no text. */
  label?: string
  button: ReactNode
  children: (close: () => void) => ReactNode
}

/** A button that opens a list of buttons below it. */
export function DropDown({ className, label, button, children }: Props) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  function close() {
    setOpen(false)
    toggle.current?.focus()
  }
  useDismiss(open, root, (reason) => {
    if (reason === 'escape') close()
    else setOpen(false)
  })

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: only notices when the focus leaves its buttons
    <div
      ref={root}
      className="drop-down"
      onBlur={(event) => {
        // The keyboard moved on to the rest of the page.
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <button
        ref={toggle}
        type="button"
        className={className}
        aria-expanded={open}
        aria-label={label}
        title={label}
        onClick={() => setOpen(!open)}
      >
        {button}
      </button>
      {open && <div className="drop-down-list">{children(close)}</div>}
    </div>
  )
}

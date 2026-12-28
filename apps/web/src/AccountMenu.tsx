import { useEffect, useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'

interface Props {
  name: string
  onShowProfile: () => void
  onSignOut: () => void
}

/** The name of the player, which opens what they can do with their account. */
export function AccountMenu({ name, onShowProfile, onSignOut }: Props) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    function onPointerDown(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: only notices when the focus leaves its buttons
    <div
      ref={root}
      onBlur={(event) => {
        // The keyboard moved on to the rest of the page.
        const next = event.relatedTarget
        if (next && !event.currentTarget.contains(next)) setOpen(false)
      }}
    >
      <button
        ref={toggle}
        type="button"
        className="with-symbol account-button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        <span className="avatar" aria-hidden="true">
          {[...name][0]?.toUpperCase()}
        </span>
        <span className="account-name">{name}</span>
        <ButtonIcon name="down" />
      </button>
      {open && (
        <div className="account-menu">
          <button type="button" className="with-symbol" onClick={onShowProfile}>
            <ButtonIcon name="user" />
            Your profile
          </button>
          <button
            type="button"
            className="with-symbol"
            onClick={() => {
              setOpen(false)
              onSignOut()
            }}
          >
            <ButtonIcon name="leave" />
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}

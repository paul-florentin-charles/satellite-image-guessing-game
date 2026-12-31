import { useId } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'

interface Props {
  kind: 'play' | 'challenge' | 'versus' | 'scenario'
  name: string
  /** In a few words. */
  about: string
  disabled: boolean
  onClick: () => void
}

const ICONS = {
  play: 'play',
  challenge: 'target',
  versus: 'versus',
  scenario: 'route',
} as const

/** A globe with a pin, a target, two pins with a place, or a route. */
const ART = {
  play: (
    <>
      <circle cx="60" cy="60" r="56" />
      <ellipse cx="60" cy="60" rx="24" ry="56" />
      <path d="M60 4v112M4 60h112M13 30h94M13 90h94" />
      <path
        className="mark"
        d="M84 56C76 45 72 39 72 32a12 12 0 0 1 24 0c0 7-4 13-12 24z"
      />
    </>
  ),
  challenge: (
    <>
      {[58, 44, 30, 16].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} />
      ))}
      <circle className="mark" cx="60" cy="60" r="6" />
    </>
  ),
  versus: (
    <>
      <path d="M32 108C18 88 6 76 6 58a26 26 0 0 1 52 0c0 18-12 30-26 50z" />
      <path d="M88 108C74 88 62 76 62 58a26 26 0 0 1 52 0c0 18-12 30-26 50z" />
      <circle className="mark" cx="32" cy="58" r="9" />
      <circle className="mark" cx="88" cy="58" r="9" />
    </>
  ),
  scenario: (
    <>
      <path
        className="way"
        pathLength="100"
        d="M8 104C34 112 44 84 30 68S52 34 70 50s34 2 40-32"
      />
      <circle className="mark" cx="8" cy="104" r="5" />
      <circle className="mark" cx="30" cy="68" r="5" />
      <circle className="mark" cx="70" cy="50" r="5" />
      <circle className="mark" cx="110" cy="18" r="7" />
    </>
  ),
}

/** A large button with a drawing, to start something. */
export function ModeCard({ kind, name, about, disabled, onClick }: Props) {
  const id = useId()
  return (
    <button
      type="button"
      className={`mode-card ${kind}-button`}
      aria-haspopup="dialog"
      aria-labelledby={`${id}-name`}
      aria-describedby={`${id}-about`}
      onClick={onClick}
      disabled={disabled}
    >
      <svg className="mode-art" viewBox="0 0 120 120" aria-hidden="true">
        {ART[kind]}
      </svg>
      <span className="mode-icon">
        <ButtonIcon name={ICONS[kind]} />
      </span>
      <span className="mode-text">
        <strong className="mode-name" id={`${id}-name`}>
          {name}
        </strong>
        <span id={`${id}-about`}>{about}</span>
      </span>
    </button>
  )
}

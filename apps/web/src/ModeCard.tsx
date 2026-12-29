import { useId } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'

interface Props {
  kind: 'challenge' | 'scenario'
  name: string
  /** In a few words. */
  about: string
  disabled: boolean
  onClick: () => void
}

/** Circles of a target, or a route between places. */
const ART = {
  challenge: (
    <>
      {[58, 44, 30, 16].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} />
      ))}
      <circle className="mark" cx="60" cy="60" r="6" />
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

/** A large button with a drawing, to start something other than a game. */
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
        <ButtonIcon name={kind === 'challenge' ? 'target' : 'route'} />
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

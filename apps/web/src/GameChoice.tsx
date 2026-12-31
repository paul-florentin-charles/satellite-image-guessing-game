import type { GameMode } from '@game/core'
import { useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { comboHelp } from './labels.ts'
import { t } from './language.ts'
import { useDismiss } from './useDismiss.ts'

export const MODE_ICONS = { guess: 'image', find: 'pin' } as const

interface Props {
  mode: GameMode
  /** Of the whole game, or challenge. */
  rounds: number
  checked: boolean
  onSelect: () => void
}

/**
 * A type of game to choose. Its "i" shows the bonus in place of the rules:
 * on hover, or on a click or tap.
 */
export function GameChoice({ mode, rounds, checked, onSelect }: Props) {
  const [hovered, setHovered] = useState(false)
  const [pinned, setPinned] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const { label, help } = t.playDialog.modes[mode]
  const open = hovered || pinned

  useDismiss(open, root, () => {
    setHovered(false)
    setPinned(false)
  })

  return (
    <div ref={root} className="game-choice">
      <label className="mode">
        <input
          type="radio"
          name="Game"
          checked={checked}
          onChange={onSelect}
          aria-labelledby={`mode-${mode}`}
          aria-describedby={`mode-${mode}-rules mode-${mode}-combo`}
        />
        <ButtonIcon name={MODE_ICONS[mode]} />
        <strong id={`mode-${mode}`}>{label}</strong>
        <span className="mode-help">
          <span id={`mode-${mode}-rules`} hidden={open}>
            {help(rounds)}
          </span>
          <small id={`mode-${mode}-combo`} hidden={!open}>
            {comboHelp(mode)}
          </small>
        </span>
      </label>
      <button
        type="button"
        className="info-button"
        aria-label={`${t.playDialog.info}: ${label}`}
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
    </div>
  )
}

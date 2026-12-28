import {
  CATEGORIES,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  GAME_MODES,
  type GameMode,
  type GameOptions,
  ROUNDS_PER_GAME,
} from '@game/core'
import { useEffect, useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import {
  CATEGORY_LABELS,
  COMBO_HELP,
  DIFFICULTY_HELP,
  DIFFICULTY_LABELS,
  describeOptions,
} from './labels.ts'

const MODES: Record<
  GameMode,
  { label: string; help: string; icon: 'image' | 'pin' }
> = {
  guess: {
    label: 'Guess the place from an image',
    help: `${ROUNDS_PER_GAME} satellite images. Pin each place on the map: the closer, the better.`,
    icon: 'image',
  },
  find: {
    label: 'Find the place from its name',
    help: `${ROUNDS_PER_GAME} places to find on a map without names. A click anywhere on the place is perfect.`,
    icon: 'pin',
  },
}

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: (mode: GameMode) => void
  onClose: () => void
}

/** Asks which places, then which game. Choosing the game starts it. */
export function PlayDialog({ options, onChange, onPlay, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  const [step, setStep] = useState<'places' | 'game'>('places')
  const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY

  useEffect(() => {
    // Opening an open dialog is an error, and effects can run twice.
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  function goTo(next: typeof step) {
    setStep(next)
    // The button that had the focus is about to disappear.
    title.current?.focus()
  }

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: the Escape key already closes it
    <dialog
      ref={dialog}
      className="play-dialog"
      aria-labelledby="play-title"
      onClose={onClose}
      onClick={(event) => {
        // The dialog itself is only hit around its content.
        if (event.target === dialog.current) onClose()
      }}
    >
      <div className="play-step">
        <header className="play-header">
          <h2 id="play-title" className="play-title" ref={title} tabIndex={-1}>
            {step === 'places' ? 'Which places?' : 'Which game?'}
          </h2>
          <small>
            {step === 'places'
              ? 'Step 1 of 2'
              : `Step 2 of 2 · ${describeOptions(options)}`}
          </small>
        </header>
        {step === 'places' ? (
          <form
            className="play-form appear"
            onSubmit={(event) => {
              event.preventDefault()
              goTo('game')
            }}
          >
            <Choice
              title="Category"
              choices={[
                [
                  undefined,
                  'Mix of everything',
                  <CategoryIcon key="mix" name="mix" />,
                ],
                ...CATEGORIES.map(
                  (c) =>
                    [
                      c,
                      CATEGORY_LABELS[c],
                      <CategoryIcon key={c} name={c} />,
                    ] as const,
                ),
              ]}
              selected={options.category}
              onSelect={(category) => onChange({ ...options, category })}
              help={
                difficulty === 'easy'
                  ? undefined
                  : 'Only a mix of everything counts for the leaderboards.'
              }
            />
            <Choice
              title="Difficulty"
              choices={DIFFICULTIES.map(
                (d) => [d, DIFFICULTY_LABELS[d]] as const,
              )}
              selected={difficulty}
              onSelect={(next) => onChange({ ...options, difficulty: next })}
              help={DIFFICULTY_HELP[difficulty]}
            />
            <div className="actions">
              <button type="button" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="primary">
                Next
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="modes appear">
              {GAME_MODES.map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className="mode"
                  aria-labelledby={`mode-${mode}`}
                  aria-describedby={`mode-${mode}-help`}
                  onClick={() => onPlay(mode)}
                >
                  <ButtonIcon name={MODES[mode].icon} />
                  <strong id={`mode-${mode}`}>{MODES[mode].label}</strong>
                  <span id={`mode-${mode}-help`}>
                    {MODES[mode].help}
                    <small className="mode-combo">{COMBO_HELP[mode]}</small>
                  </span>
                  <span className="mode-start">Start</span>
                </button>
              ))}
            </div>
            <button type="button" onClick={() => goTo('places')}>
              Back
            </button>
          </>
        )}
      </div>
    </dialog>
  )
}

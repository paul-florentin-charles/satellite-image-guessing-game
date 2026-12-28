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
  onPlay: () => void
  onClose: () => void
}

/** Asks which places, then which game. */
export function PlayDialog({ options, onChange, onPlay, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState<'places' | 'game'>('places')
  const mode = options.mode ?? 'guess'
  const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY

  useEffect(() => {
    // Opening an open dialog is an error, and effects can run twice.
    if (!dialog.current?.open) dialog.current?.showModal()
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: each step starts from its first choice, so that Enter goes on
  useEffect(() => {
    dialog.current?.querySelector<HTMLInputElement>(':checked')?.focus()
  }, [step])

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
          <h2 id="play-title" className="play-title">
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
              setStep('game')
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
          <form
            className="play-form appear"
            onSubmit={(event) => {
              event.preventDefault()
              onPlay()
            }}
          >
            <div className="modes" role="radiogroup" aria-label="Game">
              {GAME_MODES.map((m) => (
                <label key={m} className="mode">
                  <input
                    type="radio"
                    name="Game"
                    checked={mode === m}
                    onChange={() => onChange({ ...options, mode: m })}
                    aria-labelledby={`mode-${m}`}
                    aria-describedby={`mode-${m}-help`}
                  />
                  <ButtonIcon name={MODES[m].icon} />
                  <strong id={`mode-${m}`}>{MODES[m].label}</strong>
                  <span id={`mode-${m}-help`}>
                    {MODES[m].help}
                    <small className="mode-combo">{COMBO_HELP[m]}</small>
                  </span>
                </label>
              ))}
            </div>
            <div className="actions">
              <button type="button" onClick={() => setStep('places')}>
                Back
              </button>
              <button type="submit" className="primary">
                Start
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}

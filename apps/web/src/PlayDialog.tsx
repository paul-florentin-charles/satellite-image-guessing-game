import {
  type ChallengeOptions,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  type Difficulty,
  GAME_MODES,
  GAMES_PER_CHALLENGE,
  type GameOptions,
  MAX_CHALLENGE_SCORE,
  ROUNDS_PER_GAME,
} from '@game/core'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryChoice } from './CategoryChoice.tsx'
import { ChallengeLevels } from './ChallengeLevels.tsx'
import { Choice } from './Choice.tsx'
import { GroupChoice } from './GroupChoice.tsx'
import { InfoTip } from './InfoTip.tsx'
import { categoryLabel, comboHelp, difficultyHelp } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { hasTimeLimits } from './time-limits.ts'

const MODE_ICONS = { guess: 'image', find: 'pin' } as const

interface Props<T extends GameOptions> {
  options: T
  onChange: (options: T) => void
  /** Asks for the places: one category, or more. */
  places: ReactNode
  /** Asks for a challenge, rather than for one game. */
  challenge?: boolean
  onPlay: () => void
  onClose: () => void
}

type DialogProps<T extends GameOptions> = Omit<Props<T>, 'places' | 'challenge'>

export const GameDialog = (props: DialogProps<GameOptions>) => (
  <PlayDialog
    {...props}
    places={
      <CategoryChoice
        selected={props.options.category}
        onSelect={(category) => props.onChange({ ...props.options, category })}
      />
    }
  />
)

export const ChallengeDialog = (props: DialogProps<ChallengeOptions>) => (
  <PlayDialog
    {...props}
    challenge
    places={
      <GroupChoice
        selected={props.options.category}
        onSelect={(category) => props.onChange({ ...props.options, category })}
      />
    }
  />
)

/** Asks which places, then which game and how hard. */
function PlayDialog<T extends GameOptions>({
  options,
  onChange,
  places,
  challenge,
  onPlay,
  onClose,
}: Props<T>) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState<'places' | 'game'>('places')
  const rounds = ROUNDS_PER_GAME * (challenge ? GAMES_PER_CHALLENGE : 1)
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
            {step === 'places' ? t.playDialog.places : t.playDialog.game}
          </h2>
          <small>
            {step === 'places'
              ? [
                  ...(challenge ? [t.challenge.name] : []),
                  t.playDialog.step(1),
                ].join(' · ')
              : [
                  ...(challenge ? [t.challenge.name] : []),
                  t.playDialog.step(2),
                  categoryLabel(options.category),
                ].join(' · ')}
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
            {challenge && (
              <p className="challenge-help">
                {t.challenge.help(
                  GAMES_PER_CHALLENGE,
                  ROUNDS_PER_GAME,
                  formatNumber(MAX_CHALLENGE_SCORE),
                )}
              </p>
            )}
            {places}
            <div className="actions">
              <button type="button" onClick={onClose}>
                {t.cancel}
              </button>
              <button type="submit" className="primary">
                {t.next}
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
            <div
              className="modes"
              role="radiogroup"
              aria-label={t.playDialog.mode}
            >
              {GAME_MODES.map((m) => (
                <div key={m} className="mode-card">
                  <label className="mode">
                    <input
                      type="radio"
                      name="Game"
                      checked={mode === m}
                      onChange={() => onChange({ ...options, mode: m })}
                      aria-labelledby={`mode-${m}`}
                      aria-describedby={`mode-${m}-rules mode-${m}-combo`}
                    />
                    <ButtonIcon name={MODE_ICONS[m]} />
                    <strong id={`mode-${m}`}>
                      {t.playDialog.modes[m].label}
                    </strong>
                    <span id={`mode-${m}-rules`}>
                      {t.playDialog.modes[m].help(rounds)}
                    </span>
                  </label>
                  <InfoTip
                    id={`mode-${m}-combo`}
                    label={`${t.playDialog.info}: ${t.playDialog.modes[m].label}`}
                  >
                    {comboHelp(m)}
                  </InfoTip>
                </div>
              ))}
            </div>
            {challenge ? (
              <ChallengeLevels mode={mode} />
            ) : (
              <Choice<Difficulty>
                title={t.playDialog.difficulty}
                choices={DIFFICULTIES.map(
                  (d) => [d, t.difficulties[d]] as const,
                )}
                selected={difficulty}
                onSelect={(next) => onChange({ ...options, difficulty: next })}
                help={difficultyHelp(difficulty, {
                  ...options,
                  mode,
                  timed: hasTimeLimits(),
                })}
              />
            )}
            <div className="actions">
              <button type="button" onClick={() => setStep('places')}>
                {t.back}
              </button>
              <button type="submit" className="primary">
                {t.playDialog.start}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}

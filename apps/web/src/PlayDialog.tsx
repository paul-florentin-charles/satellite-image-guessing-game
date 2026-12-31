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
  ROUNDS_PER_VERSUS,
  VERSUS_SECONDS,
  type VersusOptions,
} from '@game/core'
import { type ReactNode, useEffect, useRef, useState } from 'react'
import { CategoryChoice } from './CategoryChoice.tsx'
import { ChallengeLevels } from './ChallengeLevels.tsx'
import { Choice } from './Choice.tsx'
import { GameChoice } from './GameChoice.tsx'
import { GroupChoice } from './GroupChoice.tsx'
import { categoryLabel, difficultyHelp } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { hasTimeLimits } from './time-limits.ts'

interface Props<T extends GameOptions> {
  options: T
  onChange: (options: T) => void
  /** Asks for the places: one category, or more. */
  places: ReactNode
  /** Left out for one game alone. */
  kind?: 'challenge' | 'versus'
  onPlay: () => void
  onClose: () => void
}

type DialogProps<T extends GameOptions> = Omit<Props<T>, 'places' | 'kind'>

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
    kind="challenge"
    places={
      <GroupChoice
        selected={props.options.category}
        onSelect={(category) => props.onChange({ ...props.options, category })}
      />
    }
  />
)

export const VersusDialog = (props: DialogProps<VersusOptions>) => (
  <PlayDialog
    {...props}
    kind="versus"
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
  kind,
  onPlay,
  onClose,
}: Props<T>) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [step, setStep] = useState<'places' | 'game'>('places')
  const challenge = kind === 'challenge'
  const rounds =
    kind === 'versus'
      ? ROUNDS_PER_VERSUS
      : ROUNDS_PER_GAME * (challenge ? GAMES_PER_CHALLENGE : 1)
  const name = kind ? [t[kind].name] : []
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
              ? [...name, t.playDialog.step(1)].join(' · ')
              : [
                  ...name,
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
            {kind === 'versus' && (
              <p className="challenge-help">{t.versus.help(VERSUS_SECONDS)}</p>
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
                <GameChoice
                  key={m}
                  mode={m}
                  rounds={rounds}
                  checked={mode === m}
                  onSelect={() => onChange({ ...options, mode: m })}
                />
              ))}
            </div>
            {challenge ? (
              <ChallengeLevels mode={mode} />
            ) : kind === 'versus' ? (
              <div className="versus-rules">
                <p>
                  {[
                    ...(mode === 'find' ? [t.versus.rulesFind] : []),
                    t.versus.rules,
                  ].join(' ')}
                </p>
                <p>{t.versus.shown}</p>
              </div>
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
                {kind === 'versus' ? t.versus.search : t.playDialog.start}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  )
}

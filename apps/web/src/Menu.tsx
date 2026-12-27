import {
  CATEGORIES,
  DIFFICULTIES,
  GAME_MODES,
  type GameMode,
  type GameOptions,
  type Me,
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
} from '@game/core'
import type { ReactNode } from 'react'
import { CategoryIcon } from './CategoryIcon.tsx'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { CATEGORY_LABELS, DIFFICULTY_LABELS } from './labels.ts'
import { Toggles } from './Toggles.tsx'

const MODES: Record<GameMode, { label: string; help: string }> = {
  guess: {
    label: 'Guess the place from an image',
    help: `${ROUNDS_PER_GAME} satellite images. Pin each place on the map: the closer, the more points.`,
  },
  find: {
    label: 'Find the place from its name',
    help: `${ROUNDS_PER_GAME} places to find on a map without names. A click anywhere on the place is perfect.`,
  },
}

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  onShowHistory: () => void
  /** Undefined until the server has answered. */
  me: Me | undefined
  onShowProfile: () => void
  onSignIn: () => void
  loading: boolean
  error: string | undefined
}

export function Menu({
  options,
  onChange,
  onPlay,
  onShowHistory,
  me,
  onShowProfile,
  onSignIn,
  loading,
  error,
}: Props) {
  const mode = options.mode ?? 'guess'
  return (
    <main className="menu">
      <Toggles />
      {me && (me.name !== undefined || me.canSignIn) && (
        <div className="account">
          {me.name !== undefined ? (
            <button type="button" onClick={onShowProfile} title="Your profile">
              {me.name}
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              title="Keeps your games, on every device"
            >
              Sign in with Google
            </button>
          )}
        </div>
      )}
      <h1>Where on Earth is it?</h1>
      <p>{MODES[mode].help}</p>
      <Choice
        title="Game"
        choices={GAME_MODES.map((m) => [m, MODES[m].label] as const)}
        selected={mode}
        onSelect={(next) => onChange({ ...options, mode: next })}
      />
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
      />
      <Choice
        title="Difficulty"
        choices={[
          [undefined, 'Mixed'],
          ...DIFFICULTIES.map((d) => [d, DIFFICULTY_LABELS[d]] as const),
        ]}
        selected={options.difficulty}
        onSelect={(difficulty) => onChange({ ...options, difficulty })}
      />
      <Choice
        title="Timer"
        choices={[
          [true, `${ROUND_SECONDS} seconds per round`],
          [false, 'No timer'],
        ]}
        selected={options.timed ?? true}
        onSelect={(timed) => onChange({ ...options, timed })}
      />
      <Choice
        title="Guess map"
        choices={[
          [false, 'Map and satellite view'],
          [true, 'Map only'],
        ]}
        selected={options.mapOnly ?? false}
        onSelect={(mapOnly) => onChange({ ...options, mapOnly })}
      />
      <div className="actions">
        <button type="button" onClick={onShowHistory}>
          Your games
        </button>
        <button
          type="button"
          className="primary"
          onClick={onPlay}
          disabled={loading}
        >
          {loading ? 'Loading…' : 'Play'}
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <ImageryCredit />
      <MapCredit />
    </main>
  )
}

interface ChoiceProps<T> {
  title: string
  choices: (readonly [value: T, label: string, icon?: ReactNode])[]
  selected: T
  onSelect: (value: T) => void
}

function Choice<T>({ title, choices, selected, onSelect }: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {choices.map(([value, label, icon]) => (
        <label key={label}>
          <input
            type="radio"
            name={title}
            checked={selected === value}
            onChange={() => onSelect(value)}
          />
          {icon}
          {label}
        </label>
      ))}
    </fieldset>
  )
}

import {
  CATEGORIES,
  type Category,
  DIFFICULTIES,
  type Difficulty,
  type GameOptions,
  ROUND_SECONDS,
  ROUNDS_PER_GAME,
} from '@game/core'
import type { ReactNode } from 'react'
import { CategoryIcon } from './CategoryIcon.tsx'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { SoundButton } from './SoundButton.tsx'
import { playSound } from './sounds.ts'

const CATEGORY_LABELS: Record<Category, string> = {
  city: 'Cities',
  monument: 'Famous monuments',
  lake: 'Lakes',
  river: 'Rivers',
  mountain: 'Mountain ranges',
  peak: 'Mountain peaks',
  volcano: 'Volcanoes',
  island: 'Islands',
  peninsula: 'Peninsulas',
  delta: 'Deltas and estuaries',
  desert: 'Deserts',
  forest: 'Forests',
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  satelliteAllowed: boolean
  onSatelliteChange: (allowed: boolean) => void
  onPlay: () => void
  loading: boolean
  error: string | undefined
}

export function Menu({
  options,
  onChange,
  satelliteAllowed,
  onSatelliteChange,
  onPlay,
  loading,
  error,
}: Props) {
  return (
    <main className="menu">
      <SoundButton />
      <h1>Where on Earth is it?</h1>
      <p>
        {ROUNDS_PER_GAME} satellite images. Pin each place on the map: the
        closer, the more points.
      </p>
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
          [true, 'Map and satellite view'],
          [false, 'Map only'],
        ]}
        selected={satelliteAllowed}
        onSelect={onSatelliteChange}
      />
      <button
        type="button"
        className="primary"
        onClick={onPlay}
        disabled={loading}
      >
        {loading ? 'Loading…' : 'Play'}
      </button>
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
            onChange={() => {
              playSound('click')
              onSelect(value)
            }}
          />
          {icon}
          {label}
        </label>
      ))}
    </fieldset>
  )
}

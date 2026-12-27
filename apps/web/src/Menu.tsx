import {
  DIFFICULTIES,
  type Difficulty,
  type GameOptions,
  MENU_CATEGORIES,
  type MenuCategory,
  ROUNDS_PER_GAME,
} from '@game/core'

const CATEGORY_LABELS: Record<MenuCategory, string> = {
  city: 'Cities',
  lake: 'Lakes',
  mountain: 'Mountain ranges',
  volcano: 'Volcanoes',
}

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: 'Easy',
  medium: 'Medium',
  hard: 'Hard',
}

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  loading: boolean
  error: string | undefined
}

export function Menu({ options, onChange, onPlay, loading, error }: Props) {
  return (
    <main className="menu">
      <h1>Where on Earth is it?</h1>
      <p>
        {ROUNDS_PER_GAME} satellite images. Pin each place on the map: the
        closer and faster, the more points.
      </p>
      <Choice
        title="Category"
        all="Mix of everything"
        values={MENU_CATEGORIES}
        labels={CATEGORY_LABELS}
        selected={options.category}
        onSelect={(category) => onChange({ ...options, category })}
      />
      <Choice
        title="Difficulty"
        all="Mixed"
        values={DIFFICULTIES}
        labels={DIFFICULTY_LABELS}
        selected={options.difficulty}
        onSelect={(difficulty) => onChange({ ...options, difficulty })}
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
    </main>
  )
}

interface ChoiceProps<T extends string> {
  title: string
  all: string
  values: readonly T[]
  labels: Record<T, string>
  selected: T | undefined
  onSelect: (value: T | undefined) => void
}

function Choice<T extends string>({
  title,
  all,
  values,
  labels,
  selected,
  onSelect,
}: ChoiceProps<T>) {
  return (
    <fieldset>
      <legend>{title}</legend>
      {[undefined, ...values].map((value) => (
        <label key={value ?? 'all'}>
          <input
            type="radio"
            name={title}
            checked={selected === value}
            onChange={() => onSelect(value)}
          />
          {value ? labels[value] : all}
        </label>
      ))}
    </fieldset>
  )
}

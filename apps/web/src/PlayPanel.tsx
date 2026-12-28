import {
  CATEGORIES,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  GAME_MODES,
  type GameMode,
  type GameOptions,
  ROUNDS_PER_GAME,
} from '@game/core'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import {
  CATEGORY_LABELS,
  COMBO_HELP,
  DIFFICULTY_HELP,
  DIFFICULTY_LABELS,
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
  loading: boolean
}

/** What to play. Choosing a game starts it. */
export function PlayPanel({ options, onChange, onPlay, loading }: Props) {
  const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY
  return (
    <section id="play-panel" className="play-panel" aria-label="Choose a game">
      <div className="modes">
        {GAME_MODES.map((mode) => (
          <button
            key={mode}
            type="button"
            className="mode"
            aria-labelledby={`mode-${mode}`}
            aria-describedby={`mode-${mode}-help`}
            onClick={() => onPlay(mode)}
            disabled={loading}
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
      <Choice
        title="Difficulty"
        choices={DIFFICULTIES.map((d) => [d, DIFFICULTY_LABELS[d]] as const)}
        selected={difficulty}
        onSelect={(next) => onChange({ ...options, difficulty: next })}
        help={DIFFICULTY_HELP[difficulty]}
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
        help={
          difficulty === 'easy'
            ? undefined
            : 'Only a mix of everything counts for the leaderboards.'
        }
      />
    </section>
  )
}

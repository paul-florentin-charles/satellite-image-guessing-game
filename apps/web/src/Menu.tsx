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
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { CATEGORY_LABELS, COMBO_HELP, DIFFICULTY_LABELS } from './labels.ts'
import { Toggles } from './Toggles.tsx'

const MODES: Record<GameMode, { label: string; help: string }> = {
  guess: {
    label: 'Guess the place from an image',
    help: `${ROUNDS_PER_GAME} satellite images. Pin each place on the map.`,
  },
  find: {
    label: 'Find the place from its name',
    help: `${ROUNDS_PER_GAME} places to find on a map without names. A click anywhere on the place is perfect.`,
  },
}

/** What is not as usual, to see it without opening the options. */
const changed = ({ category, difficulty, timed, mapOnly }: GameOptions) => [
  ...(category ? [CATEGORY_LABELS[category]] : []),
  ...(difficulty ? [DIFFICULTY_LABELS[difficulty]] : []),
  ...(timed === false ? ['No timer'] : []),
  ...(mapOnly ? ['Map only'] : []),
]

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  onShowHistory: () => void
  onShowProgress: () => void
  onShowLeaderboards: () => void
  /** Undefined until the server has answered. */
  me: Me | undefined
  onMeChanged: (me: Me) => void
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
  onShowProgress,
  onShowLeaderboards,
  me,
  onMeChanged,
  onShowProfile,
  onSignIn,
  loading,
  error,
}: Props) {
  const mode = options.mode ?? 'guess'
  return (
    <main className="menu home">
      <Toggles />
      {me && (me.name !== undefined || me.canSignIn) && (
        <div className="account">
          {me.name !== undefined ? (
            <button type="button" onClick={onShowProfile} title="Your profile">
              {me.nickname ?? me.name}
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
      {me?.name !== undefined && me.listed === undefined && (
        <LeaderboardSettings me={me} onSaved={onMeChanged} />
      )}
      <p>{MODES[mode].help}</p>
      <Choice
        title="Game"
        choices={GAME_MODES.map((m) => [m, MODES[m].label] as const)}
        selected={mode}
        onSelect={(next) => onChange({ ...options, mode: next })}
      />
      <button
        type="button"
        className="primary play"
        onClick={onPlay}
        disabled={loading}
      >
        {loading ? 'Loading…' : 'Play'}
      </button>
      {error && <p role="alert">{error}</p>}
      <details className="options">
        <summary>{['Options', ...changed(options)].join(' · ')}</summary>
        <div>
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
          <div className="choices">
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
          </div>
          <small>
            Leaderboards count games with a mix of everything, mixed difficulty
            and the timer.
          </small>
        </div>
      </details>
      <small>
        Close{(options.timed ?? true) && ' and quick'} guesses earn the most.{' '}
        {COMBO_HELP[mode]}
      </small>
      <div className="actions">
        <button type="button" onClick={onShowHistory}>
          Your games
        </button>
        <button type="button" onClick={onShowProgress}>
          Your progress
        </button>
        <button type="button" onClick={onShowLeaderboards}>
          Leaderboards
        </button>
      </div>
      <ImageryCredit />
      <MapCredit />
    </main>
  )
}

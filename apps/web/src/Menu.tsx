import {
  CATEGORIES,
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  GAME_MODES,
  type GameMode,
  type GameOptions,
  isTimed,
  type Me,
  ROUNDS_PER_GAME,
} from '@game/core'
import { AccountMenu } from './AccountMenu.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import { historyData, prefetch, progressData } from './data.ts'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import {
  CATEGORY_LABELS,
  COMBO_HELP,
  DIFFICULTY_HELP,
  DIFFICULTY_LABELS,
} from './labels.ts'
import { hasSeenTutorial } from './memory.ts'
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

/** The level and what is not as usual, to see without opening the options. */
const summary = ({
  category,
  difficulty = DEFAULT_DIFFICULTY,
}: GameOptions) => [
  DIFFICULTY_LABELS[difficulty],
  ...(category ? [CATEGORY_LABELS[category]] : []),
]

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  onLearn: () => void
  onTutorial: () => void
  onShowHistory: () => void
  onShowProgress: () => void
  onShowLeaderboards: () => void
  /** Undefined until the server has answered. */
  me: Me | undefined
  onMeChanged: (me: Me) => void
  onShowProfile: () => void
  onSignIn: () => void
  onSignOut: () => void
  loading: boolean
  error: string | undefined
}

export function Menu({
  options,
  onChange,
  onPlay,
  onLearn,
  onTutorial,
  onShowHistory,
  onShowProgress,
  onShowLeaderboards,
  me,
  onMeChanged,
  onShowProfile,
  onSignIn,
  onSignOut,
  loading,
  error,
}: Props) {
  const mode = options.mode ?? 'guess'
  const difficulty = options.difficulty ?? DEFAULT_DIFFICULTY
  return (
    <main className="menu home">
      <Toggles />
      {me && (me.name !== undefined || me.canSignIn) && (
        <div className="account">
          {me.name !== undefined ? (
            <AccountMenu
              name={me.nickname ?? me.name}
              onShowProfile={onShowProfile}
              onSignOut={onSignOut}
            />
          ) : (
            <button
              type="button"
              className="with-symbol account-button"
              onClick={onSignIn}
              title="Keeps your games, on every device"
            >
              <ButtonIcon name="user" />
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
      <div className="actions">
        <button
          type="button"
          className="with-symbol tutorial-button"
          onClick={onTutorial}
          disabled={loading}
        >
          <ButtonIcon name="help" />
          {hasSeenTutorial() ? 'How to play' : 'New here? See how to play'}
        </button>
        <button
          type="button"
          className="with-symbol learn-button"
          onClick={onLearn}
          disabled={loading}
          title="Discover places of the chosen category and difficulty"
        >
          <ButtonIcon name="book" />
          Learn places
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <details className="options">
        <summary>{['Options', ...summary(options)].join(' · ')}</summary>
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
          <Choice
            title="Difficulty"
            choices={DIFFICULTIES.map(
              (d) => [d, DIFFICULTY_LABELS[d]] as const,
            )}
            selected={difficulty}
            onSelect={(next) => onChange({ ...options, difficulty: next })}
            help={DIFFICULTY_HELP[mode][difficulty]}
          />
          <small>
            Each difficulty from medium up has its leaderboard, for games with a
            mix of everything.
          </small>
        </div>
      </details>
      <small>
        Close{isTimed(difficulty) && ' and quick'} guesses earn the most.{' '}
        {COMBO_HELP[mode]}
      </small>
      <div className="actions">
        <button
          type="button"
          className="with-symbol games-button"
          onPointerEnter={() => prefetch(historyData)}
          onFocus={() => prefetch(historyData)}
          onClick={onShowHistory}
        >
          <ButtonIcon name="history" />
          Your games
        </button>
        <button
          type="button"
          className="with-symbol progress-button"
          onPointerEnter={() => prefetch(progressData)}
          onFocus={() => prefetch(progressData)}
          onClick={onShowProgress}
        >
          <ButtonIcon name="progress" />
          Your progress
        </button>
        <button
          type="button"
          className="with-symbol leaderboards-button"
          onClick={onShowLeaderboards}
        >
          <ButtonIcon name="trophy" />
          Leaderboards
        </button>
      </div>
      <ImageryCredit />
      <MapCredit />
    </main>
  )
}

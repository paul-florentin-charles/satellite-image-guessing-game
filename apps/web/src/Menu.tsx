import { type GameOptions, type Me, ROUNDS_PER_GAME } from '@game/core'
import { useState } from 'react'
import { AccountMenu } from './AccountMenu.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { historyData, prefetch, progressData } from './data.ts'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { hasSeenTutorial } from './memory.ts'
import { PlayDialog } from './PlayDialog.tsx'
import { Toggles } from './Toggles.tsx'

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
  const [open, setOpen] = useState(false)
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
      <p>
        Find {ROUNDS_PER_GAME} places, from satellite images or their names.
      </p>
      <button
        type="button"
        className="primary play"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        disabled={loading}
      >
        {loading ? 'Loading…' : 'Play'}
      </button>
      {open && (
        <PlayDialog
          options={options}
          onChange={onChange}
          onPlay={() => {
            setOpen(false)
            onPlay()
          }}
          onClose={() => setOpen(false)}
        />
      )}
      <div className="home-start">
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
          title="Discover places, of the category and difficulty chosen under Play"
        >
          <ButtonIcon name="book" />
          Learn places
        </button>
      </div>
      {error && <p role="alert">{error}</p>}
      <nav className="home-links">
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
      </nav>
      <footer className="home-credits">
        <ImageryCredit />
        <MapCredit />
      </footer>
    </main>
  )
}

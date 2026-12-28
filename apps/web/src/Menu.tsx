import { type GameOptions, type Me, ROUNDS_PER_GAME } from '@game/core'
import { useState } from 'react'
import { AccountMenu } from './AccountMenu.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { historyData, prefetch, progressData } from './data.ts'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { t } from './language.ts'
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
      <Toggles withLanguage />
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
              title={t.home.signInHelp}
            >
              <ButtonIcon name="user" />
              <span>
                {t.home.signIn}{' '}
                <span className="wide-only">{t.home.withGoogle}</span>
              </span>
            </button>
          )}
        </div>
      )}
      <h1>{t.home.title}</h1>
      {me?.name !== undefined && me.listed === undefined && (
        <LeaderboardSettings me={me} onSaved={onMeChanged} />
      )}
      <p>{t.home.intro(ROUNDS_PER_GAME)}</p>
      <button
        type="button"
        className="primary play"
        aria-haspopup="dialog"
        onClick={() => setOpen(true)}
        disabled={loading}
      >
        {loading ? t.loading : t.play}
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
          {hasSeenTutorial() ? t.home.howToPlay : t.home.newHere}
        </button>
        <button
          type="button"
          className="with-symbol learn-button"
          onClick={onLearn}
          disabled={loading}
          title={t.home.learnHelp}
        >
          <ButtonIcon name="book" />
          {t.home.learn}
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
          {t.home.history}
        </button>
        <button
          type="button"
          className="with-symbol progress-button"
          onPointerEnter={() => prefetch(progressData)}
          onFocus={() => prefetch(progressData)}
          onClick={onShowProgress}
        >
          <ButtonIcon name="progress" />
          {t.home.progress}
        </button>
        <button
          type="button"
          className="with-symbol leaderboards-button"
          onClick={onShowLeaderboards}
        >
          <ButtonIcon name="trophy" />
          {t.home.leaderboards}
        </button>
      </nav>
      <footer className="home-credits">
        <ImageryCredit />
        <MapCredit />
      </footer>
    </main>
  )
}

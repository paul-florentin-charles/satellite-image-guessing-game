import {
  type ChallengeOptions,
  type GameOptions,
  type Me,
  ROUNDS_PER_GAME,
} from '@game/core'
import { useState } from 'react'
import { AccountMenu } from './AccountMenu.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { historyData, prefetch, progressData } from './data.ts'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { t } from './language.ts'
import { hasSeenTutorial } from './memory.ts'
import { ChallengeDialog, GameDialog } from './PlayDialog.tsx'
import { ScenarioDialog } from './ScenarioDialog.tsx'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  challengeOptions: ChallengeOptions
  onChallengeChange: (options: ChallengeOptions) => void
  onChallenge: () => void
  onScenario: (scenarioId: string) => void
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
  challengeOptions,
  onChallengeChange,
  onChallenge,
  onScenario,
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
  const [open, setOpen] = useState<'game' | 'challenge' | 'scenario'>()
  return (
    <Screen className="menu home" title={t.title} isHome>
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
      <div className="home-play">
        <button
          type="button"
          className="primary play"
          aria-haspopup="dialog"
          onClick={() => setOpen('game')}
          disabled={loading}
        >
          {loading ? t.loading : t.play}
        </button>
        <button
          type="button"
          className="with-symbol play challenge-button"
          aria-haspopup="dialog"
          onClick={() => setOpen('challenge')}
          disabled={loading}
          title={t.challenge.menuHelp}
        >
          <ButtonIcon name="target" />
          {t.challenge.name}
        </button>
        <button
          type="button"
          className="with-symbol play scenario-button"
          aria-haspopup="dialog"
          onClick={() => setOpen('scenario')}
          disabled={loading}
          title={t.scenario.help}
        >
          <ButtonIcon name="route" />
          {t.scenario.menu}
        </button>
      </div>
      {open === 'game' && (
        <GameDialog
          options={options}
          onChange={onChange}
          onPlay={() => {
            setOpen(undefined)
            onPlay()
          }}
          onClose={() => setOpen(undefined)}
        />
      )}
      {open === 'challenge' && (
        <ChallengeDialog
          options={challengeOptions}
          onChange={onChallengeChange}
          onPlay={() => {
            setOpen(undefined)
            onChallenge()
          }}
          onClose={() => setOpen(undefined)}
        />
      )}
      {open === 'scenario' && (
        <ScenarioDialog
          onStart={(id) => {
            setOpen(undefined)
            onScenario(id)
          }}
          onClose={() => setOpen(undefined)}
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
    </Screen>
  )
}

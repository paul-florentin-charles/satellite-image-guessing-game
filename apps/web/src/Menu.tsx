import {
  type ChallengeOptions,
  type GameOptions,
  type Me,
  ROUNDS_PER_GAME,
  type VersusOptions,
} from '@game/core'
import { useState } from 'react'
import { AccountMenu } from './AccountMenu.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { historyData, prefetch, progressData } from './data.ts'
import { ImageryCredit, MapCredit } from './ImageryCredit.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { t } from './language.ts'
import { ModeCard } from './ModeCard.tsx'
import { hasSeenTutorial } from './memory.ts'
import { ChallengeDialog, GameDialog, VersusDialog } from './PlayDialog.tsx'
import { ScenarioDialog } from './ScenarioDialog.tsx'
import { Screen } from './Screen.tsx'
import { SignInDialog } from './SignInDialog.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  options: GameOptions
  onChange: (options: GameOptions) => void
  onPlay: () => void
  challengeOptions: ChallengeOptions
  onChallengeChange: (options: ChallengeOptions) => void
  onChallenge: () => void
  versusOptions: VersusOptions
  onVersusChange: (options: VersusOptions) => void
  onVersus: () => void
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
  versusOptions,
  onVersusChange,
  onVersus,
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
  const [open, setOpen] = useState<
    'game' | 'challenge' | 'versus' | 'scenario'
  >()
  return (
    <Screen className="menu home" title={t.title} isHome>
      <Toggles withTimeLimits />
      {me && (me.name !== undefined || me.canSignIn) && (
        <div className="account">
          {me.name !== undefined ? (
            <AccountMenu
              name={me.nickname ?? me.name}
              avatar={me.avatar}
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
        <ModeCard
          kind="play"
          name={loading ? t.loading : t.play}
          about={t.home.playHelp}
          onClick={() => setOpen('game')}
          disabled={loading}
        />
        <ModeCard
          kind="challenge"
          name={t.challenge.name}
          about={t.challenge.menuHelp}
          onClick={() => setOpen('challenge')}
          disabled={loading}
        />
        <ModeCard
          kind="versus"
          name={t.versus.name}
          about={t.versus.menuHelp}
          onClick={() => setOpen('versus')}
          disabled={loading}
        />
        <ModeCard
          kind="scenario"
          name={t.scenario.menu}
          about={t.scenario.help}
          onClick={() => setOpen('scenario')}
          disabled={loading}
        />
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
      {open === 'versus' &&
        (me?.name === undefined ? (
          <SignInDialog
            canSignIn={me?.canSignIn ?? false}
            onSignIn={onSignIn}
            onClose={() => setOpen(undefined)}
          />
        ) : (
          <VersusDialog
            options={versusOptions}
            onChange={onVersusChange}
            onPlay={() => {
              setOpen(undefined)
              onVersus()
            }}
            onClose={() => setOpen(undefined)}
          />
        ))}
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

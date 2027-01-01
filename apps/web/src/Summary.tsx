import {
  type Achievement,
  CHALLENGE_LEVELS,
  type GameMode,
  type GameOptions,
  MAX_CHALLENGE_SCORE,
  MAX_GAME_SCORE,
  type RoundResult,
  type VersusEnd,
} from '@game/core'
import { type CSSProperties, useEffect, useRef, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { CountUp } from './CountUp.tsx'
import { progressData, reload } from './data.ts'
import type { ChallengeState, VersusState } from './Game.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { categoryLabel, describeOptions } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import { RichText } from './RichText.tsx'
import { RoundCards } from './RoundCards.tsx'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  gameId: string
  mode: GameMode
  options: GameOptions
  timed: boolean
  results: RoundResult[]
  challenge: ChallengeState | undefined
  versus: (VersusEnd & VersusState) | undefined
  onPlayAgain: () => Promise<void>
  /** To look again at the places of the game. */
  onLearn: (ids: string[]) => void
  onExit: () => void
}

/** Of a game of a challenge, from 0. */
const levelOf = (game: number) =>
  CHALLENGE_LEVELS[game]?.difficulty ?? 'extreme'

export function Summary({
  gameId,
  mode,
  options,
  timed,
  results,
  challenge,
  versus,
  onPlayAgain,
  onLearn,
  onExit,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [earned, setEarned] = useState<Achievement[]>([])

  const isVersus = versus !== undefined
  useEffect(() => {
    // Achievements are for playing alone.
    if (isVersus) return
    // Only an extra: without it, the results are still there.
    reload(progressData).then(
      ({ achievements }) =>
        setEarned(achievements.filter((a) => a.earned?.gameId === gameId)),
      () => {},
    )
  }, [gameId, isVersus])

  const leaveDialog = useRef<HTMLDialogElement>(null)
  const next = challenge?.onNext
  const nextLevel = levelOf(challenge?.number ?? 0)
  const challengeTotal = challenge?.scores.reduce((sum, s) => sum + s, 0) ?? 0
  // At the end of a challenge, its own score is what matters.
  const isChallengeOver = challenge !== undefined && !next
  const total = isChallengeOver
    ? challengeTotal
    : results.reduce((sum, r) => sum + r.score, 0)
  const max = isChallengeOver ? MAX_CHALLENGE_SCORE : MAX_GAME_SCORE

  return (
    <Screen className="menu" title={t.game.results}>
      <Toggles />
      {versus ? (
        <VersusScores own={total} versus={versus} />
      ) : (
        <h1>
          <CountUp value={total} ms={1200} from={0}>
            {(shown) =>
              t.points(`${formatNumber(shown)} / ${formatNumber(max)}`)
            }
          </CountUp>
        </h1>
      )}
      {!versus && (
        <span
          className="total-bar"
          style={{ '--share': total / max } as CSSProperties}
        />
      )}
      <small>
        {versus
          ? `${t.versus.name} · ${categoryLabel(options.category)}`
          : isChallengeOver
            ? `${t.challenge.name} · ${categoryLabel(options.category)}`
            : [
                ...(challenge
                  ? [t.challenge.game(challenge.number, challenge.games)]
                  : []),
                describeOptions(options),
              ].join(' · ')}
      </small>
      {next && (
        <p className="challenge-total">
          <RichText>
            {t.challenge.soFar(
              `${formatNumber(challengeTotal)} / ${formatNumber(MAX_CHALLENGE_SCORE)}`,
            )}
          </RichText>
          <br />
          <RichText>{t.challenge.next(t.difficulties[nextLevel])}</RichText>
        </p>
      )}
      {isChallengeOver && (
        <>
          <p className="challenge-total">
            <RichText>
              {(challenge.scores.at(-1) ?? 0) < challenge.pass
                ? t.challenge.failed(formatNumber(challenge.pass))
                : t.challenge.completed}
            </RichText>
          </p>
          <ol className="challenge-scores">
            {CHALLENGE_LEVELS.map(({ difficulty, pass }, i) => {
              const score = challenge.scores[i]
              const state =
                score === undefined ? 'unreached' : score < pass ? 'failed' : ''
              return (
                <li key={difficulty} className={`score-box ${state}`}>
                  <small>{t.difficulties[difficulty]}</small>
                  <strong>
                    {score === undefined ? '–' : formatNumber(score)}
                  </strong>
                  <small className="score-goal">
                    {score === undefined
                      ? t.challenge.notReached
                      : pass > 0
                        ? t.challenge.needed(formatNumber(pass))
                        : t.challenge.lastGame}
                  </small>
                </li>
              )
            })}
          </ol>
          <h2>{t.difficulties[levelOf(challenge.number - 1)]}</h2>
        </>
      )}
      {results.length > 0 && (
        <RoundCards mode={mode} timed={timed} results={results} />
      )}
      <ShortImageryCredit />
      {earned.length > 0 && (
        <section className="new-achievements" aria-live="polite">
          <h2>{t.results.newAchievements(earned.length)}</h2>
          <AchievementList achievements={earned} />
        </section>
      )}
      <div className="actions page-actions">
        <MenuButton
          onClick={next ? () => leaveDialog.current?.showModal() : onExit}
        />
        {next ? (
          <button type="button" className="primary" onClick={next}>
            {t.challenge.nextGame}
          </button>
        ) : (
          <>
            {results.length > 0 && (
              <button
                type="button"
                className="with-symbol learn-button"
                onClick={() => onLearn(results.map((r) => r.answer.id))}
              >
                <ButtonIcon name="book" />
                {t.results.learnThese}
              </button>
            )}
            <button
              type="button"
              className="primary"
              disabled={loading}
              onClick={() => {
                setLoading(true)
                onPlayAgain()
              }}
            >
              {loading
                ? t.loading
                : versus
                  ? t.versus.again
                  : t.results.playAgain}
            </button>
          </>
        )}
      </div>
      <ConfirmDialog
        ref={leaveDialog}
        title={t.challenge.leave}
        cancel={t.game.keepPlaying}
        confirm={t.challenge.leaveNow}
        onConfirm={onExit}
      >
        {t.challenge.leaveHelp}
      </ConfirmDialog>
    </Screen>
  )
}

function VersusScores(props: { own: number; versus: VersusEnd & VersusState }) {
  const { own, versus } = props
  const { outcome, forfeit, opponent, opponentScore } = versus
  return (
    <>
      <h1>{t.versus[outcome]}</h1>
      {forfeit && (
        <p>
          {outcome === 'won' ? t.versus.theyLeft(opponent) : t.versus.youLeft}
        </p>
      )}
      <dl className="versus-scores">
        <div className="own">
          <dt>
            {versus.ownPicture}
            {t.versus.you}
          </dt>
          <dd>
            <CountUp value={own} ms={1200} from={0}>
              {formatNumber}
            </CountUp>
          </dd>
        </div>
        <div className="rival">
          <dt>
            {versus.picture}
            {opponent}
          </dt>
          <dd>
            <CountUp value={opponentScore} ms={1200} from={0}>
              {formatNumber}
            </CountUp>
          </dd>
        </div>
      </dl>
    </>
  )
}

import {
  type Achievement,
  type GameMode,
  type GameOptions,
  MAX_CHALLENGE_SCORE,
  MAX_GAME_SCORE,
  type RoundResult,
} from '@game/core'
import { useEffect, useRef, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { ConfirmDialog } from './ConfirmDialog.tsx'
import { progressData, reload } from './data.ts'
import type { ChallengeState } from './Game.tsx'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { describeOptions } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { useCountUp } from './motion.ts'
import { ResultsTable } from './ResultsTable.tsx'
import { RichText } from './RichText.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  gameId: string
  mode: GameMode
  options: GameOptions
  timed: boolean
  results: RoundResult[]
  challenge: ChallengeState | undefined
  onPlayAgain: () => Promise<void>
  /** To look again at the places of the game. */
  onLearn: (ids: string[]) => void
  onExit: () => void
}

export function Summary({
  gameId,
  mode,
  options,
  timed,
  results,
  challenge,
  onPlayAgain,
  onLearn,
  onExit,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [earned, setEarned] = useState<Achievement[]>([])

  useEffect(() => {
    // Only an extra: without it, the results are still there.
    reload(progressData).then(
      ({ achievements }) =>
        setEarned(achievements.filter((a) => a.earned?.gameId === gameId)),
      () => {},
    )
  }, [gameId])

  const leaveDialog = useRef<HTMLDialogElement>(null)
  const next = challenge?.onNext
  const challengeTotal = challenge?.scores.reduce((sum, s) => sum + s, 0) ?? 0
  // At the end of a challenge, its own score is what matters.
  const isChallengeOver = challenge !== undefined && !next
  const total = isChallengeOver
    ? challengeTotal
    : results.reduce((sum, r) => sum + r.score, 0)
  const max = isChallengeOver ? MAX_CHALLENGE_SCORE : MAX_GAME_SCORE
  const shownTotal = useCountUp(total, 1200, 0)

  return (
    <main className="menu">
      <Toggles />
      <h1>{t.points(`${formatNumber(shownTotal)} / ${formatNumber(max)}`)}</h1>
      <small>
        {challenge &&
          `${next ? t.challenge.game(challenge.number, challenge.games) : t.challenge.name} · `}
        {describeOptions(options)}
      </small>
      {next && (
        <p className="challenge-total">
          <RichText>
            {t.challenge.soFar(
              `${formatNumber(challengeTotal)} / ${formatNumber(MAX_CHALLENGE_SCORE)}`,
            )}
          </RichText>
        </p>
      )}
      {isChallengeOver && (
        <>
          <ol className="challenge-scores">
            {challenge.scores.map((score, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the games never change places
              <li key={i}>
                <small>{t.challenge.game(i + 1, challenge.games)}</small>
                <strong>{formatNumber(score)}</strong>
              </li>
            ))}
          </ol>
          <h2>{t.challenge.game(challenge.number, challenge.games)}</h2>
        </>
      )}
      <ResultsTable mode={mode} timed={timed} results={results} />
      <ShortImageryCredit />
      {earned.length > 0 && (
        <section className="new-achievements" aria-live="polite">
          <h2>{t.results.newAchievements(earned.length)}</h2>
          <AchievementList achievements={earned} />
        </section>
      )}
      <div className="actions page-actions">
        <button
          type="button"
          onClick={next ? () => leaveDialog.current?.showModal() : onExit}
        >
          {t.menu}
        </button>
        {next ? (
          <button type="button" className="primary" onClick={next}>
            {t.challenge.nextGame}
          </button>
        ) : (
          <>
            <button
              type="button"
              className="with-symbol learn-button"
              onClick={() => onLearn(results.map((r) => r.answer.id))}
            >
              <ButtonIcon name="book" />
              {t.results.learnThese}
            </button>
            <button
              type="button"
              className="primary"
              disabled={loading}
              onClick={() => {
                setLoading(true)
                onPlayAgain()
              }}
            >
              {loading ? t.loading : t.results.playAgain}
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
    </main>
  )
}

import {
  type Achievement,
  type GameMode,
  type GameOptions,
  maxGameScore,
  type RoundResult,
} from '@game/core'
import { useEffect, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { progressData, reload } from './data.ts'
import { ShortImageryCredit } from './ImageryCredit.tsx'
import { describeOptions } from './labels.ts'
import { useCountUp } from './motion.ts'
import { ResultsTable } from './ResultsTable.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  gameId: string
  mode: GameMode
  options: GameOptions
  timed: boolean
  results: RoundResult[]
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

  const total = results.reduce((sum, r) => sum + r.score, 0)
  const shownTotal = useCountUp(total, 1200, 0)
  const max = maxGameScore(results.length)

  return (
    <main className="menu">
      <Toggles />
      <h1>
        {shownTotal.toLocaleString('en')} / {max.toLocaleString('en')} points
      </h1>
      <small>{describeOptions(options)}</small>
      <ResultsTable mode={mode} timed={timed} results={results} />
      <ShortImageryCredit />
      {earned.length > 0 && (
        <section className="new-achievements" aria-live="polite">
          <h2>{earned.length > 1 ? 'New achievements' : 'New achievement'}</h2>
          <AchievementList achievements={earned} />
        </section>
      )}
      <div className="actions page-actions">
        <button type="button" onClick={onExit}>
          Menu
        </button>
        <button
          type="button"
          className="with-symbol learn-button"
          onClick={() => onLearn(results.map((r) => r.answer.id))}
        >
          <ButtonIcon name="book" />
          Learn these places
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
          {loading ? 'Loading…' : 'Play again'}
        </button>
      </div>
    </main>
  )
}

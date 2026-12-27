import {
  type Achievement,
  type GameMode,
  MAX_ROUND_SCORE,
  type RoundResult,
} from '@game/core'
import { useEffect, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { fetchProgress } from './api.ts'
import { ResultsTable } from './ResultsTable.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  gameId: string
  mode: GameMode
  timed: boolean
  results: RoundResult[]
  onPlayAgain: () => Promise<void>
  onExit: () => void
}

export function Summary({
  gameId,
  mode,
  timed,
  results,
  onPlayAgain,
  onExit,
}: Props) {
  const [loading, setLoading] = useState(false)
  const [earned, setEarned] = useState<Achievement[]>([])

  useEffect(() => {
    // Only an extra: without it, the results are still there.
    fetchProgress().then(
      ({ achievements }) =>
        setEarned(achievements.filter((a) => a.earned?.gameId === gameId)),
      () => {},
    )
  }, [gameId])

  const total = results.reduce((sum, r) => sum + r.score, 0)
  const max = results.length * MAX_ROUND_SCORE

  return (
    <main className="menu">
      <Toggles />
      <h1>
        {total.toLocaleString('en')} / {max.toLocaleString('en')} points
      </h1>
      <ResultsTable mode={mode} timed={timed} results={results} />
      {earned.length > 0 && (
        <section className="new-achievements" aria-live="polite">
          <h2>{earned.length > 1 ? 'New achievements' : 'New achievement'}</h2>
          <AchievementList achievements={earned} />
        </section>
      )}
      <div className="actions">
        <button type="button" onClick={onExit}>
          Menu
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

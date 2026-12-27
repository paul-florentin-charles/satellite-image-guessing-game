import { type GameMode, MAX_ROUND_SCORE, type RoundResult } from '@game/core'
import { useState } from 'react'
import { ResultsTable } from './ResultsTable.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  mode: GameMode
  timed: boolean
  results: RoundResult[]
  onPlayAgain: () => Promise<void>
  onExit: () => void
}

export function Summary({ mode, timed, results, onPlayAgain, onExit }: Props) {
  const [loading, setLoading] = useState(false)
  const total = results.reduce((sum, r) => sum + r.score, 0)
  const max = results.length * MAX_ROUND_SCORE

  return (
    <main className="menu">
      <Toggles />
      <h1>
        {total.toLocaleString('en')} / {max.toLocaleString('en')} points
      </h1>
      <ResultsTable mode={mode} timed={timed} results={results} />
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

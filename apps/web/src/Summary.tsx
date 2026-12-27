import { formatDistance, MAX_ROUND_SCORE, type RoundResult } from '@game/core'
import { useState } from 'react'
import { PlaceName } from './PlaceName.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  timed: boolean
  results: RoundResult[]
  onPlayAgain: () => Promise<void>
  onExit: () => void
}

export function Summary({ timed, results, onPlayAgain, onExit }: Props) {
  const [loading, setLoading] = useState(false)
  const total = results.reduce((sum, r) => sum + r.score, 0)
  const max = results.length * MAX_ROUND_SCORE

  return (
    <main className="menu">
      <Toggles />
      <h1>
        {total.toLocaleString('en')} / {max.toLocaleString('en')} points
      </h1>
      <table>
        <thead>
          <tr>
            <th>Place</th>
            <th>Distance</th>
            {timed && (
              <>
                <th>Time</th>
                <th>Accuracy</th>
                <th>Speed</th>
              </>
            )}
            <th>Score</th>
          </tr>
        </thead>
        <tbody>
          {results.map((r) => (
            <tr key={r.answer.name}>
              <td>
                <PlaceName answer={r.answer} />
              </td>
              <td>
                {r.distanceMeters === null
                  ? 'No guess'
                  : r.distanceMeters === 0 && r.answer.shape
                    ? 'On it'
                    : formatDistance(r.distanceMeters)}
              </td>
              {timed && (
                <>
                  <td>{r.seconds.toFixed(1)} s</td>
                  <td>{r.accuracyPoints.toLocaleString('en')}</td>
                  <td>{r.timeBonus.toLocaleString('en')}</td>
                </>
              )}
              <td>
                <strong>{r.score.toLocaleString('en')}</strong>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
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

import { MAX_ROUND_SCORE, type PastGame } from '@game/core'
import { useEffect, useState } from 'react'
import { fetchHistory } from './api.ts'
import { CATEGORY_LABELS, DIFFICULTY_LABELS, SCORING_LABELS } from './labels.ts'
import { ResultsTable } from './ResultsTable.tsx'
import { Toggles } from './Toggles.tsx'

function describe({ mode, category, difficulty, timed, scoring }: PastGame) {
  return [
    mode === 'find' ? 'From names' : 'From images',
    category ? CATEGORY_LABELS[category] : 'Mix of everything',
    ...(difficulty ? [DIFFICULTY_LABELS[difficulty]] : []),
    ...(scoring === 'classic' ? [] : [SCORING_LABELS[scoring]]),
    ...(timed ? [] : ['No timer']),
  ].join(' · ')
}

/** The player's finished games, the latest first. */
export function History({ onBack }: { onBack: () => void }) {
  const [games, setGames] = useState<PastGame[]>()
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetchHistory().then(setGames, () => setFailed(true))
  }, [])

  return (
    <main className="menu">
      <Toggles />
      <h1>Your games</h1>
      {failed && <p role="alert">Could not load your games.</p>}
      {games?.length === 0 && <p>No finished games yet.</p>}
      {games && games.length > 0 && (
        <div className="history">
          {games.map((game) => (
            <details key={game.id}>
              <summary>
                <time dateTime={game.startedAt}>
                  {new Date(game.startedAt).toLocaleString('en', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </time>
                <span>{describe(game)}</span>
                <strong>
                  {game.score.toLocaleString('en')} /{' '}
                  {(game.rounds.length * MAX_ROUND_SCORE).toLocaleString('en')}
                </strong>
              </summary>
              <ResultsTable
                mode={game.mode}
                timed={game.timed}
                results={game.rounds}
              />
            </details>
          ))}
        </div>
      )}
      <button type="button" className="primary" onClick={onBack}>
        Menu
      </button>
    </main>
  )
}

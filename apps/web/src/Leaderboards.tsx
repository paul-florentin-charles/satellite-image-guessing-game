import {
  DEFAULT_DIFFICULTY,
  DIFFICULTIES,
  type Difficulty,
  GAME_MODES,
  type GameMode,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  type Me,
  ROUND_SECONDS,
} from '@game/core'
import { useEffect, useState } from 'react'
import { fetchLeaderboard } from './api.ts'
import { Choice } from './Choice.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { DIFFICULTY_LABELS, MODE_LABELS } from './labels.ts'
import { Toggles } from './Toggles.tsx'

interface Props {
  /** Undefined until the server has answered. */
  me: Me | undefined
  onMeChanged: (me: Me) => void
  onBack: () => void
}

/** The best scores of all players who agreed to be shown. */
export function Leaderboards({ me, onMeChanged, onBack }: Props) {
  const [mode, setMode] = useState<GameMode>('guess')
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY)
  const [period, setPeriod] = useState<LeaderboardPeriod>('week')
  const [entries, setEntries] = useState<LeaderboardEntry[]>()
  const [failed, setFailed] = useState(false)

  // biome-ignore lint/correctness/useExhaustiveDependencies: joining or leaving changes the list
  useEffect(() => {
    let current = true
    setFailed(false)
    fetchLeaderboard(mode, difficulty, period).then(
      (loaded) => current && setEntries(loaded),
      () => current && setFailed(true),
    )
    return () => {
      current = false
    }
  }, [mode, difficulty, period, me])

  return (
    <main className="menu">
      <Toggles />
      <h1>Leaderboards</h1>
      <div className="choices">
        <Choice
          title="Game"
          choices={GAME_MODES.map((m) => [m, MODE_LABELS[m]] as const)}
          selected={mode}
          onSelect={setMode}
        />
        <Choice
          title="Difficulty"
          choices={DIFFICULTIES.map((d) => [d, DIFFICULTY_LABELS[d]] as const)}
          selected={difficulty}
          onSelect={setDifficulty}
        />
        <Choice
          title="Period"
          choices={[
            ['week', 'This week'],
            ['all', 'All time'],
          ]}
          selected={period}
          onSelect={setPeriod}
        />
      </div>
      {failed ? (
        <p role="alert">Could not load the leaderboard.</p>
      ) : entries?.length === 0 ? (
        <p>No scores yet.</p>
      ) : (
        entries && <Entries entries={entries} />
      )}
      <small>
        The best game of each player. Only games with a mix of everything and{' '}
        {ROUND_SECONDS} seconds per round count. Weeks start on Monday, UTC.
      </small>
      {me?.name !== undefined ? (
        me.listed ? null : (
          <LeaderboardSettings me={me} onSaved={onMeChanged} />
        )
      ) : (
        me?.canSignIn && <p>Sign in from the menu to join.</p>
      )}
      <button type="button" className="primary" onClick={onBack}>
        Menu
      </button>
    </main>
  )
}

function Entries({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <table className="leaderboard">
      <thead>
        <tr>
          <th>Player</th>
          <th>Score</th>
          <th>Date</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr key={e.rank} className={e.isMe ? 'me' : undefined}>
            <td>
              {e.rank}. {e.name}
              {e.isMe && ' (you)'}
            </td>
            <td>{e.score.toLocaleString('en')}</td>
            <td>
              <time dateTime={e.finishedAt}>
                {new Date(e.finishedAt).toLocaleDateString('en', {
                  dateStyle: 'medium',
                })}
              </time>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

import {
  type CategoryGroup,
  CHALLENGE_DIFFICULTIES,
  DEFAULT_DIFFICULTY,
  type Difficulty,
  GAME_MODES,
  type GameMode,
  GROUPS,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  MAX_CHALLENGE_SCORE,
  type Me,
} from '@game/core'
import { useState } from 'react'
import { fetchLeaderboard } from './api.ts'
import { Choice } from './Choice.tsx'
import { useData } from './data.ts'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { Loading } from './Loading.tsx'
import { formatDate, formatNumber, t } from './language.ts'
import { Toggles } from './Toggles.tsx'

interface Props {
  /** Undefined until the server has answered. */
  me: Me | undefined
  onMeChanged: (me: Me) => void
  onBack: () => void
}

/** The best challenges of all players who agreed to be shown. */
export function Leaderboards({ me, onMeChanged, onBack }: Props) {
  const [category, setCategory] = useState<CategoryGroup>('geophysical')
  const [mode, setMode] = useState<GameMode>('guess')
  const [difficulty, setDifficulty] = useState<Difficulty>(DEFAULT_DIFFICULTY)
  const [period, setPeriod] = useState<LeaderboardPeriod>('week')
  const { data: entries, failed } = useData({
    key: `leaderboard ${mode} ${category} ${difficulty} ${period}`,
    load: () => fetchLeaderboard(mode, category, difficulty, period),
  })

  return (
    <main className="menu">
      <Toggles />
      <h1>{t.home.leaderboards}</h1>
      <div className="choices">
        <Choice
          title={t.playDialog.category}
          choices={GROUPS.map((g) => [g, t.groups[g]] as const)}
          selected={category}
          onSelect={setCategory}
        />
        <Choice
          title={t.playDialog.mode}
          choices={GAME_MODES.map((m) => [m, t.modes[m]] as const)}
          selected={mode}
          onSelect={setMode}
        />
        <Choice
          title={t.playDialog.difficulty}
          choices={CHALLENGE_DIFFICULTIES.map(
            (d) => [d, t.difficulties[d]] as const,
          )}
          selected={difficulty}
          onSelect={setDifficulty}
        />
        <Choice
          title={t.leaderboards.period}
          choices={[
            ['week', t.leaderboards.week],
            ['all', t.leaderboards.allTime],
          ]}
          selected={period}
          onSelect={setPeriod}
        />
      </div>
      {failed ? (
        <p role="alert">{t.leaderboards.failed}</p>
      ) : !entries ? (
        <Loading />
      ) : entries.length === 0 ? (
        <p>{t.leaderboards.empty}</p>
      ) : (
        <Entries entries={entries} />
      )}
      <small>{t.leaderboards.note(formatNumber(MAX_CHALLENGE_SCORE))}</small>
      {me?.name !== undefined ? (
        me.listed ? null : (
          <LeaderboardSettings me={me} onSaved={onMeChanged} />
        )
      ) : (
        me?.canSignIn && <p>{t.leaderboards.signIn}</p>
      )}
      <div className="actions page-actions">
        <button type="button" className="primary" onClick={onBack}>
          {t.menu}
        </button>
      </div>
    </main>
  )
}

function Entries({ entries }: { entries: LeaderboardEntry[] }) {
  return (
    <table className="leaderboard">
      <thead>
        <tr>
          <th>{t.leaderboards.player}</th>
          <th>{t.results.score}</th>
          <th>{t.leaderboards.date}</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr key={e.rank} className={e.isMe ? 'me' : undefined}>
            <td>
              {e.rank}. {e.name}
              {e.isMe && ` ${t.leaderboards.you}`}
            </td>
            <td>{formatNumber(e.score)}</td>
            <td>
              <time dateTime={e.finishedAt}>{formatDate(e.finishedAt)}</time>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

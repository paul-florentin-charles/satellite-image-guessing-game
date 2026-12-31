import {
  type CategoryGroup,
  GAME_MODES,
  type GameMode,
  GROUPS,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  MAX_CHALLENGE_SCORE,
  type Me,
  type VersusEntry,
} from '@game/core'
import { useState } from 'react'
import { fetchLeaderboard, fetchVersusLeaderboard } from './api.ts'
import { Choice } from './Choice.tsx'
import { useData } from './data.ts'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { Loading } from './Loading.tsx'
import { formatDate, formatNumber, t } from './language.ts'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

interface Props {
  /** Undefined until the server has answered. */
  me: Me | undefined
  onMeChanged: (me: Me) => void
  onBack: () => void
}

type Kind = 'challenge' | 'versus'

/** The best challenges, or most wins, of players who agreed to be shown. */
export function Leaderboards({ me, onMeChanged, onBack }: Props) {
  const [kind, setKind] = useState<Kind>('challenge')
  const [category, setCategory] = useState<CategoryGroup>('geophysical')
  const [mode, setMode] = useState<GameMode>('guess')
  const [period, setPeriod] = useState<LeaderboardPeriod>('week')
  const choice = { mode, category, period }

  return (
    <Screen className="menu" title={t.home.leaderboards}>
      <Toggles withTimeLimits />
      <h1>{t.home.leaderboards}</h1>
      <div className="choices">
        <Choice<Kind>
          title={t.versus.kind}
          choices={[
            ['challenge', t.versus.challenges],
            ['versus', t.versus.name],
          ]}
          selected={kind}
          onSelect={setKind}
        />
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
          title={t.leaderboards.period}
          choices={[
            ['week', t.leaderboards.week],
            ['all', t.leaderboards.allTime],
          ]}
          selected={period}
          onSelect={setPeriod}
        />
      </div>
      {kind === 'versus' ? (
        <MostWins {...choice} />
      ) : (
        <BestChallenges {...choice} />
      )}
      <small>
        {kind === 'versus'
          ? t.versus.note
          : t.leaderboards.note(formatNumber(MAX_CHALLENGE_SCORE))}
      </small>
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
    </Screen>
  )
}

interface Chosen {
  mode: GameMode
  category: CategoryGroup
  period: LeaderboardPeriod
}

function BestChallenges({ mode, category, period }: Chosen) {
  const { data, failed } = useData({
    key: `leaderboard ${mode} ${category} ${period}`,
    load: () => fetchLeaderboard(mode, category, period),
  })
  if (failed) return <p role="alert">{t.leaderboards.failed}</p>
  if (!data) return <Loading />
  if (data.length === 0) return <p>{t.leaderboards.empty}</p>
  return <Entries entries={data} />
}

function MostWins({ mode, category, period }: Chosen) {
  const { data, failed } = useData({
    key: `versus ${mode} ${category} ${period}`,
    load: () => fetchVersusLeaderboard(mode, category, period),
  })
  if (failed) return <p role="alert">{t.leaderboards.failed}</p>
  if (!data) return <Loading />
  if (data.length === 0) return <p>{t.versus.empty}</p>
  return <Winners entries={data} />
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

function Winners({ entries }: { entries: VersusEntry[] }) {
  return (
    <table className="leaderboard">
      <thead>
        <tr>
          <th>{t.leaderboards.player}</th>
          <th>{t.versus.wins}</th>
          <th>{t.versus.games}</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((e) => (
          <tr key={e.rank} className={e.isMe ? 'me' : undefined}>
            <td>
              {e.rank}. {e.name}
              {e.isMe && ` ${t.leaderboards.you}`}
            </td>
            <td>{formatNumber(e.wins)}</td>
            <td>{formatNumber(e.games)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

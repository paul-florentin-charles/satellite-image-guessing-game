import {
  GAME_MODES,
  GROUPS,
  type Leaderboard,
  type LeaderboardEntry,
  type LeaderboardPeriod,
  MAX_CHALLENGE_SCORE,
  type Me,
} from '@game/core'
import { type ReactNode, useState } from 'react'
import { Avatar } from './Avatar.tsx'
import { fetchLeaderboards, fetchVersusLeaderboards } from './api.ts'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import { useData } from './data.ts'
import { MODE_ICONS } from './GameChoice.tsx'
import { GROUP_ICONS } from './GroupChoice.tsx'
import { LeaderboardSettings } from './LeaderboardSettings.tsx'
import { Loading } from './Loading.tsx'
import { formatDate, formatNumber, t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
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
  const [period, setPeriod] = useState<LeaderboardPeriod>('week')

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
        <MostWins period={period} />
      ) : (
        <BestChallenges period={period} />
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
        <MenuButton primary onClick={onBack} />
      </div>
    </Screen>
  )
}

interface PeriodProps {
  period: LeaderboardPeriod
}

function BestChallenges({ period }: PeriodProps) {
  const { data, failed } = useData({
    key: `leaderboards ${period}`,
    load: () => fetchLeaderboards(period),
  })
  return (
    <Boards
      boards={data}
      failed={failed}
      empty={t.leaderboards.empty}
      value={t.results.score}
      show={(e) => ({
        value: formatNumber(e.score),
        detail: <time dateTime={e.finishedAt}>{formatDate(e.finishedAt)}</time>,
      })}
    />
  )
}

function MostWins({ period }: PeriodProps) {
  const { data, failed } = useData({
    key: `versus ${period}`,
    load: () => fetchVersusLeaderboards(period),
  })
  return (
    <Boards
      boards={data}
      failed={failed}
      empty={t.versus.empty}
      value={t.versus.wins}
      show={(e) => ({
        value: formatNumber(e.wins),
        detail: t.versus.ofGames(formatNumber(e.games)),
      })}
    />
  )
}

interface BoardsProps<Entry> {
  /** Undefined until they are loaded. */
  boards: Leaderboard<Entry>[] | undefined
  failed: boolean
  /** Instead of a list without anyone. */
  empty: string
  /** What the players are ranked by. */
  value: string
  show: (entry: Entry) => { value: string; detail: ReactNode }
}

/** A row for each group, with a column for each game: from images, or names. */
function Boards<
  Entry extends Pick<LeaderboardEntry, 'rank' | 'name' | 'avatar' | 'isMe'>,
>(props: BoardsProps<Entry>) {
  const { boards, failed, empty, value, show } = props
  if (failed) return <p role="alert">{t.leaderboards.failed}</p>
  if (!boards) return <Loading />
  return GROUPS.map((group) => (
    <section key={group} className={`boards ${group}-colors`}>
      <h2 className="with-icon">
        <CategoryIcon name={GROUP_ICONS[group]} />
        {t.groups[group]}
      </h2>
      {GAME_MODES.flatMap((mode) => boards.filter((b) => b.mode === mode))
        .filter((b) => b.category === group)
        .map(({ mode, entries }) => (
          <section key={mode} className="board">
            <h3 className="with-icon">
              <ButtonIcon name={MODE_ICONS[mode]} />
              {t.modes[mode]}
            </h3>
            {entries.length === 0 ? (
              <p>{empty}</p>
            ) : (
              <table className="leaderboard">
                <thead className="visually-hidden">
                  <tr>
                    <th>{t.leaderboards.player}</th>
                    <th>{value}</th>
                  </tr>
                </thead>
                <tbody>
                  {entries.map((entry) => {
                    const shown = show(entry)
                    return (
                      <tr
                        key={entry.rank}
                        className={entry.isMe ? 'me' : undefined}
                      >
                        <td>
                          <span className="ranked">
                            <Avatar name={entry.name} avatar={entry.avatar} />
                            <span>
                              {entry.rank}. {entry.name}
                              {entry.isMe && ` ${t.leaderboards.you}`}
                            </span>
                          </span>
                        </td>
                        <td className="rank-value">
                          <strong>{shown.value}</strong>
                          <small className="rank-detail">{shown.detail}</small>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            )}
          </section>
        ))}
    </section>
  ))
}

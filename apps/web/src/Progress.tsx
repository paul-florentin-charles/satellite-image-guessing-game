import {
  formatDistance,
  GAME_MODES,
  type GameMode,
  type Progress as ProgressData,
  ROUND_SECONDS,
  type Statistics as StatisticsData,
} from '@game/core'
import { useEffect, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { fetchProgress } from './api.ts'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import { CATEGORY_LABELS, SCORING_LABELS } from './labels.ts'
import { Toggles } from './Toggles.tsx'

const MODE_LABELS: Record<GameMode, string> = {
  guess: 'From images',
  find: 'From names',
}

const points = (value: number | null) =>
  value === null ? '–' : Math.round(value).toLocaleString('en')

const distance = (meters: number | null) =>
  meters === null ? '–' : formatDistance(meters)

/** The player's achievements and statistics. */
export function Progress({ onBack }: { onBack: () => void }) {
  const [data, setData] = useState<ProgressData>()
  const [failed, setFailed] = useState(false)
  const [mode, setMode] = useState<GameMode>('guess')

  useEffect(() => {
    fetchProgress().then(setData, () => setFailed(true))
  }, [])

  const earned = data?.achievements.filter((a) => a.earned).length
  return (
    <main className="menu">
      <Toggles />
      <h1>Your progress</h1>
      {failed && <p role="alert">Could not load your progress.</p>}
      {data && (
        <>
          <h2>Statistics</h2>
          <Choice
            title="Game"
            choices={GAME_MODES.map((m) => [m, MODE_LABELS[m]] as const)}
            selected={mode}
            onSelect={setMode}
          />
          <Statistics data={data.statistics[mode]} />
          <h2>
            Achievements: {earned} of {data.achievements.length}
          </h2>
          <AchievementList achievements={data.achievements} />
        </>
      )}
      <button type="button" className="primary" onClick={onBack}>
        Menu
      </button>
    </main>
  )
}

function Statistics({ data }: { data: StatisticsData }) {
  if (data.games === 0) return <p>No finished games yet.</p>
  return (
    <>
      <dl className="figures">
        <Figure label="Games" value={data.games.toLocaleString('en')} />
        <Figure
          label="Average time"
          value={`${data.averageSeconds.toFixed(1)} s`}
        />
      </dl>
      <table>
        <thead>
          <tr>
            <th>Best scores</th>
            <th>{ROUND_SECONDS} seconds</th>
            <th>No timer</th>
          </tr>
        </thead>
        <tbody>
          {data.best.map(({ scoring, timed, untimed }) => (
            <tr key={scoring}>
              <td>{SCORING_LABELS[scoring]}</td>
              <td>{points(timed)}</td>
              <td>{points(untimed)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table>
        <thead>
          <tr>
            <th>Category</th>
            <th>Rounds</th>
            <th>Average distance</th>
            <th>Average score</th>
          </tr>
        </thead>
        <tbody>
          {data.categories.map((c) => (
            <tr key={c.category}>
              <td className="with-icon">
                <CategoryIcon name={c.category} />
                {CATEGORY_LABELS[c.category]}
              </td>
              <td>{c.rounds.toLocaleString('en')}</td>
              <td>{distance(c.averageMeters)}</td>
              <td>{points(c.averageScore)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th>All</th>
            <th>{data.rounds.toLocaleString('en')}</th>
            <th>{distance(data.averageMeters)}</th>
            <th>{points(data.averageScore)}</th>
          </tr>
        </tfoot>
      </table>
      {data.best.some((b) => b.scoring !== 'classic') && (
        <small>Averages are in classic points, whatever the scoring.</small>
      )}
    </>
  )
}

function Figure({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{value}</dd>
    </div>
  )
}

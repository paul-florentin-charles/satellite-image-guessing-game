import {
  type CategoryGroup,
  categoriesOf,
  DIFFICULTIES,
  type Difficulty,
  GAME_MODES,
  type GameMode,
  GROUPS,
  type GroupStatistics,
  type ModeStatistics,
  maxScore,
  type RoundStatistics,
  type Statistics as StatisticsData,
} from '@game/core'
import { type CSSProperties, type ReactNode, useState } from 'react'
import { AchievementList } from './AchievementList.tsx'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { Choice } from './Choice.tsx'
import { ClearButton } from './ClearButton.tsx'
import { progressData, useData } from './data.ts'
import { GROUP_ICONS } from './GroupChoice.tsx'
import { Loading } from './Loading.tsx'
import { formatDistance, formatNumber, t } from './language.ts'
import { MenuButton } from './MenuButton.tsx'
import { Screen } from './Screen.tsx'
import { Toggles } from './Toggles.tsx'

const points = (value: number | null) =>
  value === null ? '–' : formatNumber(value)

const distance = (meters: number | null) =>
  meters === null ? '–' : formatDistance(meters)

/** The player's achievements and statistics. */
export function Progress({ onBack }: { onBack: () => void }) {
  const { data, failed } = useData(progressData)
  const [mode, setMode] = useState<GameMode>('guess')
  const [level, setLevel] = useState<Difficulty>()
  /** Kept here, so that another level or game shows the same ones. */
  const [open, setOpen] = useState<CategoryGroup[]>([])

  const earned = data?.achievements.filter((a) => a.earned).length
  return (
    <Screen className="menu" title={t.home.progress}>
      <Toggles withTimeLimits />
      <h1>{t.home.progress}</h1>
      <p className="alone-note">{t.progress.alone}</p>
      {failed && <p role="alert">{t.progress.failed}</p>}
      {!data && !failed && <Loading />}
      {data && (
        <>
          <h2>{t.progress.statistics}</h2>
          <Choice
            title={t.progress.game}
            choices={GAME_MODES.map((m) => [m, t.modes[m]] as const)}
            selected={mode}
            onSelect={setMode}
          />
          <Choice
            title={t.playDialog.difficulty}
            choices={[
              [undefined, t.progress.allLevels] as const,
              ...DIFFICULTIES.map((d) => [d, t.difficulties[d]] as const),
            ]}
            selected={level}
            onSelect={setLevel}
          />
          <StatisticsOf
            data={data.statistics[mode]}
            level={level}
            open={open}
            onToggle={(group) =>
              setOpen((shown) =>
                shown.includes(group)
                  ? shown.filter((g) => g !== group)
                  : [...shown, group],
              )
            }
          />
          <h2>
            {t.progress.achievements(earned ?? 0, data.achievements.length)}
          </h2>
          <AchievementList achievements={data.achievements} />
          {GAME_MODES.some((m) => data.statistics[m].games > 0) && (
            <ClearButton onCleared={onBack} />
          )}
        </>
      )}
      <div className="actions page-actions">
        <MenuButton primary onClick={onBack} />
      </div>
    </Screen>
  )
}

interface Folding {
  /** The groups whose categories are shown. */
  open: CategoryGroup[]
  onToggle: (group: CategoryGroup) => void
}

interface ModeProps extends Folding {
  data: ModeStatistics
  level: Difficulty | undefined
}

function StatisticsOf({ data, level, ...folding }: ModeProps) {
  const shown = level ? data.levels.find((l) => l.difficulty === level) : data
  if (!shown || shown.games === 0) return <p>{t.history.empty}</p>
  return (
    <Statistics data={shown} {...folding}>
      {!level && data.levels.length > 0 && <Levels levels={data.levels} />}
    </Statistics>
  )
}

/** The columns that both tables end with. */
function Averages({ data }: { data: RoundStatistics }) {
  const { averageMeters, averageScore } = data
  return (
    <>
      <td>{distance(averageMeters)}</td>
      <td>
        {points(averageScore)}
        <span
          className="share-bar"
          style={{ '--share': averageScore / maxScore() } as CSSProperties}
        />
      </td>
    </>
  )
}

/** Next to each other, to compare them. */
function Levels({ levels }: Pick<ModeStatistics, 'levels'>) {
  return (
    <table className="statistics">
      <thead>
        <tr>
          <th>{t.playDialog.difficulty}</th>
          <th>{t.progress.games}</th>
          <th>{t.progress.bestScore}</th>
          <th>{t.progress.averageDistance}</th>
          <th>{t.progress.averageScore}</th>
        </tr>
      </thead>
      <tbody>
        {levels.map((level) => (
          <tr key={level.difficulty}>
            <th scope="row">{t.difficulties[level.difficulty]}</th>
            <td>{formatNumber(level.games)}</td>
            <td>{points(level.bestScore)}</td>
            <Averages data={level} />
          </tr>
        ))}
      </tbody>
    </table>
  )
}

interface GroupProps {
  group: CategoryGroup
  data?: GroupStatistics
  open: boolean
  onToggle: () => void
}

/** The row of a group with its totals, which opens those of its categories. */
function Group({ group, data, open, onToggle }: GroupProps) {
  const played = data?.categories.map((c) => c.category) ?? []
  const missing = categoriesOf(group).filter((c) => !played.includes(c))
  return (
    <tbody className={`${group}-colors`}>
      <tr className="group-row">
        <th scope="rowgroup" {...(!data && { colSpan: 4 })}>
          <button
            type="button"
            className="with-icon group-toggle"
            aria-expanded={open}
            onClick={onToggle}
          >
            <CategoryIcon name={GROUP_ICONS[group]} />
            {t.groups[group]}
            <ButtonIcon name="down" />
          </button>
        </th>
        {data && (
          <>
            <td>{formatNumber(data.rounds)}</td>
            <Averages data={data} />
          </>
        )}
      </tr>
      {open &&
        data?.categories.map((c) => (
          <tr key={c.category}>
            <th scope="row">
              <div className="with-icon">
                <CategoryIcon name={c.category} />
                {t.categories[c.category]}
              </div>
            </th>
            <td>{formatNumber(c.rounds)}</td>
            <Averages data={c} />
          </tr>
        ))}
      {open && missing.length > 0 && (
        <tr>
          <td className="not-played" colSpan={4}>
            {t.progress.notPlayed(
              missing.map((c) => t.categories[c]).join(' · '),
            )}
          </td>
        </tr>
      )}
    </tbody>
  )
}

interface StatisticsProps extends Folding {
  data: StatisticsData
  children?: ReactNode
}

function Statistics({ data, open, onToggle, children }: StatisticsProps) {
  return (
    <>
      <dl className="figures statistics-figures">
        <Figure label={t.progress.games} value={formatNumber(data.games)} />
        <Figure label={t.progress.bestScore} value={points(data.bestScore)} />
        <Figure
          label={t.progress.averageTime}
          value={`${formatNumber(data.averageSeconds, 1)} s`}
        />
      </dl>
      {children}
      <table className="statistics">
        <thead>
          <tr>
            <th>{t.progress.category}</th>
            <th>{t.progress.rounds}</th>
            <th>{t.progress.averageDistance}</th>
            <th>{t.progress.averageScore}</th>
          </tr>
        </thead>
        {GROUPS.map((group) => {
          const own = data.groups.find((g) => g.group === group)
          return (
            <Group
              key={group}
              group={group}
              {...(own && { data: own })}
              open={open.includes(group)}
              onToggle={() => onToggle(group)}
            />
          )
        })}
        <tfoot>
          <tr>
            <th scope="row">{t.progress.all}</th>
            <td>{formatNumber(data.rounds)}</td>
            <Averages data={data} />
          </tr>
        </tfoot>
      </table>
      <small>{t.progress.note}</small>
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

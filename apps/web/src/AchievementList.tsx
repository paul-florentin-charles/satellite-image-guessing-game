import type { Achievement } from '@game/core'
import { formatDate, formatNumber, t } from './language.ts'

export function AchievementList({
  achievements,
}: {
  achievements: Achievement[]
}) {
  return (
    <ul className="achievements">
      {achievements.map(({ id, goal, count, earned }) => (
        <li key={id} className={earned ? 'earned' : ''}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
            {/* The trophy of Tabler Icons. */}
            <path d="M8 21h8M12 17v4M7 4h10M17 4v8a5 5 0 0 1 -10 0v-8" />
            <path d="M3 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
            <path d="M17 9a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
          </svg>
          <div>
            <strong>{t.achievements[id][0]}</strong>
            <span>{t.achievements[id][1]}</span>
            {earned ? (
              <small>{t.progress.earned(formatDate(earned.at))}</small>
            ) : (
              goal > 1 && (
                <small>
                  {formatNumber(count)} / {formatNumber(goal)}
                </small>
              )
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

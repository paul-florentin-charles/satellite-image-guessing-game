import { CHALLENGE_LEVELS, type Difficulty, type GameMode } from '@game/core'
import { useState } from 'react'
import { difficultyHelp } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { hasTimeLimits } from './time-limits.ts'

/**
 * What comes in a challenge, and the points it takes to go on. Pointing at a
 * level, or pressing it, describes it.
 */
export function ChallengeLevels({ mode }: { mode: GameMode }) {
  const timed = hasTimeLimits()
  const [described, setDescribed] = useState<Difficulty>('easy')
  return (
    <section className="challenge-ladder">
      <small id="challenge-levels">{t.challenge.levels}</small>
      <ol className="challenge-scores" aria-labelledby="challenge-levels">
        {CHALLENGE_LEVELS.map(({ difficulty, pass }) => (
          <li key={difficulty}>
            <button
              type="button"
              className="score-box"
              aria-pressed={described === difficulty}
              aria-describedby={`level-${difficulty}`}
              onPointerEnter={() => setDescribed(difficulty)}
              onFocus={() => setDescribed(difficulty)}
              onClick={() => setDescribed(difficulty)}
            >
              <small>{t.difficulties[difficulty]}</small>
              <strong>{pass ? formatNumber(pass) : '–'}</strong>
            </button>
          </li>
        ))}
      </ol>
      {/* All take their room, so that nothing moves from one to the next. */}
      <div className="level-help">
        {CHALLENGE_LEVELS.map(({ difficulty }) => (
          <small
            key={difficulty}
            id={`level-${difficulty}`}
            className={described === difficulty ? 'shown' : undefined}
          >
            <strong>{t.difficulties[difficulty]}</strong>
            {t.colon}
            {difficultyHelp(difficulty, { mode, timed })}
          </small>
        ))}
      </div>
      {!timed && <small>{t.challenge.notRanked}</small>}
    </section>
  )
}

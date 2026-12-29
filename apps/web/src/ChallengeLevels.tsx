import { CHALLENGE_LEVELS, type GameMode, MAX_GAME_SCORE } from '@game/core'
import { useState } from 'react'
import { ButtonIcon } from './ButtonIcon.tsx'
import { difficultyHelp } from './labels.ts'
import { formatNumber, t } from './language.ts'
import { RichText } from './RichText.tsx'
import { hasTimeLimits } from './time-limits.ts'

/**
 * The games of a challenge, one after the other, with the points it takes to
 * go on. Pressing one unfolds what it consists of, and folds the others.
 */
export function ChallengeLevels({ mode }: { mode: GameMode }) {
  const timed = hasTimeLimits()
  const [unfolded, setUnfolded] = useState<number | undefined>(0)
  return (
    <section className="challenge-steps">
      <h3 id="challenge-steps">{t.challenge.steps(CHALLENGE_LEVELS.length)}</h3>
      <ol aria-labelledby="challenge-steps">
        {CHALLENGE_LEVELS.map(({ difficulty, pass }, i) => {
          const next = CHALLENGE_LEVELS[i + 1]
          const shown = unfolded === i
          return (
            <li key={difficulty} className={shown ? 'unfolded' : undefined}>
              <button
                type="button"
                className="step-button"
                aria-expanded={shown}
                aria-controls={`step-${difficulty}`}
                onClick={() => setUnfolded(shown ? undefined : i)}
              >
                <span className="step-number">{i + 1}</span>
                <strong>{t.difficulties[difficulty]}</strong>
                <small className="step-points">
                  {next
                    ? t.challenge.toGoOn(formatNumber(pass))
                    : t.challenge.lastGame}
                </small>
                <ButtonIcon name="down" />
              </button>
              <div id={`step-${difficulty}`} className="step-help">
                <div>
                  <p>{difficultyHelp(difficulty, { mode, timed })}</p>
                  <p>
                    <RichText>
                      {next
                        ? t.challenge.rule(
                            formatNumber(pass),
                            formatNumber(MAX_GAME_SCORE),
                            t.difficulties[next.difficulty],
                          )
                        : t.challenge.lastRule}
                    </RichText>
                  </p>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
      {!timed && <small>{t.challenge.notRanked}</small>}
    </section>
  )
}

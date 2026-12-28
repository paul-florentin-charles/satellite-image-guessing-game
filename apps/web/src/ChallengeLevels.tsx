import { CHALLENGE_LEVELS, type GameMode } from '@game/core'
import { difficultyHelp } from './labels.ts'
import { formatNumber, t } from './language.ts'

/** What comes in a challenge, and the points it takes to go on. */
export const ChallengeLevels = ({ mode }: { mode: GameMode }) => (
  <section className="challenge-ladder">
    <small id="challenge-levels">{t.challenge.levels}</small>
    <ol className="challenge-scores" aria-labelledby="challenge-levels">
      {CHALLENGE_LEVELS.map(({ difficulty, pass }) => (
        <li key={difficulty}>
          <small>{t.difficulties[difficulty]}</small>
          <strong>{pass ? formatNumber(pass) : '–'}</strong>
        </li>
      ))}
    </ol>
    <small>
      {t.difficulties.extreme}
      {t.colon}
      {difficultyHelp('extreme', { mode })}
    </small>
  </section>
)

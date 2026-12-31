import { type GameMode, maxScore, type RoundResult } from '@game/core'
import type { CSSProperties } from 'react'
import { formatMultiplier, formatNumber, t } from './language.ts'
import { PlaceName } from './PlaceName.tsx'
import { distanceLabel } from './ResultsTable.tsx'
import { Thumbnail } from './Thumbnail.tsx'

interface Props {
  mode: GameMode
  timed: boolean
  results: RoundResult[]
}

/** By part of the points that could be won, like the sounds. */
function levelOf(share: number) {
  if (share >= 0.8) return 'good'
  return share >= 0.3 ? 'fair' : 'poor'
}

/** The places of the game that just ended. */
export function RoundCards({ mode, timed, results }: Props) {
  const bestScore = Math.max(...results.map((r) => r.score))
  const best = bestScore > 0 && results.findIndex((r) => r.score === bestScore)

  return (
    <ol className="round-cards">
      {results.map((r, i) => {
        const max = maxScore(r)
        const share = r.score / max
        const details = [
          [t.results.distance, distanceLabel(r, mode)],
          ...(timed
            ? [
                [t.results.time, `${formatNumber(r.seconds, 1)} s`],
                [t.results.accuracy, formatNumber(r.accuracyPoints)],
                [t.results.speed, formatNumber(r.timeBonus)],
              ]
            : []),
          ...(r.multiplier === undefined
            ? []
            : [[t.results.combo, formatMultiplier(r.multiplier)]]),
        ]
        return (
          <li
            key={r.answer.id}
            className={`round-card ${levelOf(share)}`}
            style={{ '--share': share, '--order': i } as CSSProperties}
          >
            <div className="round-image">
              <Thumbnail
                placeId={r.answer.id}
                sizes="(max-width: 900px) 96px, 210px"
              />
              <span className="round-number" aria-hidden="true">
                {i + 1}
              </span>
            </div>
            <div className="round-place">
              <PlaceName answer={r.answer} />
            </div>
            <div className="round-score">
              <span>
                <strong className="round-points">
                  {formatNumber(r.score)}
                </strong>
                <small className="round-max"> / {formatNumber(max)}</small>
              </span>
              {i === best && <span className="best">{t.results.best}</span>}
              <span className="round-bar" />
            </div>
            <dl>
              {details.map(([name, value]) => (
                <div key={name}>
                  <dt>{name}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </li>
        )
      })}
    </ol>
  )
}

import {
  formatDistance,
  type GameMode,
  type PastRound,
  satelliteImageUrl,
} from '@game/core'
import { PlaceName } from './PlaceName.tsx'

interface Props {
  mode: GameMode
  timed: boolean
  results: PastRound[]
}

const THUMBNAIL_PX = 72

/** Straight from the imagery server: the place is no longer a secret. */
function Thumbnail({ answer }: Pick<PastRound, 'answer'>) {
  const { lat, lon, widthKm } = answer
  if (lat === undefined || lon === undefined || widthKm === undefined) {
    return null
  }
  return (
    <img
      className="thumbnail"
      src={satelliteImageUrl({ lat, lon, widthKm }, 2 * THUMBNAIL_PX)}
      width={THUMBNAIL_PX}
      height={THUMBNAIL_PX}
      // The name is right beside it.
      alt=""
    />
  )
}

export function ResultsTable({ mode, timed, results }: Props) {
  const combo = results.some((r) => r.multiplier !== undefined)
  return (
    <table>
      <thead>
        <tr>
          <th>Place</th>
          <th>Distance</th>
          {timed && (
            <>
              <th>Time</th>
              <th>Accuracy</th>
              <th>Speed</th>
            </>
          )}
          {combo && <th>Combo</th>}
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {results.map((r) => (
          <tr key={r.answer.name}>
            <td>
              <div className="with-icon">
                <Thumbnail answer={r.answer} />
                <span>
                  <PlaceName answer={r.answer} />
                </span>
              </div>
            </td>
            <td>
              {r.distanceMeters === null
                ? 'No guess'
                : r.distanceMeters === 0 && mode === 'find'
                  ? 'On it'
                  : formatDistance(r.distanceMeters)}
            </td>
            {timed && (
              <>
                <td>{r.seconds.toFixed(1)} s</td>
                <td>{r.accuracyPoints.toLocaleString('en')}</td>
                <td>{r.timeBonus.toLocaleString('en')}</td>
              </>
            )}
            {combo && <td>×{r.multiplier}</td>}
            <td>
              <strong>{r.score.toLocaleString('en')}</strong>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

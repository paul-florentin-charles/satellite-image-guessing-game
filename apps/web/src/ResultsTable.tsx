import { formatDistance, type GameMode, type PastRound } from '@game/core'
import { PlaceName } from './PlaceName.tsx'
import { placeImageUrl } from './places.ts'

interface Props {
  mode: GameMode
  timed: boolean
  results: PastRound[]
}

const THUMBNAIL_PX = 72

function Thumbnail({ placeId }: { placeId: string }) {
  return (
    <img
      className="thumbnail"
      src={placeImageUrl(placeId, 'thumbnail')}
      width={THUMBNAIL_PX}
      height={THUMBNAIL_PX}
      loading="lazy"
      // The name is right beside it.
      alt=""
    />
  )
}

export function ResultsTable({ mode, timed, results }: Props) {
  const combo = results.some((r) => r.multiplier !== undefined)
  return (
    <table className="results">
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
                <Thumbnail placeId={r.answer.id} />
                <span>
                  <PlaceName answer={r.answer} />
                </span>
              </div>
            </td>
            <td data-label="Distance">
              {r.distanceMeters === null
                ? 'No guess'
                : r.distanceMeters === 0 && mode === 'find'
                  ? 'On it'
                  : formatDistance(r.distanceMeters)}
            </td>
            {timed && (
              <>
                <td data-label="Time">{r.seconds.toFixed(1)} s</td>
                <td data-label="Accuracy">
                  {r.accuracyPoints.toLocaleString('en')}
                </td>
                <td data-label="Speed">{r.timeBonus.toLocaleString('en')}</td>
              </>
            )}
            {combo && <td data-label="Combo">×{r.multiplier}</td>}
            <td>
              <strong>{r.score.toLocaleString('en')}</strong>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

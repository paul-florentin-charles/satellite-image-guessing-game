import type { GameMode, PastRound } from '@game/core'
import {
  formatDistance,
  formatMultiplier,
  formatNumber,
  t,
} from './language.ts'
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
          <th>{t.results.place}</th>
          <th>{t.results.distance}</th>
          {timed && (
            <>
              <th>{t.results.time}</th>
              <th>{t.results.accuracy}</th>
              <th>{t.results.speed}</th>
            </>
          )}
          {combo && <th>{t.results.combo}</th>}
          <th>{t.results.score}</th>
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
            <td data-label={t.results.distance}>
              {r.distanceMeters === null
                ? t.results.noGuess
                : r.distanceMeters === 0 && mode === 'find'
                  ? t.results.onIt
                  : formatDistance(r.distanceMeters)}
            </td>
            {timed && (
              <>
                <td data-label={t.results.time}>
                  {formatNumber(r.seconds, 1)} s
                </td>
                <td data-label={t.results.accuracy}>
                  {formatNumber(r.accuracyPoints)}
                </td>
                <td data-label={t.results.speed}>
                  {formatNumber(r.timeBonus)}
                </td>
              </>
            )}
            {combo && (
              <td data-label={t.results.combo}>
                {r.multiplier && formatMultiplier(r.multiplier)}
              </td>
            )}
            <td>
              <strong>{formatNumber(r.score)}</strong>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}

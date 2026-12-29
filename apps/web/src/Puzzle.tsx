import { ShortImageryCredit } from './ImageryCredit.tsx'
import { Loading } from './Loading.tsx'
import { t } from './language.ts'

/** Four arms around a dot, which marks the exact point. */
export const CROSS = 'M0 -18V-5M0 5V18M-18 0H-5M5 0H18M0 0h.01'

interface Props {
  /** Undefined while it loads. */
  image: string | undefined
  loading?: boolean
  small: boolean
  onToggle: () => void
}

/** The satellite image to guess, which a click makes smaller or larger. */
export function Puzzle({ image, loading, small, onToggle }: Props) {
  return (
    <section className="puzzle">
      <button
        type="button"
        className="puzzle-toggle"
        aria-label={small ? t.game.enlarge : t.game.shrink}
        onClick={onToggle}
      >
        {image && (
          <img
            // Another image zooms in again.
            key={image}
            className="zoom-in"
            src={image}
            alt={t.game.imageAlt}
          />
        )}
        <svg className="target" viewBox="-20 -20 40 40" aria-hidden="true">
          <path d={CROSS} className="target-edge" />
          <path d={CROSS} />
        </svg>
      </button>
      {(loading || !image) && <Loading over="parent" />}
      <ShortImageryCredit />
    </section>
  )
}

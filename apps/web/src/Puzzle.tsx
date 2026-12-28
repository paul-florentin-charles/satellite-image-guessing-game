import { ShortImageryCredit } from './ImageryCredit.tsx'

/** Four arms around a dot, which marks the exact point. */
const CROSS = 'M0 -18V-5M0 5V18M-18 0H-5M5 0H18M0 0h.01'

interface Props {
  /** Undefined while it loads. */
  image: string | undefined
  small: boolean
  onToggle: () => void
}

/** The satellite image to guess, which a click makes smaller or larger. */
export function Puzzle({ image, small, onToggle }: Props) {
  return (
    <section className="puzzle">
      <button
        type="button"
        className="puzzle-toggle"
        aria-label={small ? 'Enlarge image' : 'Shrink image'}
        onClick={onToggle}
      >
        {image && (
          <img
            // Another image zooms in again.
            key={image}
            className="zoom-in"
            src={image}
            alt="Satellite view of a mystery place"
          />
        )}
        <svg className="target" viewBox="-20 -20 40 40" aria-hidden="true">
          <path d={CROSS} className="target-edge" />
          <path d={CROSS} />
        </svg>
      </button>
      <ShortImageryCredit />
    </section>
  )
}

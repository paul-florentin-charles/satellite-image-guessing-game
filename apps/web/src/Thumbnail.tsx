import { useEffect, useRef, useState } from 'react'
import { t } from './language.ts'
import { placeImageUrl } from './places.ts'
import { useDismiss } from './useDismiss.ts'

const LARGE_PX = 400
const MARGIN_PX = 12

/**
 * On the left of the thumbnail if there is room, as its name is on the right.
 * Always within the window.
 */
function besideOf(thumbnail: Element) {
  const { left, right, top, height } = thumbnail.getBoundingClientRect()
  const { innerWidth, innerHeight } = window
  const size = Math.min(
    LARGE_PX,
    innerWidth - 2 * MARGIN_PX,
    innerHeight - 2 * MARGIN_PX,
  )
  const within = (start: number, room: number) =>
    Math.max(MARGIN_PX, Math.min(start, room - size - MARGIN_PX))
  const onLeft = left - size - MARGIN_PX
  return {
    width: size,
    height: size,
    left: onLeft >= MARGIN_PX ? onLeft : within(right + MARGIN_PX, innerWidth),
    top: within(top + height / 2 - size / 2, innerHeight),
  }
}

/** A small image of a place, larger on hover, or on a click or tap. */
export function Thumbnail({
  placeId,
  size = 72,
  sizes,
}: {
  placeId: string
  size?: number
  /** How wide it is shown, if the style decides. Large ones stay sharp. */
  sizes?: string
}) {
  const [large, setLarge] = useState<ReturnType<typeof besideOf>>()
  const [pinned, setPinned] = useState(false)
  const button = useRef<HTMLButtonElement>(null)

  const show = () => button.current && setLarge(besideOf(button.current))
  function close() {
    setLarge(undefined)
    setPinned(false)
  }
  useDismiss(large !== undefined, button, close)

  useEffect(() => {
    if (!large) return
    // It would stay behind.
    function onScroll() {
      setLarge(undefined)
      setPinned(false)
    }
    window.addEventListener('scroll', onScroll, true)
    return () => window.removeEventListener('scroll', onScroll, true)
  }, [large])

  const thumbnail = placeImageUrl(placeId, 'thumbnail')
  return (
    <button
      ref={button}
      type="button"
      className="thumbnail-button"
      aria-label={t.game.enlarge}
      aria-expanded={large !== undefined}
      onPointerEnter={(event) => {
        // A finger only taps.
        if (event.pointerType === 'mouse') show()
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') close()
      }}
      onClick={() => {
        // Already open under the mouse.
        if (large && !pinned) return
        if (pinned) {
          close()
        } else {
          setPinned(true)
          show()
        }
      }}
      onBlur={close}
    >
      <img
        className="thumbnail"
        src={thumbnail}
        {...(sizes && {
          sizes,
          srcSet: `${thumbnail} 144w, ${placeImageUrl(placeId, 'full')} 1024w`,
        })}
        width={size}
        height={size}
        loading="lazy"
        // The name is right beside it.
        alt=""
      />
      {large && (
        <span
          className={pinned ? 'large-image pinned' : 'large-image'}
          // Blurred until the large one is there.
          style={{ ...large, backgroundImage: `url("${thumbnail}")` }}
        >
          <img src={placeImageUrl(placeId, 'full')} alt="" />
        </span>
      )}
    </button>
  )
}

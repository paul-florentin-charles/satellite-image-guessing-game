import type { RoundResult } from '@game/core'
import { useState } from 'react'
import { fetchPreview, type Preview } from './api.ts'

/**
 * Links the place, but not its country, to its Wikipedia article, with a
 * preview on hover.
 */
export function PlaceName({ answer }: { answer: RoundResult['answer'] }) {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<Preview>()

  // Names look like "Place, Country".
  const comma = answer.name.indexOf(',')
  const place = comma < 0 ? answer.name : answer.name.slice(0, comma)
  const country = answer.name.slice(place.length)

  function show() {
    setOpen(true)
    // Without a preview, the link still works.
    if (!preview) fetchPreview(answer.article).then(setPreview, () => {})
  }

  return (
    <>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: hovering only adds a preview of what the link opens */}
      <span
        className="place"
        onMouseEnter={show}
        onMouseLeave={() => setOpen(false)}
        onFocus={show}
        onBlur={() => setOpen(false)}
      >
        <a
          className="place-link"
          href={`https://en.wikipedia.org/wiki/${encodeURIComponent(answer.article)}`}
          target="_blank"
          rel="noreferrer"
        >
          {place}
        </a>
        {open && preview && (
          <span className="preview" role="tooltip">
            <span className="preview-card">
              {preview.imageUrl && <img src={preview.imageUrl} alt="" />}
              <span className="preview-text">{preview.text}</span>
              <small className="preview-credit">
                From Wikipedia, CC BY-SA 4.0
              </small>
            </span>
          </span>
        )}
      </span>
      {country}
    </>
  )
}

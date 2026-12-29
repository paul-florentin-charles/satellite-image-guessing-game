import type { PastRound } from '@game/core'
import { useRef, useState } from 'react'
import { fetchPreview, type Preview } from './api.ts'
import { language, t } from './language.ts'
import { articleUrl } from './places.ts'
import { useDismiss } from './useDismiss.ts'

/**
 * Links the place, but not its country, to its Wikipedia article, with a
 * preview on hover.
 */
export function PlaceName({ answer }: { answer: PastRound['answer'] }) {
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState<Preview>()
  const root = useRef<HTMLSpanElement>(null)
  useDismiss(open, root, () => setOpen(false))

  // Names look like "Place, Country".
  const comma = answer.name.indexOf(',')
  const place = comma < 0 ? answer.name : answer.name.slice(0, comma)
  const country = answer.name.slice(place.length)

  function show() {
    setOpen(true)
    // Without a preview, the link still works.
    if (!preview) fetchPreview(answer).then(setPreview, () => {})
  }

  return (
    <>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: hovering only adds a preview of what the link opens */}
      <span
        ref={root}
        className="place"
        onMouseEnter={show}
        onMouseLeave={() => setOpen(false)}
        onFocus={show}
        onBlur={() => setOpen(false)}
      >
        <a
          className="place-link"
          href={articleUrl(answer)}
          target="_blank"
          rel="noreferrer"
        >
          {place}
        </a>
        {open && preview && (
          <span
            className="preview"
            role="tooltip"
            lang={answer.articleLanguage}
          >
            <span className="preview-card">
              {preview.imageUrl && <img src={preview.imageUrl} alt="" />}
              <span className="preview-text">{preview.text}</span>
              <small className="preview-credit" lang={language}>
                {t.learn.fromWikipedia}
              </small>
            </span>
          </span>
        )}
      </span>
      {country}
    </>
  )
}

import type { RevealedPlace } from '@game/core'
import { useEffect, useState } from 'react'
import { fetchPreview, type Preview } from './api.ts'
import { ButtonIcon } from './ButtonIcon.tsx'
import { CategoryIcon } from './CategoryIcon.tsx'
import { language, t } from './language.ts'
import { aboutFolded, rememberAboutFolded } from './memory.ts'

/**
 * A few lines about a place that was just revealed, less than in a lesson.
 * Stays away when Wikipedia cannot be reached: the game goes on without it.
 */
export function AboutPlace({ place }: { place: RevealedPlace }) {
  const [preview, setPreview] = useState<Preview>()
  const [folded, setFolded] = useState(aboutFolded)

  useEffect(() => {
    let current = true
    fetchPreview(place).then(
      (loaded) => current && setPreview(loaded),
      () => {},
    )
    return () => {
      current = false
    }
  }, [place])

  if (!preview) return null
  return (
    <aside className="about appear" aria-label={t.game.about}>
      <button
        type="button"
        className="about-title"
        aria-expanded={!folded}
        onClick={() => {
          rememberAboutFolded(!folded)
          setFolded(!folded)
        }}
      >
        <CategoryIcon name={place.category} />
        {preview.description ? (
          <span className="about-kind" lang={place.articleLanguage}>
            {preview.description}
          </span>
        ) : (
          <span className="about-kind">{t.categories[place.category]}</span>
        )}
        <span className="about-fold">
          <ButtonIcon name="down" />
        </span>
      </button>
      {!folded && (
        <div className="about-text">
          {preview.imageUrl && (
            <img className="about-photo" src={preview.imageUrl} alt="" />
          )}
          <div>
            <p className="about-extract" lang={place.articleLanguage}>
              {preview.text}
            </p>
            <span className="about-credit" lang={language}>
              {t.learn.fromWikipedia}
            </span>
          </div>
        </div>
      )}
    </aside>
  )
}

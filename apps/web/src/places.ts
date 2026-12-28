import type { RevealedPlace } from '@game/core'

/** The image of a place already revealed. */
export const placeImageUrl = (placeId: string, size: 'full' | 'thumbnail') =>
  `/api/places/${placeId}/${size}`

export type Article = Pick<RevealedPlace, 'article' | 'articleLanguage'>

export const articleUrl = ({ article, articleLanguage }: Article) =>
  `https://${articleLanguage}.wikipedia.org/wiki/${encodeURIComponent(article)}`

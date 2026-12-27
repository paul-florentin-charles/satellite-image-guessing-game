import { IMAGERY } from '@game/core'

const { credit, licence } = IMAGERY

/** The full credit, for the menu. */
export function ImageryCredit() {
  return (
    <small>
      Satellite images: <a href={credit.url}>{credit.name}</a> {credit.details},{' '}
      <a href={licence.url}>{licence.name}</a>
    </small>
  )
}

/**
 * For on top of an image: the licence requires a credit, not a long one.
 * Opens in a new tab, so that the game goes on.
 */
export function ShortImageryCredit() {
  return (
    <small>
      <a
        href={credit.url}
        target="_blank"
        rel="noreferrer"
        title={`${credit.name} ${credit.details}, ${licence.name}`}
      >
        © {credit.shortName}
      </a>
    </small>
  )
}

/** The full credit for the map, which takes HTML. */
export const imageryCreditHtml = `<a href="${credit.url}">${credit.name}</a> ${credit.details.replace('&', '&amp;')}, <a href="${licence.url}">${licence.name}</a>`

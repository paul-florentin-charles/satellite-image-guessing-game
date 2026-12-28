import { IMAGERY } from '@game/core'
import { t } from './language.ts'

const { credit, licence } = IMAGERY

/**
 * For the menu. OpenStreetMap accepts a credit there instead of on the map:
 * https://osmfoundation.org/wiki/Licence/Attribution_Guidelines
 */
export function MapCredit() {
  return (
    <small>
      {t.credits.map} <a href="https://openfreemap.org">OpenFreeMap</a> ©{' '}
      <a href="https://www.openmaptiles.org/">OpenMapTiles</a>,{' '}
      {t.credits.dataFrom}{' '}
      <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>.{' '}
      {t.credits.elevation}{' '}
      <a href="https://github.com/tilezen/joerd/blob/master/docs/attribution.md">
        Terrain Tiles
      </a>
    </small>
  )
}

/** The full credit, for the menu. */
export function ImageryCredit() {
  return (
    <small>
      {t.credits.images} <a href={credit.url}>{credit.name}</a> {credit.details}
      , <a href={licence.url}>{licence.name}</a>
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

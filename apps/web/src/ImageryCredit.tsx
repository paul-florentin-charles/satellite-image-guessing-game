import { IMAGERY } from '@game/core'

const { credit, licence } = IMAGERY

export function ImageryCredit() {
  return (
    <small>
      <a href={credit.url}>{credit.name}</a> {credit.details},{' '}
      <a href={licence.url}>{licence.name}</a>
    </small>
  )
}

/** The same credit for the map, which takes HTML. */
export const imageryCreditHtml = `<a href="${credit.url}">${credit.name}</a> ${credit.details.replace('&', '&amp;')}, <a href="${licence.url}">${licence.name}</a>`

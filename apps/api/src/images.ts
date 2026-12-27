import { fileURLToPath } from 'node:url'
import { IMAGERY } from '@game/core'

/** One folder per imagery set, so switching back needs no new downloads. */
export const imagesDir = fileURLToPath(
  new URL(`../images/${IMAGERY.id}/`, import.meta.url),
)

export const imagePath = (locationId: string) => `${imagesDir}${locationId}.jpg`

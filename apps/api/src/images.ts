import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { IMAGERY } from '@game/core'

/**
 * One folder per imagery set, so switching back needs no new downloads.
 * Read when needed, because the settings are loaded after this file.
 */
export const imagesDir = () =>
  join(
    process.env.IMAGES_FOLDER ||
      fileURLToPath(new URL('../images', import.meta.url)),
    IMAGERY.id,
  )

export const imagePath = (locationId: string) =>
  join(imagesDir(), `${locationId}.jpg`)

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

export type ImageSize = 'full' | 'thumbnail'

/** Thumbnails have their own folder, inside the one of the imagery set. */
export const imagePath = (locationId: string, size: ImageSize = 'full') =>
  join(
    imagesDir(),
    size === 'thumbnail' ? 'thumbnails' : '',
    `${locationId}.jpg`,
  )

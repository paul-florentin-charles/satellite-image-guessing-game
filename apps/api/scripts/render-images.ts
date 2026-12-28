// Downloads one image per place, also of the scenarios, from the imagery set in use, and its
// thumbnail for the lists of results. Existing images are kept; use --force after changing a location's coordinates or
// width.
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { type Coordinates, IMAGERY, satelliteImageUrl } from '@game/core'
import { loadEnv } from '../src/env.ts'
import { type ImageSize, imagePath, imagesDir } from '../src/images.ts'
import { locations } from '../src/locations/index.ts'
import { scenarioTexts } from '../src/scenarios/index.ts'

interface Pictured extends Coordinates {
  id: string
  widthKm: number
}

const places: Pictured[] = [
  ...locations,
  ...scenarioTexts.flatMap((s) => s.stops),
]

/** The imagery's own detail: more pixels than this would add nothing. */
const METERS_PER_PX = 10
const MIN_SIZE_PX = 1024
const MAX_SIZE_PX = 2048
/** Twice as large as shown, for sharp screens. */
const THUMBNAIL_PX = 144
const ATTEMPTS = 3

function imageUrl(location: Pictured, size: ImageSize): string {
  if (size === 'thumbnail') return satelliteImageUrl(location, THUMBNAIL_PX)
  const pixels = Math.min(
    MAX_SIZE_PX,
    Math.max(
      MIN_SIZE_PX,
      Math.round((location.widthKm * 1000) / METERS_PER_PX),
    ),
  )
  return satelliteImageUrl(location, pixels)
}

async function render(location: Pictured, size: ImageSize) {
  const response = await fetch(imageUrl(location, size), {
    signal: AbortSignal.timeout(60_000),
  })
  if (
    !response.ok ||
    !response.headers.get('content-type')?.startsWith('image/jpeg')
  ) {
    throw new Error(`the server answered ${response.status}`)
  }
  await writeFile(
    imagePath(location.id, size),
    Buffer.from(await response.arrayBuffer()),
  )
}

const force = process.argv.includes('--force')
loadEnv()
await mkdir(join(imagesDir(), 'thumbnails'), { recursive: true })

const SIZES: ImageSize[] = ['full', 'thumbnail']
const queue = places
  .flatMap((location) => SIZES.map((size) => ({ location, size, attempt: 1 })))
  .filter((i) => force || !existsSync(imagePath(i.location.id, i.size)))
console.log(
  `${IMAGERY.id}: ${queue.length} of ${places.length * SIZES.length} images to render`,
)

// Few at a time, to be polite to a free public service.
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const { location, size, attempt } = next
      try {
        await render(location, size)
        console.log(`Rendered ${location.id}, ${size}`)
      } catch (error) {
        console.error(`${location.id}, attempt ${attempt}: ${error}`)
        if (attempt < ATTEMPTS) queue.push({ ...next, attempt: attempt + 1 })
        else process.exitCode = 1
      }
    }
  }),
)

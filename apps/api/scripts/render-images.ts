// Downloads one image per location from the imagery set in use. Existing
// images are kept; use --force after changing a location's coordinates or
// width.
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { IMAGERY, satelliteImageUrl } from '@game/core'
import { loadEnv } from '../src/env.ts'
import { imagePath, imagesDir } from '../src/images.ts'
import { type Location, locations } from '../src/locations/index.ts'

/** The imagery's own detail: more pixels than this would add nothing. */
const METERS_PER_PX = 10
const MIN_SIZE_PX = 1024
const MAX_SIZE_PX = 2048
const ATTEMPTS = 3

function imageUrl(location: Location): string {
  const size = Math.min(
    MAX_SIZE_PX,
    Math.max(
      MIN_SIZE_PX,
      Math.round((location.widthKm * 1000) / METERS_PER_PX),
    ),
  )
  return satelliteImageUrl(location, size)
}

async function render(location: Location) {
  const response = await fetch(imageUrl(location), {
    signal: AbortSignal.timeout(60_000),
  })
  if (
    !response.ok ||
    !response.headers.get('content-type')?.startsWith('image/jpeg')
  ) {
    throw new Error(`the server answered ${response.status}`)
  }
  await writeFile(
    imagePath(location.id),
    Buffer.from(await response.arrayBuffer()),
  )
}

const force = process.argv.includes('--force')
loadEnv()
await mkdir(imagesDir(), { recursive: true })

const queue = locations
  .filter((l) => force || !existsSync(imagePath(l.id)))
  .map((location) => ({ location, attempt: 1 }))
console.log(
  `${IMAGERY.id}: ${queue.length} of ${locations.length} images to render`,
)

// Few at a time, to be polite to a free public service.
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      const { location, attempt } = next
      try {
        await render(location)
        console.log(`Rendered ${location.id}`)
      } catch (error) {
        console.error(`${location.id}, attempt ${attempt}: ${error}`)
        if (attempt < ATTEMPTS) queue.push({ location, attempt: attempt + 1 })
        else process.exitCode = 1
      }
    }
  }),
)

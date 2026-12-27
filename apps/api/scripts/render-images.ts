// Downloads one image per location. Existing images are kept; use --force
// after changing a location's coordinates or width.
import { existsSync } from 'node:fs'
import { mkdir, writeFile } from 'node:fs/promises'
import { imagePath, imagesDir } from '../src/images.ts'
import { type Location, locations } from '../src/locations/index.ts'

// The 2016 mosaic (CC BY 4.0). Newer layers are non-commercial: see
// docs/decisions/0003-imagery-eox-2016.md before changing this.
const LAYER = 's2cloudless_3857'
/** The imagery's own detail: more pixels than this would add nothing. */
const METERS_PER_PX = 10
const MIN_SIZE_PX = 1024
const MAX_SIZE_PX = 2048
const EARTH_RADIUS_M = 6378137

function imageUrl({ lat, lon, widthKm }: Location): string {
  const phi = (lat * Math.PI) / 180
  const x = EARTH_RADIUS_M * ((lon * Math.PI) / 180)
  const y = EARTH_RADIUS_M * Math.log(Math.tan(Math.PI / 4 + phi / 2))
  // Web Mercator stretches distances by 1 / cos(latitude).
  const half = (widthKm * 1000) / Math.cos(phi) / 2
  const size = Math.min(
    MAX_SIZE_PX,
    Math.max(MIN_SIZE_PX, Math.round((widthKm * 1000) / METERS_PER_PX)),
  )
  const params = new URLSearchParams({
    service: 'wms',
    request: 'getmap',
    version: '1.1.1',
    layers: LAYER,
    styles: '',
    format: 'image/jpeg',
    srs: 'EPSG:3857',
    bbox: [x - half, y - half, x + half, y + half].join(','),
    width: String(size),
    height: String(size),
  })
  return `https://tiles.maps.eox.at/wms?${params}`
}

const force = process.argv.includes('--force')
await mkdir(imagesDir, { recursive: true })

async function render(location: Location) {
  const response = await fetch(imageUrl(location), {
    signal: AbortSignal.timeout(60_000),
  })
  if (
    !response.ok ||
    !response.headers.get('content-type')?.startsWith('image/jpeg')
  ) {
    throw new Error(`${location.id}: EOX answered ${response.status}`)
  }
  await writeFile(
    imagePath(location.id),
    Buffer.from(await response.arrayBuffer()),
  )
  console.log(`Rendered ${location.id}`)
}

const queue = locations.filter((l) => force || !existsSync(imagePath(l.id)))
console.log(`${queue.length} of ${locations.length} images to render`)

// Few at a time, to be polite to a free public service.
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let next = queue.shift(); next; next = queue.shift()) {
      await render(next)
    }
  }),
)

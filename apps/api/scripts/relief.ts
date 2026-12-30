// Finds the mountains inside a rough outline, from open elevation data.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { inflateSync } from 'node:zlib'
import type { Position } from '@game/core'
import * as turf from '@turf/turf'

type Polygon = Position[][]

/** Terrain Tiles on AWS: metres = red * 256 + green + blue / 256 - 32768. */
const TILES = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium'
const cacheDir = new URL('../map-data/elevation/', import.meta.url)
const TILE_PX = 256

/** Pixels across the longest side of a range: enough detail for its edge. */
const TARGET_PX = 500
/** Heights are compared within this distance, or 2 pixels if that is more. */
const RELIEF_KM = 5
/** Ground counts when it is this rugged, compared to the most rugged tenth. */
const RUGGED_SHARE = 0.3
/** Parts smaller than this share of the largest one are left out. */
const MIN_PART = 0.05
/** The mask is smoothed over this share of the longest side. */
const SMOOTHING = 0.015
/** Cells across, when drawing the edge. */
const EDGE_CELLS = 160

/** Decodes the only kind of PNG the tiles use: 8-bit RGB, not interlaced. */
function decodePng(file: Buffer): Buffer {
  const parts: Buffer[] = []
  for (let at = 8; at < file.length; ) {
    const length = file.readUInt32BE(at)
    const type = file.toString('latin1', at + 4, at + 8)
    if (type === 'IHDR' && file.readUInt32BE(at + 16) !== 0x08020000) {
      throw new Error('unexpected kind of PNG')
    }
    if (type === 'IDAT') parts.push(file.subarray(at + 8, at + 8 + length))
    at += length + 12
  }
  const raw = inflateSync(Buffer.concat(parts))
  const stride = TILE_PX * 3
  const out = Buffer.alloc(stride * TILE_PX)
  for (let y = 0; y < TILE_PX; y++) {
    const filter = raw[y * (stride + 1)]
    for (let x = 0; x < stride; x++) {
      const i = y * stride + x
      const left = x >= 3 ? (out[i - 3] ?? 0) : 0
      const up = y > 0 ? (out[i - stride] ?? 0) : 0
      const corner = x >= 3 && y > 0 ? (out[i - stride - 3] ?? 0) : 0
      let predicted = 0
      if (filter === 1) predicted = left
      if (filter === 2) predicted = up
      if (filter === 3) predicted = (left + up) >> 1
      if (filter === 4) {
        const p = left + up - corner
        const [a, b, c] = [left, up, corner].map((v) => Math.abs(p - v)) as [
          number,
          number,
          number,
        ]
        predicted = a <= b && a <= c ? left : b <= c ? up : corner
      }
      out[i] = (raw[y * (stride + 1) + 1 + x] ?? 0) + predicted
    }
  }
  return out
}

async function loadTile(z: number, x: number, y: number): Promise<Buffer> {
  const file = new URL(`${z}-${x}-${y}.png`, cacheDir)
  const cached = await readFile(file).catch(() => undefined)
  if (cached) return decodePng(cached)
  const response = await fetch(`${TILES}/${z}/${x}/${y}.png`)
  if (!response.ok) throw new Error(`elevation: HTTP ${response.status}`)
  const data = Buffer.from(await response.arrayBuffer())
  await writeFile(file, data)
  return decodePng(data)
}

/** The highest value within a distance, in both directions. */
function spread(
  values: Float32Array,
  width: number,
  height: number,
  radius: number,
  combine: (a: number, b: number) => number,
): Float32Array {
  let from = values
  for (const step of [1, width]) {
    const to = new Float32Array(from.length)
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const along = step === 1 ? x : y
        const end = step === 1 ? width : height
        const i = y * width + x
        let result = from[i] ?? 0
        const first = Math.max(-radius, -along)
        const last = Math.min(radius, end - 1 - along)
        for (let d = first; d <= last; d++) {
          result = combine(result, from[i + d * step] ?? 0)
        }
        to[i] = result
      }
    }
    from = to
  }
  return from
}

/** The average within a distance, in both directions. */
function blur(
  values: Float32Array,
  width: number,
  height: number,
  radius: number,
): Float32Array {
  const sums = spread(values, width, height, radius, (a, b) => a + b)
  // Each pass counts the middle twice.
  return sums.map((sum) => sum / (2 * radius + 2) ** 2)
}

/** The rugged part of the polygons. */
export async function mountainsIn(rough: Polygon[]): Promise<Polygon[]> {
  await mkdir(cacheDir, { recursive: true })
  const outline = turf.multiPolygon(rough)
  const [west = 0, south = 0, east = 0, north = 0] = turf.bbox(outline)
  const mercatorY = (lat: number) =>
    (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2
  const mercatorX = (lon: number) => (lon + 180) / 360
  const size = Math.max(
    mercatorX(east) - mercatorX(west),
    mercatorY(south) - mercatorY(north),
  )
  const z = Math.min(10, Math.round(Math.log2(TARGET_PX / TILE_PX / size)))
  const world = 2 ** z * TILE_PX
  const left = Math.floor((mercatorX(west) * world) / TILE_PX)
  const right = Math.floor((mercatorX(east) * world) / TILE_PX)
  const top = Math.floor((mercatorY(north) * world) / TILE_PX)
  const bottom = Math.floor((mercatorY(south) * world) / TILE_PX)
  const width = (right - left + 1) * TILE_PX
  const height = (bottom - top + 1) * TILE_PX
  const toLon = (x: number) => ((x + left * TILE_PX) / world) * 360 - 180
  const toLat = (y: number) =>
    (Math.atan(Math.sinh(Math.PI * (1 - (2 * (y + top * TILE_PX)) / world))) *
      180) /
    Math.PI

  const elevation = new Float32Array(width * height)
  const tiles: Promise<void>[] = []
  for (let ty = top; ty <= bottom; ty++) {
    for (let tx = left; tx <= right; tx++) {
      tiles.push(
        loadTile(z, tx, ty).then((pixels) => {
          for (let y = 0; y < TILE_PX; y++) {
            for (let x = 0; x < TILE_PX; x++) {
              const [r = 0, g = 0, b = 0] = pixels.subarray(
                (y * TILE_PX + x) * 3,
              )
              const row = (ty - top) * TILE_PX + y
              // The sea floor is rugged too, but no mountains.
              elevation[row * width + (tx - left) * TILE_PX + x] = Math.max(
                0,
                r * 256 + g + b / 256 - 32768,
              )
            }
          }
        }),
      )
    }
  }
  await Promise.all(tiles)

  const pixelKm =
    (40_075 / world) * Math.cos((((north + south) / 2) * Math.PI) / 180)
  const reach = Math.max(2, Math.round(RELIEF_KM / pixelKm))
  const highest = spread(elevation, width, height, reach, Math.max)
  const lowest = spread(elevation, width, height, reach, Math.min)
  const relief = highest.map((value, i) => value - (lowest[i] ?? 0))

  const inside: number[] = []
  for (let y = 0; y < height; y += 4) {
    for (let x = 0; x < width; x += 4) {
      if (turf.booleanPointInPolygon([toLon(x), toLat(y)], outline)) {
        inside.push(relief[y * width + x] ?? 0)
      }
    }
  }
  inside.sort((a, b) => a - b)
  const limit = (inside[Math.floor(inside.length * 0.9)] ?? 0) * RUGGED_SHARE
  const rugged = relief.map((value) => (value >= limit ? 1 : 0))
  const smooth = blur(
    rugged,
    width,
    height,
    Math.max(1, Math.round(size * world * SMOOTHING)),
  )

  const cell = Math.max(1, Math.round((size * world) / EDGE_CELLS))
  const points: GeoJSON.Feature<GeoJSON.Point, { rugged: number }>[] = []
  for (let y = 0; y < height; y += cell) {
    for (let x = 0; x < width; x += cell) {
      points.push(
        turf.point([x, -y], { rugged: smooth[y * width + x] as number }),
      )
    }
  }
  const [band] = turf.isobands(turf.featureCollection(points), [0.5, 2], {
    zProperty: 'rugged',
  }).features
  if (!band) throw new Error('no mountains found')

  const parts = (band.geometry.coordinates as Polygon[])
    // Without the holes: valleys belong to the mountains around them.
    .flatMap(([ring]) => (ring ? [ring] : []))
    .map((ring) =>
      turf.multiPolygon([
        [ring.map(([x, y]): Position => [toLon(x + 0.5), toLat(-y + 0.5)])],
      ]),
    )
    .flatMap((part) => {
      const common = turf.intersect(turf.featureCollection([part, outline]))
      if (!common) return []
      const { type, coordinates } = common.geometry
      return (type === 'Polygon' ? [coordinates] : coordinates) as Polygon[]
    })
  const areas = parts.map((part) => turf.area(turf.polygon(part)))
  const biggest = Math.max(...areas)
  return parts.filter((_, i) => (areas[i] ?? 0) >= biggest * MIN_PART)
}

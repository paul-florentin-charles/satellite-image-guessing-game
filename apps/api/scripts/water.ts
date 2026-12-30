// Cuts the sea and large lakes out of city limits, along the detailed shores
// of OpenStreetMap, as drawn on the map of the game.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import type { Position } from '@game/core'
import { VectorTile } from '@mapbox/vector-tile'
import * as turf from '@turf/turf'
import { PbfReader } from 'pbf'

type Polygon = Position[][]
type Area = GeoJSON.Feature<GeoJSON.Polygon | GeoJSON.MultiPolygon>

const cacheDir = new URL('../map-data/water/', import.meta.url)
const MAX_ZOOM = 11
const MAX_TILES = 30
/**
 * Narrower water stays in the city: harbours, canals, and most rivers, which
 * a city lies on both sides of.
 */
const MIN_WIDTH_KM = { still: 0.4, river: 1.5 }

const MIN_WATER_M2 = 20_000

const tileX = (lon: number, zoom: number) =>
  Math.floor(((lon + 180) / 360) * 2 ** zoom)
const tileY = (lat: number, zoom: number) =>
  Math.floor(
    ((1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI) / 2) *
      2 ** zoom,
  )

let tilesUrl: Promise<string> | undefined
const findTilesUrl = async (): Promise<string> => {
  const response = await fetch('https://tiles.openfreemap.org/planet')
  if (!response.ok) throw new Error(`water: HTTP ${response.status}`)
  return (await response.json()).tiles[0]
}

async function loadTile(z: number, x: number, y: number) {
  const file = new URL(`${z}-${x}-${y}.pbf`, cacheDir)
  const cached = await readFile(file).catch(() => undefined)
  if (cached) return cached
  tilesUrl ??= findTilesUrl()
  const url = (await tilesUrl)
    .replace('{z}', String(z))
    .replace('{x}', String(x))
    .replace('{y}', String(y))
  const response = await fetch(url)
  if (!response.ok) throw new Error(`water: HTTP ${response.status}`)
  const data = Buffer.from(await response.arrayBuffer())
  await writeFile(file, data)
  return data
}

const polygonsOf = (area: Area | null): Polygon[] => {
  if (!area) return []
  const { type, coordinates } = area.geometry
  return (type === 'Polygon' ? [coordinates] : coordinates) as Polygon[]
}

/** All water around the box, joined across tiles: still water, and rivers. */
async function loadWater([west, south, east, north]: GeoJSON.BBox) {
  let zoom = MAX_ZOOM
  const count = (z: number) =>
    (tileX(east as number, z) - tileX(west, z) + 1) *
    (tileY(south, z) - tileY(north as number, z) + 1)
  while (count(zoom) > MAX_TILES) zoom--
  const tiles: { x: number; y: number }[] = []
  for (let x = tileX(west, zoom); x <= tileX(east as number, zoom); x++) {
    for (let y = tileY(north as number, zoom); y <= tileY(south, zoom); y++) {
      tiles.push({ x, y })
    }
  }
  const found: Record<keyof typeof MIN_WIDTH_KM, Area[]> = {
    still: [],
    river: [],
  }
  await Promise.all(
    tiles.map(async ({ x, y }) => {
      const data = await loadTile(zoom, x, y)
      const layer = new VectorTile(new PbfReader(data)).layers.water
      for (let i = 0; i < (layer?.length ?? 0); i++) {
        const feature = layer?.feature(i)
        if (!feature || feature.properties.brunnel) continue
        const kind = feature.properties.class === 'river' ? 'river' : 'still'
        const area = feature.toGeoJSON(x, y, zoom) as Area
        // Ponds would only take time.
        if (turf.area(area) < MIN_WATER_M2) continue
        found[kind].push(turf.simplify(area, { tolerance: 0.0002 }))
      }
    }),
  )
  const join = (areas: Area[]) =>
    areas.length > 1
      ? polygonsOf(turf.union(turf.featureCollection(areas)))
      : areas.flatMap(polygonsOf)
  return { still: join(found.still), river: join(found.river) }
}

/** The parts of the water at least this wide. */
function wideParts(water: Polygon, widthKm: number): Area | undefined {
  const middle = turf.buffer(turf.polygon(water), -widthKm / 2)
  if (!middle || polygonsOf(middle as Area).length === 0) return
  // A little further than it came, to reach into the corners.
  const wide = turf.buffer(middle, widthKm * 0.75)
  if (!wide) return
  return (
    turf.intersect(
      turf.featureCollection([wide as Area, turf.polygon(water)]),
    ) ?? undefined
  )
}

/** The city without the sea and the lakes that it only borders. */
export async function withoutWater(city: Polygon[]): Promise<Polygon[]> {
  await mkdir(cacheDir, { recursive: true })
  const limits: Area = turf.multiPolygon(city)
  const [west, south, east, north] = turf.bbox(limits)
  const water = await loadWater([
    west - 0.02,
    south - 0.02,
    (east as number) + 0.02,
    (north as number) + 0.02,
  ] as GeoJSON.BBox)
  const cuts: Area[] = []
  for (const kind of ['still', 'river'] as const) {
    for (const body of water[kind]) {
      const minWidth = MIN_WIDTH_KM[kind]
      if (turf.area(turf.polygon(body)) < (minWidth * 1000) ** 2) continue
      const inside = turf.intersect(
        turf.featureCollection([turf.polygon(body), limits]),
      )
      // A lake in the middle of a city is part of it.
      if (!inside) continue
      if (turf.area(inside) > 0.9 * turf.area(turf.polygon(body))) continue
      const wide = wideParts(body, minWidth)
      if (wide) cuts.push(wide)
    }
  }
  if (cuts.length === 0) return city
  return polygonsOf(turf.difference(turf.featureCollection([limits, ...cuts])))
}

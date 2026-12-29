// Writes src/scenarios/shapes.json: the outlines of the islands in scenarios,
// from OpenStreetMap (ODbL). The other stops are discs.
import { writeFile } from 'node:fs/promises'
import type { Position, Shape } from '@game/core'
import * as turf from '@turf/turf'
import type { MultiPolygon, Polygon } from 'geojson'
import { scenarioIslands } from '../src/scenarios/index.ts'

/** Simplified by the server, in degrees. */
const DETAIL = '0.0008'
/** Coasts of very large islands would be too much to download. */
const LARGE_KM2 = 50_000
const LARGE_DETAIL = 0.02

const url = new URL('https://nominatim.openstreetmap.org/lookup')
url.search = new URLSearchParams({
  osm_ids: scenarioIslands.map(({ island }) => island).join(),
  format: 'jsonv2',
  polygon_geojson: '1',
  polygon_threshold: DETAIL,
}).toString()
const response = await fetch(url, {
  headers: { 'user-agent': 'outline-lookup-script/1.0' },
})
if (!response.ok) throw new Error(`OpenStreetMap: HTTP ${response.status}`)
const found: {
  osm_type: string
  osm_id: number
  geojson: { type: string; coordinates: unknown }
}[] = await response.json()

const lines = scenarioIslands.map(({ id, island }) => {
  const match = found.find(
    (f) => `${f.osm_type.charAt(0).toUpperCase()}${f.osm_id}` === island,
  )
  if (!match?.geojson.type.endsWith('Polygon')) {
    throw new Error(`${id}: ${island} has no outline`)
  }
  const outline = match.geojson as Polygon | MultiPolygon
  const { type, coordinates } =
    turf.area(outline) > LARGE_KM2 * 1e6
      ? turf.simplify(outline, { tolerance: LARGE_DETAIL })
      : outline
  const all = (
    type === 'Polygon' ? [coordinates] : coordinates
  ) as Position[][][]
  const areas = all.map((polygon) => turf.area(turf.polygon(polygon)))
  const polygons = all
    // Rocks around it.
    .filter((_, i) => (areas[i] ?? 0) > Math.max(...areas) / 1000)
    .map((polygon) =>
      polygon.map((ring) =>
        ring.map(
          ([lon, lat]): Position => [
            Number(lon.toFixed(4)),
            Number(lat.toFixed(4)),
          ],
        ),
      ),
    )
  const shape: Shape = { type: 'area', polygons }
  return `${JSON.stringify(id)}:${JSON.stringify(shape)}`
})
await writeFile(
  new URL('../src/scenarios/shapes.json', import.meta.url),
  `{\n${lines.join(',\n')}\n}\n`,
)
console.log(`${lines.length} islands written`)

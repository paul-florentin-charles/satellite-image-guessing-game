// Writes src/scenarios/shapes.json: the outlines of the islands in scenarios,
// from Natural Earth. The other stops are discs.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import type { Position } from '@game/core'
import * as turf from '@turf/turf'
import { odyssey } from '../src/scenarios/odyssey.ts'

const SOURCE =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson'
const cacheDir = new URL('../map-data/', import.meta.url)

async function loadLand(name: string) {
  const file = new URL(`${name}.geojson`, cacheDir)
  let text = await readFile(file, 'utf8').catch(() => undefined)
  if (!text) {
    const response = await fetch(`${SOURCE}/${name}.geojson`)
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)
    text = await response.text()
    await mkdir(cacheDir, { recursive: true })
    await writeFile(file, text)
  }
  const { features } = JSON.parse(text) as {
    features: {
      geometry: { type: string; coordinates: unknown } | null
    }[]
  }
  return features.flatMap(({ geometry }) =>
    geometry
      ? ((geometry.type === 'Polygon'
          ? [geometry.coordinates]
          : geometry.coordinates) as Position[][][])
      : [],
  )
}

const land = (
  await Promise.all(['ne_10m_land', 'ne_10m_minor_islands'].map(loadLand))
).flat()

const lines = [odyssey]
  .flatMap((scenario) => scenario.stops)
  .filter((stop) => 'island' in stop)
  .map(({ id, lat, lon }) => {
    const island = land.find((polygon) =>
      turf.booleanPointInPolygon([lon, lat], turf.polygon(polygon)),
    )
    if (!island) throw new Error(`${id}: no island there`)
    const polygon = island.map((ring) =>
      ring.map(([x, y]) => [Number(x.toFixed(4)), Number(y.toFixed(4))]),
    )
    const shape = { type: 'area', polygons: [polygon] }
    return `${JSON.stringify(id)}:${JSON.stringify(shape)}`
  })
await writeFile(
  new URL('../src/scenarios/shapes.json', import.meta.url),
  `{\n${lines.join(',\n')}\n}\n`,
)
console.log(`${lines.length} islands written`)

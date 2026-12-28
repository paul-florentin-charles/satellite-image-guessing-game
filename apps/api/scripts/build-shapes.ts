// Writes src/locations/shapes.json: the ground each place covers, for the
// game mode where the player looks for it on the map. See decision 10.
// With a category, as in "npm run shapes -- city", keeps all other shapes.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import {
  nearestInShape,
  type Position,
  type Shape,
  shapePoints,
} from '@game/core'
import * as turf from '@turf/turf'
import { type Location, locations, nameToFind } from '../src/locations/index.ts'
import { mountainsIn } from './relief.ts'
import {
  BORDER_CHANGES,
  BORDER_NAMES,
  CITY_LIMITS,
  DEFAULT_RADIUS,
  RANGES_AS_DRAWN,
  RIVER_GAPS,
  RIVERS,
  RULES,
  type Rule,
} from './shape-rules.ts'
import { withoutWater } from './water.ts'

const SOURCE =
  'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson'
const cacheDir = new URL('../map-data/', import.meta.url)
const outputFile = new URL('../src/locations/shapes.json', import.meta.url)

/** Lines are simplified, and large rivers are some km wide. */
const RIVER_MARGIN_KM = 5
/** Without official limits: suburbs run on for hundreds of km. */
const CITY_RADIUS_KM = 25

type Polygon = Position[][]

interface Feature {
  name: string
  kind: string
  geometry: { type: string; coordinates: unknown }
}

/** A country, or part of one. */
interface Bordered {
  /** The sovereign state of a region. */
  country: string
  names: string[]
  polygons: Polygon[]
}

interface Area {
  name: string
  kind: string
  polygon: Polygon
  bbox: number[]
}

async function loadRaw(name: string) {
  const file = new URL(`${name}.geojson`, cacheDir)
  let text = await readFile(file, 'utf8').catch(() => undefined)
  if (!text) {
    const response = await fetch(`${SOURCE}/${name}.geojson`)
    if (!response.ok) throw new Error(`${name}: HTTP ${response.status}`)
    text = await response.text()
    await writeFile(file, text)
  }
  return JSON.parse(text).features.filter(
    (f: { geometry: unknown }) => f.geometry,
  )
}

const load = async (name: string): Promise<Feature[]> =>
  (await loadRaw(name)).map(
    ({
      properties: p,
      geometry,
    }: {
      properties: Record<string, never>
      geometry: never
    }) => ({
      name: p.NAME ?? p.name ?? '',
      kind: p.FEATURECLA ?? p.featurecla ?? '',
      geometry,
    }),
  )

async function loadBorders(name: string): Promise<Bordered[]> {
  type Raw = {
    properties: Record<string, string>
    geometry: Feature['geometry']
  }
  return (await loadRaw(name)).map(({ properties: p, geometry }: Raw) => ({
    country: p.admin ?? '',
    names: [p.NAME_EN, p.name, p.name_en, p.region, p.geonunit].map(
      (n) => n ?? '',
    ),
    polygons: (geometry.type === 'Polygon'
      ? [geometry.coordinates]
      : geometry.coordinates) as Polygon[],
  }))
}

const loadAreas = async (...names: string[]): Promise<Area[]> =>
  (await Promise.all(names.map(load))).flat().flatMap((feature) => {
    const { type, coordinates } = feature.geometry
    const polygons = (
      type === 'Polygon' ? [coordinates] : coordinates
    ) as Polygon[]
    return polygons.map((polygon) => ({
      name: feature.name,
      kind: feature.kind,
      polygon,
      bbox: turf.bbox(turf.polygon(polygon)),
    }))
  })

const only = process.argv[2]
/** These files are large. */
const bordersFor = (categories: Location['category'][], name: string) =>
  !only || categories.some((c) => c === only) ? loadBorders(name) : []

await mkdir(cacheDir, { recursive: true })
// Borders as the United Nations see them.
const nationBorders = await bordersFor(
  ['country'],
  'ne_10m_admin_0_countries_iso',
)
const regionBorders = await bordersFor(
  ['country', 'region'],
  'ne_10m_admin_1_states_provinces',
)
const [regions, seas, lakes, land, urban, riverLines] = await Promise.all([
  loadAreas('ne_10m_geography_regions_polys'),
  loadAreas('ne_10m_geography_marine_polys'),
  loadAreas(
    'ne_10m_lakes',
    'ne_10m_lakes_europe',
    'ne_10m_lakes_north_america',
  ),
  loadAreas('ne_10m_land', 'ne_10m_minor_islands'),
  loadAreas('ne_10m_urban_areas'),
  load('ne_10m_rivers_lake_centerlines'),
])

const size = (area: Area) => turf.area(turf.polygon(area.polygon))

const asArea = (polygons: Polygon[]): Shape => ({ type: 'area', polygons })

/** The smallest area around the pin, or else the nearest within 60 km. */
function areaAt(pin: Location, areas: Area[]): Polygon {
  const margin = 1
  const near = areas
    .filter(
      ({ bbox: [west = 0, south = 0, east = 0, north = 0] }) =>
        pin.lon > west - margin &&
        pin.lon < east + margin &&
        pin.lat > south - margin &&
        pin.lat < north + margin,
    )
    .map((area) => ({
      area,
      meters: nearestInShape(pin, asArea([area.polygon])).distanceMeters,
    }))
    .sort((a, b) => a.meters - b.meters || size(a.area) - size(b.area))
  const [best] = near
  if (!best || best.meters > 60_000) throw new Error('no outline near the pin')
  return best.area.polygon
}

function named(areas: Area[], name: string): Polygon[] {
  const found = areas.filter((a) => a.name === name).map((a) => a.polygon)
  if (found.length === 0) throw new Error(`nothing is named "${name}"`)
  return found
}

/**
 * Features of OpenStreetMap (ODbL), by relation number, simplified by the
 * server to a number of degrees.
 */
async function loadRelations(ids: number[], threshold: number) {
  const file = new URL(`openstreetmap-${threshold}.json`, cacheDir)
  const cached: Record<string, turf.AllGeoJSON> = JSON.parse(
    await readFile(file, 'utf8').catch(() => '{}'),
  )
  const missing = ids.filter((id) => !cached[id])
  // The server takes at most 50 per request, and one request per second.
  for (let i = 0; i < missing.length; i += 20) {
    const url = new URL('https://nominatim.openstreetmap.org/lookup')
    url.search = new URLSearchParams({
      osm_ids: missing
        .slice(i, i + 20)
        .map((id) => `R${id}`)
        .join(),
      format: 'jsonv2',
      polygon_geojson: '1',
      polygon_threshold: String(threshold),
    }).toString()
    const response = await fetch(url, {
      headers: { 'user-agent': 'outline-lookup-script/1.0' },
    })
    if (!response.ok) throw new Error(`OpenStreetMap: HTTP ${response.status}`)
    for (const { osm_id, geojson } of await response.json()) {
      cached[osm_id] = geojson
    }
    await writeFile(file, JSON.stringify(cached))
    await new Promise((resolve) => setTimeout(resolve, 1500))
  }
  return cached
}

const outlines = {
  ...(await loadRelations(
    Object.values(RULES).flatMap((rule) => ('osm' in rule ? rule.osm : [])),
    0.002,
  )),
  // Cities are small, so their limits need more detail.
  ...(await loadRelations(Object.values(CITY_LIMITS).flat(), 0.0003)),
}
const rivers = await loadRelations(Object.values(RIVERS).flat(), 0.01)

function outlineOf(id: number): Polygon[] {
  const geometry = outlines[id]
  if (geometry?.type === 'Polygon') return [geometry.coordinates as Polygon]
  if (geometry?.type === 'MultiPolygon') {
    return geometry.coordinates as Polygon[]
  }
  throw new Error(`OpenStreetMap relation ${id} has no outline`)
}

function linesOf(id: number): Position[][] {
  const geometry = rivers[id]
  if (geometry?.type === 'LineString') {
    return [geometry.coordinates as Position[]]
  }
  if (geometry?.type === 'MultiLineString') {
    return geometry.coordinates as Position[][]
  }
  throw new Error(`OpenStreetMap relation ${id} has no line`)
}

/** The parts of the polygons that lie inside the mask. */
function clip(polygons: Polygon[], mask: Polygon): Polygon[] {
  return polygons.flatMap((polygon) => {
    const common = turf.intersect(
      turf.featureCollection([turf.polygon(polygon), turf.polygon(mask)]),
    )
    if (!common) return []
    const { type, coordinates } = common.geometry
    return (type === 'Polygon' ? [coordinates] : coordinates) as Polygon[]
  })
}

/**
 * All land that may touch the mask, islands included. Cropped to a box around
 * it, because cutting with the coastline of a whole continent takes seconds.
 */
function landNear(mask: Polygon): Polygon[] {
  const [west = 0, south = 0, east = 0, north = 0] = turf.bbox(
    turf.polygon(mask),
  )
  return land
    .filter(
      ({ bbox: [w = 0, s = 0, e = 0, n = 0] }) =>
        w < east && e > west && s < north && n > south,
    )
    .map(
      (area) =>
        turf.bboxClip(turf.polygon(area.polygon), [
          west - 0.1,
          south - 0.1,
          east + 0.1,
          north + 0.1,
        ]).geometry.coordinates as Polygon,
    )
    .filter((polygon) => polygon.length > 0)
}

/** What is left of the mask without the land. */
function waterIn(mask: Polygon): Polygon[] {
  const water = turf.difference(
    turf.featureCollection(
      [mask, ...landNear(mask)].map((p) => turf.polygon(p)),
    ),
  )
  if (!water) throw new Error('no water inside the outline')
  const { type, coordinates } = water.geometry
  return (type === 'Polygon' ? [coordinates] : coordinates) as Polygon[]
}

const closed = (outline: Position[]): Polygon => [
  [...outline, outline[0] as Position],
]

function applyRule(pin: Location, rule: Rule): Shape {
  if ('radiusKm' in rule) {
    return {
      type: 'line',
      lines: [[[pin.lon, pin.lat]]],
      marginKm: rule.radiusKm,
    }
  }
  if ('along' in rule) {
    const zone = turf.buffer(turf.lineString(rule.along), rule.km)
    if (!zone) throw new Error('no zone around the line')
    return asArea([zone.geometry.coordinates as Polygon])
  }
  if ('osm' in rule) {
    return asArea(rule.osm.flatMap(outlineOf))
  }
  if ('water' in rule) return asArea(waterIn(closed(rule.water)))
  if ('island' in rule) return asArea([areaAt(pin, land)])
  if ('outline' in rule) {
    const mask = closed(rule.outline)
    if (!rule.coast) return asArea([mask])
    const ground = rule.coast === 'all' ? landNear(mask) : [areaAt(pin, land)]
    return asArea(clip(ground, mask))
  }
  const polygons =
    'sea' in rule
      ? [rule.sea].flat().flatMap((name) => named(seas, name))
      : named(regions, rule.region)
  if (!rule.box) return asArea(polygons)
  const box = turf.bboxPolygon(rule.box).geometry.coordinates as Polygon
  return asArea(clip(polygons, box))
}

function river(pin: Location): Shape {
  const name = nameToFind(pin)
  const ids = RIVERS[name]
  if (!ids) throw new Error('needs a relation in RIVERS')
  const lines = [ids].flat().flatMap(linesOf)
  const gap = RIVER_GAPS[name]
  if (gap) lines.push(gap.line)
  if (gap?.naturalEarth) {
    for (const { name, geometry } of riverLines) {
      if (name !== gap.naturalEarth) continue
      const { type, coordinates } = geometry
      lines.push(
        ...((type === 'LineString'
          ? [coordinates]
          : coordinates) as Position[][]),
      )
    }
  }
  return { type: 'line', lines, marginKm: RIVER_MARGIN_KM }
}

const REGION_KINDS: Partial<Record<Location['category'], string>> = {
  mountain: 'Range/mtn',
  desert: 'Desert',
  peninsula: 'Pen/cape',
  delta: 'Delta',
}

/** Without the borders between them. */
function merged(polygons: Polygon[]): Polygon[] {
  if (polygons.length < 2) return polygons
  const union = turf.union(
    turf.featureCollection(polygons.map((p) => turf.polygon(p))),
  )
  if (!union) throw new Error('nothing to merge')
  const { type, coordinates } = union.geometry
  return (type === 'Polygon' ? [coordinates] : coordinates) as Polygon[]
}

/** Some regions are only there as districts that name the same region. */
function within(borders: Bordered[], name: string, country?: string): Shape {
  const wanted = BORDER_NAMES[name] ?? name
  const own = borders.filter(
    (b) => !country || [country, BORDER_NAMES[country]].includes(b.country),
  )
  const found = own.filter((b) => b.names.includes(wanted))
  if (found.length === 0) throw new Error(`no borders for "${wanted}"`)
  return asArea(merged(found.flatMap((b) => b.polygons)))
}

function build(pin: Location): Shape {
  const rule = RULES[pin.id]
  if (rule) return applyRule(pin, rule)
  if (pin.category === 'river') return river(pin)
  if (pin.category === 'country') {
    const { box, parts } = BORDER_CHANGES[pin.name] ?? {}
    const shape = within(nationBorders, pin.name)
    if (shape.type !== 'area') return shape
    const extra = regionBorders
      .filter((b) => b.names.some((name) => parts?.includes(name)))
      .flatMap((b) => b.polygons)
    const polygons = merged([...shape.polygons, ...extra])
    if (!box) return asArea(polygons)
    return asArea(
      clip(polygons, turf.bboxPolygon(box).geometry.coordinates as Polygon),
    )
  }
  if (pin.category === 'region') {
    const [name = '', country] = pin.name.split(', ')
    return within(regionBorders, name, country)
  }
  if (pin.category === 'island') return applyRule(pin, { island: true })
  if (pin.category === 'sea') return applyRule(pin, { sea: pin.name })
  if (pin.category === 'lake') {
    const caspian = seas.filter((s) => s.name === 'Caspian Sea')
    return asArea([areaAt(pin, [...lakes, ...caspian])])
  }
  const limits = CITY_LIMITS[pin.id]
  if (limits) {
    // Some include remote islands.
    return asArea(
      limits
        .flatMap(outlineOf)
        .filter(
          (part) => nearestInShape(pin, asArea([part])).distanceMeters < 40_000,
        ),
    )
  }
  if (pin.category === 'city') {
    const disc = turf.circle([pin.lon, pin.lat], CITY_RADIUS_KM)
    const mask = disc.geometry.coordinates as Polygon
    const [west = 0, south = 0, east = 0, north = 0] = turf.bbox(disc)
    const near = urban.filter(
      ({ bbox: [w = 0, s = 0, e = 0, n = 0] }) =>
        w < east && e > west && s < north && n > south,
    )
    // Neighbouring towns are not part of it.
    return asArea([
      areaAt(
        pin,
        clip(
          near.map((a) => a.polygon),
          mask,
        ).map((polygon) => ({
          name: '',
          kind: '',
          polygon,
          bbox: turf.bbox(turf.polygon(polygon)),
        })),
      ),
    ])
  }
  const kind = REGION_KINDS[pin.category]
  const region = regions
    .filter((r) => r.kind === kind)
    .filter((r) =>
      turf.booleanPointInPolygon([pin.lon, pin.lat], turf.polygon(r.polygon)),
    )
    .sort((a, b) => size(a) - size(b))[0]
  if (region) return asArea([region.polygon])
  const radius = DEFAULT_RADIUS[pin.category]
  if (!radius) throw new Error('needs a rule in shape-rules.ts')
  return applyRule(pin, { radiusKm: radius(pin.widthKm) })
}

/** About 50 kB. Only the longest borders lose detail. */
const MAX_BORDER_POINTS = 3000

/** As much detail as fits. */
function simplifyBorders(shape: Shape): Shape {
  for (let tolerance = 0.001; ; tolerance *= 1.5) {
    const simple = simplify(shape, tolerance)
    if (shapePoints(simple).length <= MAX_BORDER_POINTS) return simple
  }
}

/** Drops detail too small to matter for the size of the shape. */
function simplify(shape: Shape, detail?: number): Shape {
  const rings = shape.type === 'area' ? shape.polygons.flat() : shape.lines
  const [west = 0, south = 0, east = 0, north = 0] = turf.bbox(
    turf.multiPoint(rings.flat()),
  )
  const tolerance =
    detail ?? Math.max(0.0005, 0.0015 * Math.hypot(east - west, north - south))
  const round = (line: Position[]): Position[] =>
    line.map(([lon, lat]) => [Number(lon.toFixed(4)), Number(lat.toFixed(4))])
  if (shape.type === 'line') {
    const lines = shape.lines.map((line) =>
      line.length < 3
        ? round(line)
        : round(
            turf.simplify(turf.lineString(line), { tolerance }).geometry
              .coordinates as Position[],
          ),
    )
    return { ...shape, lines }
  }
  const biggest = Math.max(
    ...shape.polygons.map((p) => turf.area(turf.polygon(p))),
  )
  const polygons = shape.polygons
    .filter((p) => turf.area(turf.polygon(p)) > biggest / 2000)
    .map((polygon) =>
      (
        turf.simplify(turf.polygon(polygon), { tolerance }).geometry
          .coordinates as Polygon
      )
        // Islands in a lake and the like: only the large ones.
        .filter(
          (ring, i) =>
            i === 0 || turf.area(turf.polygon([ring])) > biggest / 500,
        )
        .map(round),
    )
  return asArea(polygons)
}

const known: Record<string, Shape> = only
  ? JSON.parse(await readFile(outputFile, 'utf8'))
  : {}
const shapes: Record<string, Shape> = {}
let failures = 0
for (const place of locations) {
  const kept = known[place.id]
  if (kept && place.category !== only) {
    shapes[place.id] = kept
    continue
  }
  try {
    let rough = build(place)
    if (place.category === 'city' && rough.type === 'area') {
      rough = asArea(await withoutWater(rough.polygons))
    }
    if (
      place.category === 'mountain' &&
      rough.type === 'area' &&
      !RANGES_AS_DRAWN.includes(place.id)
    ) {
      rough = asArea(await mountainsIn(rough.polygons))
    }
    const shape = ['country', 'region'].includes(place.category)
      ? simplifyBorders(rough)
      : simplify(rough)
    const { distanceMeters } = nearestInShape(place, shape)
    if (distanceMeters > 5000) {
      console.warn(
        `${place.id}: the pin is ${Math.round(distanceMeters / 1000)} km outside its shape`,
      )
    }
    shapes[place.id] = shape
  } catch (error) {
    failures++
    console.error(`${place.id}: ${error}`)
  }
}
const unused = Object.keys({
  ...RULES,
  ...CITY_LIMITS,
}).filter((id) => !shapes[id])
if (unused.length > 0) console.error('Rules without a place:', unused)

// One place per line keeps diffs readable.
const lines = Object.entries(shapes).map(
  ([id, shape]) => `${JSON.stringify(id)}:${JSON.stringify(shape)}`,
)
await writeFile(outputFile, `{\n${lines.join(',\n')}\n}\n`)
console.log(`${lines.length} of ${locations.length} shapes written`)
if (failures > 0) process.exitCode = 1

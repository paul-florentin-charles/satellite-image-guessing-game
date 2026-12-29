import geodesic from 'geographiclib-geodesic'
import type { Language } from './language.ts'

export interface Coordinates {
  lat: number
  lon: number
}

const { WGS84 } = geodesic.Geodesic

/** Shortest distance over the WGS84 ellipsoid, the Earth model GPS uses. */
export function distanceMeters(a: Coordinates, b: Coordinates): number {
  return WGS84.Inverse(a.lat, a.lon, b.lat, b.lon).s12 ?? 0
}

/**
 * Points along the shortest path. Longitudes run on past 180 instead of
 * jumping, so the path can be drawn as one line across the antimeridian.
 */
export function shortestPath(
  a: Coordinates,
  b: Coordinates,
  segments = 64,
): Coordinates[] {
  const line = WGS84.InverseLine(a.lat, a.lon, b.lat, b.lon)
  const length = distanceMeters(a, b)
  const path: Coordinates[] = [a]
  let previousLon = a.lon
  for (let i = 1; i <= segments; i++) {
    const point = line.Position((length * i) / segments)
    const lon = point.lon2 ?? previousLon
    previousLon = lon + 360 * Math.round((previousLon - lon) / 360)
    path.push({ lat: point.lat2 ?? a.lat, lon: previousLon })
  }
  return path
}

const RADIAN = Math.PI / 180

/** As on the map (Web Mercator), with both axes in degrees of longitude. */
const project = ({ lat, lon }: Coordinates) => ({
  x: lon,
  y: Math.log(Math.tan(((90 + lat) * RADIAN) / 2)) / RADIAN,
})

type Projected = ReturnType<typeof project>

const unproject = ({ x, y }: Projected): Coordinates => ({
  lat: (Math.atan(Math.exp(y * RADIAN)) * 2) / RADIAN - 90,
  lon: x,
})

const between = (a: Projected, b: Projected, t: number) => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
})

/**
 * A curve through all of the points, without corners when drawn on the map:
 * a centripetal Catmull-Rom spline, which makes no loops between points.
 */
export function smoothPath(
  points: Coordinates[],
  segments = 16,
): Coordinates[] {
  const knots = points
    .filter((p, i) => {
      const before = points[i - 1]
      return !before || p.lat !== before.lat || p.lon !== before.lon
    })
    .map(project)
  const [first, second] = knots
  const last = knots.at(-1)
  const secondLast = knots.at(-2)
  if (!first || !second || !last || !secondLast) return points
  // Beyond both ends, so that the curve reaches them.
  const all = [
    between(second, first, 2),
    ...knots,
    between(secondLast, last, 2),
  ]
  const path = [first]
  for (let i = 1; i < all.length - 2; i++) {
    const [a, b, c, d] = all.slice(i - 1) as [
      Projected,
      Projected,
      Projected,
      Projected,
    ]
    const step = (p: Projected, q: Projected) =>
      Math.sqrt(Math.hypot(q.x - p.x, q.y - p.y))
    const tb = step(a, b)
    const tc = tb + step(b, c)
    const td = tc + step(c, d)
    for (let j = 1; j <= segments; j++) {
      const t = tb + ((tc - tb) * j) / segments
      const ab = between(a, b, t / tb)
      const bc = between(b, c, (t - tb) / (tc - tb))
      const cd = between(c, d, (t - tc) / (td - tc))
      const abc = between(ab, bc, t / tc)
      const bcd = between(bc, cd, (t - tb) / (td - tb))
      path.push(between(abc, bcd, (t - tb) / (tc - tb)))
    }
  }
  return path.map(unproject)
}

/** "1.3 km" from 1 km up, whole metres below. */
export function formatDistance(
  meters: number,
  language: Language = 'en',
): string {
  if (Math.round(meters) < 1000) return `${Math.round(meters)} m`
  const km = (meters / 1000).toLocaleString(language, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })
  return `${km} km`
}

/** The point some metres away, towards another point or a compass bearing. */
export function destination(
  from: Coordinates,
  towards: Coordinates | number,
  meters: number,
): Coordinates {
  const bearing =
    typeof towards === 'number'
      ? towards
      : (WGS84.Inverse(from.lat, from.lon, towards.lat, towards.lon).azi1 ?? 0)
  const { lat2, lon2 } = WGS84.Direct(from.lat, from.lon, bearing, meters)
  return { lat: lat2 ?? from.lat, lon: lon2 ?? from.lon }
}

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

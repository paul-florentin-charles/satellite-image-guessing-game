import geodesic from 'geographiclib-geodesic'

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

/** To the metre from 1 km up, to the centimetre below. */
export function formatDistance(meters: number): string {
  const [value, unit, digits] =
    meters >= 1000 ? [meters / 1000, 'km', 3] : [meters, 'm', 2]
  const number = value.toLocaleString('en', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return `${number} ${unit}`
}

import { type Coordinates, destination, distanceMeters } from './geo.ts'

/** Longitude first, as in GeoJSON. */
export type Position = [lon: number, lat: number]

/** The ground a place covers. */
export type Shape =
  /** Polygons as in GeoJSON: an outline, then any holes. */
  | { type: 'area'; polygons: Position[][][] }
  /** Everything within marginKm of the lines. One lone point makes a disc. */
  | { type: 'line'; lines: Position[][]; marginKm: number }

type Vector = [number, number, number]

const RADIANS = Math.PI / 180

function toVector([lon, lat]: Position): Vector {
  const flat = Math.cos(lat * RADIANS)
  return [
    flat * Math.cos(lon * RADIANS),
    flat * Math.sin(lon * RADIANS),
    Math.sin(lat * RADIANS),
  ]
}

const dot = (a: Vector, b: Vector) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

const cross = (a: Vector, b: Vector): Vector => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]

/** The point of the arc from a to b that is nearest to p, on a sphere. */
function nearestOnArc(p: Vector, a: Vector, b: Vector): Vector {
  const normal = cross(a, b)
  const size = dot(normal, normal)
  if (size > 0) {
    const height = dot(p, normal) / size
    const foot: Vector = [
      p[0] - height * normal[0],
      p[1] - height * normal[1],
      p[2] - height * normal[2],
    ]
    const length = Math.sqrt(dot(foot, foot))
    const between =
      dot(cross(a, foot), normal) >= 0 && dot(cross(foot, b), normal) >= 0
    if (length > 0 && between) {
      return [foot[0] / length, foot[1] / length, foot[2] / length]
    }
  }
  return dot(p, a) > dot(p, b) ? a : b
}

function nearestOnLines(point: Coordinates, lines: Position[][]): Coordinates {
  const p = toVector([point.lon, point.lat])
  let best: Vector | undefined
  for (const line of lines) {
    const vectors = line.map(toVector)
    for (const [i, end] of vectors.entries()) {
      const candidate = nearestOnArc(p, vectors[i - 1] ?? end, end)
      if (!best || dot(p, candidate) > dot(p, best)) best = candidate
    }
  }
  if (!best) throw new Error('A shape needs at least one point')
  return {
    lat: Math.atan2(best[2], Math.hypot(best[0], best[1])) / RADIANS,
    lon: Math.atan2(best[1], best[0]) / RADIANS,
  }
}

/** Counts the edges due east of the point: an odd number means inside. */
function isInside({ lat, lon }: Coordinates, polygon: Position[][]) {
  let inside = false
  for (const ring of polygon) {
    for (const [i, [x, y]] of ring.entries()) {
      const [previousX, previousY] = ring.at(i - 1) as Position
      const crosses = y > lat !== previousY > lat
      if (
        crosses &&
        lon < x + ((lat - y) * (previousX - x)) / (previousY - y)
      ) {
        inside = !inside
      }
    }
  }
  return inside
}

/**
 * The nearest point of a shape, and how far it is. A point inside the shape
 * is its own nearest point, at 0 m.
 */
export function nearestInShape(
  point: Coordinates,
  shape: Shape,
): { nearest: Coordinates; distanceMeters: number } {
  if (shape.type === 'area') {
    if (shape.polygons.some((polygon) => isInside(point, polygon))) {
      return { nearest: point, distanceMeters: 0 }
    }
    const nearest = nearestOnLines(point, shape.polygons.flat())
    return { nearest, distanceMeters: distanceMeters(point, nearest) }
  }
  const middle = nearestOnLines(point, shape.lines)
  const margin = shape.marginKm * 1000
  const distance = distanceMeters(point, middle) - margin
  if (distance <= 0) return { nearest: point, distanceMeters: 0 }
  return {
    nearest: destination(middle, point, margin),
    distanceMeters: distance,
  }
}

/** Every point of the shape's edges or lines, for example to fit it in view. */
export const shapePoints = (shape: Shape): Position[] =>
  (shape.type === 'area' ? shape.polygons.flat() : shape.lines).flat()

/** How far apart its ends are, at least nearly. */
export function shapeLength(shape: Shape): number {
  const points = shapePoints(shape).map(([lon, lat]) => ({ lat, lon }))
  const farthest = (from: Coordinates) => {
    let best = { point: from, meters: 0 }
    for (const point of points) {
      const meters = distanceMeters(from, point)
      if (meters > best.meters) best = { point, meters }
    }
    return best
  }
  const [first] = points
  const length = first ? farthest(farthest(first).point).meters : 0
  return shape.type === 'line' ? length + 2000 * shape.marginKm : length
}

/** The outline of a disc, to draw it. */
export function discOutline(
  [lon, lat]: Position,
  radiusKm: number,
): Position[] {
  const points = 64
  return Array.from({ length: points + 1 }, (_, i) => {
    const edge = destination({ lat, lon }, (360 * i) / points, radiusKm * 1000)
    // Stay on the same side of the antimeridian as the centre.
    return [edge.lon + 360 * Math.round((lon - edge.lon) / 360), edge.lat]
  })
}

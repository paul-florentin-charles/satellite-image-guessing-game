import { expect, test } from 'vitest'
import {
  destination,
  discOutline,
  distanceMeters,
  formatDistance,
  maxScore,
  nearestInShape,
  type Shape,
  scoreGuess,
  shortestPath,
  smoothPath,
} from './index.ts'

test('one degree along the equator matches the WGS84 radius', () => {
  const meters = distanceMeters({ lat: 0, lon: 0 }, { lat: 0, lon: 1 })
  expect(meters).toBeCloseTo((6378137 * Math.PI) / 180, 3)
})

test('pole to pole follows the flattened ellipsoid', () => {
  const meters = distanceMeters({ lat: 90, lon: 0 }, { lat: -90, lon: 0 })
  expect(meters).toBeCloseTo(20003931.459, 2)
})

test('distance and path take the short way across the antimeridian', () => {
  const a = { lat: 0, lon: 179.5 }
  const b = { lat: 0, lon: -179.5 }
  expect(distanceMeters(a, b)).toBeLessThan(112_000)
  expect(shortestPath(a, b).at(-1)?.lon).toBeCloseTo(180.5, 6)
})

test('the path handles identical points', () => {
  const a = { lat: 10, lon: 20 }
  expect(distanceMeters(a, a)).toBe(0)
  expect(shortestPath(a, a).at(-1)?.lon).toBeCloseTo(20, 6)
})

test('a smooth path goes through its points without corners', () => {
  const points = [
    { lat: 60, lon: 0 },
    { lat: 60, lon: 10 },
    { lat: 60, lon: 10 },
    { lat: 65, lon: 10 },
  ]
  const path = smoothPath(points)
  for (const { lat, lon } of points) {
    const nearest = Math.min(
      ...path.map((p) => Math.hypot(p.lat - lat, p.lon - lon)),
    )
    expect(nearest).toBeCloseTo(0, 6)
  }
  const turns = path.slice(2).map((c, i) => {
    const [a, b] = path.slice(i) as [typeof c, typeof c]
    const before = Math.atan2(b.lat - a.lat, b.lon - a.lon)
    return Math.abs(Math.atan2(c.lat - b.lat, c.lon - b.lon) - before)
  })
  // Of a corner of 90 degrees.
  expect(Math.max(...turns)).toBeLessThan(Math.PI / 9)
  expect(smoothPath(points.slice(0, 1))).toHaveLength(1)
})

test('formats tenths of a km from 1 km up and metres below', () => {
  expect(formatDistance(1805342.4)).toBe('1,805.3 km')
  expect(formatDistance(1300)).toBe('1.3 km')
  expect(formatDistance(999.7)).toBe('1.0 km')
  expect(formatDistance(532.178)).toBe('532 m')
})

test('scores accuracy and speed together', () => {
  expect(scoreGuess(0, 5).score).toBe(maxScore())
  expect(scoreGuess(0, 35)).toMatchObject({
    accuracyPoints: 133,
    timeBonus: 17,
  })
  expect(scoreGuess(0, 60).timeBonus).toBe(0)
})

test('without a timer, accuracy gives all the points', () => {
  expect(scoreGuess(0)).toEqual({
    accuracyPoints: maxScore(),
    timeBonus: 0,
    score: maxScore(),
  })
})

test('accuracy drops quickly over long distances', () => {
  expect(scoreGuess(100_000, 60).accuracyPoints).toBe(107)
  expect(scoreGuess(1_000_000, 60).accuracyPoints).toBe(35)
  expect(scoreGuess(5_000_000, 60).accuracyPoints).toBe(2)
})

test('a fast wild guess loses to a slow accurate one', () => {
  const wild = scoreGuess(8_000_000, 1)
  const accurate = scoreGuess(100_000, 300)
  expect(wild.score).toBeLessThan(accurate.score)
  expect(wild.timeBonus).toBeLessThan(3)
})

/** From 0 to 10 degrees both ways, with a hole from 4 to 6. */
const square: Shape = {
  type: 'area',
  polygons: [
    [
      [
        [0, 0],
        [10, 0],
        [10, 10],
        [0, 10],
        [0, 0],
      ],
      [
        [4, 4],
        [6, 4],
        [6, 6],
        [4, 6],
        [4, 4],
      ],
    ],
  ],
}

test('anywhere inside a shape is at distance 0, but not in its holes', () => {
  const inside = { lat: 2, lon: 3 }
  expect(nearestInShape(inside, square)).toEqual({
    nearest: inside,
    distanceMeters: 0,
  })
  const hole = nearestInShape({ lat: 5, lon: 4.5 }, square)
  expect(hole.nearest.lon).toBeCloseTo(4, 3)
  expect(hole.distanceMeters).toBeGreaterThan(55_000)
})

test('outside a shape, the distance is to its nearest edge', () => {
  const { nearest, distanceMeters: meters } = nearestInShape(
    { lat: 5, lon: 12 },
    square,
  )
  expect(nearest.lon).toBeCloseTo(10, 6)
  expect(nearest.lat).toBeCloseTo(5, 1)
  expect(meters).toBeCloseTo(distanceMeters({ lat: 5, lon: 12 }, nearest), 6)
})

test('a line counts up to its margin, also across the antimeridian', () => {
  const line: Shape = {
    type: 'line',
    lines: [
      [
        [179, 0],
        [-179, 0],
      ],
    ],
    marginKm: 50,
  }
  expect(nearestInShape({ lat: 0.4, lon: 180 }, line).distanceMeters).toBe(0)
  const north = nearestInShape({ lat: 1, lon: 180 }, line)
  expect(north.distanceMeters).toBeCloseTo(110_574 - 50_000, -1)
  expect(north.nearest.lat).toBeCloseTo(0.452, 2)
})

test('a disc has the right radius and stays in one piece', () => {
  const outline = discOutline([179.9, 10], 100)
  for (const [lon, lat] of outline) {
    expect(distanceMeters({ lat: 10, lon: 179.9 }, { lat, lon })).toBeCloseTo(
      100_000,
      3,
    )
    expect(Math.abs(lon - 179.9)).toBeLessThan(2)
  }
  const east = destination({ lat: 0, lon: 0 }, 90, 111_319.49)
  expect(east.lon).toBeCloseTo(1, 5)
})

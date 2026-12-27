import { expect, test } from 'vitest'
import {
  distanceMeters,
  formatDistance,
  MAX_ROUND_SCORE,
  scoreGuess,
  shortestPath,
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

test('formats tenths of a km from 1 km up and metres below', () => {
  expect(formatDistance(1805342.4)).toBe('1,805.3 km')
  expect(formatDistance(1300)).toBe('1.3 km')
  expect(formatDistance(999.7)).toBe('1.0 km')
  expect(formatDistance(532.178)).toBe('532 m')
})

test('scores accuracy and speed together', () => {
  expect(scoreGuess(0, 5).score).toBe(MAX_ROUND_SCORE)
  expect(scoreGuess(0, 35)).toMatchObject({
    accuracyPoints: 4000,
    timeBonus: 500,
  })
  expect(scoreGuess(0, 60).timeBonus).toBe(0)
})

test('without a timer, accuracy gives all the points', () => {
  expect(scoreGuess(0)).toEqual({
    accuracyPoints: MAX_ROUND_SCORE,
    timeBonus: 0,
    score: MAX_ROUND_SCORE,
  })
})

test('accuracy drops quickly over long distances', () => {
  expect(scoreGuess(100_000, 60).accuracyPoints).toBe(3742)
  expect(scoreGuess(1_000_000, 60).accuracyPoints).toBe(2054)
  expect(scoreGuess(5_000_000, 60).accuracyPoints).toBe(143)
})

test('a fast wild guess loses to a slow accurate one', () => {
  const wild = scoreGuess(8_000_000, 1)
  const accurate = scoreGuess(100_000, 300)
  expect(wild.score).toBeLessThan(accurate.score)
  expect(wild.timeBonus).toBeLessThan(50)
})

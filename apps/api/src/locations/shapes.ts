import { readFileSync } from 'node:fs'
import type { Shape } from '@game/core'

/**
 * The ground each place covers, by id. Written by: npm run shapes
 *
 * Never send one before the guess.
 */
export const shapes: Record<string, Shape | undefined> = JSON.parse(
  readFileSync(new URL('./shapes.json', import.meta.url), 'utf8'),
)

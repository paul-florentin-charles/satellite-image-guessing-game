import { cities } from './cities.ts'
import { deltas } from './deltas.ts'
import { islands } from './islands.ts'
import { lakes } from './lakes.ts'
import type { Location } from './location.ts'
import { mountains } from './mountains.ts'
import { others } from './others.ts'
import { peaks } from './peaks.ts'
import { volcanoes } from './volcanoes.ts'

export type { Location } from './location.ts'

export const locations: Location[] = [
  ...cities,
  ...lakes,
  ...mountains,
  ...peaks,
  ...volcanoes,
  ...islands,
  ...deltas,
  ...others,
]

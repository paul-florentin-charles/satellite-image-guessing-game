import { cities } from './cities.ts'
import { lakes } from './lakes.ts'
import type { Location } from './location.ts'
import { mountains } from './mountains.ts'
import { others } from './others.ts'
import { volcanoes } from './volcanoes.ts'

export type { Location } from './location.ts'

export const locations: Location[] = [
  ...cities,
  ...lakes,
  ...mountains,
  ...volcanoes,
  ...others,
]

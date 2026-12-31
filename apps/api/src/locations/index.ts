import { ancientCities } from './ancient-cities.ts'
import { battles } from './battles.ts'
import { cities } from './cities.ts'
import { deltas } from './deltas.ts'
import { deserts } from './deserts.ts'
import { disasters } from './disasters.ts'
import { forests } from './forests.ts'
import { islands } from './islands.ts'
import { lakes } from './lakes.ts'
import { landmarks } from './landmarks.ts'
import type { Location } from './location.ts'
import { monuments } from './monuments.ts'
import { mountains } from './mountains.ts'
import { nations } from './nations.ts'
import { peaks } from './peaks.ts'
import { peninsulas } from './peninsulas.ts'
import { plains } from './plains.ts'
import { plateaus } from './plateaus.ts'
import { regions } from './regions.ts'
import { rivers } from './rivers.ts'
import { seas } from './seas.ts'
import { volcanoes } from './volcanoes.ts'

export {
  type Location,
  nameToFind,
  prompt,
  withoutCountry,
} from './location.ts'

export const locations: Location[] = [
  ...nations,
  ...regions,
  ...cities,
  ...lakes,
  ...seas,
  ...rivers,
  ...mountains,
  ...peaks,
  ...volcanoes,
  ...plateaus,
  ...plains,
  ...islands,
  ...deltas,
  ...monuments,
  ...ancientCities,
  ...battles,
  ...disasters,
  ...landmarks,
  ...peninsulas,
  ...deserts,
  ...forests,
]

const byId = new Map(locations.map((l) => [l.id, l]))

export const findLocation = (id: string): Location | undefined => byId.get(id)

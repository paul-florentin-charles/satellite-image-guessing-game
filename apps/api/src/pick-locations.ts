import { randomInt } from 'node:crypto'
import {
  CHALLENGE_LEVELS,
  type ChallengeOptions,
  categoriesOf,
  DIFFICULTIES,
  type Difficulty,
  type GameMode,
  type GameOptions,
  ROUNDS_PER_GAME,
  ROUNDS_PER_VERSUS,
  type VersusOptions,
} from '@game/core'
import { type Location, locations, nameToFind } from './locations/index.ts'

export interface PickRequest extends GameOptions {
  /** Ids of places the player already knows, the latest last. */
  seen?: string[]
}

function pickRandom(pool: Location[], count: number): Location[] {
  let rest = [...pool]
  const picked: Location[] = []
  while (picked.length < count && rest.length > 0) {
    const place = rest[randomInt(rest.length)] as Location
    picked.push(place)
    // Also drops other parts of the same river or forest.
    rest = rest.filter((l) => nameToFind(l) !== nameToFind(place))
  }
  return picked
}

const HARDEST: Difficulty[] = ['very-hard', 'extreme']

/**
 * The places of a level. In a small category, each of the two hardest levels
 * may have too few for a game: they then share theirs.
 */
export function placesOfLevel(
  places: Location[],
  mode: GameMode,
  difficulty: Difficulty,
): Location[] {
  const own = places.filter((l) => l.difficulty[mode] === difficulty)
  const isEnough = new Set(own.map(nameToFind)).size >= ROUNDS_PER_GAME
  return isEnough || !HARDEST.includes(difficulty)
    ? own
    : places.filter((l) => HARDEST.includes(l.difficulty[mode]))
}

/**
 * Different random places for one game. New places come first; once the
 * player has seen them all, the ones seen longest ago come back.
 */
function pickFrom(
  matching: Location[],
  seen: string[],
  count = ROUNDS_PER_GAME,
): Location[] {
  const seenAt = new Map(seen.map((id, index) => [id, index]))
  const picked = pickRandom(
    matching.filter((l) => !seenAt.has(l.id)),
    count,
  )
  const missing = count - picked.length
  if (missing === 0) return picked

  const names = new Set(picked.map(nameToFind))
  const oldestFirst = matching
    .filter((l) => seenAt.has(l.id) && !names.has(nameToFind(l)))
    .sort((a, b) => (seenAt.get(a.id) ?? 0) - (seenAt.get(b.id) ?? 0))
  // Half of them rather than just enough, so that games do not come back in
  // the same order.
  const half = Math.ceil(oldestFirst.length / 2)
  return [
    ...picked,
    ...pickRandom(oldestFirst.slice(0, Math.max(half, missing)), missing),
  ]
}

/** Different random places for one game. */
export function pickLocations({
  mode = 'guess',
  category,
  difficulty,
  seen = [],
}: PickRequest): Location[] {
  const categories = category && categoriesOf(category)
  const matching = locations.filter(
    (l) => !categories || categories.includes(l.category),
  )
  return pickFrom(
    difficulty ? placesOfLevel(matching, mode, difficulty) : matching,
    seen,
  )
}

/** The places of each game of a challenge, none of them twice. */
export function pickChallenge(
  { mode = 'guess', category }: ChallengeOptions,
  seen: string[] = [],
): Location[][] {
  const categories = categoriesOf(category)
  const names = new Set<string>()
  return CHALLENGE_LEVELS.map(({ difficulty }) => {
    const picked = pickFrom(
      locations.filter(
        (l) =>
          categories.includes(l.category) &&
          l.difficulty[mode] === difficulty &&
          !names.has(nameToFind(l)),
      ),
      seen,
    )
    for (const place of picked) names.add(nameToFind(place))
    return picked
  })
}

/** Each of any level, whichever has the most places. Never one twice. */
export function pickVersus(
  { mode, category }: VersusOptions,
  /** By either player. */
  seen: string[] = [],
): Location[] {
  const categories = categoriesOf(category)
  const matching = locations.filter((l) => categories.includes(l.category))
  const picked: Location[] = []
  while (picked.length < ROUNDS_PER_VERSUS) {
    const level = DIFFICULTIES[randomInt(DIFFICULTIES.length)]
    const names = new Set(picked.map(nameToFind))
    picked.push(
      ...pickFrom(
        matching.filter(
          (l) => l.difficulty[mode] === level && !names.has(nameToFind(l)),
        ),
        seen,
        1,
      ),
    )
  }
  return picked
}

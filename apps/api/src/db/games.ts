import type {
  Coordinates,
  Difficulty,
  GameMode,
  RoundScore,
  Topic,
} from '@game/core'
import {
  and,
  asc,
  desc,
  eq,
  inArray,
  isNotNull,
  isNull,
  max,
  sql,
} from 'drizzle-orm'
import { newImageKey } from '../lock-image.ts'
import type { Database } from './database.ts'
import { game, round } from './schema.ts'

export type Round = typeof round.$inferSelect
export type Game = typeof game.$inferSelect & { rounds: Round[] }

interface NewGame {
  playerId: string
  mode: GameMode
  category?: Topic | undefined
  difficulty?: Difficulty | undefined
  timed: boolean
  mapOnly: boolean
  scoring: string
  startedAt: Date
  placeIds: string[]
}

export async function createGame(
  db: Database,
  { placeIds, ...values }: NewGame,
): Promise<string> {
  return db.transaction(async (tx) => {
    const [created] = await tx
      .insert(game)
      .values(values)
      .returning({ id: game.id })
    if (!created) throw new Error('The game was not saved')
    await tx.insert(round).values(
      placeIds.map((placeId, number) => ({
        gameId: created.id,
        number,
        placeId,
        imageKey: newImageKey(),
      })),
    )
    return created.id
  })
}

const UUID = /^[\da-f]{8}(-[\da-f]{4}){3}-[\da-f]{12}$/i

const withRounds = async (
  db: Database,
  games: (typeof game.$inferSelect)[],
) => {
  if (games.length === 0) return []
  const rounds = await db
    .select()
    .from(round)
    .where(
      inArray(
        round.gameId,
        games.map((g) => g.id),
      ),
    )
    .orderBy(asc(round.number))
  const byGame = new Map(games.map((g) => [g.id, [] as Round[]]))
  for (const r of rounds) byGame.get(r.gameId)?.push(r)
  return games.map((g) => ({ ...g, rounds: byGame.get(g.id) ?? [] }))
}

export async function findGame(
  db: Database,
  id: string,
): Promise<Game | undefined> {
  // Postgres refuses to compare anything else with a uuid.
  if (!UUID.test(id)) return undefined
  const games = await db.select().from(game).where(eq(game.id, id))
  return (await withRounds(db, games))[0]
}

const isRound = (gameId: string, number: number) =>
  and(eq(round.gameId, gameId), eq(round.number, number))

/** Does nothing if the round has already started. */
export async function startRound(
  db: Database,
  gameId: string,
  number: number,
  shownAt: Date,
) {
  await db
    .update(round)
    .set({ shownAt })
    .where(and(isRound(gameId, number), isNull(round.shownAt)))
}

interface Guess extends RoundScore {
  guess: Coordinates | undefined
  distanceMeters: number | null
  guessedAt: Date
}

/** Returns false if the round already has a guess, which then stays. */
export async function saveGuess(
  db: Database,
  { id, rounds }: Game,
  number: number,
  { guess, ...values }: Guess,
): Promise<boolean> {
  return db.transaction(async (tx) => {
    const saved = await tx
      .update(round)
      .set({
        ...values,
        guessLat: guess?.lat ?? null,
        guessLon: guess?.lon ?? null,
      })
      .where(and(isRound(id, number), isNull(round.guessedAt)))
      .returning({ number: round.number })
    if (saved.length === 0) return false
    if (number === rounds.length - 1) {
      const total = tx
        .select({ total: sql`sum(${round.score})` })
        .from(round)
        .where(eq(round.gameId, id))
      await tx
        .update(game)
        .set({ finishedAt: values.guessedAt, score: sql`(${total})` })
        .where(eq(game.id, id))
    }
    return true
  })
}

/**
 * Places whose answer the player has been shown in this mode, the latest
 * last. Knowing a place from its image says nothing about finding it by name.
 */
export async function seenPlaces(
  db: Database,
  playerId: string,
  mode: GameMode,
): Promise<string[]> {
  const rows = await db
    .select({ placeId: round.placeId })
    .from(round)
    .innerJoin(game, eq(game.id, round.gameId))
    .where(
      and(
        eq(game.playerId, playerId),
        eq(game.mode, mode),
        isNotNull(round.guessedAt),
      ),
    )
    .groupBy(round.placeId)
    .orderBy(asc(max(round.guessedAt)))
  return rows.map((r) => r.placeId)
}

/** When a guest signs in, their games follow them. */
export async function moveGames(db: Database, from: string, to: string) {
  await db.update(game).set({ playerId: to }).where(eq(game.playerId, from))
}

/** Rounds go with them. */
export async function deleteGames(db: Database, playerId: string) {
  await db.delete(game).where(eq(game.playerId, playerId))
}

const isFinishedBy = (playerId: string) =>
  and(eq(game.playerId, playerId), isNotNull(game.finishedAt))

/** Finished games, the latest first. */
export async function finishedGames(
  db: Database,
  playerId: string,
  limit: number,
): Promise<Game[]> {
  const games = await db
    .select()
    .from(game)
    .where(isFinishedBy(playerId))
    .orderBy(desc(game.startedAt))
    .limit(limit)
  return withRounds(db, games)
}

type RoundForStatistics = [
  placeId: string,
  distanceMeters: number | null,
  seconds: number,
]

/**
 * All finished games, the first finished first. There can be thousands, so
 * only with what statistics need, and the rounds of a game in one row: that
 * takes a third less time than a row for each.
 */
export async function gamesForStatistics(db: Database, playerId: string) {
  const rows = await db
    .select({
      game,
      rounds: sql<RoundForStatistics[]>`json_agg(json_build_array(
        ${round.placeId},
        ${round.distanceMeters},
        coalesce(extract(epoch from ${round.guessedAt} - ${round.shownAt}), 0)
      ) order by ${round.number})`,
    })
    .from(game)
    .innerJoin(round, eq(round.gameId, game.id))
    .where(isFinishedBy(playerId))
    .groupBy(game.id)
    .orderBy(asc(game.finishedAt))
  return rows.map(({ game, rounds }) => ({
    ...game,
    rounds: rounds.map(([placeId, distanceMeters, seconds]) => ({
      placeId,
      distanceMeters,
      seconds,
    })),
  }))
}

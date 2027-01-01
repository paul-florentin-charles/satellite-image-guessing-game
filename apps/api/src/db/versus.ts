import {
  type CategoryGroup,
  type GameMode,
  SCORING_VERSIONS,
  type VersusEnd,
} from '@game/core'
import { and, asc, eq, gte, inArray, lte, or, sql } from 'drizzle-orm'
import type { Database } from './database.ts'
import { insertGame, type NewGame } from './games.ts'
import { publicAvatar } from './players.ts'
import { game, round, user } from './schema.ts'

/** Undefined for players who did not agree to be shown. */
const shownName = sql<
  string | null
>`case when ${user.listed} then coalesce(${user.nickname}, ${user.name}) end`

export async function findShown(db: Database, playerId: string) {
  const [found] = await db
    .select({ name: shownName, avatar: publicAvatar })
    .from(user)
    .where(eq(user.id, playerId))
  return found?.name ? { name: found.name, avatar: found.avatar } : undefined
}

/** The same places for both. Returns the ids of their games, in order. */
export async function createVersusGames(
  db: Database,
  [first, second]: [string, string],
  values: Omit<NewGame, 'playerId'>,
): Promise<[string, string]> {
  return db.transaction(async (tx) => {
    const versusId = crypto.randomUUID()
    return [
      await insertGame(tx, { ...values, versusId, playerId: first }),
      await insertGame(tx, { ...values, versusId, playerId: second }),
    ]
  })
}

/** All points of a game so far. */
export async function gameTotal(db: Database, gameId: string) {
  const [found] = await db
    .select({ total: sql<number>`coalesce(sum(${round.score}), 0)::int` })
    .from(round)
    .where(eq(round.gameId, gameId))
  return found?.total ?? 0
}

/** Each keeps the result, whatever happens to the opponent's game. */
export async function finishVersusGames(
  db: Database,
  ends: { gameId: string; end: VersusEnd }[],
  finishedAt: Date,
) {
  await db.transaction(async (tx) => {
    for (const { gameId, end } of ends) {
      const total = tx
        .select({ total: sql`coalesce(sum(${round.score}), 0)` })
        .from(round)
        .where(eq(round.gameId, gameId))
      await tx
        .update(game)
        .set({
          finishedAt,
          score: sql`(${total})`,
          outcome: end.outcome,
          opponentScore: end.opponentScore,
        })
        .where(eq(game.id, gameId))
    }
  })
}

/** What the opponent did in a round. */
export async function opponentRound(
  db: Database,
  { id, versusId }: Pick<typeof game.$inferSelect, 'id' | 'versusId'>,
  number: number,
) {
  if (!versusId) return undefined
  const rounds = await db
    .select({
      gameId: round.gameId,
      number: round.number,
      lat: round.guessLat,
      lon: round.guessLon,
      score: round.score,
    })
    .from(round)
    .innerJoin(game, eq(game.id, round.gameId))
    .where(and(eq(game.versusId, versusId), lte(round.number, number)))
  const theirs = rounds.filter((r) => r.gameId !== id)
  const { lat, lon, score } = theirs.find((r) => r.number === number) ?? {}
  return {
    ...(typeof lat === 'number' && typeof lon === 'number'
      ? { guess: { lat, lon } }
      : {}),
    score: score ?? 0,
    total: theirs.reduce((sum, r) => sum + (r.score ?? 0), 0),
  }
}

/** By game id, for those who can still be shown. */
export async function opponentNames(
  db: Database,
  playerId: string,
  versusIds: string[],
) {
  if (versusIds.length === 0) return new Map<string, string>()
  const rows = await db
    .select({
      versusId: game.versusId,
      playerId: game.playerId,
      name: shownName,
    })
    .from(game)
    .innerJoin(user, eq(user.id, game.playerId))
    .where(inArray(game.versusId, versusIds))
  return new Map(
    rows.flatMap(({ versusId, name, ...row }) =>
      versusId && name && row.playerId !== playerId
        ? [[versusId, name] as const]
        : [],
    ),
  )
}

interface Request {
  mode: GameMode
  category: CategoryGroup
  /** Leave out for all time. */
  since?: Date | undefined
  /** Always included, whatever their rank. */
  playerId?: string | undefined
  length: number
}

/**
 * By games won, for players who agreed to be listed. Of equals, whoever needed
 * fewer games ranks higher, then whoever got there first.
 */
export async function mostWins(
  db: Database,
  { mode, category, since, playerId, length }: Request,
) {
  const wins = sql<number>`count(*) filter (where ${game.outcome} = 'won')::int`
  const games = sql<number>`count(*)::int`
  const lastWin = sql`max(${game.finishedAt}) filter (where ${game.outcome} = 'won')`
  const ranked = db
    .select({
      playerId: game.playerId,
      shownName: sql<string>`coalesce(${user.nickname}, ${user.name})`.as(
        'shown_name',
      ),
      avatar: publicAvatar.as('shown_avatar'),
      wins: wins.as('wins'),
      games: games.as('games'),
      rank: sql<number>`row_number() over (order by ${wins} desc, ${games}, ${lastWin})::int`.as(
        'rank',
      ),
    })
    .from(game)
    .innerJoin(user, eq(user.id, game.playerId))
    .where(
      and(
        eq(user.listed, true),
        eq(game.mode, mode),
        eq(game.category, category),
        eq(game.scoring, SCORING_VERSIONS.mixed),
        inArray(game.outcome, ['won', 'lost', 'drawn']),
        since && gte(game.finishedAt, since),
      ),
    )
    .groupBy(game.playerId, user.id)
    .having(sql`${wins} > 0`)
    .as('ranked')
  return db
    .select()
    .from(ranked)
    .where(
      or(
        lte(ranked.rank, length),
        playerId ? eq(ranked.playerId, playerId) : undefined,
      ),
    )
    .orderBy(asc(ranked.rank))
}

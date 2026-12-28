import { type Difficulty, type GameMode, SCORING_VERSIONS } from '@game/core'
import {
  and,
  asc,
  desc,
  eq,
  gte,
  isNotNull,
  isNull,
  lte,
  or,
  sql,
} from 'drizzle-orm'
import type { Database } from './database.ts'
import { game, user } from './schema.ts'

interface Request {
  mode: GameMode
  difficulty: Difficulty
  /** Leave out for all time. */
  since?: Date | undefined
  /** Always included, whatever their rank. */
  playerId?: string | undefined
  length: number
}

/**
 * The best game of each player who agreed to be listed, among those with a
 * timer and all categories mixed. Of equal scores, the first one made ranks
 * higher.
 */
export async function bestGames(
  db: Database,
  { mode, difficulty, since, playerId, length }: Request,
) {
  const best = db
    .selectDistinctOn([game.playerId], {
      playerId: game.playerId,
      // Not "name" for both: they come from the same table.
      shownName: sql<string>`coalesce(${user.nickname}, ${user.name})`.as(
        'shown_name',
      ),
      score: game.score,
      finishedAt: game.finishedAt,
    })
    .from(game)
    .innerJoin(user, eq(user.id, game.playerId))
    .where(
      and(
        eq(user.listed, true),
        eq(game.mode, mode),
        eq(game.timed, true),
        // The same for everyone: easy places would give the best scores.
        eq(game.difficulty, difficulty),
        isNull(game.category),
        eq(game.scoring, SCORING_VERSIONS.mixed),
        isNotNull(game.finishedAt),
        since && gte(game.finishedAt, since),
      ),
    )
    .orderBy(asc(game.playerId), desc(game.score), asc(game.finishedAt))
    .as('best')
  const ranked = db
    .select({
      playerId: best.playerId,
      shownName: best.shownName,
      score: best.score,
      finishedAt: best.finishedAt,
      rank: sql<number>`row_number() over (order by ${best.score} desc, ${best.finishedAt})::int`.as(
        'rank',
      ),
    })
    .from(best)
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

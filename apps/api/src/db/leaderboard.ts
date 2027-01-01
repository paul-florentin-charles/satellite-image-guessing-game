import { type CategoryGroup, type GameMode, SCORING_VERSIONS } from '@game/core'
import {
  and,
  asc,
  desc,
  eq,
  gte,
  isNotNull,
  isNull,
  lte,
  ne,
  notExists,
  or,
  sql,
} from 'drizzle-orm'
import type { Database } from './database.ts'
import { publicAvatar } from './players.ts'
import { challenge, game, user } from './schema.ts'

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
 * The best finished challenge of each player who agreed to be listed. Of equal
 * scores, the first one made ranks higher.
 */
export async function bestChallenges(
  db: Database,
  { mode, category, since, playerId, length }: Request,
) {
  const best = db
    .selectDistinctOn([challenge.playerId], {
      playerId: challenge.playerId,
      // Not "name" for both: they come from the same table.
      shownName: sql<string>`coalesce(${user.nickname}, ${user.name})`.as(
        'shown_name',
      ),
      avatar: publicAvatar.as('shown_avatar'),
      score: challenge.score,
      finishedAt: challenge.finishedAt,
    })
    .from(challenge)
    .innerJoin(user, eq(user.id, challenge.playerId))
    .where(
      and(
        eq(user.listed, true),
        eq(challenge.mode, mode),
        eq(challenge.category, category),
        // The first ones, for a day, had the same difficulty throughout.
        isNull(challenge.difficulty),
        eq(challenge.scoring, SCORING_VERSIONS.mixed),
        isNotNull(challenge.finishedAt),
        since && gte(challenge.finishedAt, since),
        // Those without time limits cannot be compared. The easy game never
        // has one.
        notExists(
          db
            .select({ id: game.id })
            .from(game)
            .where(
              and(
                eq(game.challengeId, challenge.id),
                ne(game.difficulty, 'easy'),
                eq(game.timed, false),
              ),
            ),
        ),
      ),
    )
    .orderBy(
      asc(challenge.playerId),
      desc(challenge.score),
      asc(challenge.finishedAt),
    )
    .as('best')
  const ranked = db
    .select({
      playerId: best.playerId,
      shownName: best.shownName,
      avatar: best.avatar,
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

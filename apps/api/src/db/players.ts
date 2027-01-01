import { and, eq, sql } from 'drizzle-orm'
import type { Database } from './database.ts'
import { user } from './schema.ts'

const profile = {
  nickname: user.nickname,
  listed: user.listed,
  avatar: user.avatar,
}

export async function findProfile(db: Database, id: string) {
  const [found] = await db.select(profile).from(user).where(eq(user.id, id))
  return found
}

/**
 * What others may see, so only for players who agreed to be listed: a drawing,
 * or the address of a photo. That changes with the photo and says nothing
 * about the player.
 */
export const publicAvatar = sql<
  string | null
>`case when ${user.avatar} like 'data:%' then '/api/photos/' || md5(${user.avatar}) else ${user.avatar} end`

/** By its address. Not once the player is no longer listed. */
export async function findPhoto(db: Database, hash: string) {
  const [found] = await db
    .select({ avatar: user.avatar })
    .from(user)
    .where(and(eq(sql`md5(${user.avatar})`, hash), eq(user.listed, true)))
    .limit(1)
  const [, data] = found?.avatar?.split(';base64,') ?? []
  return data ? Buffer.from(data, 'base64') : undefined
}

interface Changes {
  /** Null to have none. */
  nickname?: string | null | undefined
  listed?: boolean | undefined
  /** Null to have none. */
  avatar?: string | null | undefined
}

/** Leaves alone what is undefined. */
export async function changeProfile(
  db: Database,
  id: string,
  changes: Changes,
) {
  await db
    .update(user)
    .set({ ...changes, updatedAt: new Date() })
    .where(eq(user.id, id))
}

/** Sessions, linked accounts, games and rounds go with it. */
export async function deletePlayer(db: Database, id: string) {
  await db.delete(user).where(eq(user.id, id))
}

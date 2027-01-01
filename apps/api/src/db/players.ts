import { eq } from 'drizzle-orm'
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

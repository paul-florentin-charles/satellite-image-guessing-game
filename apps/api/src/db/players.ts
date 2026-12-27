import { eq } from 'drizzle-orm'
import type { Database } from './database.ts'
import { user } from './schema.ts'

export async function renamePlayer(db: Database, id: string, name: string) {
  await db
    .update(user)
    .set({ name, updatedAt: new Date() })
    .where(eq(user.id, id))
}

/** Sessions, linked accounts, games and rounds go with it. */
export async function deletePlayer(db: Database, id: string) {
  await db.delete(user).where(eq(user.id, id))
}

import { fileURLToPath } from 'node:url'
import { PGlite } from '@electric-sql/pglite'
import { drizzle } from 'drizzle-orm/pglite'
import { migrate } from 'drizzle-orm/pglite/migrator'
import * as schema from './schema.ts'

const migrationsFolder = fileURLToPath(
  new URL('../../migrations', import.meta.url),
)

/**
 * Postgres running inside this process, with its tables up to date. Only one
 * process at a time may open a folder.
 */
export async function openDatabase(
  /** Leave out to keep everything in memory. */
  folder?: string,
) {
  const client = await PGlite.create(folder)
  const db = drizzle({ client, schema, casing: 'snake_case' })
  await migrate(db, { migrationsFolder })
  return { db, close: () => client.close() }
}

export type Database = Awaited<ReturnType<typeof openDatabase>>['db']

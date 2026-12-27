import type { IncomingHttpHeaders } from 'node:http'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth'
import { fromNodeHeaders } from 'better-auth/node'
import { anonymous } from 'better-auth/plugins'
import type { Database } from './db/database.ts'
import * as schema from './db/schema.ts'

const DAY = 24 * 60 * 60

function secret(): string {
  const { BETTER_AUTH_SECRET, NODE_ENV } = process.env
  if (BETTER_AUTH_SECRET) return BETTER_AUTH_SECRET
  if (NODE_ENV === 'production') {
    throw new Error('Set BETTER_AUTH_SECRET: it signs the session cookies')
  }
  return 'only-for-development-8Zq3vN7rXw2LkT5yBd9HsJ4m'
}

/** Knows who is playing. Everyone starts as a guest, without signing up. */
export function createAuth(db: Database) {
  const auth = betterAuth({
    appName: 'Where on Earth is it?',
    secret: secret(),
    baseURL: process.env.PUBLIC_URL ?? 'http://localhost:5173',
    database: drizzleAdapter(db, { provider: 'pg', schema, transaction: true }),
    plugins: [anonymous()],
    // A guest who loses the cookie loses the history, so keep it for long.
    session: { expiresIn: 365 * DAY, updateAge: DAY },
    telemetry: { enabled: false },
  })

  /** The current player, and cookies to send back if any need renewing. */
  async function findPlayer(nodeHeaders: IncomingHttpHeaders) {
    const { response, headers } = await auth.api.getSession({
      headers: fromNodeHeaders(nodeHeaders),
      returnHeaders: true,
    })
    return { playerId: response?.user.id, cookies: headers.getSetCookie() }
  }

  async function findOrCreatePlayer(nodeHeaders: IncomingHttpHeaders) {
    const { playerId, cookies } = await findPlayer(nodeHeaders)
    if (playerId) return { playerId, cookies }
    const guest = await auth.api.signInAnonymous({
      headers: fromNodeHeaders(nodeHeaders),
      returnHeaders: true,
    })
    if (!guest.response) throw new Error('No guest account was created')
    return {
      playerId: guest.response.user.id,
      cookies: guest.headers.getSetCookie(),
    }
  }

  return { findPlayer, findOrCreatePlayer }
}

import type { IncomingHttpHeaders } from 'node:http'
import { drizzleAdapter } from '@better-auth/drizzle-adapter'
import { betterAuth } from 'better-auth'
import { fromNodeHeaders } from 'better-auth/node'
import { anonymous } from 'better-auth/plugins'
import type { Database } from './db/database.ts'
import { moveGames } from './db/games.ts'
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

export interface GoogleKeys {
  clientId: string
  clientSecret: string
}

/** Where players land when signing in did not work. */
const FAILED = '/?sign-in=failed'

/** Google's tokens would only be needed to act in the player's name. */
const withoutTokens = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
}

/** Knows who is playing. Everyone starts as a guest, without signing up. */
export function createAuth(db: Database, google?: GoogleKeys) {
  const baseURL = process.env.PUBLIC_URL || 'http://localhost:5173'
  const auth = betterAuth({
    appName: 'Where on Earth is it?',
    secret: secret(),
    baseURL,
    database: drizzleAdapter(db, { provider: 'pg', schema, transaction: true }),
    plugins: [
      anonymous({
        // The guest is deleted right after this, unless it fails.
        onLinkAccount: ({ anonymousUser, newUser }) =>
          moveGames(db, anonymousUser.user.id, newUser.user.id),
      }),
    ],
    socialProviders: google && {
      google: {
        ...google,
        // Lets people who share a computer pick their own account.
        prompt: 'select_account',
        // We do not show the picture, so do not keep it.
        mapProfileToUser: () => ({ image: undefined }),
      },
    },
    account: { updateAccountOnSignIn: false },
    databaseHooks: {
      account: {
        create: {
          before: async (account) => ({
            data: { ...account, ...withoutTokens },
          }),
        },
      },
    },
    onAPIError: { errorURL: baseURL + FAILED },
    advanced: { ipAddress: { disableIpTracking: true } },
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
    const user = response?.user
    return {
      playerId: user?.id,
      /** Undefined for guests. */
      name: user && !user.isAnonymous ? user.name : undefined,
      cookies: headers.getSetCookie(),
    }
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

  /** The Google page to send the player to, and cookies to recognise them. */
  async function startSignIn(nodeHeaders: IncomingHttpHeaders) {
    const { response, headers } = await auth.api.signInSocial({
      body: { provider: 'google', callbackURL: '/', errorCallbackURL: FAILED },
      headers: fromNodeHeaders(nodeHeaders),
      returnHeaders: true,
    })
    return { url: response.url, cookies: headers.getSetCookie() }
  }

  /** Google sends the player back to this address. */
  const finishSignIn = (path: string, nodeHeaders: IncomingHttpHeaders) =>
    auth.handler(
      new Request(new URL(path, baseURL), {
        headers: fromNodeHeaders(nodeHeaders),
      }),
    )

  /** Returns the cookies that make the browser forget the session. */
  async function signOut(nodeHeaders: IncomingHttpHeaders) {
    const { headers } = await auth.api.signOut({
      headers: fromNodeHeaders(nodeHeaders),
      returnHeaders: true,
    })
    return headers.getSetCookie()
  }

  return { findPlayer, findOrCreatePlayer, startSignIn, finishSignIn, signOut }
}

import type {
  CategoryGroup,
  Difficulty,
  GameMode,
  Outcome,
  Topic,
} from '@game/core'
import { sql } from 'drizzle-orm'
import {
  boolean,
  doublePrecision,
  index,
  integer,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uuid,
} from 'drizzle-orm/pg-core'

const date = () => timestamp({ withTimezone: true })

// The first four tables belong to Better Auth, which decides their columns.

export const user = pgTable(
  'user',
  {
    id: text().primaryKey(),
    name: text().notNull(),
    email: text().notNull().unique(),
    emailVerified: boolean().notNull().default(false),
    image: text(),
    createdAt: date().notNull().defaultNow(),
    updatedAt: date().notNull().defaultNow(),
    /** A guest: someone who plays without having signed up. */
    isAnonymous: boolean().default(false),
    // Ours, so Better Auth does not know them.
    /** Shown instead of the name. */
    nickname: text(),
    /** Whether to appear on the leaderboards. Null until the player answers. */
    listed: boolean(),
    /** One of the drawings, or a small JPEG as a data address. */
    avatar: text(),
  },
  // Photos are found by it.
  (t) => [index('user_photo_index').on(sql`md5(${t.avatar})`)],
)

const userId = () =>
  text()
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' })

export const session = pgTable(
  'session',
  {
    id: text().primaryKey(),
    expiresAt: date().notNull(),
    token: text().notNull().unique(),
    createdAt: date().notNull().defaultNow(),
    updatedAt: date().notNull().defaultNow(),
    ipAddress: text(),
    userAgent: text(),
    userId: userId(),
  },
  (t) => [index().on(t.userId)],
)

export const account = pgTable(
  'account',
  {
    id: text().primaryKey(),
    accountId: text().notNull(),
    providerId: text().notNull(),
    userId: userId(),
    accessToken: text(),
    refreshToken: text(),
    idToken: text(),
    accessTokenExpiresAt: date(),
    refreshTokenExpiresAt: date(),
    scope: text(),
    password: text(),
    createdAt: date().notNull().defaultNow(),
    updatedAt: date().notNull().defaultNow(),
  },
  (t) => [index().on(t.userId)],
)

export const verification = pgTable(
  'verification',
  {
    id: text().primaryKey(),
    identifier: text().notNull(),
    value: text().notNull(),
    expiresAt: date().notNull(),
    createdAt: date().notNull().defaultNow(),
    updatedAt: date().notNull().defaultNow(),
  },
  (t) => [index().on(t.identifier)],
)

/** Its games are created with it. The leaderboards rank these. */
export const challenge = pgTable(
  'challenge',
  {
    id: uuid().primaryKey().defaultRandom(),
    playerId: userId(),
    mode: text().$type<GameMode>().notNull(),
    category: text().$type<CategoryGroup>().notNull(),
    /** Null when each game is harder than the one before, as all are now. */
    difficulty: text().$type<Difficulty>(),
    /** The scoring system it was played with. */
    scoring: text().notNull(),
    startedAt: date().notNull(),
    /** Null until its last game is finished. */
    finishedAt: date(),
    score: integer(),
  },
  (t) => [index().on(t.playerId)],
)

export const game = pgTable(
  'game',
  {
    id: uuid().primaryKey().defaultRandom(),
    playerId: userId(),
    /** Null for a game on its own. */
    challengeId: uuid().references(() => challenge.id, {
      onDelete: 'cascade',
    }),
    /**
     * Null unless it is against another player, whose own game has the same.
     * No reference: either player can delete theirs.
     */
    versusId: uuid(),
    /** Null until both are done. */
    outcome: text().$type<Outcome>(),
    opponentScore: integer(),
    mode: text().$type<GameMode>().notNull(),
    /** Null for a mix. */
    category: text().$type<Topic>(),
    difficulty: text().$type<Difficulty>(),
    timed: boolean().notNull(),
    /** As reported by the browser, so not proof. */
    mapOnly: boolean().notNull(),
    /** The scoring system it was played with. */
    scoring: text().notNull(),
    startedAt: date().notNull(),
    /** Null until the last round is answered. */
    finishedAt: date(),
    score: integer(),
  },
  (t) => [
    index().on(t.playerId, t.startedAt),
    index().on(t.challengeId),
    index().on(t.versusId),
  ],
)

/** All rounds of a game are created with it; the rest is filled in later. */
export const round = pgTable(
  'round',
  {
    gameId: uuid()
      .notNull()
      .references(() => game.id, { onDelete: 'cascade' }),
    /** From 0. */
    number: integer().notNull(),
    placeId: text().notNull(),
    /** Opens the encrypted image. Only for the player once the round starts. */
    imageKey: text(),
    shownAt: date(),
    guessedAt: date(),
    /** Null when time ran out without a guess. */
    guessLat: doublePrecision(),
    guessLon: doublePrecision(),
    distanceMeters: doublePrecision(),
    accuracyPoints: integer(),
    timeBonus: integer(),
    score: integer(),
  },
  (t) => [primaryKey({ columns: [t.gameId, t.number] })],
)

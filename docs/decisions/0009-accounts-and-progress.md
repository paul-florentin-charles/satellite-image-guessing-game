# 9. Accounts, history, scoring systems and achievements

2026-12-27, replaces decision 5. **Steps 1 and 2 are built**, the other steps are proposals.

## Decision

**Play first, sign up later.** A first game silently creates a guest account. Signing up keeps the guest's history. Nobody meets a login screen before playing.

**Store facts, calculate the rest.** For each round, store the place, the guess, the time and the distance. Scores, statistics and achievements are calculated from those facts, so a new scoring system or achievement can also apply to old games.

| Need                   | Choice                                                            | Why                                                                      |
| ---------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------ |
| Database               | Postgres; PGlite (Postgres inside Node) for development and tests | Many hosts offer it with backups, and nothing extra to install locally   |
| Queries and migrations | Drizzle                                                           | Typed, close to SQL, supports both                                       |
| Accounts               | Better Auth, inside our API                                       | Has guests that become accounts, and keeps user data in our own database |

## Data

- `user`, `session`, `account`, `verification`: managed by Better Auth.
- `game`: player, mode (decision 10), category, difficulty, timed, map-only, scoring system and its version, start, end, total score.
- `round`: game, number, place id, shown at, guessed at, guess coordinates (or none), distance, points.
- `user_achievement`: player, achievement id, date. Unique per pair, so none is given twice.

Places seen, statistics and personal bests are queries on `round` and `game`. Add summary tables only if those become slow. Active games move from memory to `game` and `round`, so a restart no longer ends them.

## Code

- `packages/core/src/scoring/`: one pure function per scoring system, each with an id and a version. A game keeps the version it was played with.
- `packages/core/src/achievements/`: a list of `{ id, name, description, isEarned(progress) }`. Pure, so easy to test.
- `apps/api/src/db/`: tables, migrations, and the only code that queries them.
- `apps/api/src/auth.ts`: Better Auth and the current player.
- `apps/api/src/progress/`: runs when a game ends; saves the total and gives new achievements in one transaction.
- `apps/web`: sign-in, profile, history and achievement screens.

The server decides every score and achievement. The browser only displays them.

## How step 1 works

- The guest account is created with the first game, not on the first visit. The session cookie lasts a year and is renewed by playing. Without it, a guest's history cannot be recovered.
- Points are saved with each round, so the history shows what the player saw at the time. `game.scoring` tells which system gave them.
- Place ids are written in the place lists and never change, so a rename keeps the history.
- "Map only" is saved as the browser reports it, so it is not proof.
- PGlite allows one process at a time on its folder, `apps/api/data`. Going online needs a real Postgres and a small change in `db/database.ts`.
- Guests who never come back stay in the database. Clean them up before going online.

## How step 2 works

- Google only, for now. Email and password can come later; that needs a service to send emails.
- Our own routes call Better Auth. Of its routes, only `/api/auth/callback/google` is open to the outside, so options we do not use cannot be reached.
- When a guest signs in, `onLinkAccount` moves their games to the account, also if it already exists from another device. Better Auth then deletes the guest. If moving fails, so does the sign-in, and the guest stays.
- From Google we keep the name, email and account id. Not the picture, nor the tokens, which would only serve to act in the player's name.
- Players can change their name. It is private until there are leaderboards, which need rules for names.
- Deleting the account deletes the player, sessions, games and rounds at once.
- The keys are in `apps/api/.env`, never in git. Without them, everyone is a guest and the button is hidden.

## Steps, each usable on its own

1. Database, guest accounts and saved history.
2. Sign-up and sign-in, merging the guest's history. Profile and account deletion.
3. Achievements and statistics.
4. More scoring systems, then leaderboards.
5. Payments.

## Limits to lift first

- **Leaderboards:** the answers are in the public repo (decision 4), and the next image can be studied before the clock starts (decision 6).
- **Payments:** the 2025 imagery is non-commercial (decision 7).
- **Personal data:** emails and history need a privacy page, data export and account deletion.

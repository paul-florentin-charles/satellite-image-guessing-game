# 9. Accounts, history, scoring systems and achievements

2026-12-27, **proposed, not built**, would replace decision 5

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
- `apps/api/src/auth/`: Better Auth and the current player.
- `apps/api/src/progress/`: runs when a game ends; saves the total and gives new achievements in one transaction.
- `apps/web`: sign-in, profile, history and achievement screens.

The server decides every score and achievement. The browser only displays them.

## Before building

- **Place ids must stop depending on names.** Today a rename changes the id, which would cut that place off from players' history.
- The "map only" choice must be sent to the server. It relies on the browser, so it cannot be fully enforced.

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

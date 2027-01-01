# 9. Accounts, history, scoring systems and achievements

2026-12-27, replaces decision 5. **Steps 1 to 4 are built**, the rest is a proposal.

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

Places seen, statistics and personal bests are queries on `round` and `game`. Add summary tables only if those become slow. Active games move from memory to `game` and `round`, so a restart no longer ends them.

## Code

- `packages/core/src/scoring.ts`: the scoring systems (decision 6), each with a version. A game keeps the version it was played with.
- `packages/core/src/progress.ts`: achievements and statistics, from a list of finished games. Pure, so easy to test.
- `apps/api/src/db/`: tables, migrations, and the only code that queries them.
- `apps/api/src/auth.ts`: Better Auth and the current player.
- `apps/web`: sign-in, profile, history and achievement screens.

The server decides every score and achievement. The browser only displays them.

## How step 1 works

- The guest account is created with the first game, not on the first visit. The session cookie lasts a year and is renewed by playing. Without it, a guest's history cannot be recovered.
- Points are saved with each round, so the history shows what the player saw at the time. `game.scoring` tells which system gave them.
- Place ids are written in the place lists and never change, so a rename keeps the history.
- "Map only" used to be a choice. Since 2026-12-28 it is saved for very hard games, whose map has no satellite view. The browser enforces that, so it is not proof.
- PGlite allows one process at a time on its folder, `apps/api/data`. Going online needs a real Postgres and a small change in `db/database.ts`.
- Guests who never come back stay in the database. Clean them up before going online.

## How step 2 works

- Google only, for now. Email and password can come later; that needs a service to send emails.
- Our own routes call Better Auth. Of its routes, only `/api/auth/callback/google` is open to the outside, so options we do not use cannot be reached.
- When a guest signs in, `onLinkAccount` moves their games to the account, also if it already exists from another device. Better Auth then deletes the guest. If moving fails, so does the sign-in, and the guest stays.
- From Google we keep the name, email and account id. Not the picture, nor the tokens, which would only serve to act in the player's name.
- The profile picture (`user.avatar`) is the first letter of the name, one of twelve drawings made for the game, or a photo. The browser cuts a photo to 192 pixels and draws it again as a JPEG of some 10 KB, which also drops where it was taken; the server accepts nothing else. So it fits in the database, without a place for files. Others see it on the leaderboards and in games against each other, but only of players who agreed to be listed, and the question says so. A photo has an address of its own (`/api/photos/<hash>`), so that the leaderboards stay light; it leads nowhere once the player hides, though a browser may keep the photo for ten minutes. Before the site goes online, there must be a way to report and remove offensive photos, as with nicknames.
- Deleting the account deletes the player, sessions, games and rounds at once.
- Players, guests too, can clear their history and progress: `DELETE /api/history` deletes all their games, so achievements, statistics, leaderboard entries and the memory of places seen go with them. The account and its settings stay.
- The keys are in `apps/api/.env`, never in git. Without them, everyone is a guest and the button is hidden.

## How step 3 works

- Nothing is saved about achievements. `/api/progress` works them out from all finished games each time, with the game that completed each one, which gives its date and what to show after a game. This replaces the planned `user_achievement` table.
- So a new achievement counts past games, and achievements follow a guest who signs in. The price: making one harder, or tying its goal to something that grows, such as the number of categories, takes it away from players who have it. Add another one instead.
- Reading all games of a player takes about half a second for 2,000 of them, measured with PGlite. If that becomes a problem, or when an achievement has to be kept whatever the rules become, save them.
- Statistics are per mode, because distances mean different things in each. The best score is of games in the current scoring only. They are grouped like the menu. A group's averages are calculated from its rounds, not from the averages of its categories: rounds without a guess have no distance.

## How step 4 works

- One leaderboard per group of categories and mode, for this week (from Monday, UTC) and all time: the best finished challenge of each player, in the current scoring only. Until 2026-12-28 they ranked single games with all categories mixed (decision 14).
- Nobody is listed before agreeing to it: `user.listed` is empty until the player answers, and guests cannot. The question names exactly what everyone will see: the nickname, or without one the name from Google.
- Since 2026-12-31, all groups and modes are shown together, with the ten best of each and the player's own.
- `/api/leaderboards` is open to everyone, so it sends names and scores, but no ids.
- It reads all challenges each time. Add an index or a summary when that becomes slow.
- A program can still play well: images can be recognised once shown, and the answers are in the public repo. What cannot be done any more is to look before the clock starts (decision 6).

## Steps, each usable on its own

1. Database, guest accounts and saved history.
2. Sign-up and sign-in, merging the guest's history. Profile and account deletion.
3. Achievements and statistics.
4. Leaderboards.
5. Payments.

## Limits to lift first

- **Leaderboards online:** nicknames need a way to report and remove offensive ones. The repo may become private in the future; until then, the answers are in the public repo (decision 4).
- **Payments:** the 2025 imagery is non-commercial (decision 7).
- **Personal data:** emails and history need a privacy page, data export and account deletion.

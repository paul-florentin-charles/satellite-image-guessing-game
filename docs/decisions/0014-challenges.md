# 14. Challenges for the leaderboards

2026-12-28, accepted, revised the same day: the games get harder, and take a number of points to go on

**Decision:** a challenge is up to five games of five rounds in a row, all of one mode and one whole group of categories: geophysical, administrative or geohistorical. Each game is harder, and with too few points the challenge ends there:

| Game | Level     | Points to go on |
| ---- | --------- | --------------- |
| 1    | Easy      | 800             |
| 2    | Medium    | 700             |
| 3    | Hard      | 600             |
| 4    | Very hard | 500             |
| 5    | Extreme   | none, the last  |

Its score is that of all games played, the failed one included, out of 5,000. The leaderboards rank challenges only, one board per group and mode. Since 2026-12-31, games against others have their own (decision 18).

**Why:** one good game of five rounds is partly luck, a series is much less. A group is wide enough that nobody can pick only the places they know, and narrow enough to compare: a mix of everything decided too much by which categories came up.

**How:**

- `CHALLENGE_LEVELS` in `packages/core/src/game.ts` holds the levels and points.
- `POST /api/challenges` creates all five games at once, without a place twice. The browser plays them one after the other, through the same routes as any other game, so the rules about secrets stay the same. The server refuses to start a game before the ones before it are passed.
- Levels keep their own rules, so the easy game has no timer. Someone could look its places up, which only helps to pass it: the other games have a timer.
- Each game still counts for the history, statistics and achievements, and the multiplier starts over in each.
- The `challenge` table gets its score when a game fails or the last one ends. A challenge that is left never does, and cannot be continued later: its finished games stay in the history.

**Consequences:** the leaderboards started empty again. Challenges from the first hours had one difficulty for all games: they keep it in `challenge.difficulty`, which is empty for all others, and are not ranked. Without a single combo, a perfect game gives 833 points, so 800 asks for very precise answers or good guesses in a row. Every group needs enough places for each level and mode, which a test checks.

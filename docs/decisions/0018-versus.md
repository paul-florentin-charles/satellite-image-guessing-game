# 18. Games against another player

2026-12-31, accepted

**Decision:** two signed-in players who chose the same group of categories and the same mode get the same ten places, at the same time. Each place has a level drawn at random, and every round lasts 30 seconds. The most points win. There is a leaderboard of wins per group and mode.

**Why at the same time:** if each played at their own pace, someone with two accounts could see the answers with one and give them with the other. So a round starts for both at once, and nobody gets the answer before both have guessed or the time is up. It is also more fun.

**How:**

- Each player has a `game` of their own, with the same `versus_id` and places. All else goes through the routes of any game. The result and the opponent's points are saved with both, so clearing a history or deleting an account takes nothing away from the other.
- `apps/api/src/versus.ts` pairs players and keeps them in step, in memory. The server just waits before it answers: for an opponent, for the start of a round, and for the other guess. That needs no WebSocket, and nothing new to install or host.
- A search is answered after 25 seconds at the latest, and the browser asks again, because proxies cut connections that stay silent.
- The next round starts by itself after 12 seconds. When one player is not ready, it starts without them 20 seconds after the other. Whoever is still away at its end loses the game, as does whoever leaves or closes the tab. A game whose opponent never comes counts for nobody.
- The map always has what a medium game has: satellite view, borders, and names with their country. Following the level of each place would tell something about it.
- Points are those of any game, so the same guess is worth the same. Ten rounds have room for longer combos, so there is no round maximum to show.
- The time limit also applies to players who turned time limits off: the other one is waiting. WCAG allows that for real-time events, and the dialog says so.
- Opponents see the name and picture of the leaderboards, and only of players who agreed to be on them.
- Progress and achievements are about playing alone, so they leave these games out. Places seen in them do count as seen when new ones are picked.

**Consequences:**

- All players must be on the same server process, and restarting it ends the games being played, which then count for nobody. Several servers would need the pairing in Postgres or Redis.
- With few players online, searches often find nobody. The page says so after 30 seconds. Playing against a computer, or against a friend with a link, would help.
- Two people can still agree to search at the same moment and let one win. If that happens, limit how often the same two count.
- A program can still play well (decision 9).

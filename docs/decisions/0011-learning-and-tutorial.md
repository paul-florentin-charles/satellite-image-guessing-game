# 11. Lessons and a tutorial, outside the games

2026-12-28, accepted

**Decision:** two ways to learn, which save nothing on the server and give no points.

- **Learn places:** five places of the chosen category and difficulty. For each, a globe flies to the place, next to its image and the summary of its Wikipedia article. Then a quiz asks where each one was, on a map without names, and the missed ones can be learned again. Within 100 km of the place counts as known. The results of a game also lead to a lesson about its five places.
- **How to play:** two guided rounds, one per game mode, always with the same easy places (`TUTORIAL_PLACES` in `packages/core/src/game.ts`).

`POST /api/lessons` and `GET /api/places` send places with their name, position and shape. `/api/places/:placeId/thumbnail` and `/full` send their images, also for the lists of results.

**Why this does not break decision 2:** these routes only take a place id or a choice of options, never a game. A game gives no id before the guess, so they tell nothing about its round. The list of places was never secret as a whole: it is in the repo.

**Consequences:**

- The browser remembers up to 500 learned places, to bring new ones first. Lessons do not count as seen in the games.
- The quiz is measured in the browser: there is nothing to gain by cheating.
- The text comes from Wikipedia while reading, as for the previews. Without it, the lesson still works.
- After each round played alone or in a challenge, a small card tells a little about the place: the same Wikipedia summary, cut to a few lines. It is only asked for once the server has revealed the place, and can be folded. Not against another player, where the next round starts by itself.
- Animations are off for people whose system asks for less motion.

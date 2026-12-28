# 14. Challenges for the leaderboards

2026-12-28, accepted

**Decision:** a challenge is five games of five rounds in a row, all of one mode, one difficulty and one whole group of categories: geophysical, administrative or geohistorical. It is out of 5,000 points. The leaderboards rank finished challenges only, one board per group, mode and difficulty. There are no easy challenges, because easy games have no timer.

**Why:** one good game of five rounds is partly luck, 25 rounds are much less. A group is wide enough that nobody can pick only the places they know, and narrow enough to compare: a mix of everything decided too much by which categories came up.

**How:**

- `POST /api/challenges` creates all five games at once, with 25 different places. The browser plays them one after the other, through the same routes as any other game, so the rules about secrets stay the same.
- Each game still counts for the history, statistics and achievements, and the multiplier starts over in each.
- The `challenge` table gets its score when the last of its games is finished. A challenge left halfway never does, and cannot be continued later: its finished games stay in the history.

**Consequences:** the leaderboards started empty again. Scores of single games from before are still in the history. Every group needs at least 25 places with different names per mode and difficulty.

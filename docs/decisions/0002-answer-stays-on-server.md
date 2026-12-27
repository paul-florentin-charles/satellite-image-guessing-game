# 2. The answer stays on the server until the guess

2026-12-27, accepted

**Decision:** the client gets a random game id and image URLs built from it and the round number. Coordinates are sent only in the reply to the guess, and each round accepts one guess.

**Why:** normal map tile URLs contain the tile position, so browser dev tools would reveal the answer.

**Consequence:** puzzle images are rendered in advance and served by our API. Free zooming and panning of the puzzle would need a new design.

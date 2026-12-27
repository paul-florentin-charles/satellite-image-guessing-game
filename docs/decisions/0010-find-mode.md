# 10. A mode to find named places, scored on their real extent

2026-12-27, accepted

**Decision:** a game has a mode. `guess` shows an image, as before. `find` gives a name, and the player clicks the place on a map without names. A click anywhere on the place is perfect; otherwise the distance is to its closest point. The points formula is the same (decision 6).

`npm run shapes` writes the ground each place covers to `apps/api/src/locations/shapes.json`:

- from [Natural Earth](https://www.naturalearthdata.com) (public domain), where it has the place: lakes, islands, rivers, most mountain ranges and deserts, many deltas and peninsulas
- cities: their built-up area, up to 25 km from the pin
- estimated by hand in `apps/api/scripts/shape-rules.ts`: the rest, as an outline (cut to the real coastline for peninsulas), a line with a margin, or a disc

**Why:** clicking the south of Madagascar instead of its centre is not a mistake. Real outlines are fairer than discs, and Natural Earth is free, also in a paid game.

**Consequences:**

- Estimates can be some km off, and lines of large rivers too, so rivers have a 5 km margin. Any stretch of a river counts, so its name is shown without the "at ..." part.
- `guess` still measures to the centre of the image, because that is the point it asks for.
- The name is sent as the round starts, not before, so nobody can look it up ahead of the clock. The shape is only sent with the result.
- Each mode remembers its own places seen.

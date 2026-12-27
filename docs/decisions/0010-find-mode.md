# 10. A mode to find named places, scored on their real extent

2026-12-27, accepted

**Decision:** a game has a mode. `guess` shows an image, as before. `find` gives a name, and the player clicks the place on a map without names. A click anywhere on the place is perfect; otherwise the distance is to its closest point. The points formula is the same (decision 6).

`npm run shapes` writes the ground each place covers to `apps/api/src/locations/shapes.json`:

- from [Natural Earth](https://www.naturalearthdata.com) (public domain), where it has the place: seas (with the smaller seas inside them), lakes, islands, rivers, most mountain ranges and deserts, many deltas and peninsulas
- cities: their official limits in OpenStreetMap, without the sea; for Sydney and Melbourne, whose official city is only the centre, the built-up area up to 25 km from the pin
- most forests: the outline of the forest or its national park in OpenStreetMap
- estuaries: the water between their shores
- estimated by hand in `apps/api/scripts/shape-rules.ts`: the rest, as an outline (cut to the real coastline for peninsulas and deltas), a zone along a line, or a disc

**Why:** clicking the south of Madagascar instead of its centre is not a mistake. Real outlines are fairer than discs, and Natural Earth is free, also in a paid game.

**Consequences:**

- Estimates can be some km off, and lines of large rivers too, so rivers have a 5 km margin. Any stretch of a river or part of the Amazon rainforest counts, so names are shown without "at ..." or "near ...", and a game never asks for the same one twice.
- OpenStreetMap's licence (ODbL) allows paid use, with the credit already in the menu. It also asks that changed versions of its data stay open, which `shapes.json` does by being in the public repo. If the repo becomes private, publish the outlines from OpenStreetMap separately.
- `guess` still measures to the centre of the image, because that is the point it asks for.
- The name of the first place comes with the game, and each next one with the previous result, so that it shows without waiting. A determined cheater could read it before the clock starts, as with the images (decision 6). The shape is only sent with the result.
- Each mode remembers its own places seen.

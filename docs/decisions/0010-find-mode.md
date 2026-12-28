# 10. A mode to find named places, scored on their real extent

2026-12-27, accepted

**Decision:** a game has a mode. `guess` shows an image, as before. `find` gives a name, and the player clicks the place on a map without names. A click anywhere on the place is perfect; otherwise the distance is to its closest point. The points formula is the same (decision 6).

`npm run shapes` writes the ground each place covers to `apps/api/src/locations/shapes.json`:

- from [Natural Earth](https://www.naturalearthdata.com) (public domain), where it has the place: seas (with the smaller seas inside them), lakes, islands, most deserts, many deltas and peninsulas
- cities: their official limits in OpenStreetMap. `apps/api/scripts/water.ts` cuts out the sea, and the lakes and very wide rivers they border, along the detailed shores of the map tiles: Natural Earth's coast is up to 2 km off, and counts lakes as land. Where the official city is only the centre (Sydney, Melbourne, Perth), reaches far into the wild (Manaus) or is not in OpenStreetMap, the built-up area counts instead, from Natural Earth or traced by hand on the imagery
- rivers: their whole course in OpenStreetMap, joined where the name changes on the way (the Nile with the White and the Blue Nile, the Yangtze with the Jinsha)
- mountain ranges: the rugged ground inside the outline of Natural Earth, which alone is too wide. `apps/api/scripts/relief.ts` finds it in the open elevation data of [Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md). `RANGES_AS_DRAWN` lists the exceptions
- most forests: the outline of the forest or its national park in OpenStreetMap
- estuaries: the water between their shores
- estimated by hand in `apps/api/scripts/shape-rules.ts`: the rest, as an outline (cut to the real coastline for peninsulas and deltas), a zone along a line, or a disc (as for battles and historical landmarks)

**Why:** clicking the south of Madagascar instead of its centre is not a mistake. Real outlines are fairer than discs, and Natural Earth is free, also in a paid game.

**Consequences:**

- Estimates can be some km off. Rivers have a 5 km margin, because the lines are simplified and large rivers are wide. Any stretch of a river or part of the Amazon rainforest counts, so names are shown without "at ..." or "near ...", also in the answer, and a game never asks for the same one twice.
- OpenStreetMap's licence (ODbL) allows paid use, with the credit already in the menu. The elevation data also needs a credit, which is there too. It also asks that changed versions of its data stay open, which `shapes.json` does by being in the public repo. If the repo becomes private, publish the outlines from OpenStreetMap separately.
- `guess` still measures to the centre of the image, because that is the point it asks for.
- Easy and medium games give the name with its countries. When the name in the list has none, as for seas and rivers, they come from `apps/api/src/locations/countries.ts`. All countries the place really covers are named, or the main ones "and others" when there are more than six. Hard and very hard games leave them out. A test checks that no two places then share a name.
- The name comes with the reply that starts the clock, so it cannot be read earlier. The shape is only sent with the result.
- Each mode remembers its own places seen.

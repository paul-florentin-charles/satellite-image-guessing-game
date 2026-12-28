# 15. Scenarios: stories told from place to place

2026-12-29, accepted as a first version

**Decision:** besides Play and Challenge, the player can follow a story. Each stop shows its satellite image and a part of the story, and asks to find the place on a map without names. A guess within 60 km (`FOUND_METERS`) goes on; a miss gives a hint and a second try, then the place is shown. After that comes what happened there, why it is thought to be there and how sure that is, while the route grows on the map. The first miss stays there with its distance, and the places reached tell what happened in them when pointed at.

- A scenario has its places, routes and sources in one file (`odyssey/stops.ts`), and its texts in one file per language. The types and a test make sure that no language lacks anything. Its stops are not places of the game: they need another image, text and tolerance, and must not change the games or their difficulty. Their ids start with that of the scenario.
- `GET /api/scenarios/:id` sends the whole story, with its answers. As with lessons (decision 11), there is nothing to gain by cheating: no points, nothing saved, no link to a game.
- `route` holds points at sea or on roads between two stops, so that ships do not cross land.
- Islands have their outline from OpenStreetMap. All other stops are discs.

**About the Odyssey:** its places are a tradition, not a fact, and each stop says so. Most identifications are ancient (Thucydides, Callimachus, Polybius, Strabo). Bonifacio is modern (Ernle Bradford, _Ulysses Found_). The texts are our own, not quotes from a translation. Each stop links to its sources, which were read before writing about them: the lines of the poem, and who placed it there. They are in English.

**Open:**

- The translations need a native reader.
- Leaving a scenario loses the place in it.

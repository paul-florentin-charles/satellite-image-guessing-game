# 15. Scenarios: stories told from place to place

2026-12-29, accepted as a first version

**Decision:** besides Play and Challenge, the player can follow a story. Each stop shows its satellite image and a part of the story, and asks to find the place on a map without names. A guess within 60 km (`FOUND_METERS`) goes on; a miss gives a hint and a second try, then the place is shown. After that comes what happened there, why it is thought to be there and how sure that is, while the route grows on the map.

- A scenario is one file in `apps/api/src/scenarios`. Its stops are not places of the game: they need another image, text and tolerance, and must not change the games or their difficulty. Their ids start with that of the scenario.
- `GET /api/scenarios/:id` sends the whole story, with its answers. As with lessons (decision 11), there is nothing to gain by cheating: no points, nothing saved, no link to a game.
- `route` holds points at sea or on roads between two stops, so that ships do not cross land.
- Islands have their outline from Natural Earth. All other stops are discs.

**About the Odyssey:** its places are a tradition, not a fact, and each stop says so. Most identifications are ancient (Thucydides, Callimachus, Polybius, Strabo). Bonifacio is modern (Ernle Bradford, _Ulysses Found_). The texts are our own, not quotes from a translation.

**Open:**

- The texts are in English only. The `language` of a scenario tells the player so.
- Leaving a scenario loses the place in it.

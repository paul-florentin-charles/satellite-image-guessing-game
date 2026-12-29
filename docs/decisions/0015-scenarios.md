# 15. Scenarios: stories told from place to place

2026-12-29, accepted as a first version

**Decision:** besides Play and Challenge, the player can follow a story. Each stop shows its satellite image and a part of the story, and asks to find the place on a map without names. A guess close enough goes on (`foundKm`: 50 km for the Odyssey, 80 km for Alexander and Vinland, whose maps show much more; 60 and 120 were too easy, 30 and 50 too strict). It is measured from the edge of the place, and vague places are larger; a miss gives a hint and a second try, then the place is shown. After that comes what happened there, why it is thought to be there and how sure that is, while the route grows on the map. The first miss stays there with its distance, and the places reached tell what happened in them when pointed at.

- A scenario has its places, routes and sources in one file (`odyssey/stops.ts`), and its texts in one file per language. The types and a test make sure that no language lacks anything. Its stops are not places of the game: they need another image, text and tolerance, and must not change the games or their difficulty. Their ids start with that of the scenario.
- `GET /api/scenarios/:id` sends the whole story, with its answers. As with lessons (decision 11), there is nothing to gain by cheating: no points, nothing saved, no link to a game.
- `route` holds points at sea or on roads between two stops, so that ships do not cross land and armies do not cross the sea. Lines that nearly repeat each other look like mistakes. Whoever goes back the same way uses exactly the same points, and the route leaves out two trips that only the text tells: from Aeolus almost to Ithaca and back, and back to Circe before the Sirens. After changing a route, look at it on the map: a coast is easily cut.
- Islands have their outline from OpenStreetMap, a coarse one if they are as large as Newfoundland. All other stops are discs.

**About the Odyssey:** its places are a tradition, not a fact, and each stop says so. Most identifications are ancient (Thucydides, Callimachus, Polybius, Strabo). Bonifacio is modern (Ernle Bradford, _Ulysses Found_). The texts are our own, not quotes from a translation. Each stop links to its sources, which were read before writing about them: the lines of the poem, and who placed it there. The poem and the Wikipedia articles are linked in the player's language where that exists, or else in English, which the page marks. The poem is read on Wikisource, in translations that have all the books; there is none in Catalan. The line numbers are those of the Greek text: the English and Spanish translations show them, the Italian one is a few lines off, and the French one has none.

**Open:**

- The translations need a native reader.
- A scenario that was left goes on at the stop reached, or starts again. The browser remembers it, not the account.

**About Alexander:** he is told after Arrian (_Anabasis_) and Plutarch (_Life of Alexander_), both read for every stop, and each stop says how sure its place is. Where the two disagree, or a story is only a story, the text says so. The chapters are those of the Greek text. The French translations have others, so there the link goes to the whole book. Where a site was never found (Alexandropolis, the altars on the Hyphasis), the image shows a likely stretch and the text says that it is a guess.

**About Vinland:** it follows Erik the Red, Bjarni Herjólfsson and Leif Erikson after the two sagas, both read in full in the translation by Reeves (1890). It is on Wikisource, only in English: there is no translation of the sagas there in the other languages. The sagas contradict each other, and only the Saga of the Greenlanders has Bjarni, so that one leads, and the texts say where the other differs. The only certain place in America is L'Anse aux Meadows. The other four are proposals of historians: two accept a click anywhere on the island, and two have wide discs. The people already living there are part of the story, not a danger along the way.

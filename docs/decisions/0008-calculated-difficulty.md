# 8. Difficulty calculated from fame and size

2026-12-27, accepted, extends decision 4. Revised 2026-12-28: one difficulty per mode, and a fourth level

**Decision:** nobody sets a place's difficulty by hand. `apps/api/src/locations/location.ts` calculates it from:

- fame: daily readers of the English Wikipedia article (median of 60 days) and the number of languages with an article, stored in `fame.json` by `npm run fame`
- size. To guess from an image: the width of the image, as a wide view shows more to recognise. To find a name: the length of the place's shape (decision 10), as a long river is hard to miss

Fame decides most: being ten times as large counts for less than twice the readers, or twice the languages. A place has two difficulties, one per mode.

Each category is then ranked: the easiest 30% are easy, the next 30% medium, the next 20% hard, the next 10% very hard and the last 10% extreme. Limits in daily readers, the same for all categories, correct this:

- from 300, never very hard; from 700, never harder than medium
- below 200, never easy; below 50, at least hard

Countries have no such limits, only the ranking: even the least known have over a thousand daily readers, and all would be easy or medium.

A game has one level, medium unless chosen otherwise:

| Level     | Places               | Country, when finding a name | Satellite view of the map | Borders on the map | Time per round |
| --------- | -------------------- | ---------------------------- | ------------------------- | ------------------ | -------------- |
| Easy      | the best known       | yes                          | yes                       | yes                | no limit       |
| Medium    | well known           | yes                          | yes                       | yes                | 60 s           |
| Hard      | less known           | no                           | yes                       | yes                | 45 s           |
| Very hard | few people know them | no                           | no                        | yes                | 30 s           |
| Extreme   | hardly anyone does   | no                           | no                        | no, until answered | 20 s           |

When a category is too small to have five places in each of the two hardest levels, a game about it takes them from both. That only concerns the historical landmarks.

A mix of all levels was the default until 2026-12-28. It went away when the levels got their own rules.

**Why:** hand-set levels were guesses. Wikipedia is free, open and covers every place, unlike search engine data. Counting languages balances the bias of English readers. With three equal levels, "hard" still held Barcelona and Venice: the two hardest levels are smaller, and need many lesser known places in every category. The limits were added when Porto and Bordeaux came out as very hard, being among the least known of the famous cities chosen first. Ranking within a category guarantees enough places for every choice in the menu.

**Consequences:** levels are mostly relative, so an easy forest can be harder than a medium city, and adding a place can move others across a limit. The formula does not know how recognisable the image itself is. Some battlefields are famous names but plain fields from above: `PLAIN_IMAGES` lists them, and makes them at least hard to guess from the image. Deltas use their river's fame, as few have a well-read article of their own. Stretches of a river also use the whole river's.

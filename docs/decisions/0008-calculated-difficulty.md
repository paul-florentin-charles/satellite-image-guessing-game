# 8. Difficulty calculated from fame and size

2026-12-27, accepted, extends decision 4. Revised 2026-12-28: one difficulty per mode, and a fourth level

**Decision:** nobody sets a place's difficulty by hand. `apps/api/src/locations/location.ts` calculates it from:

- fame: daily readers of the English Wikipedia article (median of 60 days) and the number of languages with an article, stored in `fame.json` by `npm run fame`
- size. To guess from an image: the width of the image, as a wide view shows more to recognise. To find a name: the length of the place's shape (decision 10), as a long river is hard to miss

Twice the readers, or twice the languages, counts as much as being four times as large. So a place has two difficulties, one per mode.

Each category is then ranked: the easiest 30% are easy, the next 30% medium, the next 20% hard and the last 20% very hard.

**Why:** hand-set levels were guesses. Wikipedia is free, open and covers every place, unlike search engine data. Counting languages balances the bias of English readers. With three equal levels, "hard" still held Barcelona and Venice: the two hardest levels are smaller, and need many lesser known places in every category. Ranking within a category guarantees enough places for every choice in the menu.

**Consequences:** levels are relative, so an easy forest can be harder than a hard city, and adding a place can move others across a limit. The formula does not know how recognisable the image itself is. Deltas use their river's fame, as few have a well-read article of their own. Stretches of a river also use the whole river's.

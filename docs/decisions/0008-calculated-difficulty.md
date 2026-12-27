# 8. Difficulty calculated from fame and zoom

2026-12-27, accepted, extends decision 4

**Decision:** nobody sets a place's difficulty by hand. `apps/api/src/locations/location.ts` calculates it from:

- fame: daily readers of the English Wikipedia article (median of 60 days) and the number of languages with an article, stored in `fame.json` by `npm run fame`
- zoom: the width of the image, as a wide view shows more to recognise

Twice the readers, or twice the languages, counts as much as an image four times as wide. Each category is then ranked: its easiest third is easy, the next medium, the last hard.

**Why:** hand-set levels were guesses. Wikipedia is free, open and covers every place, unlike search engine data. Counting languages balances the bias of English readers. Ranking within a category guarantees enough places for every choice in the menu.

**Consequences:** levels are relative, so an easy forest can be harder than a hard city, and adding a place can move others across a limit. The formula does not know how recognisable the image itself is. Deltas use their river's fame, as few have a well-read article of their own. Stretches of a river also use the whole river's.

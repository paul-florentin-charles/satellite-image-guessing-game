# 8. Difficulty calculated from fame and size

2026-12-27, accepted, extends decision 4. Revised 2026-12-28: one difficulty per mode, and a fourth level. Revised 2026-12-30: searches and mentions in six languages, and easier levels

**Decision:** nobody sets a place's difficulty by hand. `apps/api/src/locations/location.ts` calculates it from how well known the place is (`known`), stored in `fame.json` by `npm run fame`:

| Signal                                                  | Weight | Source                                                                                   |
| ------------------------------------------------------- | ------ | ---------------------------------------------------------------------------------------- |
| Readers who came from a search engine, in a month       | 45%    | Wikipedia's [clickstream](https://dumps.wikimedia.org/other/clickstream/), six languages |
| Other articles from which readers followed a link to it | 20%    | the same                                                                                 |
| Number of languages with an article                     | 20%    | Wikidata                                                                                 |
| Daily readers in English, median of 60 days             | 15%    | English Wikipedia                                                                        |

The six languages are English, French, Spanish, Italian, German and Portuguese. Their geometric mean counts, so a place that only one country looks up is not famous. All signals are logarithms: one more means twice as well known.

Then, a little, from size: ten times as large counts as much as twice as well known. To guess from an image, that is its width, as a wide view shows more to recognise. To find a name, the length of the place's shape (decision 10). Not for cities. The image of a river shows one stretch, so the town there counts as much as the river.

A place has two difficulties, one per mode. Each category is ranked: the easiest 12% are easy (at least 14 places), then up to 37% medium, 67% hard, 85% very hard, and the rest extreme. Limits, the same for all categories, correct this:

- well known places are never harder than medium (`known` from 8.8, such as Porto) or hard (from 7.5)
- obscure ones are never easy (below 6.4) or medium (below 5)

Countries have no such limits, only the ranking, with more easy ones: everyone searches for every country, even for those that few could place.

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

**Why:** hand-set levels were guesses. Wikipedia is free, open and covers every place. Google Trends has no free interface, but Wikipedia publishes how many readers each article gets from search engines, which is close to it. Players found easy and medium too hard: easy was 30% of each category, however obscure, and English readers alone put the Upper Peninsula of Michigan among the easy places. Ranking within a category guarantees enough places for every choice in the menu; the limits were added when Porto and Bordeaux came out as very hard.

**Later:** how players do will say more than any of this. Every round is stored with its place, distance and the level of its game, so the levels can be corrected once there are enough of them.

**Consequences:** levels are mostly relative, so an easy forest can be harder than a medium city, and adding a place can move others across a limit. The formula does not know how recognisable the image itself is. Some battlefields are famous names but plain fields from above: `PLAIN_IMAGES` lists them, and makes them at least hard to guess from the image. Deltas use their river's fame, as few have a well-read article of their own.

# 12. Three groups of categories, with countries and regions

2026-12-28, accepted

**Decision:** the menu shows the categories in three groups, defined in `CATEGORY_GROUPS` in `packages/core/src/game.ts`:

- geophysical: seas, lakes, rivers, deltas, mountain ranges, peaks, volcanoes, plateaus, plains, islands, peninsulas, deserts, forests
- administrative: countries, states and regions, cities
- geohistorical: monuments, ancient cities, battles, natural disasters, historical landmarks

A game has one category, all those of a group, or all. Leaderboards rank challenges, which are always about one group (decision 14). Only games with one category count for the achievements about categories. The first step of the play popup asks for the category alone, the second for the game and the difficulty.

**Countries** are the 193 members and 2 observers of the United Nations. **States and regions** are a choice of first divisions of a country (states, provinces, regions). Their borders come from Natural Earth: its version for ISO country codes, which is close to how the United Nations see borders, and its states and provinces. `BORDER_CHANGES` in `apps/api/scripts/shape-rules.ts` corrects it: Crimea belongs to Ukraine, and Western Sahara is not part of Morocco.

**Ancient cities and battles** were split from the historical landmarks and the monuments, which keep the rest: for example Chernobyl and Botany Bay, or the Eiffel Tower and Stonehenge. Places kept their ids, so an id in `landmark-` or `monument-` may now belong to another category. Always read the category, never the id.

**Natural disasters** (added later) are named after the event, such as "Lisbon earthquake (1755)", because the category mixes earthquakes, eruptions, storms, floods, fires and more. The pin is where people were hit, not at the epicentre, and the zone to find is a disc around it, 60% as wide as the image. Great city fires are included, though not all had natural causes. Nuclear accidents stay with the historical landmarks. Some places are also in another category, such as San Francisco or Krakatoa.

**Plateaus and plains** (added later) are named after the landform, not after what grows there, so they include steppes and lowlands. Natural Earth outlines most of them; the others have a rough outline in `apps/api/scripts/shape-rules.ts`, because no source agrees on where a plain ends. Those already in the game as a desert, such as the Nullarbor Plain, are not repeated.

**Colors:** each group has its own (`.geophysical-colors` and so on in `style.css`), the same in the menu, for challenges and duels, and on the leaderboards. Its categories are lighter than its "All", and a mix of everything has a fourth color. Blue always means selected, with a tick, so that nobody depends on the colors.

**Why:** one list of so many categories was too long to scan. The choice of countries follows a public list, rather than an opinion of ours.

**Consequences:**

- Taiwan, Kosovo and Western Sahara are not in the list of countries. Taiwan is still an island to find. A click in Kosovo counts for Serbia, as in the source, although the map draws a border there. Kashmir belongs to nobody in the source, so a click there is near India or Pakistan, not on them.
- Outlying parts with an ISO code of their own, such as Greenland or French Guiana, do not count for their country.
- Some countries are also an island in the game, such as Iceland. A game never asks for both. The country of Ireland is called "Republic of Ireland", because the island is larger.
- An image of an island state may show its main island only: whole archipelagos would be nothing but sea.
- No image may cross the 180° meridian: the image server refuses it. The pins of Fiji, New Zealand and Chukotka are moved for that. The 2025 imagery also has a white hole near 26.5° N, 89.3° E, visible in the image of Bhutan.
- Countries are named without a hint at any level: there is no country to add.
- The map style only draws region borders from zoom 5. `GuessMap.tsx` draws them from zoom 2, in stronger dashes, because a region cannot be found without them. The tiles lack a few: the Algarve has none, and those between England, Scotland and Wales only appear closer.
- Outlines of countries and regions keep up to 3,000 points, so that they follow the borders on the map.

# 7. Imagery sets that can be switched

2026-12-27, accepted, extends decision 3

**Decision:** `packages/core/src/imagery.ts` describes each imagery set: server, layer, tiles, credit and licence. The `IMAGERY` constant picks the one in use for the puzzles, the guess map and the credits. Rendered images are kept in one folder per set.

**Why:** the game may become a paid product, and the best free imagery is non-commercial. Switching must be easy and must not leave a wrong credit behind.

**To switch:** change `IMAGERY`, run `npm run images`, restart the API. **To add a set:** add an entry to `IMAGERY_SETS`. A provider without WMS also needs a change in `apps/api/scripts/render-images.ts`. Check that its licence allows storing and serving images. A secret API key must not go in this file, because the browser gets it too.

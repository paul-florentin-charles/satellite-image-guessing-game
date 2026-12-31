# Satellite guessing game

The player sees a satellite image with a pin at its centre and guesses where on Earth it is. A game has five rounds, scored on accuracy and time.

## Commands

- `npm run images`: download missing puzzle images. Needed after cloning or adding a location; add `-- --force` after changing one.
- `npm run fame`: measure how well known new places are, on Wikipedia. The difficulty is calculated from it, and from the shapes.
- `npm run shapes`: work out the ground each place covers, for the "find" mode. Needed after adding or moving a place; `-- city` does one category, which takes minutes for cities.
- `npm run titles`: look up the names of new places in the other languages, on Wikidata.
- `npm run migration -- --name what-changes`: write a migration after changing `apps/api/src/db/schema.ts`. The API applies it when it starts. Never edit or regenerate one that has been committed.
- `npm run dev`: API on port 3001, web on port 5173.
- `npm run typecheck`, `npm run lint`, `npm test`. A Stop hook runs all three.
- `npm run format`: fix formatting and safe lint issues.

## Layout

- `packages/core`: pure game logic and the types shared by API and web. No I/O, no Node or browser APIs.
- `apps/api`: Fastify server. The curated places are in `src/locations/`, one file per category. Only `src/db/` queries the database, which is PGlite: Postgres inside the API, saved in the gitignored `apps/api/data`. Stop the API before opening that folder with anything else. Google sign-in needs keys in `apps/api/.env`, see `.env.example`.
- `apps/api/src/scenarios`: stories told from place to place, separate from the curated places. Every text is in all languages, and every stop links to sources that you have read. After adding a stop: `npm run images`, and `npm run scenario-shapes` if it is an `island`, and add its picture (`pictures.json`). See `docs/decisions/0015-scenarios.md`. Their music and sounds are made by `tools/scenario-sounds`.
- `apps/web`: Vite, React and MapLibre.
- `docs/decisions`: why things are the way they are. Read the relevant note before changing an architectural choice, and add one when making a new choice.

## Adding places

- Before adding a place or a category, read `apps/api/src/locations/CLAUDE.md`.
- The id is permanent: names can change, ids never, because players' histories refer to them. For the same reason, do not remove a place. New ids look like `city-porto-portugal`.

## Hard rules

- Never send the client anything that identifies the place before the guess: no coordinates, name, Wikipedia article, category, location id or map tile URL, including in errors and headers. The player may choose a category, but the server never confirms one. Only exception: in the "find" mode, the server sends the name to look for when the round starts, and nothing else. Lessons, scenarios and images by place id tell all, so they must never take a game or a round (`docs/decisions/0011-learning-and-tutorial.md`). Images are sent one round ahead, but encrypted; the key comes when the round starts, because scores are compared. `apps/api/src/app.test.ts` checks this.
- `apps/web` must never import from `apps/api`: the locations would end up in the browser bundle.
- All satellite imagery comes from the `IMAGERY` set in `packages/core/src/imagery.ts`, with its credit visible. Before any ads or payments, that set must have `commercialUse: true`. See `docs/decisions/0007-switchable-imagery.md`.

## Conventions

- Node 24 runs the TypeScript directly, so there is no API build. Use `.ts`/`.tsx` in relative imports, and no enums, namespaces or parameter properties.
- No text in the components: they read `t` from `apps/web/src/language.ts`, while rendering and never when a module loads. English, in `texts/en.ts`, sets which texts there are; the types require them in the other languages. See `docs/decisions/0013-languages.md`.
- `README.md` is for players and newcomers. Update it in the same commit as a change to what it says: modes, categories, levels, languages, setup, commands or credits. Keep it short.
- Tests sit next to the code as `*.test.ts`.

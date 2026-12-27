# 4. Curated locations, kept in code

2026-12-27, accepted

**Decision:** places are picked by hand in `apps/api/src/locations/`, each with a category and an image width. The difficulty is calculated: see decision 8.

**Why:** random points are mostly ocean, desert or forest. A typed file is checked by the compiler and tests, and needs no database or admin screen.

**Consequence:** adding a place is a code change followed by `npm run images`. The repo is public for convenience (decided 2026-12-27), so players can look up the answers in it. That is fine while testing; move the list out of the repo before scores become competitive.

# 13. Languages

The game is in English, French, Spanish, Catalan and Italian.

## Which one

The first language of the browser that we have, or English. The browser takes its own from the system by default. A button on every screen changes it, and the choice is kept in `localStorage`. A screen that shows names of places then asks the server for them again (`useNewLanguage`). The clock of a round keeps running.

## Texts of the interface

One TypeScript object per language, in `apps/web/src/texts`. The types make sure that none is missing, and a test compares their blanks and bold parts. All five together are small enough to be in the bundle. An i18n library would bring plurals and lazy loading, which we hardly need.

`t` is a variable that changes with the language, and the root component renders everything again. So it must be read while rendering.

## Names of places

The browser must not have them before the guess, so the API translates them, from the `accept-language` header that the web app sets.

- Names stay in English in the location files, and in the database nothing depends on the language.
- The other languages come from the titles of the Wikipedia articles, downloaded from Wikidata into `titles.json` (`npm run titles`).
- Titles that do not suit, such as "Bataille de Waterloo" where the category already says so, are corrected in `translated-names.ts`.
- `translate` works on the finished English text, so the rules about showing the country stay in one place, and hold in every language.

An article that does not exist in a language links to the English one, and lessons show its text in English.

## Map

OpenMapTiles has names in many languages. A name missing in one falls back to the one shown in English.

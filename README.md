# Satellite guessing game

How well do you know the Earth from above? Each game has five rounds, scored on accuracy and speed, in one of two modes:

- **By image**: look at a satellite image, and click on the map where you think it is.
- **By name**: find a named place on a map without names. A click anywhere within it is perfect.

There are about 4,000 places in 21 categories, from volcanoes to natural disasters, and five difficulties. Play one category, a whole group of them, or everything. The game also has a tutorial, lessons about the places, achievements, challenges of five games in a row, and games against a random player, with leaderboards for those who sign in. It is in English, French, Spanish, Catalan and Italian.

## Getting started

You need [Node.js](https://nodejs.org) 24 or later.

```sh
npm install
npm run images   # downloads the satellite images (1.2 GB), only needed once
npm run dev
```

Then open http://localhost:5173. The database needs no setup: it is created in `apps/api/data` at the first start.

Settings are optional. To change them, copy `apps/api/.env.example` to `apps/api/.env`:

- **Google sign-in** needs two keys. Without them, everyone plays as a guest.
- **`IMAGES_FOLDER`** keeps the images somewhere else, such as on another drive.

## How to play

1. Press **Play**, and choose a category or a mix of everything.
2. Choose a mode and a difficulty, then start.
3. Click on the map to place your guess, and confirm it. Easy has no timer; then you have 60, 45, 30 or 20 seconds per round, from medium to extreme. The clock button in the menu turns time limits off.

A **Challenge** is up to five games in a row about one group of categories, from easy to extreme. Each takes a number of points to go on to the next: 800, 700, 600, then 500. They have their own leaderboards.

**Versus** brings you together with a random player who chose the same group of categories and the same mode. You both get the same ten places, of any difficulty, at the same time, with 30 seconds for each. Whoever has the most points wins, and leaving loses the game. You need to be signed in. The leaderboards rank wins; your progress only counts the games you play alone.

**Scenarios** tell a story from place to place, and ask you to find each one, with a hint after a miss. They follow Odysseus from Troy to Ithaca, Alexander the Great from his youth to his death in Babylon, Erik the Red, Bjarni Herjólfsson and Leif Erikson from Norway to America, Marco Polo to the court of Kublai Khan and home by sea, Christopher Columbus on his four voyages to America, Jacques Cartier on his three voyages to Canada, the pirate Blackbeard from the Caribbean to his last fight, the Mozart family with its two child prodigies across Europe, and Ariana Grande on her tour of 2026, with links to the sources and short notes on people, places and events. They give no points. Each has its own music in the list, and at every stop a picture, music and sounds. The sound button turns them off. The tour plays songs of Ariana Grande in Spotify's own player, which needs a connection to Spotify: in full if you are signed in there, else in part. Songs you own can play instead: see [your own music](apps/web/own-music/README.md).

A perfect game gives 1,000 points, and good guesses in a row are worth more and more. The harder the level, the less known the places. From hard up, names come without their country; from very hard up, the map has no satellite view; and in extreme, it has no borders either.

The keyboard is enough to play: on the map, the arrow keys move, + and − zoom, the space bar places your guess, and Enter confirms it.

## Development

| Command             | What it does                                           |
| ------------------- | ------------------------------------------------------ |
| `npm run dev`       | Starts the API (port 3001) and the web app (port 5173) |
| `npm test`          | Runs the tests                                         |
| `npm run typecheck` | Checks the types                                       |
| `npm run lint`      | Checks the style; `npm run format` fixes it            |

- `packages/core`: the rules of the game, shared by the two apps
- `apps/api`: the server (Fastify, PGlite) and the list of places
- `apps/web`: the interface (React, MapLibre)

[CLAUDE.md](CLAUDE.md) explains how to add places and which rules the code follows. [docs/decisions](docs/decisions) explains why things are the way they are.

## Credits

- Satellite images: [EOxCloudless](https://cloudless.eox.at) by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2025), [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). **They do not allow commercial use**; [another set](docs/decisions/0007-switchable-imagery.md) does.
- Map: [OpenFreeMap](https://openfreemap.org) © [OpenMapTiles](https://www.openmaptiles.org), data from [OpenStreetMap](https://www.openstreetmap.org/copyright). Elevation: [Terrain Tiles](https://github.com/tilezen/joerd/blob/master/docs/attribution.md).
- Texts about the places: [Wikipedia](https://www.wikipedia.org), CC BY-SA 4.0. Icons: [Tabler Icons](https://tabler.io/icons).
- Recordings in the scenarios: [BigSoundBank](https://bigsoundbank.com), and the instruments of [VCSL](https://github.com/sgossner/VCSL) and [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE) by Versilian Studios, all CC0. The music is by the young Mozart in his story, from lute books of their time for Columbus and Cartier, from dances and songs of his time for Blackbeard, partly from medieval ones for Marco Polo, and else [our own](tools/scenario-sounds/README.md).
- Pictures of the scenarios, from Wikimedia Commons, all in the public domain or CC0, except the photos of Ariana Grande: CC BY by Saturnmondays, Plusea and Beto Pasillas, and CC BY-SA by Emma, made smaller. The game credits those of the stops with each answer. In the list: [Ulysses and the Sirens](https://commons.wikimedia.org/wiki/File:John_William_Waterhouse_-_Ulysses_and_the_Sirens_-_Google_Art_Project.jpg) by John William Waterhouse, the [Alexander Mosaic](https://commons.wikimedia.org/wiki/File:Alexander_and_Bucephalus_-_Battle_of_Issus_mosaic_-_Museo_Archeologico_Nazionale_-_Naples_BW.jpg) from Pompeii, [Leiv Eiriksson discovers America](https://commons.wikimedia.org/wiki/File:Christian-krohg-leiv-eriksson.jpg) by Christian Krohg, [Marco Polo's father and uncle before Kublai Khan](https://commons.wikimedia.org/wiki/File:Hommage_des_fr%C3%A8res_Polo_%C3%A0_Qubila%C3%AF.jpeg) from the Book of the Marvels, about 1410, the [Landing of Columbus](https://commons.wikimedia.org/wiki/File:Landing_of_Columbus_(2).jpg) by John Vanderlyn, [Cartier arriving at Stadacona](https://commons.wikimedia.org/wiki/File:L_arrivee_de_Jacques_Cartier_a_Stadacone_en_1535.jpg) by Walter Baker, the [Capture of the Pirate, Blackbeard](https://commons.wikimedia.org/wiki/File:Capture-of-Blackbeard.jpg) by J. L. G. Ferris, the [Mozart family](https://commons.wikimedia.org/wiki/File:Louis_Carrogis_dit_Carmontelle_-_Portrait_de_Wolfgang_Amadeus_Mozart_(Salzbourg,_1756-Vienne,_1791)_jouant_%C3%A0_Paris_avec_son_p%C3%A8re_Jean..._-_Google_Art_Project.jpg) by Carmontelle, and [Ariana Grande in Brooklyn](https://commons.wikimedia.org/wiki/File:Ariana_Grande_Eternal_Sunshine_Tour_on_Stage.jpg) by Saturnmondays, CC BY 4.0, cropped.

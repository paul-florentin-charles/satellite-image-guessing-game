# 17. Sounds of the scenarios

2026-12-29, accepted for the Odyssey, then for all scenarios

**Decision:** each part of a scenario can have its own loop of 40 seconds, with music and the sounds of the place. It starts with the part, and fades into the next one. The sound button turns it off with all other sounds; nothing is downloaded then. It pauses while the player is in another tab.

- **Free of rights:** the music is computed by our own scripts (`tools/scenario-sounds`), and the recordings are CC0. Generated voices and instruments sound less real than a recording, but no free recording of a siren song or an ancient lyre could be found whose license was clear.
- **Files, not computed in the browser** like the other sounds: it takes seconds of work for each loop, and recordings are files anyway. Together they are about 72 MB, downloaded one stop ahead.
- **Without a gap:** MP3 adds a short silence, whose length depends on the encoder. So files hold a bit more than the loop on both sides, and the browser repeats exactly 40 seconds within them.

- **Mozart's own music:** what he wrote until 1766 is in the public domain, but recordings of it are not free just because of that. So the same scripts play it, from the notes, on instruments of the time. The International Music Score Library has free computer renderings (CC0) of whole symphonies, which sound richer but can only be downloaded by hand.
- **Cartier's voyages have the music of his day:** dances for the lute printed in Paris in 1530, played from the notes by our scripts. No music of the peoples he met is known from then, so there is none, rather than something invented.
- **Columbus has pieces for the lute from Venice, 1508, and three later Spanish ones,** and a song of the 1490s by Juan del Encina for his welcome in Barcelona. For the Taíno the same holds as for Cartier's peoples: no tune is known, so there is none.
- **Named when it is someone's:** a scenario can name its music (`music`), which shows in the header while it plays. Mozart's, Cartier's and Columbus's do; the rest is mostly our own.
- **Songs that belong to others** are never in the repository or in a build, not even for private use, since the repository is public. Whoever runs the game can put files they own into `apps/web/own-music`, named after the sound they replace (`own-music.ts`). Git ignores that folder, and `vite.config.ts` empties the list of its files in a build. The tour of Ariana Grande has our own music for whoever has no files, without her melodies or anything made to pass for them.
- **Her songs come from Spotify's own player**, as an exception for that tour (`songs` in `sunshine.ts`, `SongPlayer.tsx`): mostly from the official live album of the tour. Nothing is copied, and she is paid as usual. Spotify only learns of players who open that story. Its server is not always there, so the player stays hidden until a song has loaded, and our own music fills in. Whoever is not signed in there hears about half a minute of each song. YouTube would have whole songs without an account, but its site is blocked on the computer where the game is made, so it could not be tried.

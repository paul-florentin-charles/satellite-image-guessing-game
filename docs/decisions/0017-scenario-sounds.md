# 17. Sounds of the scenarios

2026-12-29, accepted for the Odyssey, then for the road to Vinland and the tour of the Mozarts

**Decision:** each part of a scenario can have its own loop of 40 seconds, with music and the sounds of the place. It starts with the part, and fades into the next one. The sound button turns it off with all other sounds; nothing is downloaded then. It pauses while the player is in another tab.

- **Free of rights:** the music is computed by our own scripts (`tools/scenario-sounds`), and the recordings are CC0. Generated voices and instruments sound less real than a recording, but no free recording of a siren song or an ancient lyre could be found whose license was clear.
- **Files, not computed in the browser** like the other sounds: it takes seconds of work for each loop, and recordings are files anyway. Together they are about 27 MB, downloaded one stop ahead.
- **Without a gap:** MP3 adds a short silence, whose length depends on the encoder. So files hold a bit more than the loop on both sides, and the browser repeats exactly 40 seconds within them.

- **Mozart's own music:** what he wrote until 1766 is in the public domain, but recordings of it are not free just because of that. So the same scripts play it, from the notes, on instruments of the time. The International Music Score Library has free computer renderings (CC0) of whole symphonies, which sound richer but can only be downloaded by hand.
- **Named when it is someone's:** a scenario can name its music (`music`), which shows in the header while it plays. Only Mozart's does; the rest is mostly our own.

**Open:** Alexander only has music for its beginning.

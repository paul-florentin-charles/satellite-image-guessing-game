# Sounds of the scenarios

Python scripts that compose and mix one loop for each part of a scenario, into `apps/web/public/sounds`. You only need them to change a sound: the finished files are in the repository.

- `samples.py`: downloads recordings of real instruments, one for each note, and prepares them.
- `synth.py`: the instruments, which play those recordings, and the mixing. Voices, war cries, elephants and the clash of weapons are computed. Each loop has two verses of 40 seconds: a track is a function that runs once for each, and `verse(a, b)` gives the one whose turn it is. Lines that come back get ornaments by themselves.
  - No free recordings were found of many old and distant instruments, so a relative plays them, its tone changed a little: a harp for lyre and lute, oboe and bassoon for aulos and shawm, an ocarina for pan pipes, a trombone for the sackbut, modern strings for viols, a strumstick for cittern and pipa, a Vietnamese zither for the Chinese one, an organ for the mouth organ.
- `odyssey.py`: the melodies and the mix of each stop, for lyre, aulos, pan pipes, hand drums and small cymbals. The ending is after the Seikilos epitaph, the oldest song that survives whole (1st or 2nd century).
- `vinland.py`: the same for the road to Vinland. No tune of the Viking Age survives. The opening, the last wedding and the ending are after _Drømde mik en drøm i nat_, the oldest known song of the Nordic countries (Codex Runicus, about 1300): its pitches are as [written there](https://en.wikipedia.org/wiki/Dr%C3%B8mde_mik_en_dr%C3%B8m_i_nat), without lengths, so the rhythm is ours. The other tunes are our own.
  - After [finds of the time](https://viking.no/who-were-the-vikings/everyday-life/music/musical-instruments): the lyre, the bone flute (Birka), the pan pipes (York; Brattahlíð uses only their five notes), the wooden horn (Oseberg) and the cow horn with holes.
  - No drum of the Vikings has been found, so feet on a wooden floor, hands and oars keep the beat. Uncertain: the singing in fifths is medieval.
- `alexander.py`: the same for Alexander, as a story of war. One war tune of our own, mostly in the Greek modes, comes back on the march, in battle and at the end.
  - Of the time: the aulos, which led armies on the march, the salpinx, the trumpet that gave the signals, the lyre, and the war cry "alalalai". Siwa uses the chromatic scale of the Greeks.
  - By place: harp and rattle in Egypt, goblet drum and harp in Persia, hand drums for India.
  - Ours, for the effect: the many war drums (Greeks marched to the aulos) and the singing in chorus.
  - Computed, as no free recording was found: the war cries, the elephants and the clash of weapons. The steps of the army and of its horses are cut from recordings, one by one, to fall on the beat.
- `mozart.py`: music that Mozart wrote until 1766, played from its notes, read by `notation.py`.
  - The notes come from the scores in the Wikipedia articles on the [Nannerl Notenbuch](https://en.wikipedia.org/wiki/Nannerl_Notenbuch) (K. 1f, 2, 3, 4, 5 and 5a, complete, mostly without repeats), [Symphony No. 1](https://en.wikipedia.org/wiki/Symphony_No._1_(Mozart)) (London, Dijon), [No. 4](https://fr.wikipedia.org/wiki/Symphonie_no_4_de_Mozart) (Donaueschingen) and [No. 5](https://fr.wikipedia.org/wiki/Symphonie_no_5_de_Mozart) (The Hague), and of the [Wilhelmus](https://en.wikipedia.org/wiki/Wilhelmus) (Haarlem), the song he used in The Hague.
  - Ours: who plays what, the ornaments of the second verse, and the accompaniment where those articles only show the melody: No. 4, No. 5, the outer movements of No. 1 and the Wilhelmus, and the upper strings in the last four bars of the Andante of No. 1.
  - In Dijon it is out of tune on purpose: see what Leopold wrote about the players.
- `columbus.py`: pieces for the lute from about the time of the voyages, with the sea, the wind and the ships.
  - The notes, in `dalza.py`, are after the files of the [lute archive](https://browse.lutemusic.org): 26 from _Intabulatura de lauto_ by Joan Ambrosio Dalza, printed in Venice in 1508, two years after Columbus died, and three from _Los seys libros del Delphin_ by Luis de Narváez (Valladolid, 1538), on tunes that are older.
  - Barcelona has the tune of _Más vale trocar_ by Juan del Encina, from the songbook of the Spanish court. Its bass is ours.
  - Ours: the speeds, which other instruments join the lute, the drums and the trumpets. The dance in Trinidad has a loud drum, as in the story, and La Navidad the two cannon shots.
- `blackbeard.py`: tunes known around 1717, with the sea, the ships and the guns. Written down in ABC notation in the script itself.
  - After the transcriptions of traditional tunes at [abcnotation.com](https://abcnotation.com): dances from Playford's _Dancing Master_ (1651 to 1701), the sailors' and shepherds' airs from _Alcyone_ by Marin Marais (1706), _Over the Hills and Far Away_, _Lilliburlero_, _Admiral Benbow_, _The King Shall Enjoy His Own Again_ and the tune of the ballad of Captain Kidd.
  - _Koromanti_ (Bequia) is the first of three songs noted by a Mr Baptiste in Jamaica in 1688, [as printed by Hans Sloane in 1707](https://commons.wikimedia.org/wiki/File:Koromanti_song.jpg). We read the rhythm from that page; the clapping follows its instructions.
  - Ours: all basses and chords, which the script chooses for each tune, the ornaments, speeds and drums. Who plays is after what sailors and houses had: fiddle, cittern, recorder, flute, oboe, bass viol, harpsichord and a ship's drum; in Bequia a plucked gourd, a rattle and hands.
- `cartier.py`: French dances from the time of the voyages, with the sea, the ice and the river.
  - The notes, in `attaingnant.py`, are from _Dixhuit basses dances_, printed by Pierre Attaingnant in Paris in January 1530, after the files of the [lute archive](https://browse.lutemusic.org/sources/AttaingnantP/dixhuit_basses_danses_1530/). The Tourdion (Île d'Orléans) is of the same year, after the score on [Wikipedia](https://fr.wikipedia.org/wiki/Tourdion); its bass is ours.
  - Ours: the speeds, which other instruments join the lute, and the drum. Some dances are slowed down to fit the story.
  - The account of the second voyage mentions the trumpets at Hochelaga and at each watch of the winter. What they play is ours.
- `polo.py`: Italian and other European dances and songs of his time, then the instruments of the countries he passes.
  - After the transcriptions by Andy Hornby in [Richard Robinson's Tunebook](http://richardrobinson.tunebook.org.uk/tune/3480): Saltarello (opening), La Quinte Estampie Real (Venice, ending), Edi beo thu (Acre), Ductia (Ayas), Trotto (Trebizond), La Rotta (return to Venice) and Lamento di Tristano (Genoa). The instruments, speeds and drones are ours. The Italian ones survive in a manuscript a century younger than his travels.
  - Ours: all tunes of Asia, in the scales and on the kinds of instruments of each country. No free score of a tune of that time was found.
- `sunshine.py`: dreamy pop of our own for the tour of 2026, with computed instruments of its own: synthesizer, electric piano, bells, bass and drums. It uses no melody or recording of Ariana Grande; `apps/web/own-music/README.md` says how to hear hers.

## Recordings

The instruments come from two libraries of Versilian Studios, both CC0: [VCSL](https://github.com/sgossner/VCSL) and [VSCO 2 CE](https://github.com/sgossner/VSCO-2-CE). This downloads about 900 MB and keeps 25:

```sh
python tools/scenario-sounds/samples.py <folder for the instruments>
```

The sounds of the places are all from [BigSoundBank](https://bigsoundbank.com/licenses.html), by Joseph Sardin and others, under CC0: free for any use, also commercial, without credit. Checked on the page of each sound on 2026-12-29 and 30. Save them as `<name>.ogg`, from `https://bigsoundbank.com/UPLOAD/ogg/<number>.ogg`:

| Name       | Sound                                                                   |
| ---------- | ----------------------------------------------------------------------- |
| `waves`    | [0267](https://bigsoundbank.com/sea-waves-and-seagulls-s0267.html)      |
| `shore`    | [1445](https://bigsoundbank.com/small-waves-rocks-and-beach-s1445.html) |
| `fire`     | [0987](https://bigsoundbank.com/big-branching-fire-1-s0987.html)        |
| `night`    | [1880](https://bigsoundbank.com/campaign-at-night-4-s1880.html)         |
| `wind`     | [0595](https://bigsoundbank.com/wind-s0595.html)                        |
| `whistle`  | [0155](https://bigsoundbank.com/whistling-of-the-wind-2-s0155.html)     |
| `thunder1` | [2718](https://bigsoundbank.com/thunder-s2718.html)                     |
| `thunder3` | [3114](https://bigsoundbank.com/thunder-3-s3114.html)                   |
| `storm`    | [0740](https://bigsoundbank.com/rain-and-storm-2-s0740.html)            |
| `cave`     | [2136](https://bigsoundbank.com/cave-2-s2136.html)                      |
| `snore`    | [0170](https://bigsoundbank.com/man-snoring-s0170.html)                 |
| `sheep1`   | [2343](https://bigsoundbank.com/sheep-1-s2343.html)                     |
| `sheep2`   | [2344](https://bigsoundbank.com/sheep-2-s2344.html)                     |
| `sheep3`   | [2345](https://bigsoundbank.com/sheep-3-s2345.html)                     |
| `sheep5`   | [2347](https://bigsoundbank.com/sheep-5-s2347.html)                     |
| `pig1`     | [1658](https://bigsoundbank.com/grumpy-pig-1-s1658.html)                |
| `pig2`     | [1659](https://bigsoundbank.com/grumpy-pig-2-s1659.html)                |
| `forest`   | [0100](https://bigsoundbank.com/forest-s0100.html)                      |
| `rowing`   | [1514](https://bigsoundbank.com/rowing-slowly-s1514.html)               |
| `torrent`  | [3222](https://bigsoundbank.com/mountain-stream-7-s3222.html)           |
| `under`    | [3430](https://bigsoundbank.com/underwater-s3430.html)                  |
| `dogs`     | [1544](https://bigsoundbank.com/dogs-barking-and-crying-1-s1544.html)   |
| `stones`   | [1022](https://bigsoundbank.com/fall-of-stone-s1022.html)               |
| `sword`    | [0129](https://bigsoundbank.com/sword-s0129.html)                       |
| `swordair` | [0128](https://bigsoundbank.com/sword-through-the-air-s0128.html)       |
| `brook`    | [0864](https://bigsoundbank.com/brooklet-s0864.html)                    |
| `crowd`    | [3515](https://bigsoundbank.com/crowd-of-50-60-people-1-s3515.html)     |
| `goats`    | [0821](https://bigsoundbank.com/small-herd-of-goats-s0821.html)         |
| `cicadas`  | [1779](https://bigsoundbank.com/sun-and-heat-1-s1779.html)              |
| `whisper`  | [3255](https://bigsoundbank.com/whisper-1-s3255.html)                   |
| `anvil`    | [3589](https://bigsoundbank.com/anvil-1-s3589.html)                     |
| `bell`     | [0830](https://bigsoundbank.com/1-church-bell-s0830.html)               |
| `crow`     | [3461](https://bigsoundbank.com/carrion-crow-1-s3461.html)              |
| `ice1`     | [2205](https://bigsoundbank.com/cracking-ice-1-s2205.html)              |
| `ice3`     | [2207](https://bigsoundbank.com/cracking-ice-3-s2207.html)              |
| `rope`     | [3417](https://bigsoundbank.com/rope-s3417.html)                        |
| `gulls`    | [2573](https://bigsoundbank.com/gulls-on-the-harbor-s2573.html)         |
| `cow1`     | [2382](https://bigsoundbank.com/cow-moos-2-s2382.html)                  |
| `cow2`     | [2384](https://bigsoundbank.com/cow-moos-4-s2384.html)                  |
| `trees`    | [1450](https://bigsoundbank.com/strong-wind-and-trees-1-s1450.html)     |
| `gallop`   | [0611](https://bigsoundbank.com/horse-gallop-s0611.html)                |
| `hooves`   | [1854](https://bigsoundbank.com/horse-walking-on-a-path-s1854.html)     |
| `neigh1`   | [0863](https://bigsoundbank.com/horse-neighing-3-s0863.html)            |
| `neigh2`   | [0859](https://bigsoundbank.com/neighing-horse-2-s0859.html)            |
| `neigh3`   | [1541](https://bigsoundbank.com/horse-neighing-4-s1541.html)            |
| `snort`    | [0286](https://bigsoundbank.com/breath-of-a-horse-2-s0286.html)         |
| `march1`   | [3023](https://bigsoundbank.com/marching-in-1-s3023.html)               |
| `target`   | [0548](https://bigsoundbank.com/an-arrow-on-a-target-s0548.html)        |
| `whoosh1`  | [0572](https://bigsoundbank.com/whoosh-1-s0572.html)                    |
| `whoosh2`  | [0573](https://bigsoundbank.com/whoosh-2-s0573.html)                    |
| `nail`     | [0005](https://bigsoundbank.com/nail-and-hammer-1-s0005.html)           |

## Use

Needs Python with `numpy`, `scipy` and `soundfile`.

```sh
RECORDINGS=<folder of the recordings> SAMPLES=<folder of the instruments> python tools/scenario-sounds/odyssey.py apps/web/public/sounds sirens
```

Without names, it makes all of them, in about a quarter of a minute each.

## Another scenario

Every scenario needs at least an `intro`, which also plays in the list. For the whole story, write a file like `odyssey.py`, with an `intro`, an `ending` and the key of each stop, and set `hasSounds` in the scenario. A test checks that no file is missing. Each file must repeat after whole seconds and hold 0.3 seconds more, as `write` does: `apps/web/src/sounds.ts` reads the length from it.

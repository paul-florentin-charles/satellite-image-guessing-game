# Sounds of the scenarios

Python scripts that compose and mix one loop for each part of a scenario, into `apps/web/public/sounds`. You only need them to change a sound: the finished files are in the repository.

- `synth.py`: the instruments (lyre, aulos, pan pipes, drums, voices) and the mixing. All computed, so the music is our own.
- `odyssey.py`: the melodies and the mix of each stop. The ending is after the Seikilos epitaph, the oldest song that survives whole (1st or 2nd century).

## Recordings

All from [BigSoundBank](https://bigsoundbank.com/licenses.html), by Joseph Sardin and others, under CC0: free for any use, also commercial, without credit. Checked on the page of each sound on 2026-12-29. Save them as `<name>.ogg`, from `https://bigsoundbank.com/UPLOAD/ogg/<number>.ogg`:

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

## Use

Needs Python with `numpy`, `scipy` and `soundfile`.

```sh
RECORDINGS=<folder of the recordings> python tools/scenario-sounds/odyssey.py apps/web/public/sounds sirens
```

Without names, it makes all of them, in a few minutes.

## Another scenario

Write a file like `odyssey.py`, with an `intro`, an `ending` and the key of each stop, and set `hasSounds` in the scenario. A test checks that no file is missing. Each file must repeat after exactly 40 seconds (`LOOP_SECONDS`, also in `apps/web/src/sounds.ts`).

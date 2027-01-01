"""Composes and mixes the sounds of Alexander the Great. See README.md.

A story of conquests: one war tune comes back all along, on the march, in
battle, and at the end for the dead king. All tunes are our own, mostly in the
Greek modes, for the instruments of the time: the aulos, which led armies on
the march, the salpinx, which gave the signals, the lyre, hand drums and small
cymbals. Egypt has its harp and rattle, Persia and India their own drums.
"""

import numpy as np
from synth import (
    HARP,
    LOOP_SECONDS,
    LYRE,
    RATE,
    Layer,
    aulos,
    background,
    clang,
    elephant,
    fade,
    flute,
    hit,
    hz,
    main,
    random,
    recording,
    rhythm,
    salpinx,
    shout,
    steps,
    syrinx,
    turned,
    verse,
    voice,
)

# The war tune, in three parts of 32 beats. Its basses change every 4 beats.
WAR = (
    "A4 3, B4 1, C5 2, B4 2, A4 1, G4 1, A4 2, E4 4, A4 3, B4 1, C5 2, D5 2, E5 6, - 2",
    "E5 3, F5 1, E5 2, D5 2, C5 3, D5 1, C5 2, B4 2, A4 3, B4 1, C5 2, A4 2, B4 6, - 2",
    "E5 3, F5 1, E5 2, D5 2, C5 2, B4 2, A4 2, G4 2, F4 2, G4 2, F4 2, E4 2, E4 2, G4 2, A4 4",
)
WAR_BASS = ("A A A E D F E E", "A G F C D F E E", "A G C A D F E A")

# For riders, in 16 bars of 6. One bass for each bar.
RIDE = (
    "A4 2, A4 1, A4 2, B4 1, C5 2, B4 1, A4 3, B4 2, B4 1, B4 2, C5 1, D5 2, C5 1, B4 3, "
    "E5 2, E5 1, E5 2, F5 1, E5 2, D5 1, C5 3, D5 2, C5 1, B4 2, A4 1, B4 5, - 1, "
    "E5 3, C5 3, D5 2, C5 1, B4 3, C5 2, B4 1, A4 2, G4 1, A4 3, E4 3, "
    "F4 2, G4 1, A4 2, B4 1, C5 2, B4 1, A4 2, G4 1, G4 2, A4 1, B4 2, G4 1, A4 5, - 1"
)
RIDE_BASS = "A A G G A C G E A G F A D F G A"

RIDE_AGAIN = (
    "E5 2, D5 1, C5 2, D5 1, E5 3, A4 3, C5 2, B4 1, A4 2, G4 1, A4 5, - 1, "
    "C5 2, C5 1, D5 2, C5 1, B4 2, A4 1, G4 3, A4 2, B4 1, C5 2, D5 1, E5 5, - 1, "
    "F5 3, E5 3, D5 2, E5 1, C5 3, B4 2, C5 1, D5 2, B4 1, C5 3, A4 3, "
    "F4 2, A4 1, C5 2, A4 1, B4 2, A4 1, G4 3, E4 2, F4 1, G4 2, B4 1, A4 5, - 1"
)

# The young prince, before the wars. 64 beats.
YOUTH = (
    "E4 2, A4 2, B4 1, C5 1, B4 2, A4 2, G4 1, A4 1, B4 4, "
    "E5 2, D5 1, C5 1, B4 2, A4 2, C5 1, B4 1, A4 1, G4 1, A4 4, "
    "A4 2, B4 1, C5 1, D5 2, E5 2, F5 1, E5 1, D5 1, C5 1, B4 4, "
    "C5 2, B4 1, A4 1, G4 2, F4 2, G4 1, F4 1, E4 2, - 4"
)
YOUTH_AGAIN = (
    "C5 2, B4 1, A4 1, B4 2, E4 2, A4 1, B4 1, C5 1, D5 1, E5 4, "
    "D5 2, C5 1, B4 1, A4 2, G4 2, F4 1, G4 1, A4 1, B4 1, A4 4, "
    "E4 1, F4 1, G4 2, A4 2, D5 2, C5 1, B4 1, C5 1, A4 1, B4 4, "
    "E5 2, D5 1, C5 1, B4 2, A4 2, G4 1, F4 1, E4 2, - 4"
)
YOUTH_LYRE = (
    "E3+B3 2, A3 1, B3 1, E3+B3 2, G3 1, A3 1, A3+E4 2, G3 1, A3 1, E3+B3 2, B3 1, G3 1, "
    "A3+E4 2, G3 1, A3 1, E3+B3 2, A3 1, G3 1, F3+C4 2, G3 1, F3 1, A3+E4 2, E3 1, A3 1, "
    "F3+C4 2, G3 1, A3 1, D3+A3 2, A3 1, B3 1, G3+D4 2, F3 1, G3 1, E3+B3 2, B3 1, D4 1, "
    "A3+E4 2, G3 1, A3 1, C3+G3 2, F3 1, E3 1, F3+C4 2, D3 1, F3 1, E3+B3 2, B3 1, E4 1"
)

NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
FIFTH = {"C": "G", "D": "A", "E": "B", "F": "C", "G": "D", "A": "E", "B": "F#"}


def moved(text, by):
    """The same line, by so many half tones."""

    def one(note):
        step = NAMES.index(note[:-1]) + 12 * int(note[-1]) + by
        return f"{NAMES[step % 12]}{step // 12}"

    line = []
    for part in text.split(","):
        notes, length = part.split()
        line.append(f"{notes if notes == '-' else '+'.join(map(one, notes.split('+')))} {length}")
    return ", ".join(line)


def line(text, unit, length):
    """Checks that a line fills its time, as a wrong rhythm is hard to find by ear."""
    notes = steps(text, unit)
    total = sum(seconds for _, seconds in notes) / unit
    assert abs(total - length) < 0.01, f"{total} instead of {length}: {text[:40]}"
    return notes


def sing(layer, text, unit, length, at=0.0, count=5, vowels="oa", gain=1.0):
    """Soldiers, each a little out of tune and out of time."""
    for i in range(count):
        sung = voice(
            line(text, unit, length),
            vowels,
            0.004,
            0.08,
            deep=random.uniform(0.82, 0.92),
            tuned=1 + random.normal() * 0.004,
        )
        layer.add(sung, at + random.uniform(0, 0.07), gain, -0.7 + 1.4 * i / max(1, count - 1))
    return layer


STRINGS = {}


def pluck(layer, note, at, strength=0.8, pan=0.0, ring=1.6):
    """Repeated notes take turns between a few plucks, which saves time."""
    key = (note, random.integers(3), ring)
    if key not in STRINGS:
        STRINGS[key] = LYRE(hz(note), max(0.05, ring - 1.5), 0.85)
    layer.add(STRINGS[key], at + random.uniform(0, 0.008), strength, pan)


def strum(layer, basses, unit, length, pattern, at=0.0, by=0, pan=-0.25, ring=1.6):
    """Low strings. `pattern` holds (beat, "r" root, "f" fifth or "o" octave, strength)."""
    for bar, name in enumerate(basses.split()):
        octave = 3 if name in "CD" else 2
        fifth = octave + (FIFTH[name] in ("C", "D", "E", "F#") and name not in "C")
        notes = {
            "r": f"{name}{octave}",
            "f": f"{FIFTH[name]}{fifth}",
            "o": f"{name}{octave + 1}",
        }
        for beat, which, strength in pattern:
            note = moved(f"{notes[which]} 1", by).split()[0]
            pluck(layer, note, at + (bar * length + beat) * unit, strength, pan, ring)
    return layer


DRIVING = tuple((i / 2, "rrorfrof"[i], 1.0 if i in (0, 3, 6) else 0.62) for i in range(8))
RIDING = ((0, "r", 1.0), (1, "r", 0.5), (2, "f", 0.6), (3, "o", 0.9), (4, "r", 0.5), (5, "f", 0.6))


def war_drum(strength=1.0):
    """Many hand drums at once: no single one of theirs was large."""
    total = hit("large", strength)
    for name, loud in (("great", 0.5), ("small", 0.35)):
        other = hit(name, strength * loud)[: len(total)]
        total[: len(other)] += other
    return total


def beat(layer, pattern, unit, length, start=0, bars=None, pan=0.0):
    """`pattern` holds (beat, strength, many drums or a small one)."""
    bars = bars or round(LOOP_SECONDS / unit / length)
    for bar in range(start, start + bars):
        for at, strength, large in pattern:
            if not large and random.uniform() < 0.15:
                continue
            strength = strength * random.uniform(0.85, 1.05)
            sound = war_drum(strength) if large else hit("small" if at % 1 == 0 else "tap", strength)
            layer.add(sound, (bar * length + at) * unit, pan=pan if large else pan + 0.35)
        if bar % 4 == 3:
            layer.add(hit("cymbals", 0.3), (bar * length + length / 2) * unit, pan=pan - 0.4)
    return layer


ATTACK = (
    (0, 1.0, True),
    (1, 0.4, False),
    (1.5, 0.75, True),
    (2, 0.55, False),
    (2.5, 0.4, False),
    (3, 0.85, True),
    (3.5, 0.5, False),
    (3.75, 0.4, False),
)
MARCHING = ((0, 1.0, True), (1, 0.45, False), (2, 0.7, True), (3, 0.45, False), (3.5, 0.35, False))
GALLOPING = (
    (0, 1.0, True),
    (1, 0.35, False),
    (2, 0.45, False),
    (3, 0.75, True),
    (4, 0.35, False),
    (5, 0.5, False),
)


def feet(level, unit, every=1, gait="march", low=60, high=None):
    """An army in step with the music, or its horses. Cut from recordings, one step at a time."""
    layer = Layer()
    if gait == "march":
        sound = recording("march1", low=low, high=high)
        starts = (0.1, 0.69, 1.26, 1.83, 2.42, 3.0, 3.58, 4.14, 4.71, 5.91, 6.53, 7.12)
        length = 0.5
    else:
        sound = recording("gallop", low=low, high=high)
        starts = (0.06, 0.58, 1.11, 1.65, 2.19, 4.29, 4.84, 5.36)
        length = 0.5
    sound = sound if sound.ndim == 1 else sound.mean(axis=1)
    pieces = [fade(sound[int((at - 0.03) * RATE) : int((at - 0.03 + length) * RATE)], 0.01, 0.1) for at in starts]
    count = round(LOOP_SECONDS / unit / every)
    for i in range(count):
        # Rows behind one another are never quite together.
        for row, pan in ((0, -0.5), (0.03, 0.5), (0.07, 0)):
            piece = pieces[random.integers(len(pieces))]
            layer.add(piece, i * every * unit + row * random.uniform(0.5, 1.5), random.uniform(0.6, 1), pan)
    return layer.echo(1.0, 0.25).at_level(level)


def at_random(count, start=0.0, end=LOOP_SECONDS):
    """Moments spread over the loop, but not evenly."""
    size = (end - start) / count
    return [start + (i + random.uniform(0.05, 0.95)) * size for i in range(count)]


def fight(level, blows=70, start=0.0, end=LOOP_SECONDS, echo=1.5):
    """Swords and shields all around."""
    layer = Layer()
    for at in at_random(blows, start, end):
        far = random.uniform(0.25, 1) ** 1.5
        layer.add(clang(), at, far, random.uniform(-0.9, 0.9))
        if random.uniform() < 0.3:
            layer.add(clang(), at + random.uniform(0.12, 0.25), far * 0.8, random.uniform(-0.9, 0.9))
    for at in at_random(max(2, blows // 12), start, end):
        layer.add(fade(recording("sword"), 0.01, 0.2), at, 0.6, random.uniform(-0.8, 0.8))
    return layer.echo(echo, 0.4).at_level(level)


def cries(level, times, men=16, syllables=True):
    """The war cry of many men, each on his own."""
    layer = Layer()
    for at, pan in turned(times):
        for _ in range(men):
            far = random.uniform(0.3, 1)
            where = np.clip(pan + random.uniform(-0.6, 0.6), -1, 1)
            layer.add(shout(syllables), at + random.uniform(0, 0.6), far, where)
    return layer.echo(2.2, 0.6).at_level(level)


def once(level, name, times, start=0.0, seconds=None, out=0.2, echo=1.5, wet=0.35, **options):
    layer = Layer()
    for at, pan in turned(times):
        layer.add(fade(recording(name, start, seconds, **options), 0.01, out), at, 1, pan)
    return layer.echo(echo, wet).at_level(level)


def horses(level, times):
    layer = Layer()
    for i, (at, pan) in enumerate(turned(times)):
        name, seconds = (("neigh1", 3), ("neigh3", None), ("neigh2", 2.2))[i % 3]
        layer.add(fade(recording(name, 0, seconds), 0.02, 0.3), at, 1, pan)
    return layer.echo(1.8, 0.4).at_level(level)


def arrows(level, volleys, each=14):
    """They fly over from one side to the other. Some hit."""
    layer = Layer()
    whoosh = recording("whoosh1")
    whoosh = whoosh if whoosh.ndim == 1 else whoosh.mean(axis=1)
    starts = (1.17, 2.37, 3.54, 4.68, 5.63, 6.59, 7.59, 8.6)
    for at, side in turned(volleys):
        for _ in range(each):
            cut = starts[random.integers(len(starts))] - 0.12
            piece = whoosh[int(cut * RATE) : int((cut + 0.45) * RATE)]
            layer.add(
                fade(piece, 0.05, 0.15),
                at + random.uniform(0, 0.9),
                random.uniform(0.3, 1),
                np.clip(side + random.uniform(-0.5, 0.5), -1, 1),
            )
        for _ in range(each // 3):
            hit = recording("target", (0.8, 1.6, 2.64, 3.63)[random.integers(4)], 0.35)
            layer.add(
                fade(hit, 0.005, 0.15),
                at + random.uniform(0.5, 1.5),
                random.uniform(0.3, 0.9),
                np.clip(-side + random.uniform(-0.5, 0.5), -1, 1),
            )
    return layer.echo(1.2, 0.3).at_level(level)


def signal(level, calls, by=0, echo=3.0):
    """Trumpets, answering from the other wing."""
    layer = Layer()
    for text, unit, at, pan in calls:
        notes = steps(moved(text, by), unit)
        pan = verse(pan, -pan)
        layer.add(salpinx(notes), at, 1, pan)
        layer.add(salpinx(notes, 0.6), at + 0.03, 1, pan * 0.4)
    return layer.echo(echo, 0.5).at_level(level)


SHORT_CALL = "A3 .5, E4 .5, A4 1, E5 2"
CALL = "A3 1, E4 1, A4 3, E4 1, A4 1, E5 5"
ALARM = "A4 .5, A4 .5, A4 1, E4 .5, E4 .5, E4 1, A4 .5, A4 .5, E5 3"


def pipes(level, parts, echo=1.8, wet=0.32):
    """`parts` holds (notes, start, pan)."""
    layer = Layer()
    for notes, at, pan in parts:
        layer.add(aulos(notes, 0.7), at, 1, pan)
    return layer.echo(echo, wet).at_level(level)


# The parts of the story


def intro():
    """The army sets out. This also plays in the list of the stories."""
    unit = LOOP_SECONDS / 96
    drums = beat(Layer(), MARCHING, unit, 4, 0, 4)
    beat(drums, ATTACK, unit, 4, 4, 16)
    beat(drums, MARCHING, unit, 4, 20, 4)
    strings, choir = Layer(), Layer()
    for i, basses in ((0, WAR_BASS[verse(0, 1)]), (1, WAR_BASS[2])):
        strum(strings, basses, unit, 4, DRIVING, (16 + 32 * i) * unit)
    strum(strings, "A A A A", unit, 4, DRIVING)
    strum(strings, "F G A A", unit, 4, DRIVING, 80 * unit)
    sing(choir, moved(WAR[verse(0, 1)], -12), unit, 32, 16 * unit, 4)
    sing(choir, moved(WAR[2], -12), unit, 32, 48 * unit, 6)
    sing(choir, "F3 4, G3 4, A3 8", unit, 16, 80 * unit, 6, "aa")
    return [
        drums.echo(1.8, 0.3).at_level(-26),
        strings.echo(1.4, 0.25).at_level(-29),
        pipes(-29, ((line(WAR[verse(0, 1)], unit, 32), 16 * unit, 0.3), (line(WAR[2], unit, 32), 48 * unit, 0.3))),
        choir.echo(2.4, 0.4).at_level(-29),
        signal(-30, ((CALL, unit, 2 * unit, -0.6), (CALL, unit, 84 * unit, 0.6))),
        feet(-36, unit),
        fight(-38, 26, 20, 39),
        cries(-36, ((4.6, -0.3), (33.4, 0.3))),
        horses(-39, ((1.2, 0.7), (26.5, -0.7))),
    ]


def pella():
    """A boy, a horse, and the first steps of the war tune in the drums."""
    unit = LOOP_SECONDS / 64
    strings = Layer().play(line(YOUTH_LYRE, unit, 64), 0, pan=-0.3, ring=3)
    drums = beat(Layer(), ((0, 0.8, True), (1.5, 0.4, False), (2, 0.5, False), (3, 0.45, False)), unit, 4)
    return [
        pipes(-28, ((line(verse(YOUTH, YOUTH_AGAIN), unit, 64), 0, 0.2),), 2.4, 0.4),
        strings.echo(1.8, 0.32).at_level(-28),
        drums.echo(1.8, 0.3).at_level(-32),
        once(-37, "hooves", ((3, -0.5),), 0, 16, 2),
        once(-36, "gallop", ((25, 0.5),), 0, 12, 3),
        horses(-38, ((1, 0.5), (21.5, -0.4))),
        once(-40, "snort", ((8.5, 0.6), (16, 0.4))),
    ]


def maedi():
    """His first war, up in the mountains: quick and light."""
    unit = LOOP_SECONDS / 192
    drums = beat(Layer(), GALLOPING, unit, 6)
    strings = Layer()
    for half in (0, 96):
        strum(strings, RIDE_BASS, unit, 6, RIDING, half * unit)
    ride, other = line(RIDE, unit, 96), line(RIDE_AGAIN, unit, 96)
    return [
        background("trees", 4, level=-39),
        drums.echo(1.6, 0.3).at_level(-29),
        strings.echo(1.4, 0.25).at_level(-30),
        pipes(-28, ((verse(ride, other), 0, 0.3), (verse(other, ride), 96 * unit, -0.3))),
        signal(-33, ((ALARM, 3 * unit, 90 * unit, 0.7),), echo=4),
        feet(-37, unit, 3),
        cries(-39, ((19, 0.5), (38, -0.5)), 9),
    ]


def chaeronea():
    """Two walls of spears that push: slow, heavy, all on the ground beat."""
    unit = LOOP_SECONDS / 64
    drums = beat(
        Layer(),
        (
            (0, 1, True),
            (1, 0.6, True),
            (1.5, 0.45, False),
            (2, 0.9, True),
            (3, 0.5, False),
            (3.25, 0.4, False),
            (3.5, 0.5, False),
        ),
        unit,
        4,
    )
    strings, choir = Layer(), Layer()
    for i in (0, 1):
        part = i + verse(0, 1)
        strum(strings, WAR_BASS[part], unit, 4, DRIVING, i * 32 * unit, -5)
        sing(choir, moved(WAR[part], -17), unit, 32, i * 32 * unit, 6)
    return [
        drums.echo(2, 0.3).at_level(-26),
        strings.echo(1.5, 0.25).at_level(-30),
        choir.echo(2.4, 0.4).at_level(-28),
        pipes(-32, ((line(moved(WAR[verse(1, 2)], -5), unit, 32), 32 * unit, 0.3),)),
        fight(-33, 80),
        cries(-37, ((0.5, -0.6), (19.5, 0.6)), 14),
        feet(-38, unit, 2),
    ]


def danube():
    """Across by night, without a sound. Only the heart beats."""
    unit = LOOP_SECONDS / 64
    drums = Layer()
    for bar in range(16):
        for at, strength in ((0, 0.9), (0.5, 0.6)):
            drums.add(hit("heart", strength), (bar * 4 + at) * unit)
    strings = strum(
        Layer(),
        "A A A A F F D A E E F G D D A A",
        unit,
        4,
        ((0, "r", 0.8), (1.5, "f", 0.4), (2.5, "o", 0.5), (3.5, "f", 0.4)),
    )
    tune = "- 8, A4 6, B4 2, C5 8, D5 4, C5 4, B4 8, C5 4, B4 4, F4 6, G4 2, A4 8"
    water = "E4 6, G4 2, A4 8, - 4, C5 4, B4 2, A4 2, G4 8, A4 4, F4 4, E4 8, D4 4, F4 4, E4 4"
    return [
        background("night", 3, level=-34),
        background("rowing", 0, level=-34),
        drums.echo(1.5, 0.3).at_level(-31),
        strings.echo(2.4, 0.4).at_level(-29),
        pipes(-33, ((line(verse(tune, water), unit, 64), 0, 0.4),), 3.5, 0.6),
        once(-42, "snort", ((13, 0.7), (30, -0.6)), wet=0.6),
    ]


def granicus():
    """Horses through the water, uphill against the Persians."""
    unit = LOOP_SECONDS / 240
    drums = beat(Layer(), GALLOPING, unit, 6)
    strings = Layer()
    strum(strings, "A A A A A A E E", unit, 6, RIDING)
    ride, other = line(RIDE, unit, 96), line(RIDE_AGAIN, unit, 96)
    for at in (48, 144):
        strum(strings, RIDE_BASS, unit, 6, RIDING, at * unit)
    choir = sing(Layer(), moved(verse(RIDE_AGAIN, RIDE), -12), unit, 96, 144 * unit, 5, "aa")
    return [
        background("torrent", 2, level=-33),
        drums.echo(1.5, 0.28).at_level(-27),
        strings.echo(1.3, 0.22).at_level(-30),
        pipes(-29, ((verse(ride, other), 48 * unit, 0.3), (verse(other, ride), 144 * unit, -0.3))),
        choir.echo(2, 0.35).at_level(-31),
        feet(-32, unit, 3, "gallop"),
        signal(-31, ((CALL, 3 * unit, 3 * unit, -0.6),)),
        fight(-36, 45, 12, 40),
        cries(-35, ((6.4, 0), (22.5, 0.5))),
        horses(-37, ((4, 0.7), (17, -0.7), (31, 0.4))),
    ]


def gordion():
    """A riddle that goes round and round, until the sword falls and thunder answers."""
    unit = LOOP_SECONDS / 80
    knot = "E4 1, F4 1, A4 1, B4 1, C5 1, B4 1, A4 1, F4 1"
    loop = "E4 1, A4 1, F4 1, B4 1, A4 1, C5 1, B4 1, F4 1"
    rope = verse((knot, knot, loop, knot, loop, loop, knot), (loop, loop, knot, loop, knot, knot, loop))
    strings = Layer().play(line(", ".join(rope), unit, 56), 0, 0.7, 0.3, 2.2)
    strings.play(line("E3 4, F3 4, " * 6 + "E3 4, F3 4", unit, 56), 0, 0.8, -0.3, 3)
    strings.play(line("E2+B2+E3 8, F2+C3+F3 8, E2+B2+E3+B3 8", unit, 24), 57 * unit, 1, 0, 4)
    drums = Layer()
    for i in range(56):
        # Faster and louder: everybody is watching.
        drums.add(hit("small", 0.15 + 0.6 * i / 56), i * unit)
    drums.add(war_drum(), 57 * unit).add(war_drum(0.7), 65 * unit).add(war_drum(0.9), 73 * unit)
    cut = Layer().add(fade(recording("swordair"), 0.01, 0.1), 55.8 * unit).add(clang(), 57 * unit)
    return [
        strings.echo(2.2, 0.38).at_level(-27),
        drums.echo(2.2, 0.35).at_level(-31),
        pipes(
            -33,
            (
                (
                    line(
                        verse(
                            "E4 6, F4 2, A4 6, - 2, B4 6, C5 2, B4 8, A4 4, F4 4, E4 8",
                            "B4 4, C5 2, B4 2, A4 6, - 2, F4 4, A4 4, B4 4, C5 4, D5 4, C5 2, A4 2, B4 8",
                        ),
                        unit,
                        48,
                    ),
                    8 * unit,
                    0.3,
                ),
            ),
            3,
            0.5,
        ),
        cut.echo(3, 0.6).at_level(-33),
        once(-31, "thunder3", ((30, 0),), 0, 9, 3, 2, 0.2),
        background("wind", 5, level=-41),
    ]


def issus():
    """The Great King in his chariot, between the hills and the sea."""
    unit = LOOP_SECONDS / 96
    drums = beat(Layer(), ATTACK, unit, 4)
    strings, choir = Layer(), Layer()
    for i in range(3):
        strum(strings, WAR_BASS[i], unit, 4, DRIVING, i * 32 * unit, 5)
    sing(choir, moved(WAR[2], -7), unit, 32, 64 * unit, 6, "aa")
    sing(choir, moved(WAR[0], -19), unit, 32, 0, 4)
    return [
        background("waves", 5, level=-38),
        drums.echo(1.7, 0.3).at_level(-26),
        strings.echo(1.4, 0.24).at_level(-29),
        pipes(-29, tuple((line(moved(WAR[i], 5 if i == 0 else -7), unit, 32), i * 32 * unit, 0.3) for i in range(3))),
        choir.echo(2.2, 0.38).at_level(-30),
        signal(-32, ((SHORT_CALL, unit, 28 * unit, 0.7), (SHORT_CALL, unit, 60 * unit, -0.7))),
        fight(-34, 75),
        feet(-37, unit, 1, "gallop"),
        cries(-36, ((12.5, -0.4), (26, 0.4), (38.5, 0))),
        horses(-39, ((8, -0.8), (30, 0.8))),
    ]


WORK = "A3 3, C4 1, D4 2, C4 2, A3 4, - 4, D4 3, E4 1, F4 2, E4 2, D4 2, C4 2, A3 4"


WORK_AGAIN = "A3 2, A3 1, G3 1, A3 2, C4 2, D4 4, - 4, F4 3, E4 1, D4 2, C4 2, A3 2, G3 2, A3 4"


def tyre():
    """Seven months of work on a road through the sea, sung to the hammers."""
    unit = LOOP_SECONDS / 64
    drums = beat(Layer(), ((0, 1, True), (2, 0.8, True), (3, 0.4, False)), unit, 4)
    choir = sing(Layer(), WORK, unit, 32, 0, 6)
    sing(choir, verse(WORK, WORK_AGAIN), unit, 32, 32 * unit, 6)
    sing(choir, moved(verse(WORK, WORK_AGAIN), 7), unit, 32, 32 * unit, 3, gain=0.6)
    strings = strum(
        Layer(), "A D A A D F D A " * 2, unit, 4, ((0, "r", 1), (1, "f", 0.5), (2, "o", 0.8), (3, "f", 0.5))
    )
    nails = Layer()
    piece = recording("nail", 1.8, 0.4)
    for bar in range(16):
        nails.add(fade(piece, 0.005, 0.1), (bar * 4 + 1) * unit, 0.8, -0.6)
        nails.add(fade(piece, 0.005, 0.1), (bar * 4 + 3) * unit, 1, 0.5)
    return [
        background("waves", 0, level=-31),
        drums.echo(1.8, 0.3).at_level(-28),
        choir.echo(2, 0.35).at_level(-27),
        strings.echo(1.6, 0.28).at_level(-31),
        nails.echo(1.2, 0.3).at_level(-35),
        once(-35, "stones", ((9.5, 0.6), (29.5, -0.6)), 9.9, 3, 1),
        arrows(-40, ((15, 0.7), (35, -0.7)), 9),
        signal(-37, ((CALL, unit, 26 * unit, -0.8),), echo=5),
    ]


def alexandria():
    """No war, for once: a city drawn with barley, and the birds that eat it."""
    unit = LOOP_SECONDS / 96
    tune = (
        "G4 2, A4 1, B4 3, D5 2, B4 1, A4 3, G4 2, A4 1, B4 2, A4 1, G4 3, D4 3, "
        "E4 2, G4 1, A4 3, B4 2, A4 1, G4 3, A4 2, B4 1, A4 2, G4 1, E4 3, D4 3"
    )
    birds = (
        "B4 2, A4 1, G4 3, A4 2, B4 1, D5 3, E5 2, D5 1, B4 2, A4 1, B4 3, A4 3, "
        "G4 2, E4 1, G4 3, A4 1, B4 1, A4 1, G4 3, E4 2, G4 1, A4 2, B4 1, G4 3, D4 3"
    )
    second = moved(verse(birds, tune), 12)
    strings = strum(
        Layer(),
        "G D G G A G D G " * 2,
        unit,
        6,
        ((0, "r", 0.9), (1, "f", 0.4), (2, "o", 0.5), (3, "f", 0.7), (5, "o", 0.5)),
        ring=2.4,
    )
    lyres = Layer(HARP).play(line(verse(tune, birds), unit, 48), 0, 1, 0.3)
    lyres.play(line(verse(birds, tune), unit, 48), 48 * unit, 0.8, 0.3)
    drums = beat(Layer(), ((0, 0.7, False), (2, 0.35, False), (3, 0.5, False), (5, 0.35, False)), unit, 6)
    return [
        background("waves", 0, level=-34),
        background("gulls", 0, level=-38, seconds=60),
        strings.echo(1.8, 0.32).at_level(-29),
        lyres.echo(1.8, 0.32).at_level(-28),
        Layer().add(flute(line(second, unit, 48), 0.6), 48 * unit, pan=-0.3).echo(2.2, 0.4).at_level(-31),
        drums.echo(1.5, 0.28).at_level(-34),
    ]


def siwa():
    """The desert and its god, in the old chromatic scale of the Greeks."""
    unit = LOOP_SECONDS / 64
    tune = (
        "E4 6, F4 1, F#4 1, A4 6, - 2, B4 4, A4 2, F#4 1, F4 1, E4 6, - 2, "
        "B4 4, C5 1, C#5 1, E5 6, - 2, C#5 1, C5 1, B4 4, A4 3, F#4 1, F4 2, E4 6"
    )
    oracle = (
        "B4 6, C5 1, B4 1, A4 4, F#4 2, F4 2, E4 6, - 2, E4 2, F4 1, F#4 1, "
        "A4 4, B4 4, C5 1, C#5 1, E5 4, C#5 1, C5 1, B4 6, - 2, A4 3, F#4 1, F4 2, E4 6"
    )
    drums = beat(Layer(), ((0, 0.8, True), (3, 0.35, False), (5, 0.45, False), (6, 0.3, False)), unit, 8)
    # The sistrum, a rattle of the temples of Egypt.
    for i in range(16):
        drums.add(hit("rattle", 0.5), (i * 4 + 2) * unit, pan=-0.4)
    strings = Layer(HARP)
    for i in range(8):
        strings.play(
            steps(("E3+B3 4, E4 2, B3 2", "E3 2, B3 2, F4 2, B3 2")[i % 2], unit), i * 8 * unit, 0.8, -0.3, 3.5
        )
    whole = Layer()
    sing(whole, "E3 16, E3 16, E3 16, E3 16", unit, 64, 0, 4, "ou")
    return [
        background("wind", 6, level=-31, high=2500),
        pipes(-28, ((line(verse(tune, oracle), unit, 64), 0, 0.2),), 3.2, 0.5),
        drums.echo(2.6, 0.45).at_level(-31),
        strings.echo(2.6, 0.42).at_level(-31),
        whole.echo(4, 0.6).at_level(-35),
        once(-38, "crow", ((12, -0.7), (13.5, 0.4), (32, 0.7)), 0, 1.6, 0.4, 3, 0.5),
    ]


def gaugamela():
    """The greatest battle: the whole war tune, with all there is."""
    unit = LOOP_SECONDS / 96
    drums = beat(Layer(), ATTACK, unit, 4, pan=-0.3)
    beat(
        drums,
        ((0, 0.7, True), (0.75, 0.4, False), (1.5, 0.5, False), (2, 0.6, True), (2.75, 0.4, False)),
        unit,
        4,
        pan=0.4,
    )
    strings, choir = Layer(), Layer()
    for i in range(3):
        strum(strings, WAR_BASS[i], unit, 4, DRIVING, i * 32 * unit)
        if verse(True, i == 2):
            sing(choir, moved(WAR[i], -12), unit, 32, i * 32 * unit, 6, "aa" if i else "oa")
    return [
        drums.echo(1.8, 0.3).at_level(-25),
        strings.echo(1.4, 0.24).at_level(-30),
        pipes(-29, tuple((line(WAR[i], unit, 32), i * 32 * unit, 0.3) for i in range(3))),
        choir.echo(2.4, 0.4).at_level(-28),
        signal(-30, ((CALL, unit, 28 * unit, -0.7), (CALL, unit, 60 * unit, 0.7), (ALARM, unit, 90 * unit, 0))),
        feet(-34, unit * 1.2, 1, "gallop"),
        fight(-34, 90),
        arrows(-37, ((6, -0.8), (20, 0.8), (32, -0.8))),
        cries(-34, ((0.3, 0), (13.4, -0.5), (26.8, 0.5)), 20),
        horses(-38, ((10, 0.8), (23, -0.8), (36, 0.5))),
    ]


def persepolis():
    """A feast that gets wilder, until the palace burns."""
    unit = LOOP_SECONDS / 192
    dance = (
        "E5 2, E5 1, F5 1, E5 1, D5 1, C5 2, D5 1, E5 3, D5 2, D5 1, E5 1, D5 1, C5 1, B4 2, C5 1, D5 3, "
        "C5 2, C5 1, D5 1, C5 1, B4 1, A4 2, B4 1, C5 3, B4 2, A4 1, G#4 2, B4 1, A4 5, - 1"
    )
    wilder = (
        "A4 1, C5 1, E5 1, D5 2, C5 1, B4 2, C5 1, D5 3, E5 1, E5 1, E5 1, F5 2, E5 1, D5 2, C5 1, D5 3, "
        "E5 2, D5 1, C5 1, B4 1, A4 1, G#4 2, A4 1, B4 3, C5 1, B4 1, A4 1, B4 2, G#4 1, A4 5, - 1"
    )
    goblet = (
        (0, 1, "goblet"),
        (1, 0.4, "goblet edge"),
        (2, 0.6, "goblet high"),
        (3, 0.8, "goblet"),
        (4, 0.5, "goblet high"),
        (5, 0.6, "goblet edge"),
        (0, 0.5, "tambourine"),
        (3, 0.35, "shake"),
    )
    drums = rhythm(goblet, 6, unit)
    strings = strum(Layer(), "A A G G F F E A " * 4, unit, 6, RIDING)
    part, more = line(dance, unit, 48), line(wilder, unit, 48)
    lyres = Layer(HARP).play(part, 0, 1, 0.4, 1.5).play(more, 96 * unit, 1, 0.4, 1.5)
    burning = background("fire", 0, level=-30, low=90)
    burning.sound *= np.interp(np.arange(len(burning.sound)) / RATE % 40, (0, 6, 26, 37, 40), (0.35, 0.2, 1, 1, 0.35))[
        :, None
    ]
    return [
        burning,
        background("crowd", 5, level=-37, high=2500, seconds=60),
        drums.echo(1.5, 0.28).at_level(-28),
        strings.echo(1.4, 0.25).at_level(-31),
        lyres.echo(1.5, 0.28).at_level(-30),
        pipes(
            -29, tuple((verse((part, more, part), (more, part, more))[i - 1], i * 48 * unit, 0.3) for i in (1, 2, 3))
        ),
        cries(-37, ((19.5, 0.4), (29.5, -0.4), (37.5, 0)), 12, False),
        once(-36, "stones", ((27, -0.5), (34.5, 0.5)), 9.9, 3, 1),
    ]


def hindu_kush():
    """Hungry men in deep snow, one foot after the other."""
    unit = LOOP_SECONDS / 48
    chant = "E3 4, G3 2, A3 2, B3 4, A3 4, G3 2, A3 2, G3 2, F3 2, E3 6, - 2, B3 4, C4 2, B3 2, A3 4, G3 4"
    snow = "B3 4, A3 2, G3 2, A3 4, E3 4, G3 2, A3 2, B3 2, C4 2, B3 6, - 2, D4 4, C4 2, A3 2, G3 4, E3 4"
    drums = beat(Layer(), ((0, 1, True), (2, 0.55, True)), unit, 4)
    strings = strum(Layer(), "E A E A A F E E E C A G", unit, 4, ((0, "r", 0.8), (2, "f", 0.5)), ring=3)
    return [
        background("whistle", 2, level=-32),
        background("wind", 8, level=-35),
        drums.echo(3, 0.45).at_level(-30),
        sing(Layer(), verse(chant, snow), unit, 48, 0, 6, "ou").echo(3.5, 0.5).at_level(-27),
        strings.echo(3, 0.4).at_level(-34),
        feet(-35, unit, 1, high=1500),
        once(-39, "ice1", ((11, 0.6), (31, -0.6)), 0, 2.5, 0.8, 3, 0.5),
    ]


def jaxartes():
    """The riders of the steppe, who shoot and turn away."""
    unit = LOOP_SECONDS / 240
    ride, other = line(moved(RIDE, -5), unit, 96), line(moved(RIDE_AGAIN, -5), unit, 96)
    drums = beat(Layer(), ((0, 1, True), (2, 0.5, False), (3, 0.4, False), (4, 0.7, True), (5, 0.5, False)), unit, 6)
    strings = strum(Layer(), "A A G A A A G A", unit, 6, RIDING, 0, -5)
    for at in (48, 144):
        strum(strings, RIDE_BASS, unit, 6, RIDING, at * unit, -5)
    return [
        background("wind", 3, level=-38),
        drums.echo(1.5, 0.28).at_level(-28),
        strings.echo(1.4, 0.25).at_level(-29),
        pipes(-29, ((verse(ride, other), 48 * unit, 0.3), (verse(other, ride), 144 * unit, -0.3))),
        Layer()
        .add(syrinx(steps(moved(verse(RIDE_AGAIN, RIDE), 7), unit), 0.6), 144 * unit, pan=0.5)
        .echo(2, 0.35)
        .at_level(-34),
        feet(-32, unit, 3, "gallop"),
        arrows(-33, ((2, -0.8), (11, 0.8), (19, -0.8), (27, 0.8), (35, -0.8))),
        cries(-39, ((5.5, 0.7), (24, -0.7)), 10),
        horses(-38, ((8, 0.6), (30, -0.6))),
    ]


def maracanda():
    """Too much wine, a quarrel, a spear. Then nothing but a heart."""
    unit = LOOP_SECONDS / 80
    song = "A4 1, B4 1, C5 2, B4 1, A4 1, G#4 2, A4 1, B4 1, C5 1, D5 1, E5 4"
    toast = "E5 1, D5 1, C5 1, B4 1, C5 2, A4 2, B4 1, C5 1, D5 1, B4 1, A4 4"
    angry = "E5 1, F5 1, E5 1, D#5 1, E5 1, F5 1, E5 1, D#5 1, E5 1, F5 1, G#5 1, F5 1, E5 4"
    strings = Layer().play(line(song, unit, 16), 0, 0.9, 0.3, 2).play(line(song, unit, 16), 16 * unit, 0.9, 0.3, 2)
    strum(strings, "A E A E A E A E", unit, 4, ((0, "r", 0.9), (1, "o", 0.5), (2, "f", 0.6), (3, "o", 0.5)))
    strings.play(line("A2+E3 8, F2+C3 8, D3+A3 8, E2+B2 8", unit, 32), 48 * unit, 0.8, 0, 4)
    drums = beat(Layer(), ((0, 0.6, True), (1, 0.35, False), (2, 0.5, False), (3, 0.35, False)), unit, 4, 0, 8)
    for i in range(24):
        drums.add(hit("small", 0.25 + 0.03 * i), (32 + i / 2) * unit, pan=0.2)
    drums.add(war_drum(), 45 * unit)
    for i in range(8):
        for at, strength in ((0, 0.8), (0.6, 0.5)):
            drums.add(hit("heart", strength), (48 + 4 * i + at) * unit)
    # The feast falls silent.
    feast = background("crowd", 5, level=-33, high=3000, seconds=60)
    feast.sound *= np.interp(
        np.arange(len(feast.sound)) / RATE % 40, (0, 1.5, 21, 22.5, 38, 40), (0.5, 1, 1, 0.02, 0.02, 0.5)
    )[:, None]
    spear = Layer().add(fade(recording("whoosh2", 1.2, 0.6), 0.05, 0.2), 44.3 * unit)
    return [
        feast,
        strings.echo(1.8, 0.32).at_level(-28),
        drums.echo(1.7, 0.3).at_level(-29),
        pipes(
            -30,
            (
                (line(verse(song, toast), unit, 16), 16 * unit, 0.3),
                (line(angry, unit, 16), 30 * unit, -0.3),
                (
                    line(verse("E4 6, D4 2, C4 8, A3 6, C4 2, B3 8", "A4 6, G4 2, F4 8, E4 4, D4 4, E4 8"), unit, 32),
                    48 * unit,
                    0.2,
                ),
            ),
            2.4,
            0.4,
        ),
        spear.echo(2, 0.4).at_level(-33),
    ]


def hydaspes():
    """Elephants in a storm, and the drums of India."""
    unit = LOOP_SECONDS / 112
    drums = Layer()
    for bar in range(16):
        # Seven beats, as three and four.
        for at, name, strength in (
            (0, "goblet", 1), (1, "goblet high", 0.4), (1.5, "goblet edge", 0.45), (2, "goblet high", 0.5),
            (3, "goblet", 0.9), (4, "goblet edge", 0.45), (4.5, "goblet high", 0.4), (5, "goblet", 0.6),
            (6, "goblet edge", 0.5), (6.5, "goblet edge", 0.4),
        ):  # fmt: skip
            drums.add(hit(name, strength), (bar * 7 + at) * unit, pan=0.3 if "edge" in name else -0.2)
        drums.add(war_drum(), bar * 7 * unit)
        drums.add(hit("clash" if bar % 4 == 0 else "cymbals", 0.3), (bar * 7 + 3) * unit, pan=0.5)
    tune = (
        "D5 2, D#5 1, D5 2, C5 2, A#4 3, A4 2, G4 2, A4 3, A#4 2, C5 2, D5 5, - 2, "
        "G5 3, F5 2, D#5 2, D5 3, C5 2, A#4 2, A4 3, C5 1, A#4 1, A4 2, G4 5, - 2"
    )
    charge = (
        "G4 3, A#4 2, A4 2, G4 3, D5 2, D#5 2, D5 3, C5 2, A#4 2, D5 5, - 2, "
        "D#5 2, D5 1, C5 2, D5 2, A#4 3, C5 2, A4 2, A#4 2, A4 1, G4 2, F4 2, G4 5, - 2"
    )
    part, more = line(tune, unit, 56), line(charge, unit, 56)
    strings = strum(
        Layer(),
        "G G D G C G D G " * 2,
        unit,
        7,
        ((0, "r", 1), (1.5, "f", 0.5), (3, "o", 0.8), (4, "r", 0.5), (5, "f", 0.6), (6, "o", 0.5)),
    )
    beasts = Layer()
    for at, pan in turned(((3, -0.6), (4.1, -0.2), (14.5, 0.7), (22, -0.8), (23.2, 0.3), (33, 0.5), (34.4, -0.4))):
        beasts.add(elephant(), at, random.uniform(0.6, 1), pan)
    return [
        background("storm", 5, level=-33),
        drums.echo(1.6, 0.28).at_level(-26),
        strings.echo(1.5, 0.25).at_level(-31),
        pipes(-29, ((verse(part, more), 0, 0.3), (verse(more, part), 56 * unit, -0.3))),
        beasts.echo(2.2, 0.45).at_level(-31),
        once(-33, "thunder1", ((10, -0.4),), 0, 8, 3, 2, 0.2),
        fight(-36, 55),
        cries(-38, ((8, 0.4), (28, -0.4)), 14),
    ]


def pipe_home(layer, text, unit, length, *_):
    """A single player takes over from the singers."""
    return layer.add(aulos(line(moved(text, 12), unit, length), 0.6), pan=0.2)


def hyphasis():
    """Rain, and soldiers who only want to go home. The war tune will not start."""
    unit = LOOP_SECONDS / 64
    home = (
        "E3 4, A3 4, B3 2, C4 2, B3 4, A3 4, G3 4, E3 6, - 2, F3 4, A3 4, C4 2, B3 2, A3 4, G3 2, F3 2, E3 4, E3 6, - 2"
    )
    strings = strum(
        Layer(),
        "A A G E F C E E F F C A D E A E",
        unit,
        4,
        ((0, "r", 0.7), (1, "f", 0.35), (2, "o", 0.5), (3, "f", 0.35)),
        ring=3,
    )
    drums = Layer()
    for at in (0, 32):
        for i, strength in ((0, 0.8), (3, 0.5), (4, 0.7)):
            drums.add(war_drum(strength), (at + i) * unit)
    return [
        background("storm", 20, level=-33, high=3500),
        verse(sing, pipe_home)(Layer(), home, unit, 64, 0, 7, "ou").echo(2.6, 0.42).at_level(-27),
        strings.echo(2.2, 0.36).at_level(-30),
        drums.echo(3, 0.5).at_level(-34),
        signal(-39, (("A3 1, E4 1, A4 6", unit, 29 * unit, 0.8), ("A3 1, E4 1, E4 6", unit, 61 * unit, 0.8)), echo=6),
    ]


def malli():
    """Alone against a city, until the arrow hits."""
    unit = LOOP_SECONDS / 112
    drums = beat(Layer(), ATTACK, unit, 4, 0, 18)
    strings = strum(Layer(), "A A F E A A F E A A F E A A F E D E", unit, 4, DRIVING)
    tense = "A4 1, C5 1, B4 1, A4 1, C5 1, D5 1, E5 2, A4 1, C5 1, B4 1, A4 1, F5 1, E5 1, D#5 1, E5 1"
    parts = [(line(tense, unit, 16), at * unit, 0.3) for at in (16, 48)]
    parts += [(line(WAR[verse(0, 2)], unit, 32), 72 * unit + 1.4, -0.3)]
    # The arrow hits, and he hears his heart.
    for i in range(10):
        for at, strength in ((0, 0.9), (0.7, 0.55)):
            drums.add(hit("heart", strength), (72 + 4 * i + at) * unit)
    battle = fight(-32, 85, 0, 26)
    choir = sing(Layer(), "A3 8, F3 4, E3 4, " * 4 + "D3 4, E3 4", unit, 72, 0, 6, "aa")
    late = sing(Layer(), "- 4, A3 12, E3 4, D3 4, F3 4, E3 8, A3 4", unit, 40, 72 * unit, 5, "ou")
    volleys = arrows(-35, ((1, 0.8), (7, -0.8), (13, 0.8), (19, -0.8), (24.6, 0.3)), 16)
    return [
        drums.echo(1.6, 0.28).at_level(-27),
        strings.echo(1.3, 0.22).at_level(-29),
        pipes(-30, parts, 2, 0.36),
        choir.echo(2, 0.35).at_level(-31),
        late.echo(3, 0.5).at_level(-32),
        battle,
        volleys,
        once(-34, "target", ((71.6 * unit, 0),), 0.8, 0.4, 0.2, 2.5, 0.5),
        cries(-36, ((3, -0.5), (16, 0.5), (25.8, 0)), 14),
    ]


def indus():
    """Down the river to an ocean that comes and goes."""
    unit = LOOP_SECONDS / 96
    song = (
        "D3 3, E3 3, F3 2, G3 1, A3 3, C4 2, B3 1, A3 3, G3 3, A3 3, "
        "D4 3, C4 3, A3 2, G3 1, G3 3, F3 2, E3 1, F3 2, E3 1, D3 6"
    )
    sea = (
        "A3 3, G3 2, A3 1, C4 3, D4 3, C4 2, A3 1, G3 3, F3 3, G3 3, "
        "A3 2, A3 1, G3 3, F3 3, D3 3, E3 2, F3 1, F3 2, E3 1, D3 6"
    )
    choir = sing(Layer(), verse(song, sea), unit, 48, 0, 5)
    sing(choir, verse(sea, song), unit, 48, 48 * unit, 6)
    drums = beat(Layer(), ((0, 0.9, True), (3, 0.6, True), (5, 0.35, False)), unit, 6)
    strings = strum(Layer(), "D F A G D G D D " * 2, unit, 6, RIDING, ring=2)
    return [
        background("waves", 2, level=-30),
        background("rowing", 5, level=-36),
        background("gulls", 5, level=-42, seconds=60),
        drums.echo(1.8, 0.3).at_level(-30),
        choir.echo(2, 0.35).at_level(-28),
        strings.echo(1.7, 0.3).at_level(-30),
        pipes(-32, ((line(moved(verse(sea, song), 12), unit, 48), 48 * unit, 0.35),)),
        signal(-39, (("D4 1, A4 1, D5 4", 3 * unit, 24 * unit, -0.8),), echo=5),
    ]


def gedrosia():
    """Sixty days of sand. What is left of the war tune, and of the army."""
    unit = LOOP_SECONDS / 48
    tune = "- 4, A4 3, B4 1, C5 2, B4 2, A4 3, - 1, E4 4, - 4, F4 3, E4 1, D4 2, F4 2, E4 6, - 2, A4 2, G#4 2, E4 4"
    thirst = (
        "E5 3, D5 1, C5 2, A4 2, B4 6, - 2, - 4, A4 2, G4 2, F4 3, E4 1, F4 2, A4 2, B4 4, - 2, C5 2, A4 2, G#4 2, A4 4"
    )
    strings = Layer().play(line("A2 8, A2 8, E2 8, D3 8, A2 8, E2 8", unit, 48), 0, 0.8, -0.2, 5)
    drums = beat(Layer(), ((0, 0.8, True), (2.5, 0.35, False)), unit, 4)
    return [
        background("wind", 2, level=-29, high=3000),
        background("cicadas", 3, level=-43),
        pipes(-29, ((line(verse(tune, thirst), unit, 48), 0, 0.3),), 3.5, 0.5),
        drums.echo(2.6, 0.42).at_level(-32),
        strings.echo(3, 0.4).at_level(-32),
        feet(-37, unit, 1, high=1800),
        sing(Layer(), "A2 16, E3 16, A2 16", unit, 48, 0, 4, "uu").echo(4, 0.6).at_level(-35),
    ]


def susa():
    """Eighty weddings on one day: the war tune learns to dance."""
    unit = LOOP_SECONDS / 192
    dance = (
        "D5 2, E5 1, F#5 3, E5 2, D5 1, C#5 3, D5 2, C#5 1, B4 2, C#5 1, A4 5, - 1, "
        "D5 2, E5 1, F#5 2, G5 1, F#5 3, E5 3, D5 2, C#5 1, E5 2, C#5 1, D5 5, - 1"
    )
    bride = (
        "F#5 2, E5 1, D5 2, C#5 1, B4 2, C#5 1, D5 3, E5 2, F#5 1, E5 2, D5 1, C#5 5, - 1, "
        "A4 2, B4 1, C#5 2, D5 1, E5 3, F#5 2, G5 1, F#5 2, E5 1, D5 2, C#5 1, D5 5, - 1"
    )
    part, more = line(dance, unit, 48), line(bride, unit, 48)
    drums = beat(Layer(), ((0, 0.8, True), (1, 0.3, False), (2, 0.5, False), (3, 0.6, False), (5, 0.5, False)), unit, 6)
    strings = strum(Layer(), "D A B A D D A D " * 4, unit, 6, RIDING)
    lyres = Layer()
    for i in range(4):
        lyres.play((part, more)[(i + i // 2) % 2], i * 48 * unit, 1, 0.4, 1.5)
    clapping = Layer()
    for i in range(64):
        for pan in (-0.6, 0, 0.6):
            clapping.add(hit("clap"), i * 3 * unit + random.uniform(0, 0.03), 1, pan)
    return [
        background("crowd", 5, level=-36, high=3000, seconds=60),
        drums.echo(1.5, 0.28).at_level(-29),
        strings.echo(1.5, 0.26).at_level(-30),
        lyres.echo(1.6, 0.3).at_level(-30),
        pipes(-30, ((verse(more, part), 48 * unit, 0.3), (verse(part, more), 144 * unit, 0.3))),
        Layer().add(syrinx(steps(verse(dance, bride), unit), 0.6), 96 * unit, pan=-0.4).echo(1.8, 0.35).at_level(-30),
        clapping.echo(1.2, 0.3).at_level(-39),
    ]


def babylon():
    """The soldiers file past his bed, one by one."""
    unit = LOOP_SECONDS / 48
    strings = Layer().play(
        line(
            "A2+E3 4, A3 2, E3 2, F2+C3 4, A3 2, C3 2, D3+A3 4, E2+B2 4, E2+B2 4, E3 2, B2 2, A2+E3 4, A3 2, E3 2, E2+B2 4, E3 4",
            unit,
            48,
        ),
        0,
        0.8,
        -0.2,
        4.5,
    )
    drums = Layer()
    for i in range(12):
        for at, strength in ((0, 0.9), (0.5, 0.55)):
            # It grows weaker.
            drums.add(hit("heart", strength * (1 - i / 20)), (i * 4 + at) * unit)
    tune = "A4 3, B4 1, C5 4, A4 6, - 2, F4 3, A4 1, G#4 4, B4 6, - 2, C5 2, B4 2, A4 4, G#4 2, B4 2, E4 4"
    farewell = "E5 3, D5 1, C5 4, B4 4, A4 4, C5 3, B4 1, A4 4, G#4 6, - 2, A4 2, B4 2, C5 2, A4 2, F4 2, D4 2, E4 4"
    return [
        background("night", 6, level=-37),
        background("fire", 10, level=-40, low=150),
        strings.echo(3, 0.42).at_level(-28),
        drums.echo(2.2, 0.35).at_level(-31),
        pipes(-30, ((line(verse(tune, farewell), unit, 48), 0, 0.2),), 3.2, 0.48),
        sing(Layer(), "A3 8, F3 8, D3 4, E3 12, A3 8, E3 8", unit, 48, 0, 5, "ou").echo(3.5, 0.5).at_level(-32),
        feet(-41, unit, 2, high=1200),
        once(-42, "crow", ((17, 0.7),), 0, 1.6, 0.4, 3, 0.6),
    ]


def ending():
    """The war tune once more, slowly, for all the dead."""
    unit = LOOP_SECONDS / 64
    drums = beat(Layer(), ((0, 1, True), (3, 0.4, False), (3.5, 0.5, False)), unit, 4)
    strings, choir = Layer(), Layer()
    arpeggio = ((0, "r", 0.9), (1, "f", 0.5), (2, "o", 0.6), (3, "f", 0.5))
    for i, part in ((0, 0), (1, 2)):
        strum(strings, WAR_BASS[part], unit, 4, arpeggio, i * 32 * unit, ring=3)
    if verse(True, False):
        sing(choir, moved(WAR[0], -12), unit, 32, 0, 5, "ou")
    sing(choir, moved(WAR[2], -12), unit, 32, 32 * unit, 7)
    return [
        background("wind", 4, level=-41),
        drums.echo(2.6, 0.42).at_level(-29),
        strings.echo(2.4, 0.38).at_level(-29),
        choir.echo(3, 0.45).at_level(-28),
        pipes(-31, ((line(WAR[verse(2, 0)], unit, 32), verse(32, 0) * unit, 0.3),), 2.8, 0.45),
        signal(-37, (("A3 2, E4 2, A4 6", unit, 26 * unit, -0.7), ("A3 2, E4 2, A4 6", unit, 58 * unit, 0.7)), echo=5),
    ]


TRACKS = {
    f.__name__.replace("_", "-"): f
    for f in (
        intro,
        pella,
        maedi,
        chaeronea,
        danube,
        granicus,
        gordion,
        issus,
        tyre,
        alexandria,
        siwa,
        gaugamela,
        persepolis,
        hindu_kush,
        jaxartes,
        maracanda,
        hydaspes,
        hyphasis,
        malli,
        indus,
        gedrosia,
        susa,
        babylon,
        ending,
    )
}

if __name__ == "__main__":
    main("alexander", TRACKS)

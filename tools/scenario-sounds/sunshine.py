"""Music for the tour of 2026: dreamy pop, all of it our own.

It borrows the instruments of today's pop, but no melody, chord sequence or
recording of the singer. Those who own her songs can hear them instead: see
apps/web/own-music/README.md.

In the second verse, the tune gets small notes, the patterns turn round and the
beat rests for two bars.
"""

import numpy as np

from synth import (
    LOOP_SECONDS,
    RATE,
    Layer,
    background,
    band,
    drift,
    fade,
    graced,
    hz,
    main,
    named,
    number,
    random,
    steps,
    verse,
    voice,
)

NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"]
QUALITIES = {
    "": (0, 4, 7),
    "m": (0, 3, 7),
    "maj7": (0, 4, 7, 11),
    "m7": (0, 3, 7, 10),
    "add9": (0, 4, 7, 14),
    "m9": (0, 3, 7, 10, 14),
    "sus2": (0, 2, 7),
    "7": (0, 4, 7, 10),
}


def note(number):
    """60 is C4."""
    return f"{NAMES[number % 12]}{number // 12 - 1}"


def chord(name):
    """The root, from C3 on, and the steps above it: "F#m7"."""
    size = 2 if name[1:2] in ("#", "b") else 1
    root = NAMES.index(name[0]) + name[1:size].count("#") - name[1:size].count("b")
    return 48 + root % 12, QUALITIES[name[size:]]


def close(name, low=55):
    """The notes of a chord, all within one octave and a bit, from low on."""
    root, parts = chord(name)
    return sorted({low + (root + p - low) % 12 for p in parts})


# Instruments


def pad(frequency, seconds, bright=1400):
    """Two rows of slightly different saws, as in the synthesizers of the 80s."""
    size = int((seconds + 1.2) * RATE)
    time = np.arange(size) / RATE
    sound = np.zeros((size, 2))
    for side in (0, 1):
        for detune in (-0.004, 0.0015, 0.005):
            pitch = frequency * (1 + detune * (1 if side else -1)) * (1 + drift(size, 0.8, 0.0006))
            phase = 2 * np.pi * np.cumsum(pitch) / RATE + random.uniform(0, 6)
            for h in range(1, int(min(14, bright * 2.5 / frequency)) + 1):
                sound[:, side] += np.sin(h * phase) / h / (1 + (h * frequency / bright) ** 2)
    swell = 0.85 + 0.15 * np.sin(2 * np.pi * 0.17 * time)
    return fade(sound * swell[:, None] / 3, 0.5, 1.1)


def keys(frequency, seconds, strength=0.7):
    """An electric piano: a tine that rings, computed by phase modulation."""
    size = int((seconds + 1.4) * RATE)
    time = np.arange(size) / RATE
    tine = np.sin(2 * np.pi * frequency * 14 * time) * np.exp(-time * 16) * 0.25 * strength
    body = np.sin(2 * np.pi * frequency * time) * np.exp(-time * 1.4) * 1.1 * strength
    sound = np.sin(2 * np.pi * frequency * time + body + tine) * np.exp(-time * 1.5)
    release = np.clip(1 - (time - seconds) / 0.5, 0, 1)
    return fade(sound * release * strength, 0.003, 0.1)


def glass(frequency, seconds, strength=0.6):
    """A small bell."""
    size = int((seconds + 1.8) * RATE)
    time = np.arange(size) / RATE
    parts = ((1, 1, 2.2), (2.76, 0.35, 4), (5.4, 0.13, 8), (2, 0.2, 3))
    sound = sum(w * np.sin(2 * np.pi * frequency * m * time) * np.exp(-time * d) for m, w, d in parts)
    return fade(sound * strength, 0.002, 0.3)


def bass(frequency, seconds, strength=0.8):
    size = int((seconds + 0.08) * RATE)
    time = np.arange(size) / RATE
    phase = 2 * np.pi * frequency * time
    sound = np.sin(phase) + 0.35 * np.sin(2 * phase) + 0.14 * np.sin(3 * phase)
    return fade(np.tanh(1.3 * sound) * (0.65 + 0.35 * np.exp(-time * 3)) * strength, 0.008, 0.07)


def kick(strength=1.0):
    time = np.arange(int(0.42 * RATE)) / RATE
    phase = 2 * np.pi * np.cumsum(48 + 95 * np.exp(-time * 32)) / RATE
    return fade(np.sin(phase) * np.exp(-time * 8.5) * strength, 0.001, 0.06)


def clap(strength=0.7):
    time = np.arange(int(0.3 * RATE)) / RATE
    shape = np.exp(-time * 17) + sum(np.exp(-np.abs(time - t) * 260) for t in (0.0, 0.011, 0.023))
    return fade(band(random.normal(size=len(time)), 900, 6500) * shape * strength * 0.4, 0.001, 0.08)


def snap(strength=0.6):
    time = np.arange(int(0.16 * RATE)) / RATE
    tone = np.sin(2 * np.pi * 1750 * time) * np.exp(-time * 60)
    return fade(
        (0.5 * tone + band(random.normal(size=len(time)), 1500, 7000) * np.exp(-time * 48) * 0.5) * strength,
        0.001,
        0.04,
    )


def hat(strength=0.3, open_=False):
    time = np.arange(int((0.28 if open_ else 0.07) * RATE)) / RATE
    return fade(
        band(random.normal(size=len(time)), 7000) * np.exp(-time * (12 if open_ else 65)) * strength, 0.001, 0.02
    )


# The band


class Song:
    """Four beats a bar. The bars fill the loop exactly."""

    def __init__(self, bars, chords):
        self.bars, self.chords = bars, chords.split()
        self.bar = LOOP_SECONDS / bars
        self.beat = self.bar / 4
        assert bars % len(self.chords) == 0, "the chords do not fit the loop"

    def each(self):
        for i in range(self.bars):
            yield i, i * self.bar, self.chords[i % len(self.chords)]

    def pads(self, level=-31, bright=1400, low=52):
        layer = Layer()
        for _, at, name in self.each():
            for n in close(name, low):
                layer.add(pad(hz(note(n)), self.bar, bright), at, 0.3)
        return layer.echo(2.8, 0.35).at_level(level)

    def bass(self, level=-31, hits=((0, 1.5), (2.5, 1)), skip=0):
        layer = Layer()
        for i, at, name in self.each():
            if i < skip:
                continue
            root = chord(name)[0] - 12
            for beat, length in hits:
                layer.add(bass(hz(note(root)), length * self.beat), at + beat * self.beat)
        return layer.at_level(level)

    def keys(self, level=-28, hits=((0, 1.6), (1.5, 0.9), (3, 0.8)), low=57, play=keys, pan=0.0):
        """Chords, in this rhythm. They move up a little in the second verse."""
        low += verse(0, 4)
        layer = Layer()
        for _, at, name in self.each():
            for beat, length in hits:
                for j, n in enumerate(close(name, low)):
                    strength = random.uniform(0.5, 0.75)
                    layer.add(
                        play(hz(note(n)), length * self.beat, strength), at + beat * self.beat + 0.006 * j, 0.4, pan
                    )
        return layer.echo(1.6, 0.25).at_level(level)

    def arpeggio(self, level=-31, order=(0, 2, 1, 3, 2, 1, 3, 2), low=67, play=glass, per_beat=2):
        order = verse(order, order[::-1])
        layer = Layer()
        for _, at, name in self.each():
            notes = close(name, low)
            notes = [*notes, notes[0] + 12]
            for j in range(4 * per_beat):
                n = notes[order[j % len(order)] % len(notes)]
                layer.add(
                    play(hz(note(n)), 0.5 * self.beat, random.uniform(0.35, 0.6)),
                    at + j * self.beat / per_beat,
                    1,
                    0.5 * (-1) ** j,
                )
        # Answers that come back a beat and a half later.
        copy = layer.sound.copy()
        layer.sound += 0.35 * np.roll(copy, int(1.5 * self.beat * RATE), axis=0)
        return layer.echo(2.2, 0.35).at_level(level)

    def beat_(self, level=-27, kicks=(0, 2.5), claps=(1, 3), hats=2, swing=0.0, hit=clap, skip=0):
        """Swing delays every second hat, as part of its length."""
        layer = Layer()
        for i, at, _ in self.each():
            if i < skip or (i < 2 and verse(False, True)):
                continue
            for k in kicks:
                layer.add(kick(), at + k * self.beat)
            for c in claps:
                layer.add(hit(), at + c * self.beat, 0.8)
            for j in range(4 * hats):
                late = swing * (j % 2) / hats
                layer.add(hat(random.uniform(0.12, 0.26)), at + (j / hats + late) * self.beat, 1, 0.25)
            if i % 4 == 3 and hats:
                layer.add(hat(0.2, True), at + 3.5 * self.beat, 1, -0.25)
        return layer.echo(0.5, 0.1).at_level(level)

    def line(self, text, level=-28, play=None, pan=0.0, echo=(2.4, 0.4)):
        """A melody, its lengths in beats."""
        layer = Layer()
        notes = steps(text.rstrip(", "), self.beat)
        assert abs(sum(s for _, s in notes) - LOOP_SECONDS) < 1e-6, f"{sum(s for _, s in notes) / self.beat} beats"
        if all(" " not in name for name, _ in notes if name):
            told = graced([(number(name) if name else None, length) for name, length in notes], verse(0.15, 0.5))
            notes = [(named(pitch) if pitch else None, length) for pitch, length in told]
        if play is None:
            layer.add(voice([*notes, (None, 0.5)], "ua", vibrato=0.006, breath=0.12), 0, 1, pan)
        else:
            at = 0
            for name, seconds in notes:
                for n in name.split() if name else []:
                    layer.add(play(hz(n), seconds, random.uniform(0.55, 0.75)), at, 1, pan)
                at += seconds
        return layer.echo(*echo).at_level(level)

    def choir(self, level=-30, low=60, vowels="ou", enter=0):
        """Voices that join in one after another, as with a loop station."""
        layer = Layer()
        chords = [close(name, low)[:3] for _, _, name in self.each()]
        for k in range(3):
            for detune, pan in ((0.998, -0.6 + 0.4 * k), (1.003, 0.6 - 0.4 * k)):
                notes = [(note(c[k]) if i >= k * enter else None, self.bar) for i, c in enumerate(chords)]
                layer.add(voice([*notes, (None, 0.4)], vowels, vibrato=0.004, breath=0.12, tuned=detune), 0, 0.5, pan)
        return layer.echo(3, 0.45).at_level(level)


def arena(level=-43):
    """Thousands of people, far away and behind doors."""
    return background("crowd", 5, level=level, high=1100, seconds=60)


# The tracks. Bars are 40 seconds divided by their number: 16 is 96 beats a
# minute, 12 is 72, 20 is 120.


def intro():
    """An empty stage, then a light."""
    s = Song(12, "Ebadd9 Bbsus2 Cm7 Abmaj7")
    return [
        s.pads(-28, 1100),
        s.arpeggio(-33, (0, 1, 2, 3, 2, 1), per_beat=1),
        s.line("- 4, G5 3, F5 1, Eb5 4, - 4, " * 3, -31),
        arena(-41),
    ]


def oakland():
    """A choir that grows from one voice. Then the beat comes in."""
    s = Song(16, "Dmaj7 F#m7 Em7 Asus2")
    return [
        s.choir(-27, 57, enter=2),
        s.bass(-32, skip=8),
        s.beat_(-31, hit=snap, skip=8),
        s.keys(-33, ((0, 3),)),
        arena(-43),
    ]


def los_angeles():
    """Palms, sun, and a car with its roof down."""
    s = Song(16, "Fmaj7 G Am7 Em7")
    return [
        s.pads(-33),
        s.keys(-27, ((0.5, 0.4), (1.5, 0.4), (2.75, 0.4), (3.5, 0.4))),
        s.bass(-30, ((0, 0.7), (0.75, 0.6), (2, 0.7), (2.75, 0.9))),
        s.beat_(-28, (0, 1.75, 2.5), swing=0.12),
        s.line("- 4, E5 1.5, D5 0.5, B4 2, C5 3, - 5, " * 4, -31, glass, 0.2),
    ]


def austin():
    """Slow and dark, with sparks."""
    s = Song(14, "Bbm7 Gbmaj7")
    return [
        s.pads(-31, 700, 46),
        s.bass(-28, ((0, 2.4), (2.75, 1.2))),
        s.beat_(-28, (0, 1.5, 2.75), (2,), 4, swing=0.1),
        s.arpeggio(-34, (3, 0, 2, 1), 70),
        s.line("- 2, F4 1, Ab4 1, Bb4 3, - 1, " * 7, -32, keys, -0.2),
    ]


def sunrise():
    """The sun comes up over still water."""
    s = Song(12, "Gadd9 Cadd9 Em7 Dsus2")
    return [
        s.pads(-29, 1700),
        s.keys(-29, ((0, 1), (1, 1), (2, 2)), 62),
        s.line("- 2, B4 1, D5 1, G5 3, E5 1, F#5 2, D5 4, - 2, " * 3, -29),
        s.bass(-33, ((0, 3.6),)),
        background("night", 0, level=-46),
    ]


def atlanta():
    """Close harmony over a lazy beat, as in the soul of the 90s."""
    s = Song(12, "Abmaj7 Gm7 Cm9 Bbm7")
    return [
        s.keys(-27, ((0, 1.4), (1.66, 0.3), (2.66, 1.2))),
        s.bass(-29, ((0, 1.3), (1.66, 0.3), (2.66, 1))),
        s.beat_(-28, (0, 1.66, 2.66), (1, 3), 3, hit=snap),
        s.choir(-32, 63),
        s.line(
            "- 3, C6 0.33333333333333, Bb5 0.33333333333333, G5 0.33333333333334, Ab5 2, F5 2, Eb5 4, - 4, " * 3,
            -34,
            glass,
            0.3,
        ),
    ]


def new_york():
    """Night, windows, and a train above the street."""
    s = Song(18, "C#m7 Amaj7 E")
    return [
        s.pads(-33, 1200),
        s.keys(-28, ((0, 0.5), (0.75, 0.5), (1.5, 0.5), (2.25, 0.5), (3, 0.8)), 59),
        s.bass(-29, tuple((b / 2, 0.45) for b in range(8))),
        s.beat_(-27, (0, 1, 2, 3), (1, 3), 2),
        s.line("- 4, G#5 1, F#5 0.5, E5 1.5, C#5 1, B4 2, - 2, " * 6, -31, glass, -0.2),
    ]


def boston():
    """A ruin where flowers grow: one instrument after another."""
    s = Song(12, "Cadd9 Am7 Fmaj7")
    return [
        s.arpeggio(-28, (0, 1, 2, 3, 2, 1, 2, 3), 60, keys),
        s.arpeggio(-34, (3, 1, 2, 0), 72),
        s.pads(-33, 1500),
        s.line(
            "- 1, G4 1, E5 2, D5 1, C5 3, - 1, A4 1, C5 2, - 12, G4 1, A4 1, C5 2, E5 2, D5 2, C5 4, A4 4, G4 4, - 4, ",
            -30,
        ),
        background("forest", 0, level=-45),
    ]


def montreal():
    """Something new, a few hours early."""
    s = Song(20, "F#m7 Dmaj7 Aadd9 E")
    return [
        s.pads(-32, 1800),
        s.arpeggio(-31, (0, 2, 3, 2), 66, per_beat=4),
        s.bass(-29, ((0.5, 0.4), (1.5, 0.4), (2.5, 0.4), (3.5, 0.4))),
        s.beat_(-26, (0, 1, 2, 3), (1, 3), 2),
        s.line("- 4, C#5 2, E5 1, F#5 1, E5 4, - 4, " * 5, -31),
    ]


def chicago():
    """The last ten seconds before it starts, and then a house beat, born here."""
    s = Song(20, "Dm7 Bbmaj7 Gm7 Am7")
    return [
        s.keys(-27, ((0, 0.4), (0.75, 0.4), (1.5, 0.4), (2.5, 0.4), (3.25, 0.4)), 60),
        s.pads(-34, 1600),
        s.bass(-28, ((0.5, 0.35), (1, 0.35), (1.75, 0.35), (2.5, 0.35), (3.5, 0.35))),
        s.beat_(-26, (0, 1, 2, 3), (1, 3), 4, swing=0.15),
        arena(-41),
    ]


def london():
    """Two voices, and a light through the roof."""
    s = Song(12, "Bbadd9 F Gm7 Ebmaj7")
    return [
        s.pads(-29, 1500),
        s.keys(-30, ((0, 2), (2, 2)), 58),
        s.line(
            "- 2, F4 2, D5 3, C5 1, A4 4, - 2, Bb4 1, C5 1, D5 4, F5 3, D5 1, Bb4 4, - 4, D5 2, C5 2, A4 4, G4 4, Bb4 4, ",
            -28,
            pan=-0.35,
        ),
        s.line(
            "- 2, D4 2, Bb4 3, A4 1, F4 4, - 2, G4 1, A4 1, Bb4 4, A4 3, F4 1, G4 4, - 4, Bb4 2, A4 2, F4 4, D4 4, G4 4, ",
            -30,
            pan=0.35,
        ),
        s.bass(-33, ((0, 3.6),)),
        arena(-43),
    ]


def ending():
    """The names go by, as after a film."""
    s = Song(12, "Ebmaj7 Cm7 Abmaj7 Bbsus2")
    return [
        s.keys(-28, ((0, 1), (1, 1), (2, 1), (3, 1)), 60),
        s.pads(-31, 1100),
        s.beat_(-34, (0, 2.5), (1, 3), 2, hit=snap),
        s.bass(-32, ((0, 1.8), (2.5, 1.3))),
        s.line("- 8, Eb5 3, D5 1, Bb4 4, " * 3, -31),
    ]


TRACKS = {
    f.__name__.replace("_", "-"): f
    for f in (
        intro,
        oakland,
        los_angeles,
        austin,
        sunrise,
        atlanta,
        new_york,
        boston,
        montreal,
        chicago,
        london,
        ending,
    )
}

if __name__ == "__main__":
    main("sunshine", TRACKS)

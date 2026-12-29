"""Composes and mixes the sounds of the road to Vinland. See README.md."""

import sys

import numpy as np
from synth import (
    LOOP_SECONDS,
    Layer,
    background,
    bowed,
    drum,
    fade,
    flute,
    held,
    lur,
    recording,
    steps,
    syrinx,
    voice,
    write,
)

# "I dreamt a dream last night": the oldest known song of the Nordic
# countries, from the last page of the Codex Runicus (about 1300). It gives
# the pitches without their lengths, which are ours. 48 units.
DREAM = (
    "B3 1, B3 1, D4 2, C4 2, D4 2, B3 2, A3 2, G3 2, B3 2, "
    "D4 2, D4 2, D4 2, D4 2, B3 2, G3 4, "
    "B3 2, D4 2, C4 2, D4 2, D4 1, C4 1, B3 2, B3 1, A3 1, G3 1, B3 1, A3 2"
)

# Of our own, for the open sea: it comes back at several stops.
SEA = (
    "D4 3, E4 1, F4 2, E4 2, D4 2, C4 2, A3 4, "
    "D4 2, F4 2, G4 3, F4 1, E4 2, C4 2, D4 4"
)

SHIFT = {"C": "G", "D": "A", "E": "B", "F": "C", "G": "D", "A": "E", "B": "F#"}


def up(text, octaves=1):
    """The same line, higher."""
    return "".join(
        str(int(c) + octaves) if c.isdigit() and i and text[i - 1] in "ABCDEFG#b" else c
        for i, c in enumerate(text)
    )


def fifth(text):
    """The same line a fifth higher, as the voices of old Icelandic songs."""
    line = []
    for part in text.split(","):
        note, length = part.split()
        if note != "-":
            octave = int(note[-1]) + (note[0] in "FGAB")
            note = f"{SHIFT[note[0]]}{octave}"
        line.append(f"{note} {length}")
    return ", ".join(line)


def men(text, unit, at=0.0, layer=None, vowels="oa"):
    """A few men, half of them singing a fifth higher."""
    layer = layer or Layer()
    for line, pans in ((text, (-0.5, 0.15)), (fifth(text), (-0.1, 0.55))):
        for i, pan in enumerate(pans):
            sung = voice(steps(line, unit), vowels, 0.004, 0.07, deep=0.86)
            layer.add(sung, at + 0.05 * i, 0.8 if line is text else 0.6, pan)
    return layer


def beats(pattern, bars, unit, low=80, seconds=0.7, skin=0.3, pan=0.0):
    layer = Layer()
    size = LOOP_SECONDS / unit / bars
    for bar in range(bars):
        for beat, strength in pattern:
            layer.add(drum(low, seconds, strength, skin), (bar * size + beat) * unit, pan=pan)
    return layer


def ship(level=-41):
    """Ropes that creak, slower and deeper than in the recording."""
    return background("rope", 10, level=level, seconds=70, slower=1.4, low=120)


def once(layer, name, times, start=0.0, seconds=None, gain=1.0, out=0.1, **options):
    for at, pan in times:
        sound = recording(name, start, seconds, **options)
        layer.add(fade(sound, 0.01, out), at, gain, pan)
    return layer


def opening():
    unit = LOOP_SECONDS / 96
    lyre = Layer().play(steps(DREAM, unit), 0, ring=4).play(steps(DREAM, unit), 20, ring=4)
    lyre.play(steps("G2+D3 8, D3+A3 4, G2+D3 4, G2+D3 8, G2+D3 8, A2+E3 8, D3+A3 8", unit), 20, 0.7, -0.3, ring=4)
    pipe = Layer().add(flute(steps(up(DREAM), unit), 0.5), 20, pan=0.35)
    return [
        background("waves", level=-32),
        ship(),
        lyre.echo(2.2, 0.35).at_level(-27),
        pipe.echo(3, 0.5).at_level(-33),
        held(["G2", "D3"], -37),
    ]


def jaeren():
    unit = LOOP_SECONDS / 64
    tune = (
        "A4 2, B4 1, C5 1, D5 2, C5 1, B4 1, A4 2, G4 2, A4 3, - 1, "
        "E4 2, G4 1, A4 1, B4 2, A4 1, G4 1, E4 2, D4 2, E4 3, - 1"
    )
    pipe = Layer().add(flute(steps(tune, unit)), 0, pan=-0.2).add(flute(steps(tune, unit)), 20, pan=0.2)
    lyre = Layer()
    for i in range(4):
        lyre.play(steps("A3+E4 2, E4 1, G4 1, A3 2, E4 2, G3+D4 2, D4 1, G4 1, A3 2, E4 2", unit), i * 10, 0.8, 0.3)
    flock = Layer()
    for at, name, pan in ((4, "sheep1", -0.7), (13.5, "sheep3", 0.6), (24, "sheep5", -0.4), (33.5, "sheep2", 0.8)):
        flock.add(recording(name), at, pan=pan)
    return [
        background("shore", 20, level=-34, seconds=50),
        pipe.echo(2, 0.35).at_level(-28),
        lyre.echo(1.8, 0.3).at_level(-31),
        flock.echo(1.5, 0.3).at_level(-38),
        held(["A2", "E3"], -40),
    ]


def haukadalur():
    unit = 0.625
    drums = beats(((0, 1), (3, 0.5), (4, 0.75), (6, 0.35), (7, 0.55)), 8, unit, 68, 1.1)
    fiddle = Layer()
    feud = "D3 3, E3 1, F3 2, E3 1, D3 1, C3 2, D3 2, A3 3, - 1, G3 2, F3 1, E3 1, F3 2, D3 2, C3 1, E3 1, D3 5, - 1"
    fiddle.add(bowed(steps(feud, unit), under="D3"), 0, pan=-0.2)
    fiddle.add(bowed(steps(feud, unit), under="A2"), 20, pan=0.2)
    clash = Layer()
    once(clash, "sword", ((8.2, -0.6), (9.0, 0.5), (18.9, 0.6), (28.7, -0.3), (29.3, 0.4), (38.1, -0.5)))
    once(clash, "swordair", ((7.8, 0.5), (18.4, -0.5), (28.2, 0.3)), gain=0.6)
    return [
        background("fire", level=-33, low=120),
        drums.echo(1.8, 0.3).at_level(-32),
        fiddle.echo(2.2, 0.35).at_level(-28),
        clash.echo(2.5, 0.6).at_level(-39),
        held(["D2", "A2"], -39, 300),
    ]


def snaefellsjokull():
    """They row out, singing to the strokes."""
    unit = LOOP_SECONDS / 64
    song = men(SEA, unit)
    men(SEA, unit, 20, song)
    strokes = beats(((0, 1), (2, 0.45)), 16, unit, 60, 1.1, 0.12)
    horn = Layer().add(lur(steps("D3 2, A3 3, D4 5", 0.8)), 0.5, pan=0.6)
    horn.add(lur(steps("A3 2, D4 3, A3 5", 0.8)), 20.5, pan=-0.6)
    return [
        background("rowing", level=-34),
        background("gulls", 0, level=-41, seconds=45),
        song.echo(1.8, 0.3).at_level(-26),
        strokes.echo(1.5, 0.25).at_level(-33),
        horn.echo(5, 0.8, 3000).at_level(-37),
        held(["D2", "A2"], -39),
    ]


def gunnbjorn():
    crack = Layer()
    once(crack, "ice1", ((3, -0.6), (17.5, 0.5), (29, -0.2)), slower=2.6, low=35, out=0.5)
    once(crack, "ice3", ((11, 0.7), (23.5, -0.7), (35.5, 0.3)), slower=3.2, low=35, out=0.5)
    for at in (3.1, 11.2, 29.1):
        crack.add(drum(46, 3, 1, 0.3), at)
    horn = Layer()
    for at, line in ((6, "D3 4, A3 5"), (20, "A3 3, D4 6"), (32, "D3 6")):
        horn.add(lur(steps(line, 1)), at, pan=0.2)
    high = Layer()
    for at, line in ((0, "A4 6, Bb4 5"), (13, "D5 5, C5 6"), (26, "A4 6, F4 6")):
        high.add(voice(steps(line, 1), "uo", 0.005, 0.2), at, pan=-0.3)
    return [
        background("whistle", level=-33),
        background("wind", 5, level=-35, low=90),
        crack.echo(6, 0.7, 5000).at_level(-29),
        horn.echo(7, 0.8, 2500).at_level(-29),
        high.echo(7, 0.85).at_level(-35),
        held(["D2", "A2", "D3"], -33, 260, 5),
    ]


def brattahlid():
    """Only the five notes of the pan pipes found in York: A B C D E."""
    unit = LOOP_SECONDS / 64
    tune = (
        "A4 2, C5 1, D5 1, E5 3, D5 1, C5 2, D5 1, C5 1, B4 3, - 1, "
        "A4 2, B4 1, C5 1, D5 2, C5 1, B4 1, C5 1, B4 1, A4 1, B4 1, A4 3, - 1"
    )
    pipes = Layer().add(syrinx(steps(tune, unit)), 0, pan=-0.25).add(syrinx(steps(tune, unit)), 20, pan=0.25)
    lyre = Layer()
    for i in range(4):
        lyre.play(steps("A2+E3 2, A3 1, E4 1, C4 2, E4 2, G2+D3 2, G3 1, D4 1, E3+B3 2, E4 2", unit), i * 10, ring=3.5)
    farm = once(Layer(), "cow1", ((6, -0.7), (27, 0.6)))
    once(farm, "cow2", ((17, 0.8),))
    once(farm, "sheep2", ((11.5, 0.3), (34, -0.5)), gain=1.6)
    return [
        background("brook", 5, level=-37),
        pipes.echo(2.4, 0.4).at_level(-28),
        lyre.echo(2, 0.35).at_level(-29),
        farm.echo(3, 0.45).at_level(-39),
        held(["A2", "E3"], -40),
    ]


def eyrarbakki():
    unit = LOOP_SECONDS / 96
    tune = (
        "D4 2, F4 1, G4 2, F4 1, E4 2, C4 1, D4 3, A4 2, G4 1, F4 2, G4 1, E4 2, D4 1, D4 3, "
        "F4 2, G4 1, A4 2, C5 1, A4 2, G4 1, F4 3, G4 2, F4 1, E4 2, C4 1, D4 3, D4 3"
    )
    lyre = Layer().play(steps(tune, unit), 0, pan=-0.2, ring=2.5).play(steps(tune, unit), 20, pan=-0.2, ring=2.5)
    for i in range(4):
        lyre.play(steps("D3+A3 6, C3+G3 6, D3+A3 6, C3+G3 3, D3+A3 3", unit), i * 10, 0.6, 0.3)
    pipe = Layer().add(flute(steps(up(tune), unit), 0.5), 20, pan=0.35)
    return [
        background("gulls", 0, level=-39, seconds=45),
        background("waves", 5, level=-38),
        background("crowd", 5, level=-44, high=1500, seconds=60),
        ship(-42),
        lyre.echo(1.6, 0.3).at_level(-27),
        pipe.echo(2, 0.4).at_level(-33),
        beats(((0, 1), (3, 0.5)), 16, unit, 90, 0.5, pan=0.2).echo(1.2, 0.25).at_level(-36),
    ]


def newfoundland():
    """Fog: a horn asks, and nothing answers but birds from a forest."""
    horn = Layer()
    for at, line, pan in ((1, "A3 5", -0.5), (14, "A3 2, D4 4", -0.5), (28, "A3 5", -0.4)):
        horn.add(lur(steps(line, 1)), at, pan=pan)
    lyre = Layer()
    lost = "D4 3, E4 2, A4 4, G4 3, E4 4, - 3, C5 3, B4 2, G4 4, A4 6, - 2"
    lyre.play(steps(lost, 0.55), 3, ring=5, pan=0.25).play(steps(lost, 0.55), 22, ring=5, pan=-0.1)
    land = Layer()
    for at, line in ((18, "E4 4, G4 3, A4 6"), (31, "D4 4, E4 6")):
        land.add(voice(steps(line, 1), "uo", 0.006, 0.12), at, pan=0.3)
    return [
        background("waves", 8, level=-34, high=1800),
        background("forest", 5, level=-42, low=700),
        ship(-39),
        horn.echo(6, 0.85, 2200).at_level(-31),
        lyre.echo(4.5, 0.65, 5000).at_level(-28),
        land.echo(6, 0.8).at_level(-35),
        held(["D2", "A2", "E3"], -36, 400, 5),
    ]


def herjolfsnes():
    unit = LOOP_SECONDS / 64
    lyre = Layer().play(steps(SEA, unit), 0, ring=4).play(steps(SEA, unit), 20, ring=4)
    lyre.play(steps("D3+A3 8, A2+E3 8, G2+D3 8, A2+E3 4, D3+A3 4", unit), 0, 0.7, -0.3, ring=4)
    lyre.play(steps("D3+A3 8, F3+C4 8, G2+D3 8, A2+E3 4, D3+A3 4", unit), 20, 0.7, -0.3, ring=4)
    fiddle = Layer().add(bowed(steps(SEA, unit), 0.5, "D3"), 20, pan=0.3)
    return [
        background("fire", level=-34, low=150),
        background("shore", 60, level=-38, seconds=50),
        lyre.echo(1.8, 0.3).at_level(-26),
        fiddle.echo(2.2, 0.4).at_level(-33),
        held(["D3", "A3"], -40),
    ]


def nidaros():
    """The new faith: a bell, and singing as in a church of wood."""
    unit = LOOP_SECONDS / 56
    chant = (
        "D3 2, E3 1, F3 1, G3 2, F3 1, E3 1, F3 2, D3 3, - 1, "
        "F3 1, G3 1, A3 2, G3 1, F3 1, G3 1, E3 1, D3 4, - 2"
    )
    song = men(chant, unit, 0.5)
    men(chant, unit, 20.5, song, "ua")
    bell = once(Layer(), "bell", ((0, 0.5),), 5, 12, out=6)
    once(bell, "bell", ((20, 0.5),), 5, 12, gain=0.8, out=6)
    return [
        background("crowd", 20, level=-46, high=1200, seconds=60),
        background("fire", 3, level=-41, low=200, seconds=30),
        song.echo(4.5, 0.6, 4000).at_level(-26),
        bell.echo(4, 0.5).at_level(-37),
        held(["D2", "A2"], -38),
    ]


def hooves(at, seconds, layer, pan):
    """The even four beats of an Icelandic horse, passing from side to side."""
    for i in range(int(seconds / 0.17)):
        share = i * 0.17 / seconds
        near = np.sin(np.pi * min(share, 0.75))
        strength = (0.9, 0.55, 0.75, 0.5)[i % 4] * (0.25 + 0.75 * near)
        layer.add(drum(150 + 25 * (i % 2), 0.09, strength, 0.8), at + i * 0.17, pan=pan * (1 - 2 * share))
    return layer


def homecoming():
    """The tune of the sea comes home to the farm. A ride breaks off."""
    unit = LOOP_SECONDS / 64
    lyre = Layer()
    for i in range(4):
        lyre.play(steps("D3+A3 2, D4 1, F4 1, C3+G3 2, E4 2, A2+E3 2, C4 1, E4 1, D3+A3 2, A3 2", unit), i * 10, ring=3.5)
    pipe = Layer().add(syrinx(steps(SEA, unit)), 0, pan=-0.25)
    fiddle = Layer().add(bowed(steps(SEA, unit), 0.5, "D3"), 20, pan=0.25)
    ride = hooves(9, 7, Layer(), -0.8)
    hooves(28, 5, ride, 0.8)
    # The fall.
    ride.add(drum(60, 0.8, 0.9, 0.3), 33.3, pan=-0.6)
    farm = once(Layer(), "cow2", ((4, 0.7),))
    once(farm, "sheep2", ((21, -0.6),), gain=1.6)
    return [
        background("brook", 12, level=-38),
        background("shore", 30, level=-41, seconds=50),
        lyre.echo(2, 0.35).at_level(-28),
        pipe.echo(2.4, 0.4).at_level(-29),
        fiddle.echo(2.6, 0.45).at_level(-30),
        ride.echo(1.2, 0.2).at_level(-36),
        farm.echo(3, 0.45).at_level(-40),
        held(["D3", "A3"], -41),
    ]


def helluland():
    fiddle = Layer()
    bare = "A3 5, G3 1, E3 4, - 2, D3 3, E3 1, G3 2, E3 5, - 2"
    fiddle.add(bowed(steps(bare, 0.8), under="E3"), 1, pan=-0.15)
    fiddle.add(bowed(steps("E4 4, D4 1, B3 4, - 2, A3 3, G3 1, A3 2, E3 6, - 2", 0.8), under="E3"), 20.5, pan=0.15)
    rock = Layer()
    for at, start, pan in ((9, 2, -0.6), (25, 9, 0.7), (37, 16, 0.1)):
        rock.add(fade(recording("stones", start, 3, slower=1.6, low=40), 0.02, 1), at, pan=pan)
    once(rock, "ice1", ((16, 0.6), (32, -0.6)), slower=2, low=40, out=0.4)
    return [
        background("wind", 0, level=-36, low=120),
        background("whistle", 5, level=-40),
        fiddle.echo(4.5, 0.55, 3800).at_level(-28),
        rock.echo(4.5, 0.6).at_level(-40),
        beats(((0, 1),), 8, 1, 50, 2.2, 0.15).echo(3, 0.4).at_level(-35),
        held(["E2", "B2"], -34, 260, 4),
    ]


def markland():
    unit = LOOP_SECONDS / 64
    pipe = Layer().add(flute(steps(up(SEA), unit)), 0, pan=-0.25)
    answer = "A4 3, G4 1, E4 2, G4 2, A4 2, C5 2, D5 4, C5 2, A4 2, G4 3, E4 1, F4 2, E4 2, D4 4"
    pipe.add(flute(steps(answer, unit)), 20, pan=0.25)
    lyre = Layer()
    for i in range(4):
        lyre.play(steps("D3 1, A3 1, D4 1, F4 1, E4 2, A3 2, C3 1, G3 1, C4 1, E4 1, D4 2, A3 2", unit), i * 10, pan=0.2 * (-1) ** i, ring=4)
    birds = once(Layer(), "crow", ((7, -0.8), (7.9, -0.8), (22, 0.7), (22.9, 0.7), (23.8, 0.7)))
    return [
        background("trees", 40, level=-36, seconds=60, high=4000),
        background("forest", 0, level=-37, low=500),
        background("waves", 3, level=-40),
        pipe.echo(3, 0.5).at_level(-28),
        lyre.echo(2.5, 0.4).at_level(-30),
        birds.echo(4, 0.7).at_level(-43),
        held(["D3", "A3"], -40),
    ]


def leifs_houses():
    """Winter work: the smith's hammer keeps the beat."""
    unit = 0.625
    forge = Layer()
    for i, start in enumerate((0.0, 8.0, 16.0, 21.0)):
        forge.add(fade(recording("anvil", start, 4.5, low=200), 0.05, 1.5), i * 10 + 5, pan=0.6)
    lyre = Layer()
    work = "G3+D4 2, D4 1, F4 1, G4 2, F4 1, D4 1, C4 2, D4 1, F4 1, D4 2, C4 1, D4 1"
    for i in range(4):
        lyre.play(steps(work, unit), i * 10, pan=-0.25, ring=3)
    song = men("G3 2, A3 1, C4 1, D4 3, C4 1, A3 2, C4 1, A3 1, G3 4", unit, 10)
    men("D4 2, C4 1, A3 1, C4 3, A3 1, G3 2, A3 1, C4 1, G3 4", unit, 30, song)
    return [
        background("fire", 0, level=-32, low=100),
        background("wind", 8, level=-42, high=900),
        forge.echo(1.5, 0.35).at_level(-37),
        lyre.echo(1.5, 0.3).at_level(-28),
        song.echo(1.6, 0.35).at_level(-29),
        beats(((0, 1), (2, 0.4), (4, 0.8), (6, 0.4)), 8, unit, 82, 0.7).echo(1.2, 0.25).at_level(-33),
        held(["G2", "D3"], -39),
    ]


def grapes():
    unit = LOOP_SECONDS / 96
    dance = (
        "G4 2, A4 1, B4 2, D5 1, C5 2, A4 1, B4 3, G4 2, A4 1, B4 1, A4 1, G4 1, E4 2, D4 1, G4 3, "
        "D5 2, B4 1, C5 2, A4 1, B4 1, A4 1, G4 1, A4 3, G4 2, A4 1, B4 2, D5 1, A4 2, F#4 1, G4 3"
    )
    lyre = Layer()
    for at in (0, 20):
        lyre.play(steps(dance, unit), at, pan=-0.2, ring=2)
        lyre.play(steps("G3+D4 6, C3+G3 6, G3+D4 6, D3+A3 6, G3+D4 6, D3+A3 6, C3+G3 6, D3+A3 3, G3+D4 3", unit), at, 0.6, 0.3)
    pipes = Layer().add(syrinx(steps(dance, unit)), 0, pan=0.3)
    pipes.add(flute(steps(up(dance), unit), 0.6), 20, pan=0.3)
    drums = beats(((0, 1), (2, 0.4), (3, 0.7), (5, 0.45)), 16, unit, 100, 0.4, 0.5, 0.15)
    return [
        background("forest", 5, level=-37, low=300),
        background("crowd", 5, level=-42, high=1800, seconds=60),
        lyre.echo(1.3, 0.25).at_level(-27),
        pipes.echo(1.5, 0.3).at_level(-30),
        drums.echo(1, 0.2).at_level(-33),
    ]


def hvalsey():
    """The last wedding: a bell and a song, then the wind has the church."""
    unit = LOOP_SECONDS / 96
    song = Layer()
    men(DREAM, unit * 1.1, 2, song, "ua")
    lyre = Layer().play(steps(DREAM, unit * 1.1), 2, ring=5)
    lyre.play(steps("G3 3, D4 3, B3 4, A3 3, G3 6", unit * 1.8), 25, 0.8, ring=5)
    bell = once(Layer(), "bell", ((0, 0.4),), 5, 9, out=5)
    once(bell, "bell", ((24, 0.4),), 5, 9, gain=0.6, out=5)
    wind = background("whistle", 5, level=-34)
    time = np.arange(len(wind.sound)) / len(wind.sound)
    # Rises when the song is over.
    wind.sound *= (0.35 + 0.65 * np.sin(np.pi * np.clip(time * 1.6 - 0.6, 0, 1)) ** 2)[:, None]
    return [
        wind,
        background("waves", 8, level=-39),
        song.echo(3.5, 0.55, 4000).at_level(-28),
        lyre.echo(3, 0.5).at_level(-29),
        bell.echo(5, 0.6).at_level(-36),
        held(["G2", "D3"], -37, 400, 4),
    ]


def ending():
    unit = LOOP_SECONDS / 96
    lyre = Layer().play(steps(DREAM, unit), 0, ring=4).play(steps(DREAM, unit), 20, 0.7, ring=4)
    bass = "G2+D3 8, D3+A3 4, G2+D3 4, G2+D3 8, G2+D3 8, A2+E3 8, D3+A3 8"
    lyre.play(steps(bass, unit), 0, 0.6, -0.3, ring=4).play(steps(bass, unit), 20, 0.6, -0.3, ring=4)
    singer = Layer().add(voice(steps(up(DREAM), unit), "oa", 0.008, 0.06), 20, pan=0.1)
    fiddle = Layer().add(bowed(steps(DREAM, unit), 0.4, "G3"), 0, pan=0.35)
    return [
        background("waves", 3, level=-34),
        lyre.echo(2.4, 0.4).at_level(-27),
        singer.echo(3.2, 0.5).at_level(-29),
        fiddle.echo(2.8, 0.45).at_level(-34),
        held(["G2", "D3"], -39),
    ]


TRACKS = {
    "intro": opening,
    "jaeren": jaeren,
    "haukadalur": haukadalur,
    "snaefellsjokull": snaefellsjokull,
    "gunnbjorn": gunnbjorn,
    "brattahlid": brattahlid,
    "eyrarbakki": eyrarbakki,
    "newfoundland": newfoundland,
    "herjolfsnes": herjolfsnes,
    "nidaros": nidaros,
    "homecoming": homecoming,
    "helluland": helluland,
    "markland": markland,
    "leifs-houses": leifs_houses,
    "grapes": grapes,
    "hvalsey": hvalsey,
    "ending": ending,
}

if __name__ == "__main__":
    folder, *names = sys.argv[1:]
    for name in names or TRACKS:
        write(f"{folder}/vinland-{name}.mp3", TRACKS[name]())
        print(name)

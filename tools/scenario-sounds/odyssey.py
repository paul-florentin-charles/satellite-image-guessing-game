"""Composes and mixes the sounds of the Odyssey. See README.md."""

import sys

from synth import (
    LOOP_SECONDS,
    Layer,
    aulos,
    background,
    drone,
    drum,
    fade,
    recording,
    syrinx,
    voice,
    write,
)


def steps(text, unit):
    """ "D4 1, F4+A4 2, - 1": notes or chords with their length in units."""
    line = []
    for part in text.split(","):
        note, length = part.split()
        line.append(
            (None if note == "-" else note.replace("+", " "), float(length) * unit)
        )
    return line


def held(notes, level, bright=500, echo=2.5):
    return Layer().add(drone(notes, bright=bright)).echo(echo, 0.3).at_level(level)


# The Seikilos epitaph, from the 1st or 2nd century: the oldest song that
# survives whole. An eighth note is the unit.
SEIKILOS = (
    "A4 1, E5 2, E5 3, C#5 1, D5 1, E5 1, D5 3, "
    "C#5 2, D5 1, E5 1, D5 1, C#5 1, B4 1, A4 1, B4 1, G4 3, "
    "A4 1, C#5 1, E5 1, D5 1, C#5 1, D5 1, C#5 2, A4 1, B4 1, G4 2, "
    "A4 1, C#5 1, B4 1, D5 1, E5 2, C#5 1, A4 1, A4 1, A4 1, F#4 1, E4 1"
)

# Of our own, for the way home: it comes back changed at several stops.
HOME = (
    "D4 2, A4 2, G4 1, F4 1, E4 2, F4 1, G4 1, A4 3, - 1, D4 1, "
    "C5 2, A4 2, G4 1, F4 1, G4 2, E4 1, C4 1, D4 3, - 1, D4 1"
)


def opening():
    lyre = Layer().play(steps(HOME, 0.625), 0, ring=4)
    lyre.play(steps(HOME, 0.625), 20, ring=4)
    low = "D3+A3 4, C3+G3 4, F3+C4 4, D3+A3 4, A2+E3 4, F3+C4 4, C3+G3 4, D3+A3 4"
    lyre.play(steps(low, 0.625), 20, 0.7, -0.3, ring=4)
    return [
        background("waves", level=-31),
        lyre.echo(2.2, 0.35).at_level(-27),
        held(["D2", "A2", "D3"], -36),
    ]


def troy():
    drums = Layer()
    for bar in range(10):
        for beat, strength in ((0, 1), (1.5, 0.45), (2, 0.8), (3, 0.6), (3.5, 0.4)):
            drums.add(drum(62, 1.2, strength), bar * 4 + beat)
    pipe = Layer()
    lament = "E4 2, F4 1, G4 1, A4 3, G4 .5, F4 .5, E4 3, - 1, D4 1, E4 1, F4 1, E4 4, - 1"
    pipe.add(aulos(steps(lament, 1)), 0, pan=-0.2)
    answer = "B4 2, C5 1, B4 1, A4 2, G4 1, F4 1, G4 1, F4 1, E4 5, - 5"
    pipe.add(aulos(steps(answer, 1)), 20, pan=0.2)
    clash = Layer()
    for at, pan in ((6.3, -0.6), (7.1, 0.5), (17.4, 0.7), (26.2, -0.4), (26.9, 0.3), (34.6, 0)):
        clash.add(recording("sword"), at, pan=pan)
    return [
        background("fire", level=-32, low=120),
        drums.echo(1.8, 0.25).at_level(-29),
        pipe.echo(3, 0.45).at_level(-29),
        clash.echo(3, 0.7).at_level(-40),
        held(["E2", "B2", "E3"], -33),
    ]


def ismaros():
    drums = Layer()
    # Seven beats, as in many dances of Thrace.
    unit = LOOP_SECONDS / 24 / 7
    for bar in range(24):
        for beat, strength in ((0, 1), (3, 0.7), (5, 0.7), (6, 0.35)):
            drums.add(drum(95, 0.5, strength, 0.5), (bar * 7 + beat) * unit, pan=0.15)
    tune = (
        "D5 3, C5 2, A4 2, C5 3, Bb4 2, A4 2, G4 3, A4 2, Bb4 2, A4 5, - 2, "
        "A4 3, Bb4 2, C5 2, D5 3, Eb5 2, D5 2, C5 3, Bb4 2, A4 2, D5 5, - 2, "
        "D4 3, F4 2, G4 2, A4 5, - 2, G4 3, F4 2, Eb4 2, D4 5, - 2"
    )
    pipe = Layer()
    pipe.add(aulos(steps(tune, unit)), 0, pan=-0.2)
    pipe.add(aulos(steps(tune, unit)), LOOP_SECONDS / 2, pan=0.1)
    clash = Layer()
    for at, pan in ((3.2, 0.6), (9.8, -0.6), (10.5, 0.2), (22.4, -0.3), (31.0, 0.6), (31.9, -0.5)):
        clash.add(recording("sword"), at, pan=pan)
        clash.add(recording("swordair"), at - 0.4, 0.6, -pan)
    return [
        background("shore", 20, level=-33, seconds=50),
        drums.echo(1, 0.2).at_level(-28),
        pipe.echo(1.6, 0.3).at_level(-28),
        clash.echo(1.5, 0.4).at_level(-39),
        held(["D3", "A3"], -36),
    ]


def lotus_eaters():
    lyre = Layer()
    drops = "A4 2, E5 2, D5 3, F#5 1, E5 4, B4 2, D5 2, A4 4, F#4 2, A4 2, B4 3, E5 1, D5 4"
    lyre.play(steps(drops, 0.625), 0, ring=5, pan=-0.3)
    lyre.play(steps(drops, 0.625), 21.9, ring=5, pan=0.3)
    dream = Layer()
    for at, line in ((2, "D4 6, E4 5, F#4 6"), (21, "F#4 6, E4 5, D4 7")):
        dream.add(voice(steps(line, 1), "uo", 0.006, 0.1), at, pan=-0.4)
        dream.add(voice(steps(line, 1), "uo", 0.006, 0.1), at + 0.4, pan=0.4)
    return [
        background("waves", 5, level=-34, high=2500),
        background("cicadas", level=-42),
        lyre.echo(5, 0.8, 5500).at_level(-28),
        dream.echo(5, 0.7).at_level(-32),
        held(["D3", "A3", "E4"], -35, 700, 5),
    ]


def cyclops():
    giant = Layer()
    snore = recording("snore", 0, 14, slower=1.7, low=40)
    giant.add(fade(snore, 1, 2), 0, pan=0.25).add(fade(snore, 1, 2), 20, pan=0.25)
    flock = Layer()
    calls = ((3, "sheep1", -0.7), (8.5, "sheep3", 0.6), (15, "sheep2", -0.3),
             (16.2, "sheep5", -0.8), (25.5, "sheep3", 0.8), (33, "sheep1", 0.2), (36.4, "sheep2", -0.6))
    for at, name, pan in calls:
        flock.add(recording(name), at, pan=pan)
    fear = Layer()
    for at, line in ((5, "D3 3, Eb3 5"), (18, "D3 3, Ab3 2, G3 4"), (31, "Eb3 3, D3 5")):
        fear.add(aulos(steps(line, 1)), at)
    steps_ = Layer()
    for at in (11, 12.6, 14.2, 28, 29.6, 31.2):
        steps_.add(drum(55, 1.6, 1, 0.2), at)
    return [
        background("cave", level=-32),
        giant.echo(2.5, 0.4).at_level(-28),
        flock.echo(2.5, 0.5).at_level(-32),
        fear.echo(4, 0.6).at_level(-31),
        steps_.echo(3, 0.5).at_level(-31),
        held(["D2", "A2"], -34, 300),
    ]


def aeolus():
    pipes = Layer()
    one = "E5 1.5, G5 .5, A5 3, - 1, B5 1, A5 .5, G5 .5, E5 3, - 2, D5 1, E5 1, G5 2, E5 4"
    two = "A5 2, G5 1, E5 1, D5 3, - 1, E5 .5, D5 .5, B4 1, A4 3, - 1, B4 1, D5 1, E5 5"
    pipes.add(syrinx(steps(one, 0.9)), 0.5, pan=-0.4)
    pipes.add(syrinx(steps(two, 0.9)), 20.5, pan=0.4)
    lyre = Layer()
    run = "A3 1, E4 1, A4 1, B4 1, E5 1, B4 1, A4 1, E4 1"
    for i in range(8):
        lyre.play(steps(run, 0.625), i * 5, 0.8 if i % 2 else 1, 0.4 * (-1) ** i)
    return [
        background("wind", level=-32, low=90),
        background("whistle", level=-37),
        pipes.echo(4, 0.6, 6000).at_level(-28),
        lyre.echo(3, 0.5).at_level(-35),
        held(["A2", "E3"], -37),
    ]


def laestrygonians():
    drums = Layer()
    for bar in range(10):
        for beat, strength in ((0, 1), (0.75, 0.5), (1.5, 0.8), (2.5, 0.9), (3.25, 0.5)):
            drums.add(drum(62, 1.4, strength, 0.4), bar * 4 + beat)
    fall = Layer()
    for at, start, pan in ((4, 2, -0.6), (13, 9, 0.6), (22, 16, 0), (33, 21, -0.3)):
        fall.add(fade(recording("stones", start, 4, slower=2.2, low=30), 0.02, 1), at, pan=pan)
        fall.add(drum(48, 2.5, 1.2, 0.6), at + 0.2)
    horn = Layer()
    for at, line in ((1, "D3 4, Eb3 4"), (17, "D3 3, F3 1, E3 4"), (29, "Ab3 4, G3 4")):
        horn.add(aulos(steps(line, 1)), at, pan=-0.2)
        horn.add(aulos(steps(line, 1), 0.5), at + 0.03, pan=0.3)
    return [
        background("shore", 60, level=-31, seconds=50),
        drums.echo(2.5, 0.35).at_level(-27),
        fall.echo(3, 0.45).at_level(-27),
        horn.echo(4, 0.6).at_level(-31),
        held(["D2", "Eb2", "A2"], -34, 260),
    ]


def circe():
    lyre = Layer()
    # Whole tones: neither major nor minor, as if under a spell.
    spell = "C4 1, E4 1, F#4 1, G#4 1, C5 1, D5 1, F#5 2, D5 1, C5 1, G#4 1, F#4 1, E4 2, D4 2"
    for i in range(4):
        lyre.play(steps(spell, 0.625), i * 10, pan=0.35 * (-1) ** i, ring=4)
    lure = Layer()
    for at, line in ((3, "G#4 3, F#4 1, E4 4"), (18, "C5 3, G#4 2, F#4 4"), (30, "E4 2, F#4 2, G#4 4")):
        lure.add(voice(steps(line, 1), "uo", 0.009, 0.08), at)
    herd = Layer()
    for at, name, start, seconds, pan in (
        (7, "pig2", 0, 3, 0.7), (15.5, "pig1", 0, 3.3, -0.6),
        (24.5, "pig2", 3, 3, 0.4), (35, "pig1", 0, 3.3, -0.2),
    ):
        herd.add(fade(recording(name, start, seconds), 0.05, 0.2), at, pan=pan)
    return [
        background("forest", level=-32, low=250),
        lyre.echo(3.5, 0.6, 6000).at_level(-28),
        lure.echo(4, 0.6).at_level(-31),
        herd.echo(1, 0.25).at_level(-34),
        held(["C3", "G#3"], -38),
    ]


def underworld():
    dead = Layer()
    for at, line, pan in (
        (0, "A3 5, Bb3 4, A3 4", -0.7), (7, "E4 5, F4 3, E4 5", 0.6),
        (16, "D4 4, C4 4, Bb3 5", 0), (24, "A4 4, G#4 5, A4 3", -0.4), (30, "A3 4, F3 6", 0.5),
    ):
        dead.add(voice(steps(line, 1), "uo", 0.005, 0.22), at, pan=pan)
    murmur = Layer()
    for at, start, pan in ((2, 0, -0.9), (12, 8, 0.9), (21, 14, -0.5), (31, 18, 0.7)):
        murmur.add(fade(recording("whisper", start, 8, slower=1.25, low=200), 1.5, 2), at, pan=pan)
    heart = Layer()
    for i in range(16):
        heart.add(drum(58, 1.1, 1, 0.08), i * 2.5).add(drum(55, 1, 0.6, 0.08), i * 2.5 + 0.38)
    return [
        background("under", level=-33, slower=1.6, low=40, high=900),
        dead.echo(7, 0.85, 3500).at_level(-27),
        murmur.echo(5, 0.7).at_level(-36),
        heart.echo(2, 0.3).at_level(-36),
        held(["A1", "E2", "A2"], -32, 240, 5),
    ]


def sirens():
    """Three voices: the first calls, the others answer and lean on her."""
    first, second, third = Layer(), Layer(), Layer()
    call = (
        "E5 2.5, F5 .5, E5 1, D5 1, C5 1, B4 3, - 1, B4 1, C5 1, D5 1, E5 2, G#4 1, A4 4, - 1, "
        "A4 1, C5 1, E5 2, A5 3, G#5 1, F5 1, E5 2, D5 1, C5 1, D5 1, B4 3, C5 .5, B4 .5, A4 4"
    )
    answer = (
        "C5 3, B4 1, A4 2, G#4 3, - 1, G#4 1, A4 1, B4 1, C5 2, E4 1, E4 4, - 1, "
        "E4 1, A4 1, C5 2, E5 3, D5 2, C5 2, B4 1, A4 1, B4 1, G#4 3, A4 .5, G#4 .5, E4 4"
    )
    first.add(voice(steps(call, 0.83), "oa", 0.013, 0.04), 0.5, pan=-0.15)
    second.add(voice(steps(answer, 0.83), "ua", 0.011, 0.06), 1.0, pan=0.6)
    for at, line in ((0, "A4 9, G#4 4"), (13.5, "A4 6, C5 7"), (27, "B4 6, A4 6")):
        third.add(voice(steps(line, 1), "uo", 0.008, 0.08), at, pan=-0.7)
    lyre = Layer()
    for at, chord in ((0, "A3 E4 A4"), (8, "E3 B3 G#4"), (13, "A3 E4 C5"), (20, "F3 C4 A4"),
                      (27, "D3 A3 F4"), (32, "E3 B3 G#4"), (36, "A3 E4 A4")):
        lyre.play([(chord, 1)], at, ring=5)
    return [
        background("shore", 110, level=-34, seconds=50),
        background("rowing", level=-38),
        first.echo(4.5, 0.65, 6000).at_level(-25),
        second.echo(5, 0.75, 5500).at_level(-29),
        third.echo(5.5, 0.8).at_level(-32),
        lyre.echo(3, 0.5).at_level(-35),
        held(["A2", "E3"], -39),
    ]


def scylla_charybdis():
    sky = Layer()
    for at, name, pan in ((2, "thunder3", -0.5), (14, "thunder1", 0.4), (30, "thunder3", 0.6)):
        sky.add(fade(recording(name, 0, 10, low=35), 0.01, 3), at, pan=pan)
    # Homer gives Scylla the voice of a puppy.
    beast = Layer()
    for at, start, pan in ((9, 0, 0.7), (23.5, 6, 0.5), (36, 3, 0.8)):
        beast.add(fade(recording("dogs", start, 3.5, slower=1.45), 0.05, 0.8), at, pan=pan)
    drums = Layer()
    for i in range(40):
        drums.add(drum(66, 0.9, 1 if i % 4 == 0 else 0.5, 0.35), i)
        if i % 4 == 3:
            drums.add(drum(60, 0.6, 0.5), i + 0.5)
    pipe = Layer()
    for at, line in ((5, "E4 2, F4 1, E4 1, Bb4 4"), (18, "A4 2, Bb4 2, E4 4"), (28, "F4 1, E4 1, D#4 1, E4 4")):
        pipe.add(aulos(steps(line, 1)), at, pan=-0.3)
    return [
        background("torrent", 10, level=-32, seconds=60),
        background("storm", 20, level=-37, seconds=60),
        sky.echo(3, 0.3).at_level(-27),
        beast.echo(3.5, 0.55).at_level(-32),
        drums.echo(2, 0.3).at_level(-29),
        pipe.echo(3, 0.5).at_level(-31),
        held(["E2", "Bb2"], -34, 300),
    ]


def calypso():
    lyre = Layer()
    longing = (
        "A4 2, G4 1, E4 3, D4 1, E4 1, G4 2, E4 4, - 2, "
        "A4 1, C5 1, D5 2, C5 1, A4 3, G4 1, A4 1, E4 4, - 2"
    )
    lyre.play(steps(longing, 0.625), 0, ring=4.5)
    lyre.play(steps(longing, 0.625), 20, ring=4.5)
    low = "A2+E3 4, C3+G3 4, G2+D3 4, A2+E3 4"
    for i in range(4):
        lyre.play(steps(low, 0.625), i * 10, 0.7, -0.35, ring=4.5)
    nymph = Layer()
    for at, line in ((11, "E4 3, G4 2, A4 4"), (30, "C5 3, A4 2, E4 4")):
        nymph.add(voice(steps(line, 1), "uo", 0.01, 0.07), at, pan=0.3)
    return [
        background("brook", 5, level=-35),
        background("forest", 5, level=-37, low=400),
        background("waves", 10, level=-37),
        lyre.echo(2.8, 0.45).at_level(-27),
        nymph.echo(4, 0.65).at_level(-32),
        held(["A2", "E3"], -39),
    ]


def phaeacians():
    """A dinner at the palace, where a singer plays."""
    unit = LOOP_SECONDS / 16 / 8
    lyre = Layer()
    tune = (
        "G4 2, B4 1, C5 1, D5 2, B4 2, C5 1, B4 1, A4 1, G4 1, A4 4, "
        "A4 2, C5 1, D5 1, E5 2, D5 2, C5 1, A4 1, B4 1, F4 1, G4 4"
    )
    chords = "G3+D4 4, G3+D4 4, F3+C4 4, D3+A3 4, F3+C4 4, C3+G3 4, F3+C4 4, G3+D4 4"
    for i in range(4):
        lyre.play(steps(tune, unit), i * 10, pan=-0.15, ring=2.5)
        lyre.play(steps(chords, unit), i * 10, 0.6, 0.25, ring=2.5)
    drums = Layer()
    for bar in range(16):
        for beat, strength in ((0, 1), (3, 0.5), (4, 0.8), (6, 0.5)):
            drums.add(drum(105, 0.4, strength, 0.5), (bar * 8 + beat) * unit, pan=0.3)
    pipe = Layer().add(syrinx(steps(tune, unit)), 20, pan=0.4)
    return [
        background("crowd", 5, level=-38, high=1800, seconds=60),
        lyre.echo(1.5, 0.3).at_level(-26),
        drums.echo(1.2, 0.25).at_level(-34),
        pipe.echo(1.8, 0.35).at_level(-32),
    ]


def ithaca():
    lyre = Layer()
    home = HOME.replace("D4 2, A4 2", "D4+A3 2, A4+D4 2").replace("C5 2, A4 2", "C5+F4 2, A4+C4 2")
    lyre.play(steps(home, 0.625), 0, ring=4.5)
    lyre.play(steps(home, 0.625), 20, ring=4.5)
    pipe = Layer().add(syrinx(steps(HOME, 0.625), 0.5), 20, pan=0.3)
    return [
        background("night", 30, level=-37, seconds=60, low=300),
        background("goats", 5, level=-36),
        background("waves", 0, level=-38),
        lyre.echo(2.2, 0.4).at_level(-26),
        pipe.echo(3, 0.55).at_level(-33),
        held(["D3", "A3"], -38),
    ]


def ending():
    unit = LOOP_SECONDS / 96
    song = steps(SEIKILOS, unit)
    lyre = Layer().play(song, 0, ring=4).play(song, 20, 0.7, ring=4)
    bass = "A2+E3 6, A2+E3 6, A2+E3 6, G2+D3 6, A2+E3 6, G2+D3 6, A2+E3 6, E2+B2 6"
    lyre.play(steps(bass, unit), 0, 0.6, -0.3, ring=4).play(steps(bass, unit), 20, 0.6, -0.3, ring=4)
    singer = Layer().add(voice(song, "oa", 0.01, 0.05), 20, pan=0.1)
    return [
        background("waves", 3, level=-33),
        lyre.echo(2.4, 0.4).at_level(-27),
        singer.echo(3, 0.5).at_level(-28),
        held(["A2", "E3"], -39),
    ]


TRACKS = {
    "intro": opening,
    "troy": troy,
    "ismaros": ismaros,
    "lotus-eaters": lotus_eaters,
    "cyclops": cyclops,
    "aeolus": aeolus,
    "laestrygonians": laestrygonians,
    "circe": circe,
    "underworld": underworld,
    "sirens": sirens,
    "scylla-charybdis": scylla_charybdis,
    "calypso": calypso,
    "phaeacians": phaeacians,
    "ithaca": ithaca,
    "ending": ending,
}

if __name__ == "__main__":
    folder, *names = sys.argv[1:]
    for name in names or TRACKS:
        write(f"{folder}/odyssey-{name}.mp3", TRACKS[name]())
        print(name)

"""The sounds of the voyages of Jacques Cartier: French dances of 1530, and the
sea, the ice, the birds and the river. See README.md.

Lute, recorders, flute, viols, shawm, sackbut, small organ, tabor and trumpets
without valves: what was played in France and at sea in his time.
"""

import re

import attaingnant as book
import numpy as np
from mozart import cut, once, ornamented, play
from notation import Event, score
from synth import (
    FLUTE,
    LOOP_SECONDS,
    LOW_RECORDER,
    LUTE,
    ORGAN,
    RECORDER,
    SACKBUT,
    SHAWM,
    VIOLS,
    Layer,
    background,
    held,
    hit,
    main,
    random,
    salpinx,
    steps,
    verse,
)

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}
# Below this, a note alone is the thumb on the low strings.
TUNE_FROM = 59

held.by = VIOLS
# In the second verse another instrument has the tune: (which, how much higher).
PARTNERS = {
    id(RECORDER): (VIOLS, 0),
    id(VIOLS): (LOW_RECORDER, 0),
    id(SHAWM): (RECORDER, 12),
    id(FLUTE): (VIOLS, 0),
    id(ORGAN): (VIOLS, 0),
}

# "When I drink clear red wine": published in 1530, but these words are of 1949.
TOURDION = score(
    r"""d4 e f g f e | d2. e4 f g | a g f f g e | f2 e4 d c2 | d4 e f g f e | d2 f e | d1 cis2 | d1 d2
    a'2. g4 a bes | a1 a2 | c4 bes a g f e | f2. e4 d2 | a'2. g4 a bes | a2 g4 f e2 | d1 cis2 | d1 d2""",
    "d'",
)
# This bass is ours.
TOURDION_BASS = score(
    r"""d1. | d | f1 c2 | f1 c2 | d1. | d1 c2 | g1 a2 | d1.
    d1. | d | f1 c2 | d1. | d | f1 c2 | g1 a2 | d1.""",
    "d",
)
# Ours, on the only notes that a trumpet without valves has.
CALL = "C4 .4, C4 .4, G4 .8, C5 .4, G4 .4, C5 .4, E5 .8, C5 1.6"
WATCH = "G4 .7, C5 .7, G4 .5, E4 .5, G4 2"


def pitch(name):
    letter, sign, octave = re.fullmatch(r"([A-G])(#|b)?(\d)", name).groups()
    return 12 * (int(octave) + 1) + STEPS[letter] + {"#": 1, "b": -1, None: 0}[sign]


def read(text):
    """All the notes, and only the tune."""
    every, tune, at = [], [], 0.0
    for part in text.split(","):
        names, length = part.split()
        length = float(length)
        if names == "-":
            at += length
            continue
        pitches = [pitch(n) for n in names.split("+")]
        every.append(Event(at, length, pitches))
        if max(pitches) >= TUNE_FROM or not tune:
            tune.append(Event(at, length, [max(pitches)]))
        else:
            tune[-1].length += length
        at += length
    return (every, at), (tune, at)


def low(part):
    """The bass, each note until the next."""
    events, end = part
    notes = [(e.start, min(e.pitches)) for e in events if min(e.pitches) < TUNE_FROM]
    ends = [start for start, _ in notes[1:]] + [end]
    return [Event(a, z - a, [p]) for (a, p), z in zip(notes, ends)], end


def looped(part, *sections):
    """Sections, each from one beat to another, one after the other."""
    events, at = [], 0.0
    for a, z in sections:
        more, length = cut(part, a, z)
        events += [Event(e.start + at, e.length, e.pitches) for e in more]
        at += length
    return events, at


def up(part, semitones=12):
    return [Event(e.start, e.length, [p + semitones for p in e.pitches]) for e in part[0]], part[1]


def dance(
    text,
    sections=None,
    melody=None,
    bass=None,
    melody_level=-30,
    lute_level=-27,
    room=(1.3, 0.24),
    beats=None,
    octave=0,
    enter=0.0,
):
    """The lute, and on request the tune and the bass on other instruments.

    `beats` are (quarter note in the bar, how loud) of a small drum, after the
    length of the bar. The tune joins after `enter`, a part of the whole. In the
    second verse it is there from the start, with ornaments, on another instrument.
    """
    every, tune = read(text)
    if sections:
        every, tune = looped(every, *sections), looped(tune, *sections)
    beat = LOOP_SECONDS / every[1]
    if verse(False, True):
        loud = melody is SHAWM
        melody, octave = PARTNERS[id(melody)] if melody else (LOW_RECORDER, 0)
        tune, enter = ornamented(tune, 0.45), 0.0
        bass = SACKBUT if loud and bass else bass
    layers = [play(Layer(), every, LUTE, beat, pan=-0.12, hold=1, loose=0.012)]
    layers[0].echo(*room).at_level(lute_level)
    if melody:
        part = up(tune, octave)
        part = [e for e in part[0] if e.start >= enter * part[1]], part[1]
        sound = play(Layer(), part, melody, beat, pan=0.25, hold=0.93)
        layers.append(sound.echo(room[0] + 0.4, room[1] + 0.08).at_level(melody_level))
    if bass:
        sound = play(Layer(), low(every), bass, beat, pan=0.05, hold=0.95)
        layers.append(sound.echo(*room).at_level(melody_level - 2))
    if beats:
        bar, *hits = beats
        layer = Layer()
        for start in np.arange(0, every[1], bar):
            for at, strength in hits:
                layer.add(tabor(strength, at), (start + at) * beat, pan=-0.3)
        layers.append(layer.echo(*room).at_level(lute_level - 7))
    return layers


def tabor(strength, at=0):
    """A small drum, and sometimes a tambourine on the weaker beats."""
    if at and random.uniform() < 0.12:
        strength *= 0.3
    name = "tambourine" if at and verse(False, True) else "tabor"
    return hit(name, strength * random.uniform(0.8, 1) * (0.5 if name == "tambourine" else 1))


def trumpets(text, times, level, room=(3, 0.45)):
    layer = Layer()
    line = steps(text, 1)
    for at, pan in times:
        layer.add(salpinx(line), at, pan=pan)
    return layer.echo(*room, 3500).at_level(level)


def bell(times, level, slower=1.0):
    return once("bell", [(at, 0.4) for at in times], 5, 7, out=5, slower=slower).echo(4, 0.5).at_level(level)


def intro():
    return [
        *dance(book.MAGDALENA, None, RECORDER, VIOLS, -30, -27, octave=12, beats=(2, (0, 0.8), (1, 0.4), (1.5, 0.35))),
        background("waves", 3, level=-37),
    ]


def saint_malo():
    return [
        *dance(book.BRANLE_GAY, None, SHAWM, VIOLS, -29, -28, beats=(6, (0, 0.9), (2, 0.4), (3, 0.6), (5, 0.45))),
        background("gulls", 0, level=-37, seconds=60),
        background("crowd", 5, level=-42, high=1500, seconds=60),
        bell((1, 21), -40),
    ]


def bonavista():
    return [
        *dance(book.PAVANE_3, None, VIOLS, None, -33, -27, enter=0.5),
        background("wind", 8, level=-36, high=1200),
        once("ice1", ((4, -0.5), (17, 0.6), (30, -0.2)), 0, 4, out=0.5, slower=2.2, low=40)
        .echo(2.5, 0.4)
        .at_level(-41),
    ]


def funk_island():
    return [
        background("gulls", 0, level=-28, seconds=60),
        background("waves", 3, level=-31),
        *dance(book.HAULBERROYS, None, RECORDER, None, -33, -30, octave=12),
    ]


def blanc_sablon():
    return [
        *dance(book.PAVANE_2, room=(2.6, 0.4)),
        background("whistle", 0, level=-37),
        background("shore", 2, level=-36),
    ]


def brion():
    return [
        *dance(book.VERDURANT, None, FLUTE, None, -30, -28, octave=12),
        background("forest", 0, level=-37, low=400),
        background("shore", 2, level=-39),
    ]


def prince_edward():
    return [
        *dance(book.BEURRE_FRAIS, None, RECORDER, VIOLS, -30, -27, octave=12, beats=(6, (0, 0.6), (3, 0.4))),
        background("forest", 0, level=-41, low=400),
        background("waves", 3, level=-40),
    ]


def chaleur():
    return [
        *dance(book.POITOU, None, SHAWM, VIOLS, -30, -28, beats=(6, (0, 0.9), (2, 0.5), (3, 0.7), (5, 0.5))),
        background("shore", 2, level=-36),
    ]


def gaspe():
    """The dance as slow as a hymn, for the cross. Then the wind."""
    every, tune = read(book.PAVANE)
    beat = LOOP_SECONDS / every[1]
    strings = play(Layer(), ornamented(tune, verse(0, 0.4)), verse(VIOLS, ORGAN), beat, pan=-0.2, hold=0.97)
    play(strings, low(every), VIOLS, beat, pan=0.25, hold=0.97)
    return [
        strings.echo(3, 0.45).at_level(-28),
        play(Layer(), every, LUTE, beat, hold=1).echo(2, 0.35).at_level(-32),
        background("wind", 8, level=-37, high=1000),
        background("nail", 0, level=-50, seconds=20, high=2500),
    ]


def anticosti():
    return [
        background("storm", 4, level=-31, high=3500),
        background("waves", 3, level=-31),
        *dance(book.BRANLE_SIMPLE, None, VIOLS, VIOLS, -29, -29),
    ]


def saint_laurent():
    return [
        *dance(book.POSTE, None, ORGAN, None, -33, -27, room=(2.4, 0.36)),
        background("shore", 2, level=-36),
        background("gulls", 0, level=-43, seconds=60),
    ]


def saguenay():
    return [
        held(["D2", "A2"], -38, 380),
        *dance(book.ROTE_DE_RODE, None, VIOLS, None, -33, -28, room=(3.6, 0.5), enter=0.5),
        background("brook", 0, level=-40, high=2500),
        background("wind", 8, level=-40, high=900),
    ]


def coudres():
    return [
        *dance(book.MON_AMY, None, RECORDER, None, -31, -27, octave=12, beats=(6, (0, 0.5), (3, 0.4))),
        background("trees", 0, level=-41, seconds=60),
        background("shore", 2, level=-40),
    ]


def orleans():
    """The island of Bacchus gets the song about wine."""
    beat = LOOP_SECONDS / TOURDION[1]
    strings, winds, bass, beats = Layer(), Layer(), Layer(), Layer()
    for part in (TOURDION, TOURDION_BASS):
        play(strings, part, LUTE, beat, pan=-0.2, hold=1, loose=0.012)
    play(winds, cut(TOURDION, 0, 48), verse(RECORDER, SHAWM), beat, pan=0.25)
    play(winds, ornamented(cut(TOURDION, 48, 96), verse(0, 0.4)), verse(SHAWM, RECORDER), beat, 48 * beat, pan=0.25)
    play(bass, TOURDION_BASS, VIOLS, beat, pan=0.1)
    for bar in range(16):
        for at, strength in ((0, 0.9), (2, 0.4), (4, 0.6), (5, 0.35)):
            beats.add(tabor(strength, at), (bar * 6 + at) * beat, pan=-0.3)
    return [
        strings.echo(1.3, 0.25).at_level(-28),
        winds.echo(1.6, 0.32).at_level(-30),
        bass.echo(1.3, 0.25).at_level(-32),
        beats.echo(1.3, 0.25).at_level(-35),
        background("forest", 0, level=-42, low=400),
    ]


def lake():
    return [
        *dance(book.BRANLE_GAY_3, None, FLUTE, None, -32, -28, octave=12, enter=0.33),
        background("rowing", 0, level=-33),
        background("brook", 0, level=-42),
    ]


def hochelaga():
    """He had "the trumpets and other instruments" play, says the account."""
    return [
        *dance(book.BRANLE_GAY_2, None, SHAWM, VIOLS, -30, -29, beats=(6, (0, 1), (2, 0.5), (3, 0.8), (5, 0.5))),
        trumpets(CALL, verse(((0, -0.4), (0.03, 0.4), (20, 0.4)), ((10, 0.4), (30, -0.4))), -31),
        background("crowd", 5, level=-38, high=2200, seconds=60),
        background("trees", 0, level=-43, seconds=60),
    ]


def stadacona():
    """The gay dance at less than half its speed. Trumpets sounded each watch."""
    return [
        *dance(book.AMBOYSE, ((0, 24), (48, 72)), VIOLS, None, -33, -28, room=(2.8, 0.42), enter=0.5),
        background("whistle", 0, level=-34),
        once("ice3", ((7, 0.5), (26, -0.5)), 0, 4, out=0.5, slower=2.6, low=40).echo(3, 0.45).at_level(-41),
        trumpets(WATCH, ((33, 0.6),), -41, (5, 0.7)),
    ]


def saint_pierre():
    return [
        *dance(book.SAUTERELLE, ((0, 48), (96, 144)), SHAWM, VIOLS, -31, -27, beats=(3, (0, 0.7), (2, 0.4))),
        background("waves", 3, level=-36),
        background("rope", 0, level=-42),
    ]


def quirpon():
    return [
        *dance(book.PATIENCE, None, ORGAN, None, -34, -27, room=(2, 0.32), enter=0.5),
        background("rope", 0, level=-38),
        background("shore", 2, level=-36),
        background("wind", 8, level=-40, high=1200),
    ]


def charlesbourg():
    return [
        *dance(book.NICOLAS, None, RECORDER, VIOLS, -31, -27, octave=12, beats=(4, (0, 0.7), (2, 0.5))),
        background("nail", 0, level=-41, high=3500, seconds=20),
        background("trees", 0, level=-41, seconds=60),
    ]


def lachine():
    return [
        background("torrent", 0, level=-29),
        *dance(book.BALLE, None, SHAWM, VIOLS, -29, -28, beats=(4, (0, 1), (2, 0.6), (3, 0.5))),
    ]


def st_johns():
    """By night, softly: he leaves without a word."""
    return [
        *dance(book.LA_ROQUE, room=(2.4, 0.4), lute_level=-27),
        background("shore", 2, level=-34),
        background("rowing", 0, level=-41),
        background("night", 0, level=-46),
    ]


def ending():
    return [
        *dance(book.SIMPLE_IN_G, ((0, 24), (48, 72)), VIOLS, None, -31, -27, room=(2.4, 0.38), enter=0.5),
        bell((2, 22), -40, 1.15),
        background("shore", 2, level=-40),
    ]


TRACKS = {
    f.__name__.replace("_", "-"): f
    for f in (
        intro,
        saint_malo,
        bonavista,
        funk_island,
        blanc_sablon,
        brion,
        prince_edward,
        chaleur,
        gaspe,
        anticosti,
        saint_laurent,
        saguenay,
        coudres,
        orleans,
        lake,
        hochelaga,
        stadacona,
        saint_pierre,
        quirpon,
        charlesbourg,
        lachine,
        st_johns,
        ending,
    )
}

if __name__ == "__main__":
    main("cartier", TRACKS)

"""The sounds of the voyages of Columbus: pieces for the lute and a song of his
time, and the sea, the wind and the ships. See README.md.

Lute or vihuela, recorders, flute, viols, shawm, sackbut, small organ, drum and
trumpets without valves, as in Italy and Spain around 1500.
"""

import dalza as book
import numpy as np
from cartier import bell, dance, read, tabor
from mozart import once, ornamented, play
from notation import Event
from synth import (
    FLUTE,
    LOOP_SECONDS,
    LUTE,
    ORGAN,
    RATE,
    RECORDER,
    SHAWM,
    VIOLS,
    Layer,
    background,
    band,
    fade,
    held,
    hit,
    main,
    random,
    salpinx,
    steps,
    turned,
    verse,
)

# "Más vale trocar", a song by Juan del Encina, from the 1490s: its tune, and a
# bass of ours, one note for each bar of three after the first note.
ENCINA = """D4 1, E4 1, E4 1, F4 1, G4 2, G4 1, A4 1, A4 1, Bb4 1, C5 1, A4 2, D5 1.5, C5 .5,
    Bb4 .5, A4 .5, G4 1, F4 1, G4 1, A4 1.5, G4 .5, F4 .5, E4 .5, D4 1, E4 2, D4 5"""
ENCINA_MIDDLE = """A4 1, A4 1, A4 1, A4 1, Bb4 1, G4 1, D5 1, D5 1, D5 1, C5 1, A4 2, A4 1,
    A4 1, A4 1, A4 1, Bb4 1, G4 1, D5 1, D5 1, D5 1, C5 1, A4 2"""
ENCINA_BASS = "- 1, C3 3, C3 3, F3 3, F3 3, Bb2 3, G2 3, D3 3, A2 3, D3 5"
ENCINA_MIDDLE_BASS = "- 1, D3 3, G2 3, Bb2 3, F3 3, D3 3, G2 3, Bb2 3, A2 2"
# Ours, on the only notes that a trumpet without valves has.
FANFARE = "G3 .3, C4 .3, E4 .3, G4 .9, E4 .3, G4 .3, C5 1.8"


def trumpets(times, level, line=FANFARE):
    layer = Layer()
    for at, pan in times:
        layer.add(salpinx(steps(line, 1)), at, pan=pan)
    return layer.echo(3, 0.45, 3500).at_level(level)


def cannon(times, level):
    layer = Layer()
    for at, pan in turned(times):
        boom = hit("great")
        blast = band(random.normal(size=2 * RATE), 30, 380) * np.exp(-np.linspace(0, 12, 2 * RATE))
        layer.add(boom, at, pan=pan).add(fade(0.5 * blast / np.abs(blast).max(), 0.002, 0.2), at, pan=pan)
    return layer.echo(4, 0.5, 1200).at_level(level)


def intro():
    return [
        *dance(book.CALATA_1, None, RECORDER, VIOLS, -30, -27, octave=12, beats=(4, (0, 0.8), (2, 0.4), (3, 0.35))),
        background("waves", 3, level=-37),
    ]


def palos():
    return [
        *dance(book.CALATA_4, None, SHAWM, VIOLS, -30, -28, beats=(4, (0, 0.9), (2, 0.5), (3, 0.4))),
        background("gulls", 0, level=-38, seconds=60),
        background("crowd", 5, level=-43, high=1500, seconds=60),
        background("rope", 0, level=-42),
    ]


def gomera():
    return [
        *dance(book.ZIGONZE, None, FLUTE, None, -32, -27, octave=12, enter=0.36),
        background("shore", 2, level=-37),
        background("wind", 8, level=-43, high=1200),
    ]


def guanahani():
    """The watch before the land is seen: a lute alone, on a dark sea."""
    return [
        *dance(book.RECERCAR, None, VIOLS, None, -33, -27, room=(2.6, 0.42), enter=0.5),
        background("shore", 2, level=-35),
        background("night", 0, level=-45),
    ]


def bariay():
    return [
        *dance(book.SPAGNOLA_1, None, RECORDER, None, -32, -27, octave=12, enter=0.33, room=(1.8, 0.3)),
        background("brook", 0, level=-41),
        background("cicadas", 0, level=-44, seconds=60),
    ]


def navidad():
    """Calm as in a bowl, and then the keel touches."""
    return [
        *dance(book.PATIENTIA, None, ORGAN, None, -36, -27, room=(2.4, 0.4), enter=0.5),
        background("shore", 2, level=-37),
        background("rope", 0, level=-37),
    ]


def samana():
    return [
        *dance(book.CONDE_CLAROS, None, SHAWM, None, -32, -28, beats=(4, (0, 1), (1.5, 0.5), (2, 0.7), (3, 0.6))),
        once("archery", ((9, 0.5), (24, -0.5)), 0, 3, out=0.5).echo(2, 0.35).at_level(-47),
        background("shore", 2, level=-39),
    ]


def santa_maria():
    return [
        *dance(book.LAUDATE, None, ORGAN, None, -33, -28, room=(2.8, 0.42)),
        background("storm", 0, level=-37),
        bell((3, 23), -41),
    ]


def lisbon():
    return [
        *dance(book.PAVANA_5, None, VIOLS, VIOLS, -31, -27, beats=(4, (0, 0.6), (2, 0.35))),
        background("gulls", 0, level=-39, seconds=60),
        background("rowing", 0, level=-41),
        bell((11, 31), -42),
    ]


def barcelona():
    """The refrain before and after the verse, as in all these songs."""
    parts = (ENCINA, ENCINA_MIDDLE, ENCINA), (ENCINA_BASS, ENCINA_MIDDLE_BASS, ENCINA_BASS)
    tune, bass = ([read(text)[0] for text in texts] for texts in parts)
    beat = LOOP_SECONDS / 84
    winds, middle, strings, low, beats = (Layer() for _ in range(5))
    at = 0.0
    for i, (above, below) in enumerate(zip(tune, bass)):
        assert above[1] == below[1]
        play(
            middle if i == 1 else winds,
            ornamented(above, verse(0, 0.35) + 0.2 * (i == 2)),
            verse(VIOLS, RECORDER) if i == 1 else verse(SHAWM, VIOLS),
            beat,
            at * beat,
            pan=0.25,
        )
        play(low, below, VIOLS, beat, at * beat, pan=0.1)
        play(strings, above, LUTE, beat, at * beat, pan=-0.15, hold=1, loose=0.012)
        chords = [Event(e.start, e.length, [e.pitches[0], e.pitches[0] + 7, e.pitches[0] + 12]) for e in below[0]]
        play(strings, (chords, below[1]), LUTE, beat, at * beat, pan=-0.15, hold=1, loose=0.012)
        for start in range(1, int(below[1]) - 1, 3):
            for later, strength in ((0, 0.9), (1, 0.35), (2, 0.5)):
                beats.add(tabor(strength, later), (at + start + later) * beat, pan=-0.3)
        at += above[1]
    assert at == 84, at
    return [
        winds.echo(1.8, 0.32).at_level(-30),
        middle.echo(1.8, 0.32).at_level(-31),
        strings.echo(1.5, 0.28).at_level(-28),
        low.echo(1.5, 0.28).at_level(-32),
        beats.echo(1.5, 0.28).at_level(-36),
        trumpets(verse(((0, -0.4), (20, 0.4)), ((30, 0.4),)), -40),
        background("crowd", 5, level=-44, high=1500, seconds=60),
    ]


def cadiz():
    """Two lutes at once, as printed."""
    return [
        *dance(book.DUET, None, None, VIOLS, -31, -26, beats=(3, (0, 0.9), (1, 0.4), (2, 0.5))),
        trumpets(verse(((0, -0.4), (0.03, 0.4), (20, 0.4)), ((10, 0.4),)), -33),
        background("crowd", 5, level=-41, high=1800, seconds=60),
        background("gulls", 0, level=-42, seconds=60),
    ]


def dominica():
    return [
        *dance(book.SPAGNOLA_3, None, RECORDER, VIOLS, -31, -27, octave=12, beats=(1.5, (0, 0.6), (1, 0.35))),
        background("waves", 3, level=-37),
        background("rope", 0, level=-43),
    ]


def guadeloupe():
    return [
        *dance(book.CALATA_3, None, FLUTE, None, -32, -28, octave=12, enter=0.27),
        background("torrent", 0, level=-38, high=3000),
        background("forest", 0, level=-43, low=400),
    ]


def saint_croix():
    return [
        *dance(book.FERRARESE_2, None, VIOLS, VIOLS, -31, -28, beats=(4, (0, 1), (2, 0.6), (3, 0.6), (3.5, 0.4))),
        background("rowing", 0, level=-36),
        background("waves", 3, level=-41),
    ]


def navidad_burned():
    """Two cannon shots, and nothing after them."""
    return [
        *dance(book.CIEL, None, VIOLS, None, -33, -29, room=(2.8, 0.42), enter=0.3),
        cannon(((2, -0.3), (6.5, 0.3)), -40),
        background("shore", 2, level=-36),
        background("night", 0, level=-44),
    ]


def isabela():
    return [
        *dance(book.FERRARESE_1, None, None, VIOLS, -32, -27, beats=(4, (0, 0.8), (2, 0.4)), room=(1.8, 0.3)),
        held(("D2", "A2"), -40),
        background("anvil", 0, level=-43, high=3500, seconds=20),
        background("fire", 0, level=-43),
    ]


def juventud():
    return [
        *dance(book.STELLA, None, RECORDER, None, -33, -27, octave=12, enter=0.5, room=(2, 0.32)),
        background("rope", 0, level=-39),
        background("shore", 2, level=-39),
    ]


def sanlucar():
    return [
        *dance(book.CALATA_2, None, SHAWM, VIOLS, -31, -28, beats=(4, (0, 0.7), (2, 0.4))),
        background("waves", 3, level=-39),
        background("gulls", 0, level=-41, seconds=60),
    ]


def boa_vista():
    return [
        *dance(book.SPAGNOLA_5, room=(1.6, 0.28), lute_level=-27),
        background("wind", 8, level=-37, high=1500),
        background("goats", 0, level=-43, seconds=30),
    ]


def trinidad():
    """The dance on deck, with the drum that was taken for a call to war."""
    return [
        *dance(
            book.SALTARELLO_1,
            None,
            RECORDER,
            VIOLS,
            -30,
            -28,
            octave=12,
            beats=(3, (0, 1.6), (1, 0.8), (1.5, 0.8), (2, 1.1)),
        ),
        background("waves", 3, level=-40),
    ]


def paria():
    return [
        *dance(book.CASTIGLIANO, None, VIOLS, None, -33, -27, enter=0.42, room=(2.2, 0.36)),
        background("torrent", 0, level=-41, high=700),
        background("shore", 2, level=-38),
    ]


def santo_domingo():
    """The romance about the king of Granada, who has lost his city."""
    return [
        *dance(book.REY_MORO, None, VIOLS, VIOLS, -32, -27, room=(2.4, 0.38)),
        bell((4, 24), -40, 1.2),
        background("rope", 0, level=-43),
    ]


def hurricane():
    return [
        background("storm", 0, level=-31),
        background("wind", 8, level=-35),
        *dance(book.FERRARESE_4, None, VIOLS, VIOLS, -29, -29, beats=(4, (0, 1), (2, 0.8), (3, 0.6))),
        once("thunder1", ((6, -0.4), (27, 0.5)), 0, 7, out=3).at_level(-33),
    ]


def guanaja():
    return [
        *dance(book.TERZETTI, None, FLUTE, None, -32, -27, octave=12, enter=0.25, beats=(3, (0, 0.6), (2, 0.35))),
        background("rowing", 0, level=-38),
        background("shore", 2, level=-41),
    ]


def gracias():
    return [
        *dance(book.SPAGNOLA_2, None, RECORDER, VIOLS, -31, -28, octave=12, enter=0.33),
        background("wind", 8, level=-37),
        background("rope", 0, level=-39),
    ]


def portobelo():
    return [
        *dance(book.STRAMBOTTI, None, VIOLS, None, -32, -28, enter=0.33),
        background("storm", 0, level=-37, low=200),
        once("thunder3", ((12, 0.4), (30, -0.4)), 0, 7, out=3).at_level(-38),
    ]


def belen():
    return [
        *dance(book.SALTARELLO_3, None, SHAWM, VIOLS, -31, -28, beats=(3, (0, 1), (2, 0.6))),
        background("brook", 0, level=-40),
        background("nail", 0, level=-44, high=3500, seconds=20),
        background("forest", 0, level=-43, low=400),
    ]


def jamaica():
    """By night, while the moon goes dark."""
    return [
        *dance(book.SPAGNOLA_4, None, None, None, -33, -28, room=(3, 0.45)),
        held(("D2", "A2"), -37, 350),
        background("night", 0, level=-39),
        background("shore", 2, level=-39),
    ]


def valladolid():
    return [
        *dance(book.PAVANA_4, None, VIOLS, None, -32, -27, room=(2.8, 0.42), enter=0.33),
        bell((2, 15, 28), -39, 1.25),
    ]


def ending():
    return [
        *dance(book.VACAS, None, RECORDER, VIOLS, -32, -27, enter=0.5, room=(2, 0.34)),
        background("shore", 2, level=-39),
    ]


TRACKS = {
    f.__name__.replace("_", "-"): f
    for f in (
        intro,
        palos,
        gomera,
        guanahani,
        bariay,
        navidad,
        samana,
        santa_maria,
        lisbon,
        barcelona,
        cadiz,
        dominica,
        guadeloupe,
        saint_croix,
        navidad_burned,
        isabela,
        juventud,
        sanlucar,
        boa_vista,
        trinidad,
        paria,
        santo_domingo,
        hurricane,
        guanaja,
        gracias,
        portobelo,
        belen,
        jamaica,
        valladolid,
        ending,
    )
}

if __name__ == "__main__":
    main("columbus", TRACKS)

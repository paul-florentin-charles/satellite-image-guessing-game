"""The sounds of the travels of Marco Polo: dances of his time in Europe, and
tunes of our own on the instruments of the lands he crossed. See README.md.

Fiddle, shawm, recorder, psaltery and harp in Europe; lute, reed flute, fiddle
and hand drums in Persia; horsehead fiddle and zither among the Mongols; zither,
lute, bamboo flute, mouth organ and gongs in China; wooden bars and gongs
further south; a plucked drone and hand drums in India. Where no recording of
an instrument was free to use, its nearest relative plays.
"""

import re

import numpy as np
from cartier import bell, up
from mozart import once, ornamented, play
from notation import Event
from synth import (
    CITTERN,
    FIDDLE,
    HARP,
    LOOP_SECONDS,
    LOW_RECORDER,
    LUTE,
    ORGAN,
    PAN_PIPES,
    PSALTERY,
    RATE,
    RECORDER,
    SHAWM,
    VIOLS,
    ZITHER,
    Instrument,
    Layer,
    air,
    background,
    elephant,
    held,
    hit,
    main,
    nasal,
    random,
    steps,
    turned,
    verse,
    voice,
)

NOTE = re.compile(r"([_^=]?)([A-Ga-gz])([,']*)(\d*)(/?)(\d*)")
SEMITONES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def abc(text, sharps="", flats=""):
    """Notes in ABC notation. Their length is in eighths, and bars are left out."""
    events, at = [], 0.0
    for accidental, name, octave, times, slash, over in NOTE.findall(text):
        length = float(times or 1) / (float(over or 2) if slash else 1)
        if name != "z":
            key = (name.upper() in sharps) - (name.upper() in flats)
            change = {"": key, "^": 1, "_": -1, "=": 0}[accidental]
            pitch = 60 + SEMITONES[name.upper()] + 12 * name.islower() + change
            events.append(Event(at, length, [pitch + 12 * (octave.count("'") - octave.count(","))]))
        at += length
    return events, at


# Dances of the 13th and 14th centuries, after the transcriptions of Andy Hornby.
SALTARELLO_A = "cBA GAB|cdB c2G|ABc ABG|cBc d2e|cgf e2d|cgf e2d|cBc A2e|Aee A3|"
SALTARELLO = abc(
    SALTARELLO_A * 2
    + "edc B2A|c2d e2d|cBc A2B|GAB c2G|ABc ABG|cBc d2e|cgf e2d|cgf e2d|cBc A2e|Aee A3|"
    + "ede g2c|ggc g3|ede g2e|fed e2d|cBc A2B|GAB c2G|ABc ABG|cBc d2e|cgf e2d|cgf e2d|cBc A2e|Aee A3|"
)
QUINTE_A = "c2c2B2|c2dcd2|e2d2c2|BAG4|c2c2B2|A2BABc|d2c4|c6|"
QUINTE_B = "e4A2|e4d2|fedecd|c4z2|g4f2|e4d2|cBc2d2|e4z2|c2c2B2|A2BABc|d2c4|c6|"
QUINTE = abc(QUINTE_A * 2 + QUINTE_B * 2)
DUCTIA = abc(
    "D2F A2G|E2G F3|D2F A2G|E2F D3|" * 2
    + "d2c/2B/2 A2c|e2B c3|d2c/2B/2 A2G|B2F A2B|d2d cBA|B2G A2B|d2d c/2B/2AG|B2c d3|"
    + "d2e d2B|c2A B2c|d2e d2B|c2B A3|B2c ddd|cBA B3|B2c dcA|B2c d3|"
    + "dcd e2e|dcd/2c/2 B3|dcd e2e|dcB A3|" * 2
    + "d2e gge|f2d e3|d2e gge|f2g/2f/2 e3|gfe ddB|c2d eef|gfe dcA|B2c d3|",
    "FC",
)
LAMENTO_TURN = "G3/2F/2 G/2F/2G/2A/2 B/2A/2G/2F/2|"
LAMENTO_RUN = "d3/2c/2 d/2c/2d/2e/2 f/2e/2d/2c/2|B3/2A/2 B/2A/2B/2c/2 B/2c/2B/2A/2|"
LAMENTO_OPEN = "E2FG A/2B/2A/2G/2|F3G/2F/2 E/2D/2E|"
LAMENTO_A = "d3/2c/2 de f/2e/2d/2c/2|B3c/2d/2 ee|" + LAMENTO_RUN + LAMENTO_TURN
LAMENTO = abc(
    LAMENTO_A
    + LAMENTO_OPEN
    + "F4Bc|"
    + LAMENTO_A
    + "E2FG B/2A/2G/2F/2|E2FE F/2E/2D|E4BA|"
    + LAMENTO_TURN
    + LAMENTO_OPEN
    + "F4BA|"
    + LAMENTO_TURN
    + "E2A/2G/2F/2E/2 F/2E/2D|E6|",
    "FC",
)
ROTTA_A = "d2cd B2e2|edcd B2BA|AGGF FE"
ROTTA_B = "G2AB B2Bc|d2cd B2BA|AGGF FE"
ROTTA = abc(
    (ROTTA_A + "DE|F6Bc|" + ROTTA_A + "ED|E6EF|" + ROTTA_B + "DE|F6EF|" + ROTTA_B + "ED|E6Bc|") * 2,
    "FC",
)
TROTTO_TAIL = "eAe e2d|cBc AGA|BAB G3|"
TROTTO_OPEN = "A2B cBA|B2F B3|"
TROTTO_CLOSE = "A2B d2e|d2c B/2A/2BG|A6|"
TROTTO_B = "d/2c/2Bc d2e|d/2c/2Bc AGA|d/2c/2Bc d2e|d/2c/2Bc A2A|" + TROTTO_TAIL
TROTTO_C = "a2g/2f/2 e2f/2g/2|a2g/2f/2 e3|a2g f3|a/2g/2fg e3|" + TROTTO_TAIL
TROTTO = abc(
    TROTTO_TAIL
    + TROTTO_OPEN
    + TROTTO_TAIL
    + TROTTO_CLOSE
    + TROTTO_B
    + TROTTO_OPEN
    + TROTTO_B
    + TROTTO_CLOSE
    + TROTTO_C
    + TROTTO_CLOSE,
    "F",
)
EDI_BEO = abc(
    "G4d2|d2c2B2|A4e2|d4G2|A2B2c2|B2A2G2|F2E2F2|G6|"
    "c4c2|B2A2G2|F2E2F2|G4G2|c4c2|B2A2G2|F2E2F2|G4B2|d4e2|d2c2B2|A4e2|d4G2|A2B2c2|B2A2G2|F2E2F2|G6|",
    "F",
)

# Ours. One tune for the empire of the Mongols, which returns when it rules the
# story, and one for each other land.
STEPPE = abc("A6E2|G4A2c2|d6c2|A8|c4d2e2|g4e2d2|c2A2G2E2|A8|e6d2|c4d2e2|g6a2|e8|d4c2A2|G4A2c2|A2G2E2G2|A8|")
PERSIA = abc(
    "D4 E2F2|G4 F2E2|F2E2D2E2|D6z2|A4 G2F2|G2A2B2A2|G2F2E2F2|E6z2|"
    "A2B2c2B2|A4 G2F2|G2F2E2D2|E6z2|D2E2F2G2|A2G2F2E2|F2E2D2C2|D8|",
    "F",
    "EB",
)
CARAVAN = abc(
    "D2D2 A2G2|F2E2 D4|E2F2 G2F2|E2C2 D4|D2D2 A2B2|A2G2 F4|G2F2 E2C2|D6z2|"
    "d2c2 B2A2|G2B2 A4|G2A2 B2A2|G2F2 E4|F2G2 A2G2|F2E2 F4|E2F2 E2C2|D6z2|",
    "F",
    "B",
)
SAND = abc("D8|E4 D4|z8|A8|_B4 A4|z4 G4|F8|E8|D8|z8|d8|_B4 A4|z8|E8|D8|z8|")
TEMPLE = abc("E8|G4 A4|B8|z8|d4 B4|A4 G4|E8|z8|A8|B4 d4|e8|d4 B4|G8|A4 G4|E8|z8|")
RIVER = abc(
    "E2G2 A4|c2A2 G4|E2D2 E2G2|A8|c2d2 e4|d2c2 A4|G2A2 c2A2|G8|"
    "e4 g2e2|d2e2 d2c2|A2c2 d2c2|A8|G2A2 c2d2|e2d2 c2A2|G2E2 D2E2|C8|"
)
GARDEN = abc(
    "g4 e2d2|e6g2|a4 g2e2|d8|e2g2 d2c2|A6c2|d2e2 c2A2|G8|A4 c2d2|e6d2|c2d2 A2G2|E8|G2A2 c2e2|d6c2|A2c2 G2A2|C8|"
)
MOUNTAIN = abc(
    "A2c2 d2e2|d2c2 A4|A2G2 E2G2|A8|e2g2 e2d2|c2d2 e4|d2c2 A2G2|A8|"
    "a4 g2e2|g2e2 d4|e2d2 c2A2|c8|A2c2 d2e2|d2c2 A2G2|E2G2 G2E2|A8|"
)
FAREWELL = abc("A4 c2d2|e8|d2c2 A4|G8|A4 c2d2|e4 g4|e2d2 c2d2|A8|a4 g2e2|d8|e2d2 c4|A8|G4 A2c2|d4 e4|c2A2 G2E2|A8|")
CHAMPA = abc(
    "E2F2 A2B2|A4 F4|E2F2 A2c2|B8|e2c2 B2A2|B4 A4|F2A2 F2E2|E8|"
    "B2c2 e2c2|B4 A2B2|c2B2 A2F2|A8|F2A2 B2c2|e4 c2B2|A2F2 E2F2|E8|"
)
GONGS = abc(
    "C2E2 F2G2|B4 G4|c2B2 G2F2|G8|E2F2 G2B2|c4 B4|G2F2 E2F2|C8|"
    "G2B2 c2e2|f4 e4|c2B2 c2e2|B8|G2F2 E2G2|F4 E4|F2G2 B2G2|c8|"
)
CHANT = abc("D8|D4 E4|F8|E4 D4|z8|F4 G4|A8|G4 F4|E8|z8|A4 G4|F4 E4|D8|C4 E4|D8|z8|")
RAGA = abc("C6D2|E4 G4|A6G2|E8|G4 A2c2|A4 G2E2|D4 E2D2|C8|c6d2|c4 A4|G4 A2G2|E8|E2G2 A2G2|E4 D4|E2D2 C2D2|C8|")
MORNING = abc(
    "C2_D2 E4|F2E2 _D4|E2F2 G4|_A2G2 E4|G2_A2 B2c2|B2_A2 G4|F2E2 _D2E2|C8|"
    "c4 B2_A2|G8|_A2G2 F2E2|F8|G2F2 E2_D2|E8|F2E2 _D2C2|C8|"
)

held.by = VIOLS
REED_FLUTE = Instrument("tenor", "bassrec", "alto", shape=air(0.3))
BAMBOO = Instrument("flute", "tenor", "bassrec", shape=air(0.14, 1.5, 5))
# Two strings of horsehair.
HORSEHEAD = Instrument("violas", "cellos", shape=nasal(500, 1300, 1.0, 5000))
BARS = Instrument("balafon", ring=1.2)


def pipa(frequency, seconds, strength=0.8):
    """A lute with frets. Long notes are plucked again and again."""
    if seconds < 0.75:
        return CITTERN(frequency, seconds, strength)
    total = np.zeros(int((seconds + 2) * RATE))
    for i in range(int(seconds / 0.11)):
        one = CITTERN(frequency, 0.1, strength * random.uniform(0.6, 0.9) * (0.5 if i else 1))
        start = int((i * 0.11 + random.uniform(0, 0.012)) * RATE)
        one = one[: len(total) - start]
        total[start : start + len(one)] += one
    return total


def line(part, instrument, level, octave=0, pan=0.0, room=(1.6, 0.3), hold=0.95, enter=0.0):
    """A whole tune in 40 seconds. It joins after `enter`, a part of the whole.

    In the second verse it has ornaments, and plays from the start.
    """
    events, end = ornamented(up(part, octave), verse(0.0, 0.4))
    enter = verse(enter, 0)
    events = [e for e in events if e.start >= enter * end]
    beat = LOOP_SECONDS / end
    return play(Layer(), (events, end), instrument, beat, pan=pan, hold=hold, loose=0.012).echo(*room).at_level(level)


def beats(part, bar, hits, level, low="small", high="tap", room=(1.3, 0.25)):
    """`hits` are (eighth note in the bar, how loud). The first is on the `low` drum."""
    layer = Layer()
    beat = LOOP_SECONDS / part[1]
    for i, start in enumerate(np.arange(0, part[1] - 0.01, bar)):
        for at, strength in hits:
            if at and random.uniform() < 0.1:
                continue
            strength = strength * random.uniform(0.8, 1)
            layer.add(hit(high if at else low, strength), (start + at) * beat, pan=-0.25)
            if i % 4 == 3 and at == hits[-1][0]:
                layer.add(hit(high, 0.6 * strength), (start + at + 0.5) * beat, pan=-0.25)
    return layer.echo(*room).at_level(level)


def roots(part, bar, pitches):
    """One long note for each bar, going round."""
    count = int(part[1] / bar)
    return [Event(i * bar, bar, [pitches[i % len(pitches)]]) for i in range(count)], part[1]


def strokes(times, name, level, room=(5, 0.5)):
    layer = Layer()
    for at, pan in turned(times):
        layer.add(hit(name), at % LOOP_SECONDS, pan=pan)
    return layer.echo(*room).at_level(level)


def dance(part, melody, bar, hits, drone=50, level=-28, octave=0):
    """A tune, strings that play it too, and a fifth held under it. Then other players do."""
    fifths = [Event(e.start, e.length, [drone, drone + 7]) for e in roots(part, bar * 4, [0])[0]], part[1]
    return [
        line(part, *verse((melody, level, octave), (LOW_RECORDER if melody is VIOLS else FIDDLE, level, 0)), 0.2),
        line(part, *verse((HARP, level, 0), (PSALTERY, level - 2, 12)), -0.2, hold=1),
        line(fifths, VIOLS, level - 8, hold=1),
        beats(part, bar, hits, level - 6),
    ]


SKIP = ((0, 0.9), (2, 0.35), (3, 0.6), (5, 0.4))
WALK = ((0, 0.8), (3, 0.35), (4, 0.6), (6, 0.35))
FRAME = ((0, 1), (3, 0.4), (4, 0.75), (6, 0.4), (7, 0.35))


def intro():
    return [*dance(SALTARELLO, SHAWM, 6, SKIP, 45), background("waves", 3, level=-40)]


def venice():
    return [
        *dance(QUINTE, RECORDER, 6, ((0, 0.8), (4, 0.4)), 48, octave=12),
        background("rowing", 0, level=-38),
        bell((2, 22), -40),
    ]


def acre():
    return [
        line(EDI_BEO, verse(VIOLS, LOW_RECORDER), -28, 0, -0.2, (2.8, 0.42)),
        line(EDI_BEO, *verse((HARP, -28, 0), (PSALTERY, -30, 12)), 0.2, hold=1),
        held(["G2", "D3"], -36, 400),
        bell((0, 20), -37, 1.1),
        background("shore", 2, level=-36),
    ]


def ayas():
    return [
        *dance(DUCTIA, SHAWM, 6, SKIP, 50),
        background("gulls", 0, level=-40, seconds=60),
        background("crowd", 5, level=-41, high=1800, seconds=60),
    ]


def tabriz():
    return [
        line(PERSIA, LUTE, -26, 0, -0.15, hold=1),
        line(PERSIA, *verse((FIDDLE, -30, 12), (REED_FLUTE, -29, 12)), 0.25, enter=0.5),
        beats(PERSIA, 8, FRAME, -31, "goblet", "goblet high"),
        background("crowd", 5, level=-36, high=2200, seconds=60),
    ]


def hormuz():
    return [
        line(PERSIA, verse(REED_FLUTE, FIDDLE), -28, 12, 0.15, (2.6, 0.4)),
        held(["D2", "A2"], -36, 420),
        line(cut_half(PERSIA), LUTE, -32, 0, -0.25, (2.6, 0.4), hold=1, enter=0.5),
        background("waves", 3, level=-32),
        background("rope", 0, level=-41),
    ]


def balkh():
    """The ruined city: the tune of Persia, slow, and what is left of it."""
    return [
        line(verse(cut_half, last_half)(PERSIA), verse(REED_FLUTE, LUTE), -28, 0, 0.1, (4, 0.55)),
        held(["D2", "A2"], -35, 350),
        background("whistle", 0, level=-34),
        once("crow", ((9, 0.6), (29, -0.5)), 0, 3).echo(3, 0.4).at_level(-42),
    ]


def pamir():
    return [
        line(verse(cut_half, last_half)(STEPPE), verse(REED_FLUTE, BAMBOO), -29, 12, 0.2, (6, 0.65)),
        held(["A2", "E2"], -34, 420, 4),
        background("wind", 8, level=-31),
    ]


def kashgar():
    return [
        line(CARAVAN, LUTE, -26, 0, -0.2, hold=1),
        line(CARAVAN, verse(SHAWM, FIDDLE), -31, 12, 0.25, enter=0.5),
        beats(CARAVAN, 8, FRAME, -30, "goblet", "goblet high"),
        background("hooves", 0, level=-37),
        background("goats", 0, level=-42),
    ]


def lop():
    """The spirits: whispers, voices, and drums under the sand."""
    far = Layer()
    for at in verse((6, 7.1, 8, 24, 24.9, 25.6, 26.2), (3, 15, 15.9, 16.6, 33, 34.1)):
        far.add(hit("large", random.uniform(0.6, 1)), at, pan=random.uniform(-0.6, 0.6))
    call = Layer()
    for at, pan, notes in verse(
        ((12, -0.8, "A3 1.2, E4 2.6"), (31, 0.8, "A3 1, F4 2.8")), ((8, 0.7, "D4 1.4, A3 3"), (26, -0.7, "E4 1, Bb3 3"))
    ):
        call.add(voice(steps(notes, 1), "ua", 0.016, 0.2), at, pan=pan)
    return [
        line(SAND, verse(HORSEHEAD, REED_FLUTE), -32, 0, 0.1, (5, 0.6)),
        held(["D2", "A2"], -32, 300, 4),
        far.echo(6, 0.7).at_level(-33),
        call.echo(7, 0.8).at_level(-38),
        background("whisper", 0, level=-42),
        background("whistle", 0, level=-33),
    ]


def dunhuang():
    return [
        line(TEMPLE, verse(pipa, ZITHER), -28, 0, -0.2, (2.8, 0.42), hold=1),
        line(TEMPLE, BAMBOO, -31, 12, 0.25, (3.4, 0.5), enter=0.5),
        held(["E2", "B2"], -37, 500, instrument=ORGAN),
        strokes(((0, 0), (20, 0.3)), "gong", -35),
        background("fire", 0, level=-44, low=150),
    ]


def zhangye():
    monks = Layer()
    for tuned, pan in ((1, -0.4), (1.004, 0.4), (0.5, 0)):
        monks.add(
            voice(
                [
                    (None if not e else e, s)
                    for e, s in steps(verse("E3 9, G3 5, E3 6, D3 5, E3 13", "E3 7, D3 6, E3 5, A3 6, G3 4, E3 10"), 1)
                ],
                "ou",
                0.004,
                0.05,
                0.85,
                tuned,
            ),
            0.5,
            pan=pan,
        )
    return [
        strokes(((6, 0.5), (18, -0.5), (31, 0.4)), "small bell", -40),
        monks.echo(5, 0.6).at_level(-29),
        strokes(((0, -0.2), (13.3, 0.2), (26.6, 0)), "great gong", -30, (7, 0.6)),
        line(TEMPLE, verse(PAN_PIPES, BAMBOO), -34, 12, 0.3, (4, 0.5), enter=0.5),
    ]


def shangdu():
    return [
        line(STEPPE, HORSEHEAD, -27, 0, 0.1, (2, 0.32)),
        line(STEPPE, verse(ZITHER, pipa), -32, 0, -0.3, hold=1),
        held(["A2", "E2"], -36, 420),
        beats(STEPPE, 8, ((0, 1), (3, 0.5), (4, 0.8), (7, 0.5)), -34, "large", "small"),
        background("gallop", 0, level=-40),
        once("neigh2", ((17, 0.5),), 0, 2.5).echo(2.5, 0.4).at_level(-42),
    ]


def khanbaliq():
    return [
        line(STEPPE, verse(ZITHER, pipa), -28, 0, -0.2, hold=1),
        line(STEPPE, HORSEHEAD, -30, 0, 0.2),
        line(STEPPE, verse(BAMBOO, SHAWM), -33, 12, 0.35, enter=0.5),
        beats(STEPPE, 16, ((0, 1), (6, 0.4), (8, 0.8), (12, 0.4), (14, 0.5)), -30, "great", "large", (3, 0.45)),
        strokes(((0, 0), (20, 0)), "gong", -34),
        background("crowd", 5, level=-41, high=1800, seconds=60),
    ]


def xian():
    return [
        line(RIVER, ZITHER, -26, 0, -0.15, hold=1),
        line(RIVER, *verse((BAMBOO, -31, 12), (HORSEHEAD, -31, 0)), 0.25, (2.4, 0.4), enter=0.5),
        background("hooves", 0, level=-39),
    ]


def chengdu():
    """Green bamboo bursts in the fire at night."""
    cracks = Layer()
    for at in verse((5, 5.3, 14.2, 23, 23.2, 23.9, 34), (9, 18.1, 18.4, 29, 37, 37.2)):
        cracks.add(hit("log", random.uniform(0.6, 1)), at, pan=random.uniform(-0.6, 0.6))
    return [
        line(MOUNTAIN, verse(pipa, ZITHER), -28, 0, -0.2, hold=1),
        line(MOUNTAIN, BAMBOO, -31, 0, 0.25, (2.4, 0.4)),
        background("fire", 0, level=-34),
        background("night", 0, level=-40),
        cracks.echo(3, 0.5).at_level(-34),
    ]


def kunming():
    return [
        line(MOUNTAIN, verse(BAMBOO, PAN_PIPES), -28, 0, 0.15, (2, 0.35)),
        line(MOUNTAIN, verse(ZITHER, LUTE), -31, -12, -0.2, hold=1),
        beats(MOUNTAIN, 8, WALK, -34),
        background("shore", 2, level=-37),
    ]


def dali():
    return [
        line(verse(cut_half, last_half)(MOUNTAIN), verse(BAMBOO, PAN_PIPES), -29, 0, 0.2, (4, 0.55)),
        held(["A2", "E2"], -35, 320, 4, ORGAN),
        background("brook", 0, level=-34),
        strokes(((0, 0), (20, 0.2)), "great gong", -34),
        beats(MOUNTAIN, 32, ((0, 1), (2, 0.6), (16, 0.8)), -36, "large", "small", (5, 0.6)),
    ]


def yangzhou():
    return [
        line(RIVER, verse(pipa, ZITHER), -28, 0, -0.2, hold=1),
        line(RIVER, verse(HORSEHEAD, BAMBOO), -30, 0, 0.2, (2, 0.35)),
        background("rowing", 0, level=-34),
        background("crowd", 5, level=-42, high=1500, seconds=60),
    ]


def hangzhou():
    return [
        line(GARDEN, verse(ZITHER, pipa), -27, -12, -0.25, hold=1),
        line(GARDEN, verse(BAMBOO, HORSEHEAD), -29, 0, 0.2, (2.8, 0.42)),
        line(GARDEN, verse(pipa, ZITHER), -34, verse(0, -12), 0.4, hold=1, enter=0.5),
        background("shore", 2, level=-39),
        strokes(((20, 0.3),), "small bell", -40),
    ]


def quanzhou():
    return [
        line(FAREWELL, verse(HORSEHEAD, BAMBOO), -28, 0, 0.15, (2.6, 0.4)),
        line(FAREWELL, verse(ZITHER, pipa), -30, -12, -0.2, hold=1),
        background("waves", 3, level=-33),
        background("rope", 0, level=-40),
    ]


def champa():
    calls = Layer()
    for at, pan in turned(((11, -0.6), (30, 0.6))):
        calls.add(elephant(0.7), at, pan=pan)
    return [
        line(CHAMPA, verse(SHAWM, BAMBOO), -30, 0, 0.2),
        line(CHAMPA, BARS, -30, 12, -0.2),
        beats(CHAMPA, 8, FRAME, -29, "goblet", "goblet edge"),
        calls.echo(3.5, 0.5).at_level(-39),
        background("forest", 0, level=-37),
    ]


def sumatra():
    return [
        line(GONGS, BARS, -27, 12, -0.1, (2.6, 0.4)),
        line(GONGS, verse(BAMBOO, PAN_PIPES), -33, 12, 0.35, (2.6, 0.4), enter=0.5),
        strokes(((0, 0), (10, 0), (20, 0), (30, 0)), "great gong", -31),
        beats(GONGS, 8, ((0, 0.6), (3, 0.5), (5, 0.5), (6, 0.7)), -35, "goblet", "goblet high"),
        background("waves", 3, level=-36),
        background("cicadas", 0, level=-42),
    ]


def ceylon():
    """By night up the mountain, to the sound of drums and of a chant."""
    sung = Layer()
    sung.add(
        voice(
            steps(
                verse(
                    "D3 5, E3 2.5, F3 5, E3 2.5, D3 4, - 2, F3 2.5, G3 2.5, A3 5, G3 2, E3 3, D3 3",
                    "A3 4, G3 2, F3 3, G3 4, E3 5, - 2, D3 3, F3 3, E3 4, C3 3, D3 6",
                ),
                1,
            ),
            "ao",
            0.009,
            0.06,
            0.9,
        ),
        0.3,
        pan=-0.1,
    )
    return [
        sung.echo(3.6, 0.5).at_level(-28),
        line(CHANT, REED_FLUTE, -34, 12, 0.35, (4, 0.5)),
        held(["D2", "A2"], -36, 380),
        beats(CHANT, 8, ((0, 1), (2, 0.4), (3, 0.6), (5, 0.4), (6, 0.7), (7, 0.4)), -33, "goblet", "goblet high"),
        background("night", 0, level=-38),
    ]


def mylapore():
    return [
        line(MORNING, CITTERN, -27, 0, -0.1, hold=1),
        line(MORNING, verse(REED_FLUTE, BAMBOO), -32, 0, 0.25, (2.6, 0.4), enter=0.5),
        held(["C3", "G2"], -34, 1500, instrument=CITTERN),
        background("waves", 3, level=-35),
    ]


def kollam():
    return [
        line(RAGA, *verse((BAMBOO, -28, 12), (SHAWM, -29, 0)), 0.15, (2, 0.35)),
        line(RAGA, CITTERN, -31, 0, -0.25, hold=1),
        held(["C3", "G2"], -35, 1500, instrument=CITTERN),
        beats(RAGA, 8, ((0, 1), (2, 0.4), (3, 0.6), (4, 0.4), (6, 0.8), (7, 0.4)), -31, "goblet", "goblet high"),
        background("shore", 2, level=-37),
    ]


def trebizond():
    return [
        *dance(TROTTO, VIOLS, 6, SKIP, 45),
        background("hooves", 0, level=-38),
        background("waves", 3, level=-41),
    ]


def homecoming():
    return [
        *dance(ROTTA, RECORDER, 8, ((0, 0.9), (4, 0.6), (6, 0.35)), 52, octave=12),
        background("rowing", 0, level=-41),
        background("crowd", 5, level=-40, high=2000, seconds=60),
    ]


def genoa():
    """One lute in a cell, then a fiddle, and a harp and a recorder that are not there. The harbour is far away."""
    return [
        line(LAMENTO, verse(LUTE, HARP), -26, 0, -0.1, (2.8, 0.42), hold=1),
        line(LAMENTO, verse(VIOLS, LOW_RECORDER), -33, 0, 0.25, (3, 0.45), enter=0.5),
        background("shore", 2, level=-43),
        bell(verse((8,), (22,)), -43, 1.2),
    ]


def ending():
    part = abc(QUINTE_A + QUINTE_B)
    return [
        line(part, *verse((HARP, -27, 0), (PSALTERY, -29, 12)), -0.2, (2, 0.35), hold=1),
        line(part, verse(VIOLS, LOW_RECORDER), -30, 0, 0.2, (2.4, 0.4)),
        held(["C2", "G2"], -38, 380),
        bell((1, 21), -40),
        background("shore", 2, level=-40),
    ]


def cut_half(part):
    """The first half, twice as slow."""
    return [e for e in part[0] if e.start < part[1] / 2], part[1] / 2


def last_half(part):
    half = part[1] / 2
    return [Event(e.start - half, e.length, e.pitches) for e in part[0] if e.start >= half], half


TRACKS = {
    f.__name__: f
    for f in (
        intro,
        venice,
        acre,
        ayas,
        tabriz,
        hormuz,
        balkh,
        pamir,
        kashgar,
        lop,
        dunhuang,
        zhangye,
        shangdu,
        khanbaliq,
        xian,
        chengdu,
        kunming,
        dali,
        yangzhou,
        hangzhou,
        quanzhou,
        champa,
        sumatra,
        ceylon,
        mylapore,
        kollam,
        trebizond,
        homecoming,
        genoa,
        ending,
    )
}

if __name__ == "__main__":
    main("polo", TRACKS)

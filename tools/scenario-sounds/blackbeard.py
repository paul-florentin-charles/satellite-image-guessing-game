"""The sounds of the story of Blackbeard: dances and songs that were known in
his time, and the sea, the ships and the guns. See README.md.

Fiddles, cittern, recorder, flute, OBOE, bass viol, harpsichord and the drum of
a ship, and for the Africans on board a lute of a gourd, rattles and hands.
"""

import re

from cartier import bell
from columbus import cannon
from mozart import once, ornamented, play
from notation import Event
from synth import (
    CELLO,
    CITTERN,
    FIDDLE,
    FLUTE,
    HARPSICHORD,
    LOOP_SECONDS,
    LUTE,
    OBOE,
    RECORDER,
    VIOLS,
    Instrument,
    Layer,
    background,
    both,
    held,
    hit,
    main,
    nasal,
    random,
    verse,
)

held.by = CELLO
FIDDLES = both((FIDDLE, 0.8, 1), (FIDDLE, 0.6, 1.004))
GOURD = Instrument("strum", ring=0.5, shape=nasal(250, 700, 0.9, 3800))
# In the second verse another instrument has the tune: (which, how much higher).
PARTNERS = {
    id(FIDDLE): (RECORDER, 12),
    id(FIDDLES): (FLUTE, 12),
    id(RECORDER): (FIDDLE, 0),
    id(FLUTE): (OBOE, 0),
    id(OBOE): (FIDDLES, 0),
    id(VIOLS): (FIDDLE, 0),
}

SCALE = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}

# In ABC notation: the key (sharps, or flats below zero), the first note of
# the scale, the length of a note without a number, in quarters, and the tune.
JAMAICA = (
    -1,
    "F",
    0.5,
    """F2A2A2Bc|d2c2d4|c2A2A2GF|G4F4|F2A2A2Bc|d2c2d4|c2A2A2GF|G4F4|
    f2f2e2dc|d2d2c2A2|f2f2efg2|d4c4|f2f2e2dc|d2d2c2A2|Bcd2c2BA|G4F4""",
)
PORTSMOUTH = (
    1,
    "G",
    0.5,
    """D2|G3ABAGF|E4e4|d2B2cBAG|A6D2|G3ABAGF|E4e4|d2B2cBAB|G6d2|
    g3abagf|g2d2d2B2|g2B2cBAG|A6D2|G3ABAGF|E4e4|d2B2cBAB|G6""",
)
OVER_THE_HILLS = (
    0,
    "D",
    1,
    """G|ce/d/c/d/e/d/|cA2G|ce/d/c/d/e/c/|fd2G|ce/d/c/d/e/d/|cAf3/2A/|AG/F/Ge|fd2e/d/|
    g3/2f/ed|cA2e/f/|g3/2f/ed/c/|fd2e/f/|g3/2f/ed|cAf3/2A/|AG/F/Ge|fd2""",
)
PUDDING_PIES = (
    -2,
    "G",
    1,
    """G|B2BB>cd|cAFF>GA|B2GG>AB|A>G^FD2A|B2BB>cd|cAFF>GA|B>AGA^F2|G3G2=e|
    f2ff>ed|cAFF2f|g2ab>ag|fddd2=e|f2ff>ed|cAFF2A|B>AGA^F2|G3G2""",
)
HOLE_IN_THE_WALL = (
    -1,
    "F",
    0.5,
    """A>BA/B/cGc|F>GF/G/AEA|D>ED/E/FCA|GFFEF2|A>BA/B/cGc|F>GF/G/AEA|D>ED/E/FCA|GFFEF2|
    f>ed/e/fed|^c>dc/d/eAe|f>ed/e/fed|edd^cd2|D>ED/E/FE/F/G|F>GF/G/AG/A/B|A>BA/B/cCc|BAAG/A/F2""",
)
SAILORS = (
    0,
    "D",
    0.5,
    """A2F>ED3A|dd/^c/def/g/f/e/f/e/d|A2F>ED3A|B2^c2d4|A2F>ED3A|dd/^c/def/g/f/e/f/e/d|A2F>ED3A|B2^c2d4|
    F2F>FF3G|AG/A/_BA/G/A>GF2|f2g2a3g|fed^cd/^c/d/e/dA|f2e>ded/^c/de|AG/F/ED/^C/D4""",
)
SHEPHERDS = (0, "D", 1, """afg|a2d|g/f/ed/^c/|d2A|afg|a>_ba|gf>e|e3|f>gf|c>dc|A>_BA|AFG|AfA|BB>^c|d^c>d|d3""")
KING = (
    2,
    "D",
    1,
    """AAdd|e/f/g/a/fe/f/|gBcd/e/|e2d2|ec/d/ef|e/d/c/d/ef|gBc/d/e/B/|B2A2|
    a/b/a/g/fe/d/|e/f/g/a/fe/f/|gBcd/e/|e2d2""",
)
LILLIBURLERO = (
    1,
    "G",
    1,
    """G3/2A/GB2B|A3/2B/Ac3|BdGc2B|AGFG3|G3/2A/GB2B|A3/2B/Ac3|BdGc2B|AGFG3|
    g2fg2d|=f2fe2d|efga2d|edcB3|edcBcd|edcBcd|edBc2B|AGFG3""",
)
CHILDGROVE = (
    0,
    "D",
    1,
    """Adde|f2ed|gfed|e>dc/B/A|Adde|f2ea|gfe/d/c|d3f/g/|
    affa|geeg|fdd/e/f/d/|eAAf/g/|affa|g>fe/f/g|fe/d/e/d/c|d4""",
)
BENBOW = (
    1,
    "G",
    0.5,
    """D2|G2G2A2F2|G4B2c2|d4c2B2|A2c2B2A2|G2G2A2F2|G2D2E2E2|D6c2|
    B2A2B2c2|d4c2B2|A2G2F2E2|D4D2D2|G2G2G2E2|C4B,2C2|D4E2F2|G6""",
)
SPANISH_GYPSY = (
    2,
    "D",
    1,
    """A|d>efd>ef|d3d2A|d>efd>ef|d3d2e|f2ed2c|B3A3|A2FA2G|F6|
    F2GA2A|B2Ad2D|F2GA>GF|E2DD3|F2GA2A|B2Ad2D|F2GA>GF|E2DD2""",
)
NONESUCH = (
    -1,
    "D",
    1,
    """a|afga|fe/f/da|afga|f2fa|afga|fe/f/da|afga|f2de|
    ecde|fe/f/de|ecde|f2de|ecde|fe/f/de|ecde|f2d""",
)
KIDD = (
    1,
    "A",
    1,
    """A2|AGBd|e2dB|A2AG|B2e2|gfed|e2dB|A4|d2edeg|a2a2|gee/d/B|A4|
    AGBd|e2dB|A2AG|B2e2|gfed|e2dB|A4""",
)


def read(tune):
    """The notes, where its bars begin, and how long it is."""
    sharps, tonic, unit, text = tune
    signed = {n: 1 for n in "FCGDAEB"[: max(0, sharps)]} | {n: -1 for n in "BEADGCF"[: max(0, -sharps)]}
    notes, bars, at, longer = [], [0.0], 0.0, 1
    for bar in re.sub(r"\s", "", text).split("|"):
        here = {}
        for sign, letter, octave, many, slash, few, dot in re.findall(r"([=^_]?)([A-Ga-g])(,?)(\d*)(/?)(\d*)(>?)", bar):
            length = unit * int(many or 1) / (int(few or 2) if slash else 1) * longer
            longer = 1
            if dot:
                length, longer = length * 1.5, 0.5
            name = letter.upper()
            if sign:
                here[letter] = {"=": 0, "^": 1, "_": -1}[sign]
            pitch = 60 + SCALE[name] + here.get(letter, signed.get(name, 0))
            notes.append(Event(at, length, [pitch + 12 * letter.islower() - 12 * bool(octave)]))
            at += length
        bars.append(at)
    return notes, bars, at


def chords(tune, half):
    """Ours: under every `half` a chord of the key that holds most of the tune."""
    sharps, tonic, *_ = tune
    notes, bars, end = read(tune)
    home = SCALE[tonic] + (1 if tonic in "FCGDAEB"[: max(0, sharps)] else 0)
    scale = sorted((7 * (sharps + k)) % 12 for k in (-1, 0, 1, 2, 3, 4, 5))
    places = [scale.index(home) + k for k in range(7)]

    def step(i):
        return scale[i % 7]

    found, last = [], None
    edges = sorted({*bars, *(a + half for a, z in zip(bars, bars[1:]) if z - a > half)})
    for a, z in zip(edges, edges[1:] + [end]):
        if z - a < 1e-6:
            continue
        scores = []
        for degree, liked in ((0, 0.5), (4, 0.4), (3, 0.3), (6, 0.1 if sharps else 0.25), (2, 0), (5, 0)):
            triad = [step(places[degree] + k) for k in (0, 2, 4)]
            held_for = sum(
                (min(z, n.start + n.length) - max(a, n.start)) * (1.3 if abs(n.start - a) < 1e-6 else 1)
                for n in notes
                if n.start < z and n.start + n.length > a and n.pitches[0] % 12 in triad
            )
            scores.append((held_for / (z - a) + 0.35 * liked - 0.06 * (triad == last), triad))
        triad = max(scores, key=lambda s: s[0])[1]
        if z == end:
            triad = [step(places[0] + k) for k in (0, 2, 4)]
        found.append((a, z - a, triad))
        last = triad
    return found


def dance(
    tune,
    times,
    lead,
    half=2,
    lead_level=-29,
    low=CELLO,
    strings=CITTERN,
    level=-31,
    up=0,
    beats=(),
    room=(1.5, 0.26),
    enter=0,
):
    """A tune, some `times`, over a bass and the strings. `beats` of a drum: (in the `half`, how loud)."""
    notes, _, end = read(tune)
    other, higher = PARTNERS[id(lead)]
    enter = verse(enter, 0)
    under = chords(tune, half)
    beat = LOOP_SECONDS / (end * times)
    tops, basses, plucks, skins = (Layer() for _ in range(4))
    for turn in range(times):
        at = turn * end * beat
        if turn >= enter:
            # Each turn has more ornaments, and the last of them all has both leads.
            told = ornamented((notes, end), 0.3 * (turn + times * verse(0, 1)) / times + verse(0, 0.15))
            who = [(lead, up)] if verse(True, False) else [(other, higher + min(up, 0))]
            if verse(False, times > 1 and turn == times - 1):
                who.append((lead, up))
            for i, (one, by) in enumerate(who):
                part = [Event(n.start, n.length, [n.pitches[0] + by]) for n in told[0]], end
                play(tops, part, one, beat, at, gain=1 - 0.3 * i, pan=0.2 - 0.4 * i)
        for start, length, triad in under:
            root = 36 + (triad[0] - 36) % 12
            if low:
                play(basses, ([Event(start, length, [root + 12 * (root < 41)])], end), low, beat, at, pan=-0.05)
            chord = [root, *sorted(52 + (p - 52) % 12 for p in triad)]
            if strings:
                strokes = [Event(start, length, chord)]
                if verse(turn % 2, 1 - turn % 2) and length >= 2:
                    # The bass first, then the chord.
                    half_way = length / 2
                    strokes = [Event(start, length, chord[:1]), Event(start + half_way, half_way, chord[1:])]
                play(plucks, (strokes, end), strings, beat, at, pan=-0.25, hold=1, loose=0.012)
            for later, strength in beats:
                if later < length:
                    name = "tabor" if later == 0 else ("side soft", "tap")[random.integers(2)]
                    if later and random.uniform() < 0.12:
                        continue
                    skins.add(hit(name, strength * random.uniform(0.85, 1)), at + (start + later) * beat, pan=-0.35)
    layers = [tops.echo(room[0] + 0.3, room[1] + 0.06).at_level(lead_level)]
    if strings:
        layers.append(plucks.echo(*room).at_level(level))
    if low:
        layers.append(basses.echo(*room).at_level(level - 1))
    if beats:
        layers.append(skins.echo(*room).at_level(level - 4))
    return layers


def swords(times, level):
    return once("sword", times, 0, 1.5, out=0.4).echo(1.8, 0.3).at_level(level)


def intro():
    return [
        *dance(OVER_THE_HILLS, 2, FIDDLE, beats=((0, 0.9), (1, 0.45))),
        background("waves", 3, level=-38),
        background("rope", 0, level=-43),
    ]


def port_royal():
    return [
        *dance(JAMAICA, 1, RECORDER, up=12, beats=((0, 0.7), (1, 0.35))),
        background("crowd", 5, level=-42, high=1500, seconds=60),
        background("gulls", 0, level=-41, seconds=60),
    ]


def nassau():
    return [
        *dance(PORTSMOUTH, 2, FIDDLES, beats=((0, 1), (1, 0.5), (1.5, 0.4))),
        background("crowd", 5, level=-39, high=1800, seconds=60),
        background("fire", 0, level=-42),
    ]


def cape_charles():
    return [
        *dance(PUDDING_PIES, 1, OBOE, half=3, beats=((0, 0.9), (2, 0.45))),
        background("waves", 3, level=-38),
        background("rope", 0, level=-42),
    ]


def delaware():
    """For a gentleman who reads on deck."""
    return [
        *dance(HOLE_IN_THE_WALL, 1, FLUTE, half=3, strings=HARPSICHORD, low=VIOLS, lead_level=-30),
        background("shore", 2, level=-40),
        background("wind", 8, level=-44, high=1200),
    ]


def martinique():
    """A dance of sailors, far too slow."""
    return [
        *dance(SAILORS, 1, VIOLS, strings=verse(None, LUTE), lead_level=-30, room=(3, 0.44)),
        background("waves", 3, level=-35),
        background("rope", 0, level=-38),
        cannon(((6, -0.4), (9, 0.4)), -40),
    ]


# "Koromanti", the first of three songs of this name, as played and sung by
# Africans in Jamaica in 1688. In eighths: what the strings play, 12 in a bar.
KOROMANTI = (
    "C1 D1 C1 c1 d1 c1 B1 A1 G1 A1.5 G1.5 | c1 d1 c1 B1 A1 G1 A3 D3 | e1 f1 e1 d1 e1 c1 B3 c3 | e1 f1 e1 d1 e1 c1 d3 c3"
)
ANSWER = "c1 C1 c1 c1 C1 c1 d3 e3 | c1 C1 c1 c1 C1 c1 B3 c3 | g1 e1 g1 g1 e1 g1 f3 e3 | a1 f1 e1 d1 e1 c1 B3 c3"


def bequia():
    """A song of people like those on board, for strings and clapping hands."""
    strings, hands = Layer(), Layer()
    at, unit = 0.0, LOOP_SECONDS / (16 * 12)
    for text in verse((KOROMANTI, ANSWER, ANSWER, KOROMANTI), (ANSWER, KOROMANTI, KOROMANTI, ANSWER)):
        for bar in text.split("|"):
            start = at
            for note in bar.split():
                length = float(note[1:])
                pitch = 48 + SCALE[note[0].upper()] + 12 * note[0].islower()
                play(
                    strings, ([Event(0, length, [pitch])], length), GOURD, unit, at * unit, pan=-0.1, hold=1, loose=0.01
                )
                at += length
            assert abs(at - start - 12) < 1e-6, bar
            hands.add(hit("muted", 0.7), start * unit).add(hit("rattle", 0.4), (start + 6) * unit, pan=0.4)
            if text == ANSWER:
                for later in (0, 3, 6, 9):
                    for pan in (-0.5, 0, 0.5):
                        hands.add(
                            hit("clap", random.uniform(0.6, 1)),
                            (start + later) * unit + random.uniform(0, 0.03),
                            pan=pan,
                        )
    return [
        strings.echo(1.8, 0.3).at_level(-27),
        hands.echo(1.2, 0.25).at_level(-38),
        background("shore", 2, level=-37),
        background("night", 0, level=-44),
    ]


def saint_vincent():
    return [
        *dance(NONESUCH, 1, VIOLS, room=(2.2, 0.36)),
        background("fire", 0, level=-35),
        background("waves", 3, level=-41),
    ]


def saint_kitts():
    return [
        *dance(BENBOW, 1, OBOE, beats=((0, 0.9), (1, 0.4))),
        background("waves", 3, level=-37),
        background("under", 0, level=-44),
    ]


def vieques():
    return [
        *dance(CHILDGROVE, 1, FIDDLE, beats=((0, 0.6),)),
        once("cow1", ((7, -0.5), (29, 0.4)), 0, 4, out=1).at_level(-45),
        once("pig1", ((18, 0.3),), 0, 3, out=0.6).at_level(-47),
        background("rope", 0, level=-40),
        background("shore", 2, level=-41),
    ]


def samana():
    """Winter in a bay, and not a word of him."""
    return [
        *dance(SPANISH_GYPSY, 1, FLUTE, half=3, low=None, lead_level=-32, room=(2.6, 0.4)),
        background("shore", 2, level=-36),
        background("cicadas", 0, level=-45, seconds=60),
    ]


def turneffe():
    return [
        *dance(LILLIBURLERO, 2, RECORDER, half=3, up=12, lead_level=-31, beats=((0, 0.9), (2, 0.45))),
        background("waves", 3, level=-38),
        cannon(((21, 0.4),), -41),
    ]


def honduras():
    return [
        *dance(KIDD, 1, VIOLS, strings=verse(None, LUTE), lead_level=-30, room=(2.4, 0.38)),
        background("fire", 0, level=-32),
        background("cicadas", 0, level=-44, seconds=60),
    ]


def grand_cayman():
    return [
        *dance(SHEPHERDS, 1, RECORDER, half=3, low=None, lead_level=-31),
        background("shore", 2, level=-36),
        background("night", 0, level=-43),
    ]


def havana():
    return [
        *dance(SPANISH_GYPSY, 2, FIDDLES, half=3, beats=((0, 0.9), (2, 0.5))),
        background("gulls", 0, level=-40, seconds=60),
        bell((5, 26), -42),
    ]


def wrecks():
    return [
        *dance(CHILDGROVE, 1, FLUTE, up=-12, lead_level=-32, low=None, room=(3.2, 0.48)),
        background("under", 0, level=-35),
        background("waves", 3, level=-41),
    ]


def charleston():
    """Pirates stroll through the town."""
    return [
        *dance(KING, 2, OBOE, beats=((0, 1), (1, 0.6), (1.5, 0.35))),
        background("crowd", 5, level=-39, high=1800, seconds=60),
        bell((2, 22), -41),
    ]


def beaufort():
    """Two nights and a day on a bank of sand."""
    return [
        *dance(HOLE_IN_THE_WALL, 1, VIOLS, half=3, low=None, lead_level=-31, room=(2.8, 0.42)),
        background("wind", 8, level=-36, high=1500),
        background("shore", 2, level=-36),
    ]


def bath():
    return [
        *dance(PUDDING_PIES, 1, FLUTE, half=3, strings=HARPSICHORD, low=VIOLS, lead_level=-30),
        background("brook", 0, level=-43),
        background("forest", 0, level=-43, low=400),
    ]


def bermuda():
    return [
        *dance(SAILORS, 2, FIDDLES, beats=((0, 0.9), (1, 0.5))),
        background("waves", 3, level=-37),
        background("wind", 8, level=-42, high=1200),
    ]


def ocracoke():
    """A feast of pirates round the fire."""
    return [
        *dance(OVER_THE_HILLS, 2, FIDDLES, beats=((0, 1), (0.5, 0.35), (1, 0.7), (1.5, 0.45))),
        background("fire", 0, level=-37),
        background("crowd", 5, level=-42, high=1500, seconds=60),
        background("shore", 2, level=-43),
    ]


def last_fight():
    """One broadside, and then hand to hand."""
    return [
        *dance(
            LILLIBURLERO, 2, VIOLS, half=3, strings=None, lead_level=-30, beats=((0, 1.3), (1, 0.8), (1.5, 0.8), (2, 1))
        ),
        held(("D2", "G2"), -38),
        cannon(((5, -0.3), (5.15, 0.3), (5.3, 0)), -41),
        swords(((16, -0.4), (18.5, 0.3), (21, -0.1), (24, 0.5), (27.5, -0.3), (30, 0.2)), -40),
        background("waves", 3, level=-40),
    ]


def hampton():
    return [
        *dance(KIDD, 1, VIOLS, half=2, low=None, lead_level=-31, room=(2.8, 0.42)),
        bell((3, 17, 31), -39, 1.3),
        once("crow", ((10, 0.5), (26, -0.4)), 0, 3, out=0.5).at_level(-45),
        background("wind", 8, level=-42, high=1200),
    ]


def ending():
    return [
        *dance(OVER_THE_HILLS, 1, RECORDER, lead_level=-31, room=(2.2, 0.36)),
        background("shore", 2, level=-38),
    ]


TRACKS = {
    f.__name__.replace("_", "-"): f
    for f in (
        intro,
        port_royal,
        nassau,
        cape_charles,
        delaware,
        martinique,
        bequia,
        saint_vincent,
        saint_kitts,
        vieques,
        samana,
        turneffe,
        honduras,
        grand_cayman,
        havana,
        wrecks,
        charleston,
        beaufort,
        bath,
        bermuda,
        ocracoke,
        last_fight,
        hampton,
        ending,
    )
}

if __name__ == "__main__":
    main("teach", TRACKS)

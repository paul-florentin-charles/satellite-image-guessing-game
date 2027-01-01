"""The sounds of the tour of the Mozarts: his own music, written until 1766.

The notes are those of the scores named in README.md. Where a score gives only
the melody, `chords` and the basses are ours.
"""

from dataclasses import replace

from notation import Event, frequency, score
from synth import (
    CELLO,
    CLAVICHORD,
    FIDDLE,
    FLUTE,
    HARPSICHORD,
    HORN,
    LOOP_SECONDS,
    OBOE,
    ORGAN,
    SPINET,
    VIOLINS,
    Layer,
    background,
    both,
    fade,
    graced,
    main,
    random,
    recording,
    turned,
    verse,
)

# Each is (right hand, left hand, ...), without the repeats.

MINUET_K1F = (
    score(
        r"""c8 g | e4 e d8 e | e4 f d'8 b | f4 f e8 d | d4 e
        e'16 d c b | a4 a' d,16 c b a | g4 g' d16 b a g | e'4 d fis, | a g
        g'8 e | cis4 cis d8 e | e4 f f8 d | b4 b c8 d | d4 e
        a16 g f e | d4 d' g,16 f e d | c4 c' g16 e d c | a'4 g b, | d c""",
        "c''",
    ),
    score(
        r"""s4 | g g g | g2 g4 | g g g | g2 c16 b a g | dis2 b'16 a g f | e2 b'4 | c d d, | g2
        s4 | a a a | a2 a4 | g g g | g2 f'16 e d c | b2 e16 d c b | a2 e4 | f g g, | c2""",
        "c'",
    ),
    score(
        r"""c8 e | c4 c b8 c | c4 d b8 d | b4 b b | c2 s4 | s2.*3 | s2
        e8 g | a4 g f8 e | e4 d d8 f | g4 f e8 d | d4 c s4 | s2.*3 | s2""",
        "c",
    ),
)
MINUET_K2 = (
    score(
        r"""f'8 a c,4 c | d8 f bes,4 bes | a8 c f,4 e | e2 f4 |
        c8 e g4 g | c,8 f a4 a | \tuplet 3/2 { c,8 e g } bes4 a | a2 g4
        c8 es a,4 a | bes8 d g,4 g | a8 c fis,4 fis | fis2 g4 |
        bes8 d g,4 g | a8 c f,4 f | g8 bes e,4 e | e2 f4 |
        f'8 a c,4 c | d8 f bes,4 bes | a8 c f,4 e | e2 f4""",
        "c'",
    ),
    score(
        r"""f2 a4 | bes2 bes4 | c2 c,4 | f c f, | c'2. | c2. | c4 e f | c' g c,
        fis2. | g | c4 d d, | g d g, | e'2. | f2. | bes4 c c, | f c f, |
        a'2. | bes | c2 c,4 | f4 c f,""",
        "c",
    ),
)
ALLEGRO_K3 = (
    score(
        r"""f'8 | d bes a c | bes f r f | g g a a | bes4 r8 f | g g a a | bes4 r8
        d | c f, e bes' | a g r f | \grace a16 g8 fis g a | f4 r8 f | g16 fis g fis g8 a | f4.
        f'8 | f d d b | b4 r8 g | c g d' g, | es'4 r8 es | es c c a | a4 r8
        f | bes f c' f, | d'4 r8 f | d c a c | bes f r
        f | g g a a | bes4 r8 f | g g a a | bes4 r8 bes | \grace d16 c8 bes c d | bes4 r8
        bes | c16 b c b c8 d | bes4.""",
        "c'",
    ),
    score(
        r"""r8 | bes'4 c d r8 d | es es c c | <d bes>4 r8 d | es es c c | <d bes>4 r8
        bes | a4 g | f r8 a8 | bes4 c | d r8 a8 | bes4. c8 | f,4.
        r8 | R2 | g4 f | es b | c r | R2 | f4 es | d a | bes r |
        bes' c | d r8 d8 | es es c c | <d bes>4 r8
        d8 | es es c c | <d bes>4 r8 d, | es4 f | g r8 d | es4 f | bes,4.""",
        "c",
    ),
)
MINUET_K4 = (
    score(
        r"""f8 f f4.\trill e16 f | g4. a16 bes a4 | \tuplet 3/2 { d8 c bes } a4 g\trill | f r r |
        g8-! f'-! f d d b | c4. e8 g4 | g,8-! f'-! f d d b | c4. e8 g4 |
        \tuplet 3/2 4 { a8 f d g e c f d b } b4 c2 |
        f,8 f f8.\trill e32 f c'8 es | d bes a c bes4 |
        g8 g g8.\trill fis32 g d'8 f | e c b d c4 |
        f,8 f f4.\trill e16 f | g4. a16 bes a4 | f,8 f f4.\trill e16 f | g4. a16 bes a4 |
        c8-! bes'-! bes g g e | f4. a8 c4 | c8-! bes'-! bes g g e |
        f4. a8 c4 | \tuplet 3/2 4 { d,8 bes g c a f bes g e } e4 f2""",
        "c'",
    ),
    score(
        r"""f4 a f | e c f | bes c c, | f c f, | g'2 f4 | e2. | g2 f4 | e2. | f4 g g, | c g c,
        f' a f | bes c d | g, b g | c d e | f, a f | e c f |
        f, a f | e c f | c'2 bes4 | a2. | c'2 bes4 | a2. | bes4 c c, | f c f,""",
        "c",
    ),
)
MINUET_K5 = (
    score(
        r"""\tuplet 3/2 4 { f8 g a g a bes a bes c } | c4 bes a |
        \grace e'8 \tuplet 3/2 { d8 c bes } a4 g | f2 r4 |
        \repeat 2 { r16 g b g r g b g r g b g | r g c g r g d' g, r g e' g, | }
        \tuplet 3/2 4 { r8 f' d r e c r d b } | b4 c2
        \tuplet 3/2 4 { f,8 g a a bes c c d es } | d4 a bes |
        \tuplet 3/2 4 { g8 a b b c d d e f } | e4 b c |
        r16 c, e c r16 c e c r16 c e c | r16 c f c r16 c g' c, r16 c a' c, |
        r16 c' e c r16 c e c r16 c e c | r16 c f c r16 c g' c, r16 c a' c, |
        \tuplet 3/2 4 { r8 bes' g r a f r g e | f a g f e d } c4 |
        \tuplet 3/2 4 { r8 bes g r a f r g e } | e2 f4""",
        "c'",
    ),
    score(
        r"""f4 e f | g c, f | bes c c, | f c f, |
        \repeat 2 { g'8 r g r f r | e r d r c r | } f r g r g, r | c4 g c,
        f'2 a4 | bes c d | g,2 b4 | c d e | c,8 r c r bes r |
        a r g r f r | c'' r c r bes r | a r g r f r |
        bes4 c c, | d2 a4 | bes c c, | f c' f""",
        "c",
    ),
)
PIECE_K5A = (
    score(
        r"""c2 e | g16 e d c b c d c c4 r8 g' |
        a2~ a16 b c b d c b a | a4\trill g4 r8 c, e g | f16 g e f d e c d b c a b g a f g |
        e c d e f g a b c d e f g e d c | a'4 \grace g16 f8. e16 d4. c8 | c4 b r8 d d dis |
        e2 r16 c' b c a c e, c' | d,2 r16 b' a b g b d, b' | c,2 r16 a' g a fis a c, a' |
        b, g' fis g d g b, g' c, a' g a fis a c, a' | b, g' fis g d g b, g' g, g' a, g' bes, g' cis, g' |
        <fis d a>4 <fis d a> <fis d a> r4 | R1 | r8 g g g~ g fis a fis | g16 a b a g a fis g e fis g fis e fis d e |
        cis2 d4 c'! | b16 g fis g e g a, c b d g, b a c fis, a | g4 c d d, | g <g d b> <g d b> r
        g2 b | d16 b a g fis g a g g4 r8 d'8 |
        e2~ e16 fis g fis \grace a16 g8 fis16 e | e4\trill d4 r8 g, b d | c16 d b c a b g a fis g e fis d e c d |
        b4 c8 d e d e b' | c2 e | g16 e d c b c d c c4 r4 |
        bes2\trill~ bes8 a16 bes c8 bes | bes4 a r8 c c cis | d2 r16 f e f d f a, f' |
        g,2 r16 e'16 d e c e g, e' | f,2 r16 d' c d b d f, d' | e, c' b c g c e, c' f, d' c d b d f, d' |
        e, c' b c g c e, c' c, c' d, c' es, c' fis, c' |
        <b g d>4 <b g d> <b g d> r4 | R1 | r8 c c c~ c b d b | c16 d e d c d b c a b c b a b g a | fis2 g4 f'! |
        e16 c g c a c d, f e g c, e d f b, d | c4 f g b, | c <e c g> <e c g> r4""",
        "c''",
    ),
    score(
        r"""\repeat 8 { c16 g' e g }
        \repeat 5 { c, a' f a } \repeat 3 { c, g' e g } d4 f g b |
        c d e e, | f16 f' e f f, f' e f f, f' e f f, f' fis, fis' | g, g' fis g d g b, d g,4 r |
        r16 c b c a c g c fis,2 | r16 b a b g b fis b e,2 | r16 a g a fis a e a d,2 |
        g4 r8 \tuplet 3/2 { e16 a b } a4 r8 \tuplet 3/2 { fis16 e d } | g4 r8 \tuplet 3/2 { b16 a g } es2 | b4 b b r |
        g'16 a b a g a fis g e fis g fis e fis d e | cis2 d4 c'! | b r r2 |
        r8 g g g~ g fis a fis | g4 c d d, | b'16 g fis g e g a, c b d g, b a c fis, a |
        g4 g' g r4
        \repeat 8 { g16 d' b d }
        \repeat 5 { g, e' c e } \repeat 3 { g, d' b d } a4 c, d fis |
        g16 a f! g e f d e c d b d c e d f | \repeat 4 { c g' e g } | \repeat 8 { e c' g c }
        f, c' a c f, c' a c f,4 r | r16 f' e f d f c f b,2 |
        r16 e d e c e b e a,2 | r16 d c d b d a d g,2 | c,4 r8 \tuplet 3/2 { c16 d e } d4 r8 \tuplet 3/2 { b16 a g } |
        c4 r8 \tuplet 3/2 { e16 d c } as2 | g4 g' g r4 | c16 d e d c d b c a b c b a b g a |
        fis2 g4 f'! | e r4 r2 | r8 c c c~ c b d b |
        c4 f, g g, | e'16 c b c a c d, f e g c, e g b d f | e4 c c r""",
        "c",
    ),
)

# Symphony No. 1, K. 16: all parts of ten bars of the Andante.
ANDANTE_K16 = {
    "oboe": score("es2 | f | f | es | d | es4 r | R2*4", "c''"),
    "oboe 2": score("g2 | as | b | c~ | c4. b8 | c4 r | R2*4", "c''"),
    # Written in C for a horn in E flat.
    "horns": score(
        """<e c>2 | <f d> | <d e,> | <c e,> | r4 <e e,> | <e e,> r8 g, |
        c2 | <d c> | <f g,> | <e g,>""",
        "c''",
        up=-9,
    ),
    # The last four bars are ours: the figure goes on under the horns.
    "violins": score(
        r"\tuplet 3/2 { "
        + " ".join(f"{chord}16-. \\repeat 11 {{ q-. }}" for chord in ("<g es>", "<as f>", "<f d>", "<es c>"))
        + r" <d c>16-. \repeat 8 { q-. } <d b>-. q-. q-. <c as>-. <c g es>-. q-. q-. q-. q-. } r4 \tuplet 3/2 { "
        + " ".join(f"{chord}16-. \\repeat 11 {{ q-. }}" for chord in ("<g' es>", "<as f>", "<as f d>", "<g es>"))
        + " }",
        "c'''",
    ),
    "cello": score(
        r"""r8 c16 d es f g8 | r f16 g as g f8 | r8 g,16 a b c d8 | r c16 d es d c8 |
        r8 f16 fis g8 g, | \repeat 2 { \tuplet 3/2 { c16-! c-! c-! } } c8 r |
        r es16 f g f es8 | r8 as16 bes c bes as8 | r8 bes,16 c d c bes8 | r8 es16 f g f es8""",
        "c",
    ),
}
# Only the first violins of the next ones.
ALLEGRO_K16 = score("es2 g | \\repeat 8 { bes8 } | g4 es r2 | bes1 | as | as | g | g", "c''")
PRESTO_K16 = score(
    "es8 g bes | bes, bes16 c d bes | es8 g bes | bes,4. | as''4. | g | f8 as16 g f es | d es f d bes8",
    "c'",
)
ANDANTE_K19 = score(
    r"""g'8. a32 b c8 c | b8. c32 d e8 e | d g r8 \tuplet 3/2 { d16 b' d, } | d8 a' r8 \tuplet 3/2 { c,16 a' c, } |
    b8 g' r8 \tuplet 3/2 { d16 b' d, } | d8 a' r8 \tuplet 3/2 { c,16 a' c, } |
    \tuplet 3/2 { b a g } g-! g-! g-! a-! b-! cis-! | cis8 d r4""",
    "c'",
)
ANDANTE_K22 = score(
    r"""g2 d' | \grace { c32 d } es4 d8 c | bes16 c d8 r4 |
    g,2 d' | \grace { c32 d } es4 d8 c | bes16 a g8 r4""",
    "c''",
)
# The song of the Netherlands, 1626 as it is sung today.
WILHELMUS = score(
    r"""\repeat 2 { d4 g g a8 b c a b4 a8 b c4 b a8 g a4 g2. }
    b8 c | d2 e4 | d2 c4 | b4 a8 b c4 | b a g | a2.
    d,4 | g8 fis g a b4 | a2 g4 | fis d e8 fis | g4 g fis | g2.""",
    "d'",
)
WILHELMUS_CHORDS = "G 2, Em 1, D 1, Am 1, G 1, D 1, C 1, G 1, C 1, D 1, G 3, " * 2 + (
    "G 3, C 1, G 2, Am 1, G 1, D 1, Am 1, G 1, D 1, Em 1, D 3, G 4, D 2, Em 1, D 2, C 1, G 1, C 1, D 1, G 3"
)

# Stops of an organ: pipes an octave lower and higher join the same key.
SOFT = ORGAN
PEDAL = both((ORGAN, 1, 1), (ORGAN, 0.8, 0.5))
FULL = both((ORGAN, 1, 1), (ORGAN, 0.7, 2), (ORGAN, 0.45, 0.5), (ORGAN, 0.25, 4))


def STRINGS(frequency, seconds, strength=0.8):  # noqa: N802
    """Low notes are those of the cellos."""
    return (CELLO if frequency < 190 else VIOLINS)(frequency, seconds, strength)


PITCHES = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def cut(part, start, end):
    events = [replace(e, start=e.start - start) for e in part[0] if start <= e.start < end]
    return events, end - start


def chain(*parts):
    events, at = [], 0
    for more, length in parts:
        events += [replace(e, start=e.start + at) for e in more]
        at += length
    return events, at


def moved(part, up):
    return [replace(e, pitches=[p + up for p in e.pitches]) for e in part[0]], part[1]


def chords(text, low=55):
    """ "Gm 2, D 1" as the notes of the chords from `low` on, and as a bass."""
    upper, bass, at = [], [], 0.0
    for part in text.split(","):
        name, length = part.split()
        root = PITCHES[name[0]] - name.count("b") + name.count("#")
        third = 3 if name.endswith("m") else 4
        tones = [(root + x) % 12 for x in (0, third, 7)]
        upper.append(Event(at, float(length), [p for p in range(low, low + 12) if p % 12 in tones]))
        bass.append(Event(at, float(length), [next(p for p in range(41, 53) if p % 12 == root % 12)]))
        at += float(length)
    return (upper, at), (bass, at)


def pedal(part):
    """The lowest note of each beat, for the feet."""
    events, length = part
    line = []
    for beat in range(int(length)):
        here = [min(e.pitches) for e in events if beat <= e.start < beat + 1]
        if here and line and min(here) == line[-1].pitches[0] and line[-1].start + line[-1].length == beat:
            line[-1].length += 1
        elif here:
            line.append(Event(float(beat), 1.0, [min(here)]))
    return line, length


def play(layer, part, instrument, beat, at=0.0, gain=1.0, pan=0.0, hold=0.92, key=0, bar=0, loose=0.006):
    """`beat` is how long a quarter note lasts. `key` is the major scale of trills."""
    scale = {(key + step) % 12 for step in (0, 2, 4, 5, 7, 9, 11)}
    for event in part[0]:
        start, seconds = at + event.start * beat, event.length * beat
        accent = 0.82 if bar and event.start % bar else 0.95
        strength = accent * random.uniform(0.92, 1.0)
        for i, pitch in enumerate(event.pitches):
            late = random.uniform(0, loose) + 0.012 * i * (loose > 0)
            if event.trill:
                upper = pitch + (1 if (pitch + 1) % 12 in scale else 2)
                count = max(4, 2 * round(seconds * 0.75 / 0.17))
                each = min(0.085, seconds / (count + 1))
                for n in range(count):
                    one = instrument(frequency(pitch if n % 2 else upper), each, strength)
                    layer.add(one, start + n * each, gain, pan)
                rest = seconds - count * each
                layer.add(
                    instrument(frequency(pitch), max(0.08, rest * hold), strength), start + count * each, gain, pan
                )
                continue
            held = seconds * (0.45 if event.short else hold)
            layer.add(instrument(frequency(pitch), max(0.06, held), strength), start + late, gain, pan)
    return layer


def ornamented(part, amount=0.5):
    """The same part with small notes added, as players did when it was repeated."""
    notes, at = [], 0.0
    for event in part[0]:
        if len(event.pitches) > 1 or event.trill or event.short or event.start < at - 0.01:
            return part
        if event.start > at + 0.01:
            notes.append((None, event.start - at))
        notes.append((event.pitches[0], event.length))
        at = event.start + event.length
    told, at = [], 0.0
    for pitch, length in graced(notes, amount):
        if pitch is not None:
            told.append(Event(at, length, [pitch]))
        at += length
    return told, part[1]


def beat_of(part):
    return LOOP_SECONDS / part[1]


def family(piece):
    """In the second verse, the others take a violin and a cello."""
    layer = Layer()
    if verse(False, True):
        beat = beat_of(piece[0])
        play(layer, moved(piece[0], -12), FIDDLE, beat, pan=0.35, hold=0.9)
        play(layer, piece[1], CELLO, beat, pan=-0.3, hold=0.9)
    return layer.echo(1.5, 0.28).at_level(-29)


def keyboard(piece, instrument=None, key=0, bar=3):
    """Both hands, once in the forty seconds."""
    instrument = instrument or verse(HARPSICHORD, SPINET)
    layer, beat = Layer(), beat_of(piece[0])
    for i, part in enumerate(piece):
        if i == 0 and verse(False, True):
            part = ornamented(part, 0.35)
        play(layer, part, instrument, beat, pan=0.15 if i == 0 else -0.15, key=key, bar=bar)
    return layer


def repeated(piece, *sections):
    """The sections, each from one beat to another, one after the other."""
    return tuple(chain(*(cut(part, a, b) for a, b in sections)) for part in piece)


def once(name, times, start=0, seconds=3, gain=1.0, out=1.0, **options):
    layer = Layer()
    for at, pan in turned(times):
        layer.add(fade(recording(name, start, seconds, **options), 0.03, out), at, gain, pan)
    return layer


AAB = ((0, 24), (0, 24), (24, 48))
MINUET_K2 = repeated(MINUET_K2, (0, 60), (48, 60))
ALLEGRO_K3 = repeated(ALLEGRO_K3, (0, 24), (0, 60))


def intro():
    layers = [keyboard(MINUET_K2, key=5).echo(1.3, 0.22).at_level(-26)]
    if verse(False, True):
        beat = beat_of(MINUET_K2[0])
        layers.append(play(Layer(), MINUET_K2[0], FIDDLE, beat, pan=0.3).echo(1.5, 0.28).at_level(-31))
    return layers


def salzburg():
    """At home: on the clavichord first, then on the harpsichord."""
    return [
        keyboard(ALLEGRO_K3, verse(CLAVICHORD, SPINET), key=10, bar=2).echo(0.9, 0.18).at_level(-26),
        background("fire", 0, level=-45, low=150),
    ]


def wasserburg():
    """First with the hands only, then with the feet as well."""
    hands = repeated(PIECE_K5A, (0, 32), (0, 32))
    beat = beat_of(hands[0])
    layer = Layer()
    for part in hands:
        play(layer, part, verse(SOFT, FULL), beat, hold=0.95, loose=0)
    layers = [layer.echo(4.5, 0.55, 3500).at_level(-27)]
    start = verse(20, 0)
    for at in (0, 20):
        if at >= start:
            feet = play(Layer(), pedal(cut(PIECE_K5A[1], 0, 32)), PEDAL, beat, at, hold=0.95, loose=0)
            layers.append(feet.echo(4.5, 0.5, 2500).at_level(-31))
    return layers


def nymphenburg():
    beat = beat_of(MINUET_K4[0])
    violin = play(
        Layer(), ornamented(MINUET_K4[0], verse(0, 0.4)), verse(FIDDLE, VIOLINS), beat, pan=0.25, key=5, bar=3
    )
    left = play(Layer(), MINUET_K4[1], HARPSICHORD, beat, pan=-0.2)
    play(left, cut(MINUET_K4[0], 0, 78), HARPSICHORD, beat, gain=0.35, pan=-0.2, key=5)
    return [violin.echo(1.9, 0.35).at_level(-27), left.echo(1.9, 0.3).at_level(-31)]


def schwetzingen():
    melody, middle, low = repeated(MINUET_K1F, *AAB)
    beat = beat_of(melody)
    winds = play(Layer(), melody if verse(True, False) else ornamented(melody), verse(FLUTE, OBOE), beat, pan=0.3)
    play(winds, cut(melody, 24, 72), verse(OBOE, FLUTE), beat, 24 * beat, 0.45, -0.3)
    strings = play(Layer(), melody, STRINGS, beat, pan=-0.35, bar=3)
    play(strings, middle, STRINGS, beat, gain=0.7, pan=0.1)
    play(strings, low, STRINGS, beat, gain=0.8, pan=0.35)
    return [
        winds.echo(1.8, 0.32).at_level(-29),
        strings.echo(1.8, 0.32).at_level(-28),
        background("crowd", 5, level=-48, high=1200, seconds=60),
    ]


def frankfurt():
    """The advertisement promised that he would name the note of any bell."""
    return [
        keyboard(MINUET_K5, key=5).echo(1.5, 0.28).at_level(-26),
        family(MINUET_K5),
        background("crowd", 5, level=-42, high=1500, seconds=60),
        once("bell", ((0, 0.6),), 5, 6, out=4).echo(4, 0.6).at_level(-45),
    ]


def aachen():
    piece = repeated(MINUET_K1F, *AAB)
    return [
        keyboard(piece, verse(CLAVICHORD, SPINET)).echo(0.9, 0.2).at_level(-27),
        background("brook", 0, level=-37),
    ]


def brussels():
    return [
        keyboard(repeated(PIECE_K5A, (0, SECOND)), bar=4).echo(1.0, 0.18).at_level(-26),
        family(repeated(PIECE_K5A, (0, SECOND))),
        background("wind", 8, level=-46, high=800),
    ]


def versailles():
    """As his first printed sonatas: for HARPSICHORD, with a violin."""
    beat = beat_of(MINUET_K2[0])
    violin = play(Layer(), moved(cut(MINUET_K2[0], 24, 48), -12), FIDDLE, beat, 24 * beat, pan=0.35)
    if verse(False, True):
        play(violin, cut(MINUET_K2[0], 0, 24), FIDDLE, beat, pan=0.35)
    play(violin, cut(MINUET_K2[0], 48, 72), FIDDLE, beat, 48 * beat, pan=0.35)
    cello = play(Layer(), MINUET_K2[1], STRINGS, beat, pan=-0.3)
    return [
        keyboard(MINUET_K2, key=5).echo(2.2, 0.35).at_level(-27),
        violin.echo(2.2, 0.38).at_level(-32),
        cello.echo(2.2, 0.35).at_level(-32),
    ]


def calais():
    """The minuet from far away, half lost in the wind."""
    beat = beat_of(MINUET_K1F[0])
    flute = play(Layer(), ornamented(MINUET_K1F[0], verse(0, 0.4)), verse(FLUTE, FIDDLE), beat, hold=0.97)
    return [
        background("waves", 3, level=-28),
        background("gulls", 0, level=-38, seconds=60),
        flute.echo(3.5, 0.65, 2500).at_level(-31),
    ]


def london():
    layers = {}
    parts = ANDANTE_K16
    for name, instrument, pan, hold in (
        ("oboe", OBOE, -0.15, 0.97),
        ("oboe 2", OBOE, 0.1, 0.97),
        ("horns", HORN, 0.4, 0.96),
        ("violins", STRINGS, -0.35, 0.7),
        ("cello", STRINGS, 0.3, 0.85),
    ):
        layers[name] = Layer()
        for turn, at in enumerate((0, 20)):
            # The strings begin, the horns join, then the oboes.
            enters = {"violins": 0, "cello": 0, "horns": 1, "oboe": 2, "oboe 2": 2}[name]
            if turn + 2 * verse(0, 1) >= enters and not (name == "violins" and verse(False, turn == 0)):
                play(layers[name], parts[name], instrument, 1, at, pan=pan, hold=hold)
    level = {"oboe": -34, "oboe 2": -37, "horns": -29, "violins": -31, "cello": -29}
    return [layer.echo(1.8, 0.32).at_level(level[name]) for name, layer in layers.items()]


def hague():
    beat = 20 / ANDANTE_K22[1]
    upper, bass = chords("Gm 4, Cm 1, D 1, Gm 1, D 1, Gm 4, Cm 1, D 1, Gm 2")
    melody, under, low, wood = Layer(), Layer(), Layer(), Layer()
    for at in (0, 20):
        play(melody, ANDANTE_K22, verse(STRINGS, OBOE if at == 0 else STRINGS), beat, at, pan=-0.3, hold=0.97)
        play(under, upper, STRINGS, beat, at, pan=0.15, hold=0.97)
        play(low, bass, STRINGS, beat, at, pan=0.3, hold=0.95)
    play(wood, ANDANTE_K22, verse(OBOE, FLUTE), beat, 20, pan=0.1, hold=0.97)
    return [
        melody.echo(1.8, 0.35).at_level(-28),
        under.echo(1.8, 0.35).at_level(-35),
        low.echo(1.8, 0.3).at_level(-32),
        wood.echo(2, 0.4).at_level(-36),
        background("fire", 0, level=-44, low=120),
    ]


def haarlem():
    beat = beat_of(WILHELMUS)
    upper, bass = chords(WILHELMUS_CHORDS, 54)
    tune = play(Layer(), WILHELMUS, verse(SOFT, FULL), beat, hold=0.95, loose=0)
    play(tune, upper, SOFT, beat, gain=0.4, hold=0.95, loose=0)
    feet = play(Layer(), bass, PEDAL, beat, hold=0.95, loose=0)
    return [tune.echo(6, 0.6, 4000).at_level(-26), feet.echo(6, 0.5, 2500).at_level(-30)]


def dijon():
    """Leopold: "asses all", "a scratcher". Nobody agrees on the note or the beat."""
    fast = 40 / (2 * 32 + 3 * 12 * 1.25)
    layer = Layer()
    basses = {
        32: score("es2 g | \\repeat 8 { bes8 } | g4 es r2 | es1 | f | d | es | es,", "c"),
        12: score("es8 g bes | bes, bes16 c d bes | es8 g bes | bes,4. | bes | es | bes | bes", "c"),
    }
    at = 0.0
    for part, beat in ((ALLEGRO_K16, fast),) * 2 + ((PRESTO_K16, fast * 1.25),) * 3:
        for player, (out, pan) in enumerate(((0.985, -0.5), (1.012, -0.2), (1.0, 0.1), (1.02, 0.45))):
            line = moved(part, 0 if player % 2 else -12) if part is ALLEGRO_K16 else part
            instrument = verse(STRINGS, OBOE) if player % 2 else STRINGS
            play(
                layer,
                line,
                lambda f, s, v, out=out, i=instrument: i(f * out * random.uniform(0.994, 1.006), s, v),
                beat,
                at + random.uniform(0, 0.05),
                pan=pan,
                hold=0.85,
                loose=0.05,
            )
        play(layer, basses[int(part[1])], STRINGS, beat, at, pan=0.3, hold=0.85, loose=0.04)
        at += part[1] * beat
    return [
        layer.echo(1.2, 0.25).at_level(-26),
        background("crowd", 5, level=-44, high=1500, seconds=60),
    ]


def geneva():
    end = PIECE_K5A[0][1]
    return [
        keyboard(repeated(PIECE_K5A, (SECOND, end)), bar=4).echo(1.4, 0.26).at_level(-26),
        background("shore", 2, level=-45),
    ]


def zurich():
    beat = beat_of(MINUET_K4[0])
    flute = play(Layer(), ornamented(moved(MINUET_K4[0], 12), verse(0, 0.45)), FLUTE, beat, pan=0.25, key=5, hold=0.95)
    left = play(Layer(), MINUET_K4[1], HARPSICHORD, beat, pan=-0.2)
    return [
        flute.echo(1.8, 0.35).at_level(-28),
        left.echo(1.5, 0.28).at_level(-30),
        background("shore", 2, level=-38),
    ]


def donaueschingen():
    beat = 20 / ANDANTE_K19[1]
    upper, bass = chords("G 1, C 1, G 1, C 1, G 2, D 2, G 2, D 2, G 2, D 2", 54)
    calls = score("R2*2 | <d b>2 | <e d> | <d b> | <e d> | R2 | d2", "c''", up=-5)
    melody, under, low, horns = Layer(), Layer(), Layer(), Layer()
    for at in (0, 20):
        play(melody, ANDANTE_K19, verse(STRINGS, OBOE if at == 0 else STRINGS), beat, at, pan=-0.3, hold=0.94)
        play(under, upper, STRINGS, beat, at, pan=0.15, hold=0.9)
        play(low, bass, STRINGS, beat, at, pan=0.35, hold=0.85)
        play(horns, calls, HORN, beat, at, pan=0.45, hold=0.97)
    return [
        melody.echo(1.7, 0.32).at_level(-28),
        under.echo(1.7, 0.32).at_level(-36),
        low.echo(1.7, 0.3).at_level(-31),
        horns.echo(2.4, 0.4).at_level(-37),
        background("forest", 0, level=-46, low=500),
    ]


def home():
    """The piece of the first stop once more, now with all the family."""
    beat = beat_of(ALLEGRO_K3[0])
    strings = play(Layer(), ALLEGRO_K3[0], verse(FIDDLE, STRINGS), beat, pan=-0.3, hold=0.88, bar=2)
    play(strings, ALLEGRO_K3[1], STRINGS, beat, pan=0.3, hold=0.85)
    return [
        strings.echo(1.5, 0.28).at_level(-28),
        keyboard(ALLEGRO_K3, key=10, bar=2).echo(1.2, 0.2).at_level(-31),
        once("bell", ((0, -0.5), (20, 0.5)), 5, 7, out=5).echo(5, 0.6).at_level(-42),
    ]


def ending():
    beat = beat_of(MINUET_K2[0])
    strings = play(Layer(), MINUET_K2[0], STRINGS, beat, pan=-0.3, hold=0.96, bar=3)
    play(strings, MINUET_K2[1], STRINGS, beat, pan=0.3, hold=0.92)
    wood = play(Layer(), cut(MINUET_K2[0], 24, 48), verse(OBOE, FLUTE), beat, 24 * beat, pan=0.2, hold=0.96)
    return [
        strings.echo(2.4, 0.4).at_level(-27),
        wood.echo(2.4, 0.4).at_level(-33),
        keyboard(MINUET_K2, key=5).echo(1.5, 0.25).at_level(-32),
    ]


# Where the second half of the piece begins.
SECOND = 84

TRACKS = {
    f.__name__: f
    for f in (
        intro,
        salzburg,
        wasserburg,
        nymphenburg,
        schwetzingen,
        frankfurt,
        aachen,
        brussels,
        versailles,
        calais,
        london,
        hague,
        haarlem,
        dijon,
        geneva,
        zurich,
        donaueschingen,
        home,
        ending,
    )
}

if __name__ == "__main__":
    main("mozart", TRACKS)

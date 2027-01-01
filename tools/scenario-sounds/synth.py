"""Instruments and mixing for the sounds of the scenarios.

The notes are ours to choose, and recordings of real instruments play them, one
for each note: see samples.py. Voices are computed. A track is a circle: what
goes past its end comes back at its start, so that it loops without a seam.

It has two verses of 40 seconds. Each track is a function that runs once for
each: `verse(a, b)` gives the one whose turn it is. Lines that come back are
varied by themselves, as players of all these times did.
"""

import glob
import os
import sys
import zlib
from dataclasses import dataclass
from fractions import Fraction

import numpy as np
import soundfile
from scipy.signal import butter, oaconvolve, resample_poly, sosfilt

RATE = 44100
# One verse.
LOOP_SECONDS = 40
VERSES = 2
SIZE = RATE * LOOP_SECONDS * VERSES
# Kept from before the loop and after it: MP3 encoders shift the sound a
# little, and the browser loops inside. See sounds.ts.
MARGIN_SECONDS = 0.1
random = np.random.default_rng(12)

STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def hz(note):
    """Of "A4", "F#3" or "Bb2"."""
    step = STEPS[note[0]] + note.count("#") - note[1:].count("b")
    return 440 * 2 ** ((step + 12 * (int(note[-1]) - 4) - 9) / 12)


def db(value):
    return 10 ** (value / 20)


def band(sound, low=None, high=None, order=2):
    if low and high:
        sos = butter(order, [low, high], "bandpass", fs=RATE, output="sos")
    elif low:
        sos = butter(order, low, "highpass", fs=RATE, output="sos")
    else:
        sos = butter(order, high, "lowpass", fs=RATE, output="sos")
    return sosfilt(sos, sound, axis=0)


def fade(sound, start=0.01, end=0.05):
    sound = sound.copy()
    a, b = (min(int(s * RATE), len(sound) // 2) for s in (start, end))
    shape = (-1,) + (1,) * (sound.ndim - 1)
    if a:
        sound[:a] *= np.sin(np.linspace(0, np.pi / 2, a)).reshape(shape) ** 2
    if b:
        sound[-b:] *= np.cos(np.linspace(0, np.pi / 2, b)).reshape(shape) ** 2
    return sound


def drift(size, speed, amount):
    """Slow random movement around 0, so that nothing sounds mechanical."""
    points = random.normal(size=int(size / RATE * speed) + 4)
    at = np.linspace(1, len(points) - 3, size)
    return amount * np.interp(at, np.arange(len(points)), points)


# Verses, and lines that come back


@dataclass
class Now:
    """What is being played."""

    verse: int = 0
    # How often each line was played in this track.
    played = {}


now = Now()


def verse(first, second):
    return second if now.verse else first


def again(line):
    """How many times this line was heard before."""
    key = repr(line)
    now.played[key] = now.played.get(key, -1) + 1
    return now.played[key]


def number(note):
    """Of "A4": 69."""
    return 12 * (int(note[-1]) + 1) + STEPS[note[0]] + note.count("#") - note[1:].count("b")


def graced(notes, amount):
    """Ornaments for a line of (pitch or None, length): the same tune, told again.

    Long notes get a turn, thirds are filled, and every other pair swings.
    The first and the last notes stay, and so does the length of it all.
    """
    pitches = [p for p, _ in notes if p is not None]
    if len(pitches) < 6:
        return notes
    scale = sorted({p % 12 for p in pitches})
    usual = float(np.median([length for p, length in notes if p is not None]))

    def near(pitch, way):
        pitch += way
        while pitch % 12 not in scale:
            pitch += way
        return pitch

    told = []
    for i, (pitch, length) in enumerate(notes):
        after = notes[i + 1][0] if i + 1 < len(notes) else None
        if pitch is None or after is None or i == 0 or random.uniform() > amount:
            told.append((pitch, length))
        elif length >= 1.9 * usual:
            way = 1 if random.uniform() < 0.65 else -1
            told += [(pitch, length / 2), (near(pitch, way), length / 4), (pitch, length / 4)]
        elif abs(after - pitch) in (3, 4) and length >= 0.9 * usual:
            told += [(pitch, length / 2), (near(pitch, 1 if after > pitch else -1), length / 2)]
        elif after == pitch and length >= 0.9 * usual:
            told += [(pitch, length / 2), (near(pitch, 1), length / 2)]
        else:
            told.append((pitch, length))
    return told


# Instruments: each is called with the pitch in Hz, how long the note is held,
# and how strongly it is played, up to 1.


SOUNDS = {}


def sample(folder):
    """All notes of an instrument, by their pitch in semitones."""
    if folder not in SOUNDS:
        files = glob.glob(f"{os.environ['SAMPLES']}/{folder}/*.ogg")
        assert files, f"No samples of {folder}"
        names = {os.path.basename(f)[:-4]: f for f in sorted(files)}
        loaded = {name: soundfile.read(path, dtype="float32")[0] for name, path in names.items()}
        drums = folder.startswith("d-")
        SOUNDS[folder] = (
            loaded if drums else {int(k) / 100: v for k, v in sorted(loaded.items(), key=lambda x: int(x[0]))}
        )
    return SOUNDS[folder]


def level_of(sound, start, seconds):
    part = sound[int(start * RATE) : int((start + seconds) * RATE)]
    return np.sqrt(np.mean(part**2)) + 1e-9


class Instrument:
    """Notes recorded one by one. Those in between are the nearest, retuned.

    `ring` is for strings that are plucked: how long they sound on. The others
    last as long as they are played. `shape` changes the tone.
    """

    every = []

    def __init__(self, *folders, ring=None, shape=None, attack=0.03, release=0.09, lowest=0, highest=127):
        self.folders, self.ring, self.shape = folders, ring, shape
        self.attack, self.release = attack, release
        self.lowest, self.highest = lowest, highest
        self.ready = {}
        self.every.append(self)

    def tuned(self, pitch):
        notes = {}
        for folder in self.folders:
            notes |= sample(folder)
        near = sorted(notes, key=lambda p: abs(p - pitch))
        # Repeated notes are not always the same recording.
        source = near[1] if abs(near[1] - pitch) < 3.2 and random.uniform() < 0.3 else near[0]
        key = (round(pitch, 2), source)
        if key not in self.ready:
            ratio = Fraction(2 ** ((source - pitch) / 12)).limit_denominator(90)
            sound = resample_poly(notes[source], ratio.numerator, ratio.denominator)
            if self.ring is None:
                # A slow start would come after the beat.
                heights = np.sqrt(np.convolve(sound[:RATE] ** 2, np.ones(600) / 600, "same"))
                begin = np.argmax(heights > 0.5 * np.median(heights[RATE // 4 :]))
                sound = sound[max(0, begin - int(0.04 * RATE)) :]
            if self.shape:
                sound = self.shape(sound, 440 * 2 ** ((pitch - 69) / 12))
            ready = sound / level_of(sound, 0.02, 0.5 if self.ring else 1.5) * 0.12
            # No note is held for longer than this without a joint.
            self.ready[key] = ready[: 8 * RATE].astype(np.float32)
        return self.ready[key]

    def __call__(self, frequency, seconds, strength=0.8):
        pitch = 69 + 12 * np.log2(frequency / 440)
        # What it has no string or pipe for, it plays in the next octave.
        pitch += 12 * (pitch < self.lowest - 0.5) - 12 * (pitch > self.highest + 0.5)
        sound = self.tuned(pitch + random.normal() * 0.02)
        if self.ring is not None:
            size = min(len(sound), int((seconds + self.ring) * RATE))
            return fade(sound[:size] * strength, 0.001, min(0.6, 0.8 * self.ring + 0.05))
        size = int((seconds + self.release) * RATE)
        while len(sound) < size:
            # Goes on from its middle.
            joint, a, z = int(0.25 * RATE), int(len(sound) * 0.3), int(len(sound) * 0.8)
            ramp = np.sin(np.linspace(0, np.pi / 2, joint))
            middle = sound[z - joint : z] * ramp[::-1] + sound[a - joint : a] * ramp
            sound = np.concatenate([sound[: z - joint], middle, sound[a:]])
        return fade(sound[:size] * strength, min(self.attack, seconds * 0.4), min(self.release, size / RATE / 2))


def both(*parts):
    """Instruments in unison: (one, how loud, its share of the pitch)."""

    def play(frequency, seconds, strength=0.8):
        sounds = [one(frequency * tuned, seconds, strength) * loud for one, loud, tuned in parts]
        total = np.zeros(max(map(len, sounds)))
        for sound in sounds:
            total[: len(sound)] += sound
        return total

    return play


def air(share, low=0.9, high=4):
    """Breath, as in pipes blown over their edge."""

    def shape(sound, pitch):
        noise = band(random.normal(size=len(sound)), pitch * low, min(12000, pitch * high))
        heights = np.sqrt(np.convolve(sound**2, np.ones(900) / 900, "same"))
        return sound + share * noise / (noise.std() + 1e-9) * heights

    return shape


def nasal(low, high, share=1.2, top=None):
    """Brings out a part of the tone, as a narrow tube or a box does."""

    def shape(sound, pitch):
        changed = sound + share * band(sound, low, high)
        return band(changed, None, top) if top else changed

    return shape


# Strings of gut on a small box: lyres, and in pairs the lute.
LYRE = Instrument("harp", ring=2.2, shape=nasal(250, 900, 0.9, 5200))
HARP = Instrument("harp", ring=2.6)
LUTE = both(
    (Instrument("harp", ring=1.5, shape=nasal(300, 1400, 0.8, 6500)), 0.8, 1),
    (Instrument("lutestop", ring=1.2, shape=nasal(200, 700, 0.5, 6000)), 0.5, 1.0015),
)
# Strings of metal, with frets.
CITTERN = Instrument("strum", ring=1.2, lowest=47)
PSALTERY = Instrument("psaltery", ring=2.0)
ZITHER = Instrument("zheng", ring=2.6)
HARPSICHORD = Instrument("french", ring=0.12)
SPINET = Instrument("italian", ring=0.12)
CLAVICHORD = Instrument("lutestop", ring=0.15, shape=nasal(200, 800, 0.4, 3800))
# Bowed.
FIDDLE = Instrument("violin", shape=nasal(900, 1800, 0.5, 9000), release=0.07)
VIOLINS = Instrument("violins", release=0.08)
VIOLS = Instrument("cellos", "violas", shape=nasal(300, 900, 0.5, 5000), release=0.1)
CELLO = Instrument("cellos", release=0.1)
# Blown.
RECORDER = Instrument("sopranino", "alto", "tenor", "bassrec")
LOW_RECORDER = Instrument("tenor", "bassrec", "alto")
FLUTE = Instrument("flute", release=0.1)
OBOE = Instrument("oboe", "bassoon")
SHAWM = Instrument("oboe", "bassoon", shape=nasal(1000, 3200, 1.6))
SACKBUT = Instrument("trombone", shape=nasal(200, 700, 0.3, 4500))
TRUMPET = Instrument("trumpet", "trombone", release=0.12)
HORN = Instrument("horn", "trombone", release=0.12)
ORGAN = Instrument("organ", release=0.1, highest=91)
REEDS = Instrument("oboe", "bassoon", shape=nasal(700, 2200, 2.0, 6500), release=0.06)
PAN_PIPES = Instrument("ocarina", "tenor", shape=air(0.28), release=0.08)
BONE_FLUTE = Instrument("sopranino", "alto", shape=air(0.16, 1.5, 6), release=0.07)
COW_HORN = Instrument("horn", "trombone", shape=nasal(350, 900, 1.2, 2600), release=0.12)


DRUMS = {
    # name: (folder, what its files hold, how much faster, and the darkest it may sound)
    "large": ("d-frame", "HDrumL_Hit_", 0.84, None),
    "small": ("d-frame", "HDrumS_Hit_", 1.0, None),
    "muted": ("d-frame", "HDrumL_HitMuted", 0.9, 1500),
    "tap": ("d-frame", "HDrumS_HitMuted", 1.1, None),
    "great": ("d-bass", "v5", 1.0, None),
    "heart": ("d-bass", "v2", 0.85, 260),
    "tabor": ("d-tenor", "tenor_mf", 1.15, None),
    "side": ("d-rope", "low_sn", 1.0, None),
    "side soft": ("d-rope", "sn_Main_vl1", 1.0, None),
    "goblet": ("d-darbuka", "Darbuka_1", 0.9, None),
    "goblet high": ("d-darbuka", "Darbuka_4", 1.0, None),
    "goblet edge": ("d-darbuka", "Darbuka_3", 1.0, None),
    "tambourine": ("d-tamb", "Hit", 1.0, None),
    "shake": ("d-tamb", "Shake", 1.0, None),
    "cymbals": ("d-finger", "", 1.0, None),
    "clash": ("d-clash", "short", 1.0, 9000),
    "wood": ("d-wood", "click3", 0.9, None),
    "floor": ("d-slit", "Lo", 0.6, 700),
    "log": ("d-slit", "Hi", 0.9, None),
    "clap": ("d-claps", "SoloClap", 1.0, None),
    "claps": ("d-claps", "Clap_rr", 1.0, None),
    "rattle": ("d-shaker", "Shake", 1.0, None),
    "gong": ("d-gong", "gong_mf", 1.0, None),
    "great gong": ("d-gong", "gong_f.", 0.7, None),
    "small bell": ("d-nepal", "", 1.0, None),
}
HITS = {}


def hit(name, strength=1.0):
    """One stroke of a drum, each time another recording of it."""
    if name not in HITS:
        folder, part, faster, dark = DRUMS[name]
        found = [
            s
            for k, s in sample(folder).items()
            if part.rstrip(".") in k and not (part.endswith(".") and k != part[:-1])
        ]
        ratio = Fraction(1 / faster).limit_denominator(40)
        sounds = [resample_poly(s, ratio.numerator, ratio.denominator) for s in found]
        HITS[name] = [band(s, None, dark) if dark else s for s in sounds]
        HITS[name] = [fade(s / (np.abs(s).max() + 1e-9), 0.0005, 0.1) for s in HITS[name]]
    return HITS[name][random.integers(len(HITS[name]))] * strength


def sing(instrument, notes, strength=0.8, legato=0.04, vary=True):
    """A line of (note, seconds). None is a rest. It is varied when it comes back."""
    line = [(None if note is None else number(note), seconds) for note, seconds in notes]
    times = again((id(instrument), line))
    if vary and times:
        line = graced(line, min(0.75, 0.35 + 0.15 * times))
    total = np.zeros(int((sum(s for _, s in line) + 1.5) * RATE))
    at = 0.0
    for pitch, seconds in line:
        if pitch is not None:
            loud = strength * random.uniform(0.86, 1)
            sound = instrument(440 * 2 ** ((pitch - 69) / 12), seconds + legato, loud)
            start = int(at * RATE)
            sound = sound[: len(total) - start]
            total[start : start + len(sound)] += sound
        at += seconds
    return total


def aulos(notes, strength=0.8, vary=True):
    """Two pipes with reeds: one has the tune, the other holds its lowest note."""
    tune = sing(REEDS, notes, strength, 0.03, vary)
    names = [n for n, _ in notes if n]
    low = min(names, key=number)
    second, rest = [], 0.0
    for note, seconds in notes:
        # Players breathe through the nose, but not for ever.
        rest += seconds
        if note is None or rest > 5:
            second.append((low if note else None, rest))
            rest = 0.0
    second.append((low, rest))
    held_ = sing(REEDS, [s for s in second if s[1] > 0.01], strength * 0.34, 0.02, False)
    size = min(len(tune), len(held_))
    tune[:size] += held_[:size]
    return tune


def syrinx(notes, strength=0.8):
    return sing(PAN_PIPES, notes, strength, 0.01)


def flute(notes, strength=0.8):
    return sing(BONE_FLUTE, notes, strength)


def lur(notes, strength=0.8):
    """A long horn of wood. It has no holes: write only D3, A3, D4, F#4 and A4."""
    return sing(COW_HORN, notes, strength, 0.06, False)


def salpinx(notes, strength=0.8):
    """A trumpet without valves: only harmonics, such as A3, E4, A4, E5."""
    return sing(TRUMPET, notes, strength, 0.02, False)


# Voices, and what was never recorded


def harmonics(pitch, weights):
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    return sum(w * np.sin(h * phase) for h, w in weights if w)


def gliding(notes, glide=0.09):
    """The pitch and loudness of a line of (note, seconds). None is a rest."""
    pitch, level, last = [], [], None
    for note, seconds in notes:
        size = int(seconds * RATE)
        if note is None:
            pitch.append(np.full(size, last or 200.0))
            level.append(np.zeros(size))
            continue
        target = hz(note)
        curve = np.full(size, target)
        if last:
            g = min(int(glide * RATE), size)
            curve[:g] = last * (target / last) ** (0.5 - 0.5 * np.cos(np.linspace(0, np.pi, g)))
        pitch.append(curve)
        level.append(np.ones(size))
        last = target
    level = np.concatenate(level)
    smooth = int(0.12 * RATE)
    window = np.hanning(smooth)
    level = oaconvolve(np.pad(level, smooth), window / window.sum(), "same")
    return np.concatenate(pitch), np.clip(level[smooth:-smooth], 0, 1)


VOWELS = {
    "a": ([850, 1220, 2810, 3800], [1, 0.65, 0.34, 0.24]),
    "o": ([480, 850, 2750, 3700], [1, 0.45, 0.14, 0.1]),
    "u": ([370, 750, 2650, 3600], [1, 0.25, 0.07, 0.05]),
}
WIDTHS = [110, 130, 180, 260]


def voice(notes, vowels="oa", vibrato=0.011, breath=0.05, deep=1.0, tuned=1.0):
    """Someone singing without words, sliding from note to note."""
    pitch, level = gliding(notes, 0.16)
    pitch = pitch * tuned
    size = len(pitch)
    time = np.arange(size) / RATE
    wave = np.sin(2 * np.pi * np.cumsum(5.3 + drift(size, 2, 0.25)) / RATE)
    pitch = pitch * (1 + vibrato * wave * (0.6 + 0.4 * np.sin(time * 0.9)) + drift(size, 9, 0.0016))
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    # Moves back and forth between two vowels.
    blend = 0.5 - 0.5 * np.cos(2 * np.pi * time / 6.1)
    sung = np.zeros(size)
    # The shape of the mouth changes slowly: a few hundred times a second is enough.
    every = np.append(np.arange(0, size, 128), size - 1)
    slow_pitch, slow_blend = pitch[every], blend[every]
    turn = np.exp(1j * phase)
    wheel = np.ones(size, dtype=complex)
    for h in range(1, int(7000 / pitch.min()) + 1):
        frequency = slow_pitch * h
        weight = np.zeros(len(every))
        for vowel, share in ((vowels[0], 1 - slow_blend), (vowels[-1], slow_blend)):
            for f, w, width in zip(*VOWELS[vowel], WIDTHS):
                f = f * deep
                weight += share * w / (1 + ((frequency - f) / width) ** 2)
        # The fundamental carries a high voice.
        weight += 0.35 if h == 1 else 0
        weight *= np.clip((9000 - frequency) / 2500, 0, 1)
        # Turning once more is the next harmonic, much faster than its sine.
        wheel *= turn
        sung += np.interp(np.arange(size), every, weight * h**-0.7) * wheel.imag
    air = band(random.normal(size=size), 1500, 6500)
    sung /= np.abs(sung).max() + 1e-9
    swell = 0.8 + 0.2 * np.sin(2 * np.pi * time / 7.3)
    return fade((sung + breath * air) * level * swell, 0.2, 0.4)


def clang(strength=0.8):
    """Iron on iron, or on the bronze of a shield: never the same twice."""
    size = int(random.uniform(0.35, 0.9) * RATE)
    time = np.arange(size) / RATE
    low = random.uniform(500, 1100)
    hit = np.zeros(size)
    for _ in range(16):
        # A blade has no harmonics, only partials anywhere.
        frequency = low * random.uniform(1, 9)
        if frequency < 10000:
            die = random.uniform(9, 40) * (0.6 + frequency / 6000)
            hit += random.uniform(0.3, 1) * np.sin(2 * np.pi * frequency * time) * np.exp(-die * time)
    hit /= np.abs(hit).max() + 1e-9
    scrape = band(random.normal(size=size), 2500, 9000) * np.exp(-time * random.uniform(25, 70))
    thud = np.sin(2 * np.pi * random.uniform(110, 190) * time) * np.exp(-time * 35)
    return fade((hit + 0.35 * scrape + 0.6 * thud) * strength, 0.0006, 0.06)


def shout(syllables=True, high=1.0):
    """One man yelling. The Greeks charged with "alalalai!"."""
    size = int(random.uniform(1.3, 2.3) * RATE)
    time = np.arange(size) / RATE
    part = time / time[-1]
    pitch = random.uniform(165, 265) * high * (1 + 0.45 * np.sin(np.pi * part**0.6))
    pitch = pitch * (1 + drift(size, 30, 0.012))
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    size_of_head = random.uniform(0.9, 1.08)
    yell = np.zeros(size)
    for h in range(1, int(6500 / pitch.max()) + 1):
        weight = 0.06
        for f, w, width in zip(*VOWELS["a"], WIDTHS):
            weight = weight + w / (1 + ((pitch * h - f * size_of_head) / (1.4 * width)) ** 2)
        yell += weight * h**-0.35 * np.sin(h * phase)
    yell = np.tanh(2.2 * yell / (np.abs(yell).max() + 1e-9))
    yell += 0.12 * band(random.normal(size=size), 900, 5000)
    if syllables:
        # The tongue closes for each L.
        speed = random.uniform(5, 6.5)
        yell *= 0.3 + 0.7 * np.abs(np.sin(np.pi * speed * time)) ** 0.6
    return fade(yell * np.sin(np.pi * part**0.7) ** 0.5, 0.06, 0.35)


def elephant(strength=0.8):
    """Trumpeting through the trunk, computed: no free recording was found."""
    size = int(random.uniform(1.3, 1.9) * RATE)
    time = np.arange(size) / RATE
    part = time / time[-1]
    pitch = random.uniform(330, 420) * (1 + 0.75 * np.sin(np.pi * part**0.55) ** 1.5)
    pitch = pitch * (1 + drift(size, 25, 0.015))
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    blast = np.zeros(size)
    for h in range(1, int(8000 / pitch.max()) + 1):
        body = 0.2 + np.exp(-(((pitch * h - 1200) / 600) ** 2)) + 0.7 * np.exp(-(((pitch * h - 3000) / 900) ** 2))
        blast += body * h**-0.3 * np.sin(h * phase)
    # The flutter of the lips makes it rough.
    flutter = 0.65 + 0.35 * np.sin(2 * np.pi * np.cumsum(62 + drift(size, 8, 9)) / RATE)
    blast = np.tanh(2.5 * flutter * blast / (np.abs(blast).max() + 1e-9))
    blast += 0.15 * band(random.normal(size=size), 600, 5000)
    return fade(blast * np.sin(np.pi * part**0.6) ** 0.4 * strength, 0.05, 0.3)


# Mixing


def room(seconds, dark=4500, early=0.02):
    """The echo of a place, for both ears."""
    size = int(seconds * RATE)
    time = np.arange(size) / RATE
    tail = random.normal(size=(size, 2)) * np.exp(-6.9 * time / seconds)[:, None]
    bright = band(tail, 200, dark)
    dull = band(tail, 200, dark / 3)
    # High sounds fade first.
    mixed = bright * np.exp(-4 * time / seconds)[:, None] + dull
    mixed = np.concatenate([np.zeros((int(early * RATE), 2)), fade(mixed, 0.005, 0.1)])
    return mixed / np.sqrt((mixed**2).sum(axis=0))


def named(pitch):
    return f"{['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'][pitch % 12]}{pitch // 12 - 1}"


def loudness(sound):
    """While it sounds: pauses, and the other verse, do not count."""
    mono = sound.mean(axis=1) if sound.ndim == 2 else sound
    # Ears hear less of the low end.
    parts = np.array_split(band(mono, 65), max(1, len(mono) // (RATE // 4)))
    power = np.array([np.mean(p**2) for p in parts])
    return 10 * np.log10(np.mean(power[power >= power.max() / 60]) + 1e-12)


class Layer:
    """Sounds that share an echo and a loudness."""

    # Who plays `play`.
    strings = LYRE

    def __init__(self, strings=None):
        self.strings = strings or LYRE
        self.sound = np.zeros((SIZE, 2), np.float32)

    def add(self, sound, at=0.0, gain=1.0, pan=0.0):
        """Pan goes from -1, left, to 1."""
        if sound.ndim == 1:
            angle = (pan + 1) * np.pi / 4
            sound = np.stack([sound * np.cos(angle), sound * np.sin(angle)], axis=1)
        self.whole(sound * gain, at + now.verse * LOOP_SECONDS)
        return self

    def whole(self, sound, at=0.0):
        """Into the circle, whatever the verse."""
        start = int(at * RATE) % SIZE
        while len(sound):
            room_ = min(SIZE - start, len(sound))
            self.sound[start : start + room_] += sound[:room_]
            sound, start = sound[room_:], 0

    def play(self, notes, at=0.0, gain=1.0, pan=0.0, ring=3.0):
        """Plucks a line of (note or chord, seconds) on the lyre."""
        times = again(notes)
        if times and not any(note and " " in note for note, _ in notes):
            names = {number(note): note for note, _ in notes if note}
            line = graced([(number(note) if note else None, s) for note, s in notes], min(0.7, 0.3 + 0.15 * times))
            notes = [(None if p is None else names.get(p) or named(p), s) for p, s in line]
        elif times:
            # Chords that come back: some notes are left to ring, others broken.
            notes = [
                (note.split()[0] if note and " " in note and random.uniform() < 0.3 else note, s) for note, s in notes
            ]
        for note, seconds in notes:
            for i, one in enumerate(note.split() if note else []):
                strength = random.uniform(0.62, 0.85)
                # Chords are strummed, and no hand is a clock.
                late = 0.028 * i + random.uniform(0, 0.012)
                self.add(self.strings(hz(one), min(seconds, ring), strength), at + late, gain, pan)
            at += seconds
        return self

    def echo(self, seconds, amount, dark=4500):
        wet = np.zeros((SIZE, 2), np.float32)
        answer = room(seconds, dark)
        for side in (0, 1):
            full = oaconvolve(self.sound[:, side].astype(np.float32), answer[:, side].astype(np.float32))
            wet[:, side] += full[:SIZE]
            wet[: len(full) - SIZE, side] += full[SIZE:]
        self.sound *= 1 - amount * 0.5
        self.sound += wet * np.float32(amount)
        return self

    def at_level(self, level):
        self.sound *= np.float32(db(level - loudness(self.sound)))
        return self


def recording(name, start=0.0, seconds=None, slower=1.0, low=60, high=None):
    """From the folder of downloads. Slower is also deeper."""
    path = os.path.join(os.environ["RECORDINGS"], f"{name}.ogg")
    sound, rate = soundfile.read(path, always_2d=True)
    # Loaded as one or two channels.
    end = None if seconds is None else int((start + seconds) * rate)
    sound = sound[int(start * rate) : end, :2]
    up, down = int(RATE * slower), int(rate)
    common = np.gcd(up, down)
    sound = resample_poly(sound, up // common, down // common, axis=0)
    sound = band(sound, low)
    if high:
        sound = band(sound, None, high)
    return sound[:, 0] if sound.shape[1] == 1 else sound


def background(name, start=0.0, level=-30, blend=3.0, **options):
    """A recording that goes on all along, joined to itself without a seam."""
    layer = Layer()
    if now.verse:
        # The first verse brought it, for both.
        return layer
    sound = recording(name, start, **options)
    if sound.ndim == 1:
        # Wider: the other ear hears another moment of it.
        other = np.roll(sound, len(sound) // 2)
        sound = np.stack([0.85 * sound + 0.4 * other, 0.4 * sound + 0.85 * other], 1)
        cut = len(sound) // 2
        joint = int(0.02 * RATE)
        dip = np.ones(len(sound))
        dip[cut - joint : cut + joint] = np.abs(np.linspace(-1, 1, 2 * joint))
        sound = sound * (0.5 + 0.5 * dip[:, None])
    # Crackles would drown the rest.
    top = 5 * np.sqrt(np.mean(sound**2))
    sound = top * np.tanh(sound / top)
    overlap = int(blend * RATE)
    # Pieces that overlap, their loudness adding up to the same.
    count = max(1, int(np.ceil(SIZE / (len(sound) - overlap))))
    step = SIZE / count
    piece = sound[: int(step) + overlap]
    ramp = np.sin(np.linspace(0, np.pi / 2, overlap))[:, None]
    piece = piece.copy()
    piece[:overlap] *= ramp
    piece[-overlap:] *= ramp[::-1]
    for i in range(count):
        layer.whole(piece, i * step / RATE)
    return layer.at_level(level)


# To write music down


def steps(text, unit):
    """ "D4 1, F4+A4 2, - 1": notes or chords with their length in units."""
    line = []
    for part in text.split(","):
        note, length = part.split()
        line.append((None if note == "-" else note.replace("+", " "), float(length) * unit))
    return line


def turned(moments):
    """(second, ..., pan): in the second verse at other moments, from the other side."""
    if not now.verse:
        return moments
    return [((LOOP_SECONDS + 1.7 - at) % LOOP_SECONDS, *more, -pan) for at, *more, pan in moments]


def rhythm(pattern, length, unit, bars=None, start=0.0, pan=0.0, layer=None):
    """Bars of (beat, strength, drum). No two are played quite alike."""
    layer = layer or Layer()
    bars = bars or round((LOOP_SECONDS - start) / unit / length)
    for bar in range(bars):
        last = bar % 4 == 3
        for at, strength, name in pattern:
            if at and random.uniform() < 0.1:
                continue
            soft = random.uniform(0.82, 1.05) * strength
            layer.add(hit(name, soft), start + (bar * length + at) * unit + random.uniform(0, 0.008), pan=pan)
            if last and at >= length / 2 and random.uniform() < 0.5:
                # A little more, before the tune goes on.
                layer.add(hit(name, 0.45 * soft), start + (bar * length + at + 0.5) * unit, pan=pan)
    return layer


def held(notes, level, bright=500, echo=2.5, instrument=None):
    """Long low notes, taking turns, each with a breath or a new stroke of the bow."""
    layer = Layer()
    for i, note in enumerate(notes):
        at = 1.7 * i
        while at < LOOP_SECONDS - 2:
            seconds = min(random.uniform(4.5, 7), LOOP_SECONDS - at)
            sound = (instrument or held.by)(hz(note), seconds, 0.8)
            layer.add(fade(band(sound, None, bright * 3), 0.7, 0.8), at, 1, 0.5 * (-1) ** i)
            at += seconds + random.uniform(0.3, 1.2)
    return layer.echo(echo, 0.35).at_level(level - 3)


held.by = REEDS


def render(track, name=""):
    """Both verses of a track, one after the other."""
    random.bit_generator.state = np.random.default_rng(zlib.crc32(name.encode())).bit_generator.state
    now.played = {}
    total = np.zeros((SIZE, 2))
    for now.verse in range(VERSES):
        for layer in track():
            total += layer.sound
    now.verse = 0
    return total


def write(path, track, level=-23.0):
    # Small speakers cannot play what is below, and would only rattle.
    total = render(track, os.path.basename(path))
    before = 5 * RATE
    total = band(np.concatenate([total[-before:], total]), 45)[before:]
    total = total * db(level - loudness(total))
    # Rounds off the rare peaks instead of cutting them.
    peak = 0.7
    over = np.abs(total) > peak
    total[over] = np.sign(total[over]) * (peak + (0.95 - peak) * np.tanh((np.abs(total[over]) - peak) / (0.95 - peak)))
    margin = int(MARGIN_SECONDS * RATE)
    # One more after it, for the shift.
    looped = np.concatenate([total[-margin:], total, total[: 2 * margin]])
    # Nothing here is higher than 15 kHz, and smaller files load faster.
    soundfile.write(
        path,
        resample_poly(looped, 320, 441),
        32000,
        format="MP3",
        subtype="MPEG_LAYER_III",
        bitrate_mode="VARIABLE",
        compression_level=0.93,
    )
    return total


def main(scenario, tracks):
    folder, *names = sys.argv[1:]
    for name in names or tracks:
        write(f"{folder}/{scenario}-{name}.mp3", tracks[name])
        for instrument in Instrument.every:
            instrument.ready.clear()
        print(name, flush=True)

"""Instruments and mixing for the sounds of the scenarios.

Everything is computed, so the music is our own. A track is a circle: what
goes past its end comes back at its start, so that it loops without a seam.
"""

import os

import numpy as np
import soundfile
from scipy.signal import butter, fftconvolve, lfilter, resample_poly, sosfilt

RATE = 44100
LOOP_SECONDS = 40
SIZE = RATE * LOOP_SECONDS
# Kept from before the loop and after it: MP3 encoders shift the sound a
# little, and the browser loops inside. See scenario-sound.ts.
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


# Instruments


def lyre(note, seconds=3.0, strength=0.8):
    """A plucked gut string (Karplus-Strong), computed at twice the rate."""
    rate = RATE * 2
    period = rate / hz(note)
    whole = int(period - 1)
    part = period - 1 - whole
    # Slightly soft, so that high harmonics die first.
    loop = np.convolve([0.08, 0.84, 0.08], [1 - part, part])
    decay = 0.001 ** (1 / (hz(note) * (1.4 + 500 / hz(note))))
    size = int(rate * seconds)
    pluck = np.zeros(size)
    burst = random.uniform(-1, 1, int(period))
    burst = lfilter([0.25 + 0.4 * strength], [1, -(0.75 - 0.4 * strength)], burst)
    pluck[: len(burst)] = burst - burst.mean()
    # Where the finger plucks: some harmonics are missing there.
    comb = int(period * 0.21)
    pluck[comb:] -= 0.7 * pluck[:-comb].copy()
    feedback = np.zeros(whole + 4)
    feedback[0] = 1
    feedback[whole : whole + 4] = -decay * loop
    string = resample_poly(lfilter([1], feedback, pluck), 1, 2)
    # The sound box.
    body = string + 0.6 * band(string, 180, 420) + 0.3 * band(string, 700, 1100)
    body /= np.abs(body).max() + 1e-9
    return fade(body * strength, 0.002, 0.3)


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
            curve[:g] = last * (target / last) ** (
                0.5 - 0.5 * np.cos(np.linspace(0, np.pi, g))
            )
        pitch.append(curve)
        level.append(np.ones(size))
        last = target
    level = np.concatenate(level)
    smooth = int(0.12 * RATE)
    window = np.hanning(smooth)
    level = fftconvolve(np.pad(level, smooth), window / window.sum(), "same")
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
    pitch = pitch * (
        1 + vibrato * wave * (0.6 + 0.4 * np.sin(time * 0.9)) + drift(size, 9, 0.0016)
    )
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


def aulos(notes, strength=0.7):
    """A double pipe with reeds: buzzing, close to an oboe or a duduk."""
    pitch, level = gliding(notes, 0.05)
    size = len(pitch)
    wave = np.sin(2 * np.pi * 5.6 * np.arange(size) / RATE)
    pitch = pitch * (1 + 0.006 * wave + drift(size, 6, 0.002))
    weights = [
        (h, (1.0 if h % 2 else 0.55) * np.exp(-((h - 3) ** 2) / 22))
        for h in range(1, 14)
        if h * pitch.max() < 15000
    ]
    pipe = harmonics(pitch, weights)
    air = band(random.normal(size=size), 900, 5000)
    pipe = pipe / (np.abs(pipe).max() + 1e-9) + 0.03 * air
    return fade(pipe * level * strength, 0.03, 0.1)


def syrinx(notes, strength=0.7):
    """Pan pipes: a soft tone with a lot of breath."""
    pitch, level = gliding(notes, 0.03)
    size = len(pitch)
    pitch = pitch * (1 + drift(size, 5, 0.003))
    tone = harmonics(pitch, [(1, 1), (2, 0.08), (3, 0.2), (5, 0.05)])
    middle = float(np.median(pitch))
    air = band(random.normal(size=size), middle * 0.8, middle * 3)
    air /= np.abs(air).max() + 1e-9
    return fade((tone / 1.3 + 0.45 * air) * level * strength, 0.05, 0.15)


def flute(notes, strength=0.7):
    """A small flute of bone, as found in Birka: pure, breathy, a bit unsteady."""
    pitch, level = gliding(notes, 0.045)
    size = len(pitch)
    time = np.arange(size) / RATE
    pitch = pitch * (1 + 0.005 * np.sin(2 * np.pi * 4.6 * time) + drift(size, 5, 0.0025))
    tone = harmonics(pitch, [(1, 1), (2, 0.28), (3, 0.09), (4, 0.03)])
    middle = float(np.median(pitch))
    air = band(random.normal(size=size), middle * 1.5, middle * 5)
    air /= np.abs(air).max() + 1e-9
    return fade((tone / 1.3 + 0.2 * air) * level * strength, 0.04, 0.12)


def lur(notes, strength=0.8):
    """A long wooden horn. It has no holes: write only D3, A3, D4, F#4 and A4."""
    pitch, level = gliding(notes, 0.07)
    size = len(pitch)
    pitch = pitch * (1 + drift(size, 4, 0.002))
    # Louder is brighter, as with all horns.
    swell = band(level, None, 3, 1)
    low = harmonics(pitch, [(h, h**-1.6) for h in range(1, 9)])
    bright = harmonics(pitch, [(h, h**-0.7) for h in range(1, 16)])
    horn = low * (1 - 0.5 * swell) + 0.5 * bright * swell**2
    horn = band(horn, 90, 3200)
    air = band(random.normal(size=size), 300, 2500)
    return fade((horn / (np.abs(horn).max() + 1e-9) + 0.012 * air) * level * strength, 0.08, 0.25)


def bowed(notes, strength=0.7, under=None):
    """A lyre of horsehair played with a bow. One string can sound under it."""
    pitch, level = gliding(notes, 0.05)
    size = len(pitch)

    def string(pitch):
        pitch = pitch * (1 + drift(size, 7, 0.0022))
        top = 9000 / pitch.max()
        saw = harmonics(pitch, [(h, h**-0.85) for h in range(1, int(min(28, top)))])
        body = 0.5 * saw + band(saw, 260, 520) + 0.8 * band(saw, 900, 1500)
        scrape = band(random.normal(size=size), 1200, 5000) * (0.05 + drift(size, 14, 0.015))
        return body / (np.abs(body).max() + 1e-9) + scrape

    sound = string(pitch) * level
    if under:
        sound = sound + 0.45 * string(np.full(size, hz(under))) * np.maximum(level, 0.35)
    # The bow turns around about once a second.
    stroke = 0.82 + 0.18 * np.abs(np.sin(np.pi * np.arange(size) / RATE * 0.9))
    return fade(band(sound, None, 5500) * stroke * strength, 0.06, 0.2)


def drum(low=70, seconds=0.9, strength=1.0, skin=0.25):
    """A frame drum, or a very large one when it is low."""
    time = np.arange(int(seconds * RATE)) / RATE
    pitch = low * (1 + 0.7 * np.exp(-time * 28))
    hit = np.sin(2 * np.pi * np.cumsum(pitch) / RATE) * np.exp(-time * 5 / seconds)
    noise = band(random.normal(size=len(time)), 200, 2600) * np.exp(-time * 38)
    return fade((hit + skin * noise) * strength, 0.001, 0.08)


def salpinx(notes, strength=0.8):
    """The Greek war trumpet, long and straight: only harmonics, such as A3, E4, A4, E5."""
    pitch, level = gliding(notes, 0.035)
    size = len(pitch)
    # The lips take a moment to find the note.
    pitch = pitch * (1 + drift(size, 6, 0.0025))
    swell = band(level, None, 5, 1)
    brass = np.zeros(size)
    phase = 2 * np.pi * np.cumsum(pitch) / RATE
    for h in range(1, int(9000 / pitch.max()) + 1):
        at = pitch * h
        body = 0.35 + np.exp(-(((at - 1300) / 700) ** 2)) + 0.5 * np.exp(-(((at - 2600) / 900) ** 2))
        # Louder is brighter.
        brass += body * h**-0.55 * swell ** (0.6 + h * 0.18) * np.sin(h * phase)
    brass = np.tanh(1.6 * brass / (np.abs(brass).max() + 1e-9))
    air = band(random.normal(size=size), 700, 5000)
    return fade((brass + 0.015 * air) * level * strength, 0.02, 0.12)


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


def drone(notes, seconds=LOOP_SECONDS + 4, bright=500):
    """Low strings that hold their notes, breathing slowly."""
    size = int(seconds * RATE)
    total = np.zeros((size, 2))
    for note in notes:
        for side, detune in ((0, -0.0014), (1, 0.0016), (0, 0.0007), (1, -0.0005)):
            pitch = hz(note) * (1 + detune) * (1 + drift(size, 0.6, 0.0008))
            weights = [
                (h, h**-1.2) for h in range(1, 12) if h * hz(note) < bright * 4
            ]
            total[:, side] += harmonics(pitch, weights) * (
                0.75 + drift(size, 0.4, 0.12)
            )
    return fade(band(total, None, bright), 2, 2) / len(notes)


# Instruments of the time of Mozart. Each plays one note: its frequency in Hz,
# how long the key or the bow is held, and how strongly, up to 1.


def plucked(frequency, seconds, bright, ring, where):
    """A string of metal, stopped by felt when the key goes up."""
    rate = RATE * 2
    period = rate / frequency
    whole = int(period - 1)
    part = period - 1 - whole
    soft = 0.5 * (1 - bright)
    loop = np.convolve([soft, 1 - 2 * soft, soft], [1 - part, part])
    decay = 0.001 ** (1 / (frequency * ring))
    pluck = np.zeros(int(rate * (seconds + 0.25)))
    burst = random.uniform(-1, 1, int(period) + 1)
    pluck[: len(burst)] = burst - burst.mean()
    comb = max(1, int(period * where))
    pluck[comb:] -= 0.8 * pluck[:-comb].copy()
    feedback = np.zeros(whole + 4)
    feedback[0] = 1
    feedback[whole : whole + 4] = -decay * loop
    string = resample_poly(lfilter([1], feedback, pluck), 1, 2)
    return fade(string / (np.abs(string).max() + 1e-9), 0.001, 0.2)


def harpsichord(frequency, seconds, strength=0.8):
    """Two strings for each key, one an octave higher. All notes are as loud."""
    ring = np.clip(900 / frequency, 1.2, 6)
    low = plucked(frequency, seconds, 0.93, ring, 0.12)
    high = plucked(frequency * 2.0015, seconds, 0.9, ring * 0.6, 0.15)
    sound = low + 0.4 * high[: len(low)]
    sound = 0.7 * sound + 0.5 * band(sound, 250, 900)
    return band(sound, 60, 9000) * (0.85 + 0.15 * strength)


def clavichord(frequency, seconds, strength=0.7):
    """Struck by brass, very soft, with the finger still on the string."""
    string = plucked(frequency, seconds, 0.62, np.clip(500 / frequency, 0.7, 3), 0.3)
    return band(string, 90, 4200) * strength


def organ(stops, reed=0.0):
    """Stops are (pitch as a multiple, loudness). 0.5 is a pipe of 16 feet."""

    def play(frequency, seconds, strength=0.8):
        size = int((seconds + 0.12) * RATE)
        time = np.arange(size) / RATE
        total = np.zeros(size)
        for multiple, loud in stops:
            base = frequency * multiple * (1 + random.uniform(-0.0008, 0.0008))
            for h, weight in ((1, 1), (2, 0.42), (3, 0.3), (4, 0.12), (5, 0.1), (6, 0.04)):
                if base * h > 9000:
                    break
                total += loud * weight * np.sin(2 * np.pi * base * h * time + h)
        for h in range(1, 20 if reed else 0):
            if frequency * h < 5000:
                total += reed * h**-0.6 * np.sin(2 * np.pi * frequency * h * time)
        # The wind reaches the pipe with a small puff.
        puff = band(random.normal(size=size), frequency, min(9000, frequency * 5))
        total += 0.35 * puff * np.exp(-time * 45)
        return fade(total / (sum(loud for _, loud in stops) + reed), 0.03, 0.09)

    return play


BODY = ((280, 90, 0.9), (460, 120, 1.0), (1100, 500, 0.9), (2700, 900, 0.7))


def violins(players=3, vibrato=0.0025, detune=0.0022):
    """Bowed strings, one or a group. Low notes are those of the cello."""

    def play(frequency, seconds, strength=0.7):
        attack = min(0.075, seconds * 0.35)
        size = int((seconds + 0.1) * RATE)
        time = np.arange(size) / RATE
        # Low notes come from a larger body.
        larger = 0.55 if frequency < 190 else 1
        total = np.zeros(size)
        for _ in range(players):
            speed = random.uniform(4.8, 5.8)
            swing = np.sin(2 * np.pi * speed * time + random.uniform(0, 6))
            wide = vibrato * np.clip(time / 0.3 - 0.3, 0, 1)
            own = frequency * (1 + random.normal() * detune)
            phase = 2 * np.pi * np.cumsum(own * (1 + wide * swing + drift(size, 6, 0.0008))) / RATE
            # Each harmonic from the one before, which is faster than its sine.
            turn = np.exp(1j * phase)
            wave = np.ones(size, complex)
            for h in range(1, int(min(26, 8500 / frequency)) + 1):
                wave *= turn
                at = frequency * h
                body = 0.25 + sum(
                    w / (1 + ((at - f * larger) / (b * larger)) ** 2) for f, b, w in BODY
                )
                total += body * h**-0.95 * (wave * np.exp(1j * h)).imag
        total /= np.abs(total).max() + 1e-9
        total += 0.03 * band(random.normal(size=size), 1500, 6000)
        swell = 0.86 + 0.14 * np.sin(np.pi * np.clip(time / max(seconds, 0.1), 0, 1))
        return fade(total * swell, attack, 0.1) * strength

    return play


def pipe(weights, air, vibrato, attack=0.045):
    """A wind instrument, by how loud its harmonics are."""

    def play(frequency, seconds, strength=0.7):
        size = int((seconds + 0.07) * RATE)
        time = np.arange(size) / RATE
        wide = vibrato * np.clip(time / 0.4 - 0.4, 0, 1)
        pitch = frequency * (1 + wide * np.sin(2 * np.pi * 5 * time) + drift(size, 5, 0.0012))
        tone = harmonics(pitch, [(h, w) for h, w in weights(frequency) if h * frequency < 9000])
        breath = band(random.normal(size=size), frequency, min(9000, frequency * 4))
        tone = tone / (np.abs(tone).max() + 1e-9) + air * breath
        return fade(tone, min(attack, seconds * 0.4), 0.07) * strength

    return play


traverso = pipe(lambda f: [(1, 1), (2, 0.4), (3, 0.13), (4, 0.05)], 0.09, 0.004)
oboe = pipe(
    lambda f: [
        (h, h**-0.4 * (0.12 + sum(np.exp(-(((h * f - c) / w) ** 2)) for c, w in ((1050, 450), (2800, 700)))))
        for h in range(1, 16)
    ],
    0.02,
    0.004,
)
horn = pipe(
    lambda f: [(h, h**-0.9 * (0.15 + np.exp(-(((h * f - 420) / 380) ** 2)))) for h in range(1, 14)],
    0.012,
    0.0,
    0.07,
)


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


def loudness(sound):
    """Of its louder half, so that pauses do not count."""
    mono = sound.mean(axis=1) if sound.ndim == 2 else sound
    # Ears hear less of the low end.
    parts = np.array_split(band(mono, 65), max(1, len(mono) // (RATE // 4)))
    power = np.sort([np.mean(p**2) for p in parts])
    return 10 * np.log10(np.mean(power[len(power) // 2 :]) + 1e-12)


class Layer:
    """Sounds that share an echo and a loudness."""

    def __init__(self):
        self.sound = np.zeros((SIZE, 2))

    def add(self, sound, at=0.0, gain=1.0, pan=0.0):
        """Pan goes from -1, left, to 1."""
        if sound.ndim == 1:
            angle = (pan + 1) * np.pi / 4
            sound = np.stack([sound * np.cos(angle), sound * np.sin(angle)], axis=1)
        start = int(at * RATE) % SIZE
        where = (start + np.arange(len(sound))) % SIZE
        np.add.at(self.sound, where, sound * gain)
        return self

    def play(self, notes, at=0.0, gain=1.0, pan=0.0, ring=3.0):
        """Plucks a line of (note or chord, seconds) on the lyre."""
        for note, seconds in notes:
            for i, one in enumerate(note.split() if note else []):
                strength = random.uniform(0.62, 0.85)
                # Chords are strummed, and no hand is a clock.
                late = 0.028 * i + random.uniform(0, 0.012)
                self.add(lyre(one, ring, strength), at + late, gain, pan)
            at += seconds
        return self

    def echo(self, seconds, amount, dark=4500):
        wet = np.zeros((SIZE, 2))
        answer = room(seconds, dark)
        for side in (0, 1):
            full = fftconvolve(self.sound[:, side], answer[:, side])
            where = np.arange(len(full)) % SIZE
            np.add.at(wet[:, side], where, full)
        self.sound = self.sound * (1 - amount * 0.5) + wet * amount
        return self

    def at_level(self, level):
        self.sound = self.sound * db(level - loudness(self.sound))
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
    layer = Layer()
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
        layer.add(piece, i * step / RATE)
    return layer.at_level(level)


# To write music down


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


def write(path, layers, level=-23.0):
    # Small speakers cannot play what is below, and would only rattle.
    total = band(np.concatenate([sum(layer.sound for layer in layers)] * 2), 45)[SIZE:]
    total = total * db(level - loudness(total))
    # Rounds off the rare peaks instead of cutting them.
    peak = 0.7
    over = np.abs(total) > peak
    total[over] = np.sign(total[over]) * (
        peak + (0.95 - peak) * np.tanh((np.abs(total[over]) - peak) / (0.95 - peak))
    )
    margin = int(MARGIN_SECONDS * RATE)
    # One more after it, for the shift.
    looped = np.concatenate([total[-margin:], total, total[: 2 * margin]])
    soundfile.write(
        path,
        looped,
        RATE,
        format="MP3",
        subtype="MPEG_LAYER_III",
        bitrate_mode="VARIABLE",
        compression_level=0.72,
    )
    return total

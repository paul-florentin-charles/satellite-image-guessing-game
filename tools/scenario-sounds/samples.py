"""Downloads the recordings of real instruments that synth.py plays, and trims them.

python samples.py <folder>

They are from two libraries of Versilian Studios, both CC0: VCSL and VSCO 2 CE.
About 900 MB to download, 25 MB to keep.
"""

import io
import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import soundfile
from scipy.signal import resample_poly

RATE = 44100
V, W = "VCSL", "VSCO-2-CE"
E = "Aerophones/Edge-blown Aerophones/"
Z = "Chordophones/Zithers/"
S = "Idiophones/Struck Idiophones/"
M = "Membranophones/Struck Membranophones/"

# Name: (library, folder, what the names of its files hold). One loudness is enough.
SAMPLES = {
    "sopranino": (V, E + "Baroque Soprano Recorder/Sustain", ""),
    "alto": (V, E + "Baroque Alto Recorder/SusVib", ""),
    "tenor": (V, E + "Baroque Tenor Recorder/SusVib", ""),
    "bassrec": (V, E + "Baroque Bass Recorder/Sustain", ""),
    "ocarina": (V, E + "Ocarina, Typical/Sustains/Sus", ""),
    "organ": (V, E + "Renaissance Organ/8'", ""),
    "harp": (V, "Chordophones/Composite Chordophones/Folk Harp", "v2"),
    "strum": (V, "Chordophones/Composite Chordophones/Strumstick/Finger", "vl2_rr1"),
    "zheng": (V, Z + "Dan Tranh/Normal", "_mf_1"),
    "italian": (V, Z + "Harpsichord, Italian/Sustains/stop1", ""),
    "french": (V, Z + "Harpsichord, French/Sustains", "rr1"),
    "lutestop": (V, Z + "Harpsichord, English/Sustains/Lute", ""),
    "psaltery": (V, Z + "Psaltery, Bowed and Plucked/Pluck", ""),
    "psalterybow": (V, Z + "Psaltery, Bowed and Plucked/LongBow", ""),
    "balafon": (V, S + "Balafon/Traditional Mallet", "vl2"),
    "violin": (W, "Strings/Solo Violin/Arco Vib", "_p"),
    "violins": (W, "Strings/Violin Section/susVib", "_v1"),
    "violas": (W, "Strings/Viola Section/susvib", "_v1"),
    "cellos": (W, "Strings/Cello Section/susvib", "_v1"),
    "bass": (W, "Strings/Solo Contrabass/SusNV", "_v1"),
    "horn": (W, "Brass/F Horn/sus", "_v2"),
    "trumpet": (W, "Brass/Trumpet/sus", "_v1"),
    "trombone": (W, "Brass/Tenor Trombone/sus", "_v1"),
    "oboe": (W, "Woodwinds/Oboe/Sus", "_v1"),
    "bassoon": (W, "Woodwinds/Bassoon/sus", "_v1"),
    "flute": (W, "Woodwinds/Flute/susNV", "_v1"),
    "d-frame": (V, M + "Frame Drum", ""),
    "d-darbuka": (V, M + "Darbuka", ""),
    "d-tamb": (V, S + "Tambourine 1", ""),
    "d-rope": (V, M + "Snare Drum, Rope Tension/Low", ""),
    "d-bass": (V, M + "Bass Drum 1", ""),
    "d-claps": (V, S + "Claps", ""),
    "d-gong": (V, S + "Gong 1", ""),
    "d-nepal": (V, S + "Hand Bells, Nepalese", ""),
    "d-finger": (V, S + "Finger Cymbals", ""),
    "d-clash": (V, S + "Clash Cymbals 1", ""),
    "d-wood": (V, S + "Woodblock", ""),
    "d-shaker": (V, S + "Shaker, Large", ""),
    "d-tenor": (V, M + "Legacy Toms/tenor_lower", ""),
    "d-slit": (V, S + "Slit Drum", ""),
}
STEPS = {"C": 0, "D": 2, "E": 4, "F": 5, "G": 7, "A": 9, "B": 11}


def get(url):
    for turn in range(4):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "sample-search/1.0"})
            return urllib.request.urlopen(request, timeout=60).read()
        except OSError:
            time.sleep(3 * (turn + 1))
    raise SystemExit(f"Could not download {url}")


def cents_off(sound, named):
    """How far a recording is from its note, from the harmonics in its middle."""
    part = sound[int(0.15 * RATE) :][:65536]
    size = 262144
    heights = np.abs(np.fft.rfft(part * np.hanning(len(part)), size)) ** 0.5
    best = (0, 0)
    for cents in range(-70, 71, 2):
        pitch = 440 * 2 ** ((named + cents / 100 - 69) / 12)
        at = [round(pitch * h * size / RATE) for h in range(1, 9) if pitch * h < 20000]
        best = max(best, (sum(heights[i - 2 : i + 3].max() * 0.84**k for k, i in enumerate(at)), cents))
    # More than that is a wrong measure: these instruments were tuned.
    return best[1] if abs(best[1]) <= 45 else 0


def prepare(name, file, data, folder):
    sound, rate = soundfile.read(io.BytesIO(data), always_2d=True)
    sound = sound.mean(axis=1)
    if rate != RATE:
        sound = resample_poly(sound, RATE // 100, rate // 100)
    top = np.abs(sound).max()
    sound = sound[max(0, np.argmax(np.abs(sound) > 0.02 * top) - 200) :]
    sound = sound[: (9 if name == "d-gong" else 6) * RATE]
    tail = min(len(sound) // 4, RATE // 4)
    sound[-tail:] *= np.linspace(1, 0, tail)
    if name.startswith("d-"):
        key = file[:-4]
    else:
        notes = re.findall(r"(?:^|_)([A-Ga-g])(#|b)?(\d)(?=_|\.)", file)
        letter, sign, octave = notes[0]
        # Middle C is C3 for them, but C4 for the violin.
        note = 12 * (int(octave) + (1 if name == "violin" else 2)) + STEPS[letter.upper()]
        note += {"#": 1, "b": -1, "": 0}[sign]
        key = note * 100 + cents_off(sound, note)
    os.makedirs(f"{folder}/{name}", exist_ok=True)
    soundfile.write(f"{folder}/{name}/{key}.ogg", sound / np.abs(sound).max() * 0.9, RATE)


def main(folder):
    jobs = []
    for library in (V, W):
        tree = json.loads(get(f"https://api.github.com/repos/sgossner/{library}/git/trees/master?recursive=1"))
        for name, (where, path, part) in SAMPLES.items():
            for entry in tree["tree"] if where == library else ():
                place, _, file = entry["path"].rpartition("/")
                if place == path and file.lower().endswith(".wav") and part in file:
                    jobs.append((name, library, entry["path"], file))

    def one(job):
        name, library, path, file = job
        url = f"https://raw.githubusercontent.com/sgossner/{library}/master/{urllib.parse.quote(path)}"
        cached = os.environ.get("RAW") and f"{os.environ['RAW']}/{name}/{file}"
        prepare(name, file, open(cached, "rb").read() if cached else get(url), folder)

    with ThreadPoolExecutor(6) as pool:
        list(pool.map(one, jobs))
    print(len(jobs), "samples")


if __name__ == "__main__":
    main(sys.argv[1])

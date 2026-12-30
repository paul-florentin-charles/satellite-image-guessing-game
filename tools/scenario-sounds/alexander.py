"""The opening of Alexander the Great. The rest of the story is told in silence.

The tune is our own, in the Greek Dorian mode (E to E without sharps), for the
instruments of the time: the aulos, which led armies on the march, the lyre
and the frame drum.
"""

import sys

from synth import LOOP_SECONDS, Layer, aulos, drum, held, steps, write

MARCH = (
    "E4 2, A4 2, B4 1, C5 1, B4 2, A4 2, G4 1, A4 1, B4 4, "
    "E5 2, D5 1, C5 1, B4 2, A4 2, C5 1, B4 1, A4 1, G4 1, A4 4, "
    "A4 2, B4 1, C5 1, D5 2, E5 2, F5 1, E5 1, D5 1, C5 1, B4 4, "
    "C5 2, B4 1, A4 1, G4 2, F4 2, G4 1, F4 1, E4 2, - 4"
)
PLUCKED = (
    "E3+B3 2, A3 1, B3 1, E3+B3 2, G3 1, A3 1, A3+E4 2, G3 1, A3 1, E3+B3 2, B3 1, G3 1, "
    "A3+E4 2, G3 1, A3 1, E3+B3 2, A3 1, G3 1, F3+C4 2, G3 1, F3 1, A3+E4 2, E3 1, A3 1, "
    "F3+C4 2, G3 1, A3 1, D3+A3 2, A3 1, B3 1, G3+D4 2, F3 1, G3 1, E3+B3 2, B3 1, D4 1, "
    "A3+E4 2, G3 1, A3 1, C3+G3 2, F3 1, E3 1, F3+C4 2, D3 1, F3 1, E3+B3 2, B3 1, E4 1"
)


def intro():
    unit = LOOP_SECONDS / 64
    pipe = Layer().add(aulos(steps(MARCH, unit), 0.6), 0, pan=0.2)
    strings = Layer().play(steps(PLUCKED, unit), 0, pan=-0.3, ring=3.5)
    drums = Layer()
    for bar in range(16):
        for beat, strength in ((0, 1.0), (1.5, 0.35), (2, 0.6), (3, 0.45)):
            hit = drum(72 if beat == 0 else 105, 0.8, strength, 0.3)
            drums.add(hit, (bar * 4 + beat) * unit, pan=-0.1)
    return [
        pipe.echo(2.6, 0.42).at_level(-29),
        strings.echo(1.8, 0.32).at_level(-27),
        drums.echo(2.2, 0.35).at_level(-31),
        held(["E2", "B2"], -38),
    ]


TRACKS = {"intro": intro}

if __name__ == "__main__":
    folder, *names = sys.argv[1:]
    for name in names or TRACKS:
        write(f"{folder}/alexander-{name}.mp3", TRACKS[name]())
        print(name)

"""Pieces for the lute from the time of Columbus: from "Intabulatura de lauto" by
Joan Ambrosio Dalza, printed in Venice in 1508, and at the end three from "Los
seys libros del Delphin" by Luis de Narváez, printed in Valladolid in 1538.

Written as in attaingnant.py; "-" is silence. Some are only the beginning of the
piece, up to the end of a phrase.
"""

# Calata. 176 quarter notes.
CALATA_1 = """
    E4+C4+C3 3, E4+C4 1, C3 2, G4+E4 2, C3 1, F4 1, E4 1, D4 1, E4+C4+C3 1, D4 1, E4 1, F4 1,
    E4+C4+C3 2, A4+D4 2, G4+E4+C3 2, F4 2, E4+C4+C3 2, G4 2, F4+C4 2, E4+C4+C3 2, F4+A3+D3 2,
    E4+C#4 1, D4+B3 1, E4+C#4+A3 2, A2 2, E4+C#4 2, D4+B3 2, E4+C#4+A3 1, D4 1, E4 1, F#4 1,
    G4+E4+C3 2, C4 1, D4 1, E4 1, F#4 1, G4 1, F#4 1, G4 1, E4 1, F#4 1, G4 1, F#4+A3 2, D3 2,
    E4 1, D4 1, E4+G3 1, D4 1, C#4 1, B3 1, A3 1, G3 1, A3+F3 1, B3 1, C4 1, A3 1, B3+G3 1, C#4
    1, D4+F3 2, D4+E3 2, C#4 2, D4+D3 2, A3 2, D4 1, C#4 1, D4+E3 1, C#4 1, D4 1, E4 1, F#4 1,
    G4 1, A4+F#4+D3 1, E4 1, F#4 1, G4 1, A4 1, F#4 1, E4 1, G4 1, D3 1, A4+F#4 1, B4 1, A4 1,
    B4+D4 2, G2 1, C5 1, B4+D4+G2 1, C5 1, B4 1, A4 1, G4 1, F#4 1, E4 1, D4 1, G4+E4+C3 1, F#4
    1, G4 1, E4 1, F#4 1, G4 1, F#4+A3+D3 2, E4+C#4 2, D4+B3 2, E4+C#4+A2 1, D4 1, C#4 1, B3 1,
    C#4 1, D4 1, E4 1, F#4 1, E4+C#4 1, D4 1, E4 1, F#4 1, G4 1, B3 1, C4 1, D4 1, E4+C4 1, F#4
    1, G4 1, F#4 1, C4 1, G4+E4 1, F#4 1, E4 1, F#4+A3 1, C3 1, D3 1, E3 1, D3 1, F#4+A3 1, E4
    1, D4 1, C#4+A3+A2 1, B3 1, A3 1, G3 1, A3+F#3+D3 1, G3 1, A3 1, F#3 1, B3+G3 1, C#4 1,
    D4+A3+F#3 2
"""

# Calata. 144 quarter notes.
CALATA_2 = """
    G4+Eb4+Bb3+G3+Eb3 3, G4 1, G4+Eb4+Bb3+G3+Eb3 2, Eb3 1, G4+Bb3 1, G#4 1, G4 1, F4 1, Eb4 1,
    F4+Bb3 2, D3 2, G4+Bb3+Eb3 1, F4 1, Eb4 1, D4 1, Eb4+C4+C3 1, D4 1, C4 1, Bb3 1, C4+G#2 1,
    Bb3 1, C4 1, D4 1, Eb4 1, F4 1, C3 1, G4+Eb4 1, F4 1, Eb4 1, D4 1, C4 1, D4+B3 2, G3 2, G2
    1, A3 1, B3 1, C4 1, G4+D4+B3 2, G2 2, G4 2, Bb3 2, Eb3 2, G4+Bb3 2, Eb3 1, G4+Bb3 1, F4 1,
    Eb4 1, F4+Bb3 2, D4 2, Bb2 1, C4 1, Bb3 1, A3 1, G3 1, F3 1, Eb3 1, D3 1, Eb4+G3+C3 2,
    D4+Bb2 2, Eb4+C3 1, D4 1, C4+A2 2, G2 1, B3 1, C4 0.5, B3 0.5, A3 0.5, B3 0.5, C3 2,
    G4+Eb4+C4+G3 2, G4 2, D3 2, G4+Eb4+C4+G3+C3 4, Eb3 2, G4+Bb3 1, F3 1, Bb4+G3 2, A4+F3 2, C4
    1, G4 1, F4 1, Eb4 1, F4+D3 2, Bb3 2, G4+Eb3 1, F4 1, Eb4 1, D4 1, Eb4+C3 1, D4 1, C4 1, Bb3
    1, C4+F3 2, D3 1, B3 1, C4 1, D4 1, Eb4+C3 2, D4+Bb2 2, C4+A2 2, G2 2, D4+B3+G3+D3 2, D4 2,
    A2 2, D4+B3+G3+D3+G2 4
"""

# Calata. 176 quarter notes.
CALATA_3 = """
    D4+Bb2 2, Bb3 2, F3 2, Bb2 1, G4+Bb3 1, F4 1, Eb4 1, D4 1, C4 1, Bb3 1, D4 1, Bb2 1, A3 1,
    Bb3 1, C4 1, Bb3 1, C4 1, D4 1, E4 1, F4 1, G4 1, A4+F4+F3 1, G4 1, A4 1, F4 1, G4+Bb3+G3 2,
    G4+C4+C3 2, G4+A3+D3 2, F#4 2, G4+D4+G2 1, F#4 1, E4 2, F#4 1, D4 1, E4 1, F#4 1, G4 1, A4
    1, Bb4 1, C5 1, Bb4+D4+Bb3 1, A3 1, Bb3 1, C4 1, Bb3 1, C4 1, D4 1, E4 1, F4 1, G4 1, A4 1,
    Bb4 1, A4+F4+F3 1, G4 1, Bb4 1, A4 1, G4+F3 1, F4 1, Eb4 1, D4 1, E4+C3 1, D4 1, C4 1, Bb3
    1, C4+F3+A2 2, D4+F3+Bb2 2, E4+G3+C3 2, F4+F3+D3 2, F4+C4+G3+C3 1, E4 1, F4 0.5, E4 0.5, D4
    0.5, E4 0.5, F3 2, F4 2, C4 2, G3 2, F4+C4+F3 4, D4+Bb2 2, Bb3 2, F3 2, G4+Bb3+Eb3 2,
    F4+Bb3+D3 2, Eb4+Bb3+C3 2, D4+Bb3+Bb2 2, F3 2, Bb4 2, A4+C4 1, G4 1, F4 1, E4 1, F4+A3 1,
    Eb4 1, D4+Bb3+G2 1, A3 1, Bb3 1, G3 1, E4+C4 1, F#4 1, G4+D4+Bb3 2, G4+A3+D3 2, F#4 2,
    G4+D4+G2 2, F4 1, E4 1, F4 1, E4 1, D4 1, C4 1, D4 1, C4 1, Bb3 1, A3 1, Bb4+Bb3 2, G3 1, F3
    1, G3 1, A3 1, Bb3 1, C4 1, Bb3 1, C4 1, D4 1, E4 1, A4+F4+C4+F3 2, G4 1, F4 1, G4+C3 1, F4
    1, Eb4 1, D4 1, C4 1, Bb3 1, A3 1, G3 1, C4+A3+F3 2, D4+F3+Bb2 2, E4+G3+C3 2, F4+F3+D3 2
"""

# Calata. 176 quarter notes.
CALATA_4 = """
    Eb4+Bb3+G3+Eb3 3, D4 0.5, C4 0.5, Bb3 2, C4 2, Bb3 1, A3 1, G3 1, F3 1, Eb4+Bb3+G3+Eb3 1, D4
    1, Eb4 1, D4 1, Eb4 1, D4 1, C4 1, Bb3 1, C4 1, D4 1, Eb4 1, F4 1, G4+D4+Bb3 2, G4+Eb4+C4 2,
    G4+D4+Bb3 2, G4+D4+G3 2, G4+Eb4+G#3 2, F4 2, G4+D4+G3 2, G2 1, Eb4 1, D4 1, C4 1, D4 1, C4
    1, Bb3 1, A3 1, G3 1, F3 1, Eb3 1, D4 1, Eb4 1, F4 1, G4+Eb3 1, A4 1, Bb4 1, G4 1, Bb4+Eb3
    1, A4 1, Bb4 0.5, A4 0.5, G4 0.5, F4 0.5, G4+D4+Bb3 2, G3 1, G4+D4 1, F4 1, Eb4 1, F4+C4+G#3
    1, Eb4 1, D4 1, C4 1, Bb3 1, A3 1, Bb3+G3 2, G2 1, Bb3 1, C4 1, D4 1, Eb4+Bb3+Eb3 2,
    Eb4+F3+Bb2 2, D4 2, Eb4+Bb3+Eb3 1, F3 1, G3 1, G#3 1, Eb4+Bb3+G3 1, G#3 1, Bb3 1, C4 1,
    Eb4+Bb3 1, G#3 1, G3 1, F3 1, G4+Eb4+Eb3 1, A4 1, Bb4 1, A4 1, Bb4+Eb3 1, G4 1, A4 1, Bb4 1,
    F3 1, A4 1, Bb4 1, A4 1, Bb4+Bb3+G3 1, F3 1, Eb3 1, D3 1, G4+Eb3 1, F4 1, G4 1, F4 1, Eb4 1,
    D4 1, C4 1, Bb3 1, G4+Eb4+C4 1, Bb3 1, C4 1, D4 1, G4+Eb4 1, D4 1, G4+D4+Bb3 2, G4+Eb4+G#3
    2, F4 2, G4+D4+G3 1, Eb4 1, D4 1, C4 1, G4+D4 1, Bb3 1, C4 1, D4 1, G4+Eb4+C4 1, Bb3 1,
    G4+Eb4+C4 2, G4+D4+G3 2, Bb4 2, A4+C4 2, G3 1, Bb4+D4 1, F3 1, Eb3 1, F4+D3 2, G4+Bb3 2, Eb3
    1, G4 1, F4 1, Eb4 1, F4+G#3 1, Eb4 1, D4 1, C4 1, Bb3 1, A3 1, Bb3+G3 2, C4+G#3 1, Bb3 1,
    C4 1, D4 1, Eb4+Bb3+Eb3 2
"""

# Calata dito zigonze. 176 quarter notes.
ZIGONZE = """
    E4+C4 1, D4 1, E4 1, F4 1, G4 1, F4 1, G4+E4+C4 2, A4+E4+C4 2, B4 0.5, A4 0.5, G4 0.5, A4
    0.5, B4+D4 2, G2 1, A4 1, B4 1, A4 1, G4 1, F#4 1, E4 1, D4 1, C4 1, B3 1, A2 1, B3 1, C4 1,
    B3 1, C4 1, D4 1, E4 1, D4 1, C4 1, A4 1, B3 1, G#4 1, A4+E4+A3 2, B4 1, A4 1, G4 1, F4 1,
    E4 1, D4 1, A3 1, G4 1, A4 1, F#4 1, G4+E4+C4 1, F#4 1, E4 1, D4 1, E4 1, F#4 1, G4 1, A4 1,
    G4 1, A4 1, B4 1, C5 1, B4+D4+G2 2, C5 1, B4 1, A4 1, G4 1, F#4 1, E4 1, D4 1, C4 1, B3 1,
    A3 1, D4+B3+G2 1, E4 1, F#4 1, D4 1, E4+C4 1, F#4 1, G4+B3 2, G4+A3+D3 2, F#4 2, G4+G2 2, D4
    2, E4 1, F#4 1, G4+G2 2, D4 2, A4 1, B4 1, C5+E4 2, C3 2, B4 1, A4 1, G4+E4+C4 1, F#4 1, G4
    1, A4 1, B4 1, C5 1, B4+D4 2, G2 1, A4 1, B4 1, C5 1, B4 1, A4 1, B4 1, G4 1, A4 1, B4 1,
    C5+E4 2, C3 2, B4+D4 2, A4+C4 2, B3 1, G4 1, F#4 1, E4 1, F#4+A3 2, D3 1, E4 1, F#4 1, G4 1,
    F#4 1, E4 1, F#4 1, G4 1, A4 1, B4 1, C5+E4+C3 1, B3 1, C4 1, B3 1, C4 1, D4 1, E4 1, F#4 1,
    G4 1, A4 1, B4 1, C5 1, B4+D4+G2 1, A4 1, G4 1, A4 1, B4+D4 1, G4 1, A4 1, G4 1, F#4+A3 1,
    E4 1, D4 1, C4 1, D4+B3+G2 1, A3 1, B3 1, G3 1, E4+C4 1, F#4 1, G4+D4+B3 2
"""

# Calata de strambotti. 144 quarter notes.
STRAMBOTTI = """
    A4+F4+C4+F3 3, A4 1, A4+F4+C4+F3 2, A4+F4+C4+F3 2, A4 2, Bb4 1, G4 1, A4+F4+C4+F3 1, G4 1,
    F4 1, E4 1, F4 1, G4 1, A4 1, Bb4 1, A4+F4+C4+F3 1, G4 1, A4 1, B4 1, C5+E4 2, C3 2, Bb4 1,
    A4 1, Bb4+C3 1, A4 1, G4 1, F4 1, E4 1, D4 1, G4+E4+C3 2, C4 1, D4 1, E4 1, F4 1, G4 1, F4
    1, G4 1, E4 1, F4 1, G4 1, A4+F4+C4+F3 1, G4 1, A4 1, Bb4 1, A4+F4+C4+F3 2, Bb4 2,
    A4+F4+C4+F3 2, Bb4 0.5, A4 0.5, G4 0.5, A4 0.5, Bb4+D4+Bb3+F3+D3+Bb2 2, Bb4 2, A4+F4+C4+F3
    2, G4+E4+C3 1, F4 1, E4 1, D4 1, C4 1, Bb3 1, C4+F3+C3+A2 2, D4+F3+Bb2 2, E4+C4+G3+C3 2,
    F4+A3+F3+D3 2, F4+C4+G3+C3 1, E4 1, F4 0.5, E4 0.5, D4 0.5, E4 0.5, F3 2, F4 2, C4 2, G3 2,
    F4+C4+F3 4, A4+F4+C4+F3 1, G4 1, A4 1, Bb4 1, A4+F4+C4+F3 1, Bb4 1, C5 1, Bb4 1, C5+F4+F3 1,
    Bb4 1, C5 0.5, Bb4 0.5, A4 0.5, G4 0.5, A4+F4+C4+F3 1, C4 1, D4 1, E4 1, F4 1, G4 1, A4 1,
    Bb4 1, F3 1, A4+F4+C4 1, Bb4 0.5, A4 0.5, G4 0.5, A4 0.5, Bb4+D4+Bb3+G3 1, A3 1, Bb3 1, C4
    1, D4 1, E4 1, F4 1, G4 1, F3 1, A4+C4 1, G4+E3 1, F4+D3 1, C3 2, G4+E4+C4+G3 2, G4+E4 2, D3
    2, G4+E4+C4+G3+C3 4
"""

# Calata ala spagnola. 108 quarter notes.
SPAGNOLA_1 = """
    C3 1, C4 1, G3 1, C3 1, G4 1, F4 1, Eb4+C3 1, D4 1, C4 1, D4+G2 1, C4 1, B3 1, C3 1, C4 1,
    G3 1, C3 1, G4 1, F4 1, Eb4+C3 1, D4 1, C4 1, D4+G2 1, C4 0.5, B3 0.5, A3 0.5, B3 0.5, C3 1,
    C4 1, G3 1, C3 1, C5 1, Bb4 1, C5+C3 1, Bb4 1, A4 1, G4+C3 1, F4 1, Eb4 1, D4+Bb2 1, Bb3 1,
    F3 1, D4+Bb2 1, Bb4 1, A4 1, G4+C3 1, F4 1, Eb4 1, D4+F3 1, Bb2 1, C4+A2 1, D4+B3+G2 1,
    D4+B3 1, G3 1, G2 1, D4+B3 1, G2 1, D4+Bb3+Bb2 1, D4+Bb3 1, F3 1, Bb2 0.5, G4+Bb3 0.5, F4
    0.5, Eb4 0.5, D4 0.5, C4 0.5, D4+Bb3+Bb2 1, D4+Bb3 1, F3 1, D4+Bb3+Bb2 1, G4 1, F4 1, Eb4+C3
    1, D4 1, C4 1, D4+G2 1, C4 0.5, B3 0.5, A3 0.5, B3 0.5, C3 1, C4 1, G3 1, C3 1, G4 1, F3 1,
    D4+Bb3+Bb2 1, D4+Bb3 1, F3 1, D4+Bb3+Bb2 1, F4+Bb3 1, F3 1, D4+Bb3+Bb2 1, D4+Bb3 1, F3 1,
    D4+Bb3+Bb2 1, Bb4 1, A4+F3 1, G4+C3 1, F4 1, Eb4 1, D4+F3 1, Bb2 1, C4+F3+A2 1, D4+B3+G2 1,
    D4+B3 1, G3 1, G2 1, D4+B3 1, G2 1, D4+F3+Bb2 1, E4 1, F4 1, D4+Bb3+Bb2 1, F4 1, Eb4 1
"""

# Calata ala spagnola. 144 quarter notes.
SPAGNOLA_2 = """
    Bb4+Eb4+Bb3+F#3 2, Bb4 2, G#4+F3 2, F#4+Eb3 2, C#3 2, F4 2, F#4+Eb3 2, Bb4+F#3 2, G#4+F3 2,
    F#4+Eb3 2, C#3 2, F4 2, Eb4+F#3 2, D4+A3+F3 2, Eb4+F#3 1, F3 1, Eb4+Bb3+F#3 2, F4+C4+F3 2,
    Eb4 1, C#4 1, C4 1, Bb3 1, G#3 1, G3 1, F3 2, F4+C4 2, A4+F4 2, Bb3 2, C5+F4+A3 2, Bb3 2,
    Bb4+F4+C#4 2, F3 1, A4 1, F#4 2, Eb3 2, F4 1, Eb4 1, F4 2, C#3 1, Eb4 1, D4 1, C4 1, Eb4+C4
    2, G#2 1, Bb3 1, C4 1, D4 1, Eb4+Bb3+Eb3 2, Eb4+Bb3+Bb2 2, D4 2, Eb3 2, G4+Eb4+Bb3+G3 2, G4
    2, D3 2, G4+Eb4+Bb3+G3+Eb3 4, Bb4+C#4 2, F#3 2, G#3 2, F#3 1, Bb4 1, F3 1, Eb3 1, D3 1, C3
    1, C#3 1, F4 1, Bb2 1, A2 1, Bb2 1, C3 1, D3 1, Eb3 1, F3 1, F#3 1, G#3 1, F#3 1, F#4 2, Eb3
    2, F4 2, C#3 2, F#3 1, F3 1, Eb4+Bb3+F#3 2, F4+C4+F3 2, F#3 1, Eb4+Bb3 1, F4+C4+G#3 2,
    F4+C#4+Bb3 2, F4+C4+G#3 2, F4+C4+F3 2, F4 2, Bb3 2
"""

# Calata ala spagnola. 54 quarter notes.
SPAGNOLA_3 = """
    Eb4+Bb2 0.5, Bb3 0.5, F3 0.5, Bb2 0.25, G4 0.25, F4 0.25, Eb4 0.25, D4 0.25, C4 0.25,
    Eb4+Bb2 0.5, Bb3 0.5, D4+Bb2 0.5, Bb4 0.5, A4+Bb2 0.5, G4 0.5, F4+Bb2 0.5, G4 0.5, F4 0.5,
    Eb4+C3 0.5, D4 0.5, C4 0.5, D4+G2 0.5, B3 0.5, D4+G2 0.25, A3 0.25, B3 0.25, C4 0.25, D4+G2
    0.5, B3 0.5, D4+Bb2 0.5, Bb4 0.5, A4+Bb2 0.5, G4 0.5, F4+Bb2 0.5, Eb4 0.5, D4+Bb2 0.5, Eb4
    0.5, F4 0.5, D4+Bb2 0.5, G4+C3 0.5, F4 0.5, Eb4+C3 0.5, D4 0.5, C4 0.5, D4+G2 0.5, C4 0.5,
    B3 0.5, C3 0.5, C4 0.5, G3 0.5, C3 0.25, G4 0.25, F4 0.25, Eb4 0.25, D4 0.25, C4 0.25,
    D4+F3+Bb2 0.5, Bb4 0.5, A4+F3 0.5, Bb2 0.25, G4+F3 0.25, F4 0.25, Eb4 0.25, D4 0.25, C4
    0.25, D4+F3+Bb2 0.5, Eb4 0.5, C4 0.5, D4+F3+Bb2 0.5, Bb4 0.5, A4+F3 0.5, G4+C3 0.5, F4 0.5,
    Eb4+C3 0.5, D4+F3 0.5, Bb2 0.5, C4+F3+A2 0.5, D4+B3+G2 0.5, Eb4 0.5, C4 0.5, D4+B3+G2 0.5,
    C4 0.5, D4+B3+G2 0.5, D4+F3+Bb2 0.5, E4 0.5, F4+F3+Bb2 0.5, G4 0.5, F4+F3+Bb2 0.5, E4 0.5,
    D4+F3+Bb2 0.5, E4 0.5, F4+F3+Bb2 0.5, D4 0.5, G4+Bb2 0.5, F4 0.5, Eb4+C3 0.5, D4 0.5, C4
    0.5, G2 0.25, D4 0.25, C4 0.25, B3 0.25, A3 0.25, B3 0.25, C3 0.5, C4 0.5, G3 0.5, C3 0.5,
    C4 0.5, C3 0.5, A3+F3 0.75, B3 0.25, C4+F3 0.5, G2 0.25, A3 0.25, B3 0.25, C4 0.25, D4+B3
    0.5, E4+C4+G3+C3 3
"""

# Calata ala spagnola. 48 quarter notes.
SPAGNOLA_4 = """
    B4+D4 0.5, G2 0.5, A4 0.5, B4+D4 0.5, G2 0.25, A4 0.25, B4 0.25, C5 0.25, B4+D4 0.5, G2
    0.25, C5 0.25, B4 0.25, A4 0.25, B4+D4+G2 0.25, A4 0.25, B4 0.25, G4 0.25, A4 0.25, B4 0.25,
    C5+E4 0.5, C3 0.25, B4 0.25, C5 0.25, B4 0.25, C5+E4 0.25, B4 0.25, A4 0.25, G4 0.25, F#4
    0.25, E4 0.25, F#4+A3 0.5, D3 0.25, E4 0.25, F#4 0.25, G4 0.25, F#4+A3 0.25, E4 0.25, D4
    0.25, C4 0.25, B3 0.25, A3 0.25, D4+B3+G3 0.25, F#3 0.25, G3 0.25, F#3 0.25, G3 0.25, F#3
    0.25, D4+B3+G3 0.5, D4+A3+F#3 0.5, D4+E3 0.5, F#4+A3+D3 0.25, E4 0.25, D4 0.25, E4 0.25, F#4
    0.25, D4 0.25, E4+C4+A2 0.25, D4 0.25, C4 0.25, D4 0.25, E4 0.25, C4 0.25, D4+B3+G2 0.25, E4
    0.25, F#4 0.25, D4 0.25, E4+C4 0.25, F#4 0.25, G4+D4+B3 0.5, G4+A3+D3 0.5, F#4 0.5, G4+G2
    0.5, D4 0.5, E4 0.25, F#4 0.25, G4+D4+G2 0.25, F#4 0.25, G4 0.25, A4 0.25, B4 0.25, C5 0.25,
    B4+D4 0.5, G2 0.5, C5 0.5, B4+D4 0.5, G2 0.5, C5 0.5, B4+D4 0.5, G2 0.5, A4 0.5, B4+D4 0.5,
    G2 0.5, C5 0.25, B4 0.25, C5+E4 0.5, C3 0.5, C5+E4 0.5, B4+D4 0.5, A4+C4 0.5, G4+B3 0.5,
    F#4+A3 0.5, D3 0.25, E4 0.25, F#4 0.25, G4 0.25, F#4+A3+D3 0.25, E4 0.25, F#4 0.25, G4 0.25,
    A4 0.25, B4 0.25, C5+E4 0.5, C3 0.5, B4 0.25, A4 0.25, G4+E4+C3 0.25, F#4 0.25, G4 0.25, A4
    0.25, B4 0.25, C5 0.25, B4+D4 0.5, G2 0.5, A4 0.25, G4 0.25, F#4+A3 0.25, E4 0.25, D4 0.25,
    C4 0.25, B3 0.25, A3 0.25, D4+B3 0.5, G2 0.25, D4 0.25, E4 0.25, F#4 0.25, G4+D4+B3 0.5,
    G4+A3+D3 0.5, F#4 0.5, G4+D4+B3+G3+D3+G2 3
"""

# Calata ala spagnola. 176 quarter notes.
SPAGNOLA_5 = """
    G#4+F3 2, C4 2, G4+Eb3 2, G#4+F3 2, G4 1, F4 1, Eb4 1, D4 1, Eb4+C3 2, C4 2, Eb4+C3 1, Bb3
    1, C4 1, D4 1, Eb4 1, F4 1, G4 1, G#4 1, G4+Eb3 2, Bb3 2, Bb4+G3 2, G#4+F3 2, G4 1, F4 1, E4
    1, D4 1, E4+C3 2, C4 2, E4+C3 1, D4 1, E4 1, F4 1, E4+C3 2, C4 2, G#4+F3 2, C4 2, G4+Eb3 2,
    G#4+F3 2, G4 1, F4 1, Eb4 1, D4 1, Eb4+C3 2, C4 2, F4+D3 2, G4+Eb3 1, F4 1, Eb4 1, D4 1, C4
    1, Bb3 1, C4+G#3 2, D4+Bb3 2, C4+G#3 2, F4+F3 2, C3 2, F4 1, E4 1, F3 2, F4 2, C4 2, G3 2,
    F4+C4+F3 4, C5+Eb4 2, G#3 2, Bb4+Eb4+G3 2, C5+Eb4+G#3 2, Bb4 1, G#4 1, G4 1, F4 1, G4+Eb3 2,
    Bb3 2, F4+D3 2, Bb3 2, G4+Eb3 2, Bb3 2, Bb4+F3 1, G#4 1, G4 1, F4 1, E4 1, D4 1, E4+C3 2,
    F4+D3 2, B3 2, E4+C3 2, C5 2, Bb4 1, G#4 1, G4 1, F4 1, G4+E4+C3 2, C4 2, G#4+F3 1, G4 1, F4
    1, G4 1, G#4 1, Bb4 1, C5+G#3 2, Bb4+G3 2, G#4+F3 2, G4+Eb3 1, G#4 1, Bb4 1, G#4 1, G4 1, F4
    1, Eb4 1, D4 1, Eb4+C3 1, D4 1, C4 1, B3 1, C4+A3+F3 2, D4+Bb3+F3+D3+Bb2 3, C3 1,
    F4+Bb3+F3+D3 2
"""

# Calata ala spagnola ditto terzetti. 144 quarter notes.
TERZETTI = """
    F3 1, F4 1, C4 1, F3 1, C5 1, Bb4 1, A4+F3 1, G4 1, F4 1, G4+C3 1, F4 1, E4 1, F3 1, F4 1,
    C4 1, F3 1, C5 1, Bb4 1, A4+F3 1, G4 1, F4 1, G4+C3 1, F4 1, E4 1, F3 1, F4 1, C4 1, F3 1,
    E4 1, F4 1, D4+Bb3+Bb2 1, A2 1, D4+Bb3+Bb2 1, E4+C4+G3+C3 1, F4 1, E4 1, F3 1, F4 1, C4 1,
    F3 1, E4 1, F4 1, D4+Bb2 1, E4 1, F4 1, G4+C3 0.5, D4 0.5, E4 0.5, F4 0.5, E4+C3 1, F3 1, F4
    1, C4 1, F4+F3 2, G4 1, A4+F3 2, Bb4 1, C5+F3 2, Bb4 1, A4+F3 2, G4 1, A4+F3 1, Bb4 2, A4+F3
    1, G4 1, F4 1, F3 1, D5 1, C5 1, D5+F3 1, C5 1, Bb4 1, A4+F3 1, Bb4 1, G4 1, A4+F3 1, C5 1,
    Bb4 1, A4+F3 1, G4 1, F4 1, G4+Eb3 1, A4 1, Bb4 1, G4+Eb3 1, Bb4 1, A4 1, Bb4+Eb3 1, A4 1,
    Bb4 1, G4 1, A4 1, Bb4 1, C5+F3 1, Bb4 1, A4 1, G4 1, F4 1, Eb4 1, D4+Bb3+Bb2 1, E4 1, F4 1,
    E4+C3 1, F4 1, E4 1, F3 1, F4 1, C4 1, F3 1, E4 1, F4 1, D4+Bb2 0.5, C4 0.5, D4 0.5, E4 0.5,
    F4 1, C3 0.5, D4 0.5, E4 0.5, F4 0.5, E4 1, F3 0.5, G4 0.5, A4 0.5, Bb4 0.5, C5 1, Bb4+F3 1,
    G4 1, Bb4 1, A4+F3 1, G4 1, F4 1, G4+C3 1, F4 0.5, E4 0.5, D4 0.5, E4 0.5, F3 1, F4 1, C4 1,
    F3 1, F4 0.5, E4 0.5, F4 0.5, G4 0.5, A4+F4+F3 1, A4+F4 1, C4 1, A4+F4+F3 1, A4+F4 1, C4 1
"""

# Caldibi castigliano. 192 quarter notes.
CASTIGLIANO = """
    Eb4+C4+C3 2, F4+Bb3+D3 2, G4+Bb3 2, Eb3 2, G4+Bb3+Eb3 2, F4+Bb3+D3 4, Eb4+C4+C3 2, G4+D4+B3
    2, G2 2, D4 1, C4 1, G4+D4+B3 2, G2 2, Eb4+C4+C3 2, G4+D4+B3 2, G2 2, Eb4+C4+C3 2, F4+Bb3+D3
    2, G4+Bb3+Eb3 4, G4+Eb4+Bb3 2, F4+Bb3+D3 4, Eb4+C4+C3 2, D4+B3+G3 1, Eb4 1, D4 1, C4 1, B3
    1, A3 1, D4+B3+G3 2, Eb4+C4+C3 2, F4+Bb3+D3 2, G4+Bb3 2, Eb3 2, A4+C4+F3 2, Bb4+D4+Bb3 2, G3
    2, F3 0.5, G4 0.5, A4 0.5, Bb4 0.5, A4 1, G4 1, F4 1, Eb4 1, D4 1, C4 1, Bb3 1, A3 1,
    G4+D4+Bb3 2, G2 2, D4 1, C4 1, G4+D4+B3 2, G2 2, C4 2, G4+D4+B3 2, G2 2, C3 0.5, D4 0.5, Eb4
    0.5, F4 0.5, Eb4 1, D4 1, C4 1, Bb3 1, A3 1, F3 1, A3 1, B3 1, C4 2, D4+B3+G2 2, Eb4+C4+C3
    2, F4+Bb3+D3 2, G4+D4+Bb3 2, Eb3 2, F4+Bb3+D3 1, Eb4 1, F4 1, Eb4 1, D4 1, C4 1, D4+B3+G3 1,
    C4 2, B3 1, C3 1, Eb4 1, C4 1, Eb4 1, D3 1, F4 1, Bb3 1, G4 1, Eb3 1, G4 1, C4 1, A4 1, Bb3
    1, Bb4 1, G3 1, Bb4 1, F3 0.5, G4 0.5, A4 0.5, Bb4 0.5, A4 1, G4 1, F4+F3 1, Eb4 1, G4+D4+B3
    2, G2 2, D4 1, C4 1, G4+D4+B3 2, G2 2, G4+Eb4+C4 2, G4+D4+B3 2, G2 2, C4 1, Eb4 1, C3 1, Eb4
    1, D3 1, F4 1, Bb3 1, G4 1, Eb3 1, G4 1, D3 1, F4 1, Bb3 1, Eb4 1, D4 1, C4 1, G4+D4+B3 2,
    G2 1, A3 1, B3 1, C4 1, G4+D4+B3 2, G2 2
"""

# Recercar. 72 quarter notes.
RECERCAR = """
    G4+D4+G2 1, A4 1, Bb4 1, C5 1, Bb4 1, A4 1, G4 1, F#4 1, G4+D4+G2 1, A4 1, Bb4 1, G4 1, A4
    1, G4 1, F4 1, Eb4 1, D4+Bb3+Bb2 1, C4 1, Bb3 1, C4 1, D4 1, Eb4 1, F4 1, G4 1, Eb4+C3 1, D4
    1, Eb4 1, F4 1, Eb4 1, D4 1, C4 1, Bb3 1, C4+A2 1, G2 1, A2 1, Bb2 1, C3 1, D3 1, Eb3 1, F3
    1, D4+Bb3+Bb2 1, A3 1, Bb3 1, C4 1, D4 1, Eb4 1, F4 1, G4 1, E4+C4+G3+C3 1, D4 1, E4 1, F4
    1, C3 1, E4+C4+G3 1, F4 0.5, E4 0.5, D4 0.5, E4 0.5, F4+C4+F3 1, E4 1, F4 1, G4 1, A4 1, B4
    1, C5 1, A4 1, B4+D4+G2 2, C5+E4+C3 2, C5+D4+G2 2, B4 2
"""

# Saltarello after the first Pavana alla venetiana. 96 quarter notes.
SALTARELLO_1 = """
    B4+D4+G2 1, B4+D4 1, B4+D4+G2 1, B4+D4+G2 1, B4+D4 1, A4 0.5, B4 0.5, C5+E4+C3 1, B4+D4+G2
    1, C5 0.25, B4 0.25, A4 0.25, G4 0.25, A4+F#4+D3 1, A4+F#4 1, A4+F#4+D3 1, B4+D4+G2 0.5, A4
    0.5, B4 0.5, C5 0.5, D5+G2 0.5, C5 0.5, B4+D4+G2 1, C5 0.5, B4+D4+G2 0.5, A4 0.5, G4 0.5,
    A4+F#4+D3 1, G4+E4 1, A4+F#4+D3 1, G4+D4+B3+G3+D3+G2 1, G4 1, G4+D4+B3+G3+D3+G2 1, B4+D4+G2
    1, B4+D4 1, A4 0.5, B4 0.5, C5+E4+C3 1, C5+E4 1, B4 0.5, A4 0.5, B4+D4+G2 1, A4 0.5, G4 0.5,
    F#4 0.5, E4 0.5, A4+F#4+D3 0.5, E4 0.5, F#4 0.5, D4 0.5, E4 0.5, F#4 0.5, G4+E3 0.5, F#4
    0.5, G4 0.5, A4 0.5, B4 0.5, C5 0.5, B4+D4+G2 1, A4 0.5, B4+D4+G2 0.5, A4 0.5, G4 0.5,
    F#4+A3+D3 1, G4 1, F#4+A3+D3 1, G4+D4+B3+G3+D3+G2 1, G4 1, G4+D4+B3+G3+D3+G2 1, B3+G3+D3+G2
    0.5, A3 0.5, B3 0.5, C4 0.5, D4+G2 1, E4+C4+G3+C3 0.5, F4 0.5, E4 0.5, D4 0.5, C4 0.5, B3
    0.5, C4+F3+C3+A2 1, B3+G3+D3+G2 1, A3 0.5, G3 0.5, A3+F#3+D3 1, G3 1, A3+F#3+D3 1,
    B3+G3+D3+G2 0.5, A3 0.5, B3 0.5, C4 0.5, D4 0.5, C4 0.5, B3+G3+D3+G2 1, C4 0.5, B3+G3+D3+G2
    0.5, A3 0.5, G3 0.5, A3+F#3+D3 1, G3+E3 1, A3+F#3+D3 1, G4+D4+B3+G3+D3+G2 1, G4 1, G4 0.5,
    F#4 0.5, E4+C3 0.5, F#4 0.5, G4 0.5, E4 0.5, F#4 0.5, G4 0.5, F#4+A3+D3 0.5, G4 0.5, A4 0.5,
    G4 0.5, F#4 0.5, E4 0.5, F#4+A3+D3 1, G4 1, F#4+A3+D3 1, G4+D4+B3+G3+D3+G2 1, G4+D4 1, A4
    0.5, B4 0.5, C5+E4+C3 0.5, B4 0.5, A4 0.5, B4 0.5, C5 0.5, A4 0.5, B4+D4+G2 0.5, A4 0.5, G4
    0.5, F#4 0.5, E4 0.5, D4 0.5, E4+C4+C3 1, F#4+A3+D3 1, G4 0.5, F#4 0.5, G4+D4+B3+G3+D3+G2 1,
    G4+D4 1, G4+G2 0.5, F#4 0.5
"""

# Saltarello after the third Pavana alla venetiana. 96 quarter notes.
SALTARELLO_3 = """
    A4+F#4+D3 1, A4+F#4 1, A4+F#4+D3 1, A4+F#4+D3 1, A4+F#4 1, G4 0.5, F#4 0.5, G4+E4+E3 1,
    F#4+A3+D3 1, E4 0.5, D4 0.5, E4+C#4+A2 1, E4+C#4 1, E4+C#4+A2 1, D4+A3+D3 0.5, C#4 0.5, D4
    0.5, E4 0.5, F#4 0.5, G4 0.5, A4+F#4+D3 1, G4 0.5, F#4+A3 0.5, E4 0.5, D4 0.5, C#4+A3+A2 1,
    D4+B3 1, E4+C#4+A2 1, D4+A3+D3 1, D4+A3 1, D4+A3+D3 1, A4+F#4+D3 1, A4+F#4 1, G4 0.5, A4
    0.5, B4+D4+G2 0.5, C5 0.5, B4 0.5, A4 0.5, G4 0.5, F#4 0.5, G4+E4+C3 1, F#4+A3+D3 1, E4 0.5,
    D4 0.5, E4+C#4+A2 0.5, B3 0.5, C#4 0.5, D4 0.5, E4+C#4+A2 0.5, F#4 0.5, G4+E4+E3 0.5, F#4
    0.5, E4 0.5, F#4 0.5, G4 0.5, E4 0.5, A4+F#4+D3 0.5, G4 0.5, F#4 0.5, E4 0.5, D4 0.5, C#4
    0.5, D4+A3+F3 1, D4+A3+A2 1, C#4 1, D4+A3+D3 1, D4+A3 1, F#4 0.5, G4 0.5, A4+F#4+D3 1,
    A4+F#4 1, B4 0.5, A4 0.5, G4 0.5, A4 0.5, B4+D4+G2 0.5, A4 0.5, B4 0.5, A4 0.5, G4 0.5, F#4
    0.5, G4+E4+C3 1, F#4+A3+D3 1, G4 0.25, F#4 0.25, E4 0.25, D4 0.25, E4+C#4+A2 0.5, D4 0.5, E4
    0.5, D4 0.5, E4+C#4+A2 0.5, F#4 0.5, G4+E4+E3 1, D4 0.5, E4+E3 0.5, F#4 0.5, E4 0.5,
    F#4+A3+D3 0.5, E4 0.5, D4 0.5, C#4 0.5, B3 0.5, A3 0.5, B3+G3+D3+G2 1, C#4+A3+E3+A2 1, D4 1,
    D4+D3 1, A3 1, D4 0.5, C#4 0.5, D4+D3 0.5, C#4 0.5, D4 0.5, E4 0.5, F#4 0.5, G4 0.5,
    A4+F#4+D3 0.5, G4 0.5, A4 0.5, G4 0.5, F#4 0.5, E4 0.5, F#4+A3+D3 1, E4 0.5, D4 0.5,
    E4+C#4+A2 1, D4+D3 1, A3 1, D4 0.5, C#4 0.5, D4+D3 0.5, C#4 0.5, D4 0.5, C#4 0.5, B3 0.5, A3
    0.5, G2 0.5, A3 0.5, B3 0.5, C#4 0.5, D4 0.5, E4 0.5, D4+F3 1, D4+E3 1, C#4 1, D4+D3 1, A3 1
"""

# Pavana alla venetiana 4. 196 quarter notes.
PAVANA_4 = """
    - 2, G4 2, E4+C3 1, F4 1, E4 1, D4 1, C4+C3 2, G4+C3 1, F4 1, E4+C3 1, D4 1, C4 1, B3 1,
    C4+C3 2, G4+C3 2, A4+F3 1, Bb4 1, A4 1, G4 1, F4+F3 1, E4 1, D4 1, C4 1, D4+B3+G3+D3+G2 3,
    G2 1, D4+B3 2, G4 2, E4+C3 1, F4 1, E4 1, D4 1, C4+C3 2, G4+C3 1, F4 1, E4+C3 1, D4 1, C4 1,
    B3 1, C4+C3 2, F4+F3+D3 2, E4+C3 2, D4 1, C4 1, G4+G2 1, C4 1, D4 1, B3 1, C4+G3+C3 3, C3 1,
    C4+G3 2, G4 2, E4+C3 2, F4 0.5, E4 0.5, D4 0.5, E4 0.5, C4+C3 2, G4+C3 1, F4 1, E4+C3 1, D4
    1, C4 1, B3 1, C4+C3 2, C5 1, B4 1, C5+F3 1, B4 1, A4 1, G4 1, F4+F3 1, E4 1, D4 1, C4 1,
    D4+B3+G3+D3+G2 3, G2 1, D4+B3 3, G2 1, D4+Bb3+F3+D3+Bb2 3, Bb2 1, D4+Bb3 2, Bb2 2,
    F4+Bb3+F3+D3+Bb2 2, D4 2, Bb2 2, G4 1, F4 1, E4+C3 1, D4 1, E4 1, C4 1, D4+G2 1, B3 1, C4
    0.5, B3 0.5, A3 0.5, B3 0.5, C4+G3+C3 3, C3 1, C4+G3 2, G4+C3 1, F4 1, E4+C3 1, D4 1, C4 1,
    B3 1, C4+C3 1, D4 1, E4 1, F4 1, G4+C3 1, F4 1, G4 0.5, F4 0.5, E4 0.5, D4 0.5, C4+G3+C3 2,
    D4 1, E4 1, F4+A3+F3+D3 2, C3 1, D3 1, C3 1, E4+C4+G3 1, D4+Bb2 1, C4+A2 1, D4+B3+G3+D3+G2
    3, G2 1, D4+B3 2, G2 2, D4+Bb3+Bb2 1, Eb4 1, F4 1, G4 1, G#4+Bb3+Bb2 1, G4 1, F4 1, E4 1,
    F4+Bb3+Bb2 2, D4 2, Bb3 2, G4+C3 1, F4 1, Eb4+C3 1, D4 1, Eb4 1, C4 1, D4+G2 1, B3 1, C4
    0.5, B3 0.5, A3 0.5, B3 0.5, C4+G3+C3 8
"""

# Pavana alla venetiana 5. 136 quarter notes.
PAVANA_5 = """
    F4+Bb3+F3+D3+Bb2 3, D4 1, Bb3 2, G4 2, F4+Bb3+F3+D3+Bb2 1, Eb4 1, D4 1, C4 1, Bb3 2, G4 2,
    F4+Bb3+F3+D3+Bb2 2, G4 1, F4 1, Eb4+C3 1, D4 1, C4 1, F4 1, D4+D3 2, Bb3 2, F3 2, D4 1, Eb4
    1, F4+Bb3+F3+D3+Bb2 2, F4 0.5, Eb4 0.5, D4 0.5, C4 0.5, D4 1, Bb3 1, G4 2, F4+Bb3+F3+D3+Bb2
    1, Eb4 1, D4 1, C4 1, Bb3 2, G4 2, F4+Bb3+F3+D3+Bb2 2, G4 1, Bb4 1, A4+F3 1, G4 1, F4 1, Eb4
    1, D4+D3 2, Bb3 2, F3 2, D4 1, Eb4 1, F4+Bb3+F3+D3+Bb2 1, G4 1, F4 1, G4 1, F4 1, Eb4 1, D4
    1, C4 1, Bb3+G3 1, C4 1, D4 1, C4 1, C4+F3 1, Bb3 1, A3 1, G3 1, F3 2, D4 2, D3 2, Bb3 2, C3
    2, Bb3 2, G3 2, A3 2, F4+Bb3+F3+D3+Bb2 3, D4 1, Bb3 2, D4 1, Eb4 1, F4+Bb3+F3+D3+Bb2 1, G4
    1, A4 1, Bb4 1, A4+F3 1, G4 1, F4 1, Eb4 1, D4+Bb3+F3+D3+Bb2 1, Eb4 1, F4 1, D4 1, Eb4+C3 1,
    D4 1, C4 1, Bb3 1, C4+A3+F3 2, Bb3+F3+D3+Bb2 2, C3 0.5, Bb3 0.5, A3 0.5, G3 0.5, A3+F3 2,
    F4+Bb3+F3+D3+Bb2 3, D4 1, Bb3 2, G4 1, A4 1
"""

# Pavana alla ferrarese 1. 136 quarter notes.
FERRARESE_1 = """
    - 2, A4+F4+F3 2, G4+E4+C3 2, C4 2, F4+A3+D3 2, G4+B3+G2 2, E4+C3 2, C4 2, D4+B3+G2 2,
    E4+C4+C3 2, F4+A3+D3 2, F4+A3 2, D4+B3+G2 1, C4 1, D4+B3+G2 2, E4+C4+C3 2, A3 2, G3 2,
    A4+F4+F3 2, G4+E4+C3 2, C4 2, F4+A3+D3 2, G4+B3+G2 2, E4+C3 2, C4 2, D4+B3+G2 2, E4+C4+C3 2,
    F4+A3+D3 2, F4+A3 2, D4+B3+G2 1, C4 1, G4+B3+G2 2, G4+E4+C3 2, C4 2, C3 2, E4+C4+C3 2,
    D4+B3+G2 2, G4 2, G4+D4+G2 1, F4 1, E4 1, D4 1, E4+C4+C3 2, A4 1, G4 1, F4+C3 1, E4 1, D4 1,
    C4 1, D4+B3+G2 2, C4 2, D4+B3+G2 1, A3 1, D4+B3+G2 2, E4+C4+C3 1, D4 1, E4 1, F4 1, E3 1,
    G4+E4 1, F4 1, E4 1, D4+B3+G2 2, G4 1, F4 1, G4+D4+G2 1, F4 1, E4 1, D4 1, E4+C4+C3 1, Bb4
    1, A4 1, G4 1, F4+C3 1, E4 1, D4 1, C4 1, D4+B3+G2 2, C4 2, D4+B3+G2 1, A3 1, D4+B3+G2 2,
    E4+C4+C3 2, C4 2, G3 2, C3 2, E4+C4+C3 3, F4 1
"""

# Saltarello after the second Pavana alla ferrarese. 144 quarter notes.
FERRARESE_2 = """
    - 2, A4 1, Bb4 1, C5+F3 2, Bb4 1, C5 1, A4+F3 1, G4 1, F4 1, G4 1, A4 1, Bb4 1, C5+F3 1, D5
    1, C5 1, Bb4 1, A4 1, G4 1, F4+F3 2, C4 2, F4+F3 2, D5 2, C5+F3 3, Bb4 1, A4+F3 1, G4 1, F4
    1, G4 1, A4 1, Bb4 1, C5+F3 1, Bb4 1, C5 1, Bb4 1, A4 1, G4 1, F4+F3 2, C4 2, E4 1, F4 1,
    G4+C3 2, C4 2, F4 1, G4 1, A4+F3 2, C4 2, G4+F3 1, F4 1, E4 1, D4 1, G4+F4+C3 2, E4 2, A4+F3
    2, F4 2, E4 1, F4 1, G4+C3 2, C4 2, F4 1, G4 1, A4+F3 2, F4 2, G4+F3 1, F4 1, E4 1, D4 1,
    G4+C3 2, E4 2, A4+F3 2, F4 2, Bb4+G3 2, G4+E3 2, C5+E4+A3 2, A4+F4+F3 2, D5+F4+Bb3 1, C5 1,
    Bb4 1, A4 1, G4 1, F4 1, G4+C3 2, C4 2, C5 2, A4+F3 2, F4 2, Bb4+G3 2, G4+E3 2, C5+E4+A3 2,
    A4+F4+F3 2, D5+F4+Bb3 1, C5 1, Bb4 1, A4 1, G4 1, F4 1, G4+C3 2, C4 2, C5 2, A4+F3 2, F4 2
"""

# Saltarello after the fourth Pavana alla ferrarese. 176 quarter notes.
FERRARESE_4 = """
    - 2, D4 1, E4 1, F4+C4+F2 2, E4 1, D4 1, C4+F3+F2 2, A3+F2 1, Bb3 1, C4 1, D4 1, Bb3+F2 1,
    A3 1, G3 1, A3 1, Bb3 1, G3 1, A3+F2 2, F3 2, A3+F2 2, F4 2, D4+Bb2 1, E4 1, F4 1, D4 1,
    E4+C3 1, D4 1, C4 1, D4 1, E4 1, C4 1, D4+Bb2 2, F3 1, D4 1, C4 1, Bb3 1, A3+F2 2, F3 2, D4
    1, C4 1, D4+F2 1, C4 1, Bb3 1, A3 1, G3 1, F3 1, E4+G3+C3 2, D4+F3+Bb2 2, E4+G3+C3 2,
    F4+F3+D3 2, F4+C4+G3+C3 2, E4+C4 2, F4+F2 2, C4 2, E4 1, D4 1, E4+F2 1, D4 1, C4 1, Bb3 1,
    A3 1, G3 1, A3+F3+F2 1, Bb3 1, A3 1, G3 1, F3 1, E3 1, F3+D3 2, F4+C4+G3+C3 2, E4+C4 2,
    F4+F2 2, C4 2, E4 1, F4 1, G4+E4+F2 1, F4 1, G4 1, E4 1, F4 1, G4 1, A4+F4+F3 1, G4 1, F4 1,
    D4 1, E4 1, F4 1, G4+E4+C3 2, F4+D4 2, G4+E4+C3 2, F4+F2 2, C4 2, E4 1, F4 1, G4+E4+C3 1, F4
    1, E4 1, D4 1, C4 1, Bb3 1, A3+F3+F2 1, C4 1, Bb3 1, A3 1, G3 1, F3 1, E3 1, D3 1, F4+G3+C3
    2, E4 2, A4+F2 2, F4 2, A4+F2 2, C5 2, Bb4+F2 3, A4 1, G4+E4+C3 2, C4 2, G4+E4+C3 2, Bb4 2,
    A4+F3 3, G4 1, F4+F2 2, C4 2, F4+F2 2, C5 2, Bb4+F2 3, A4 1
"""

# Saltarello for two lutes. 72 quarter notes.
DUET = """
    C4+G3+C3 1, C4 1, C4+G3+C3 1, C4+G3+C3 1, C4 1, C4+G3+C3 1, C4+G3+C3 1, C4 1, C4+G3+C3 1,
    C4+G3+C3 1, C4 1, C4+G3+C3 1, C4+G3+C3 1, C4 1, E4 0.5, F4 0.5, G4 0.5, A4 0.5, G4 0.5, F4
    0.5, E4 0.5, D4 0.5, E4+C4 1, C3 1, A4 0.5, Bb4 0.5, C5 0.5, Bb4 0.5, A4 0.5, G4 0.5, F4
    0.5, G4 0.5, E4+C4 1, C3 1, A4 0.5, Bb4 0.5, C5 1, D5 0.25, C5 0.25, B4 0.25, C5 0.25, A4
    0.5, C5 0.5, B4 0.5, C5 0.5, B4 0.5, A4 0.5, G4 0.5, B4 0.5, A4 0.5, C5 0.5, B4 0.5, A4 0.5,
    G4 0.5, F4 0.5, E4+C4 1, C3 1, E4+C4 1, C5 1, D5 0.25, C5 0.25, B4 0.25, C5 0.25, D5 0.25,
    C5 0.25, B4 0.25, A4 0.25, B4 0.25, A4 0.25, B4 0.25, C5 0.25, B4 0.5, A4 0.5, G4 0.5, B4
    0.5, A4 0.25, G4 0.25, A4 0.25, B4 0.25, A4 0.5, G4 0.5, F4 0.5, G4 0.5, E4 0.5, D4 0.5, C4
    0.5, D4 0.5, E4 0.5, F4 0.5, G4 0.5, A4 0.5, G4 0.5, F4 0.5, E4 0.5, D4 0.5, E4 0.25, D4
    0.25, E4 0.25, F4 0.25, E4 0.5, D4 0.5, C4 0.5, E4 0.5, D4 0.5, E4 0.5, D4 0.5, C4 0.5, D4
    0.5, B3 0.5, C4 0.5, B3 0.5, A3 0.5, B3 0.5, C4 0.5, A3 0.5, B3 0.25, A3 0.25, B3 0.25, C4
    0.25, B3 0.5, A3 0.5, G3 0.5, F3 0.5, E3 0.5, F3 0.5, G3 0.5, A3 0.5, B3 0.5, C4 0.5, D4+B3
    1, C4+A3 1, D4+B3 1
"""

# Poi che'l ciel contrario adverso. 128 quarter notes.
CIEL = """
    D5+Bb4+Bb3 2, D5+Bb4+Bb3 2, C5+A4+F3 1, D5 1, C5+F4+F3 1, Bb4 1, A4+F4+F3 1, G4+Eb4 1,
    Bb4+D4+Bb2 1, A4+C4 1, G4+Eb3 1, Bb3 1, F4+D3 1, Eb4+C3 1, D4+Bb3+Bb2 1, C4 1, Bb3 1, A3 1,
    Bb3 1, C4 1, D4 1, E4 1, F4+D4+Bb2 2, F4+Bb3 1, Eb4 1, D4+Bb3+Bb2 1, Eb4 1, F4+Bb3 2,
    Bb3+Bb2 2, Bb4+Bb3+G3 2, Bb4+C4+F3 1, A4 1, Bb4 0.5, A4 0.5, G4 0.5, A4 0.5, Bb4+Bb3+Bb2 1,
    A3 1, Bb3 1, C4 1, D4 1, E4 1, F4 1, G4 1, F4+D4+Bb2 2, F4+Bb3 1, Eb4 1, D4+Bb3+Bb2 1, Eb4
    1, F4+Bb3 2, Bb3+Bb2 2, Bb4+Bb3+G3 2, Bb4+C4+F3 1, A4 1, Bb4 0.5, A4 0.5, G4 0.5, A4 0.5,
    Bb4+Bb3+Bb2 1, F4 1, G4 1, A4 1, Bb4 1, C5 1, D5 1, Eb5 1, D5+Bb4+Bb3 2, Eb5+C5+G#3 2,
    D5+Bb4+Bb3 1, C5 1, Bb4 1, A4 1, Bb4+G4+Eb3 1, F4 1, G4 1, Eb4 1, F3 1, C5+A4 1, D5 0.5, C5
    0.5, Bb4 0.5, C5 0.5, D5+Bb3+Bb2 1, A3 1, Bb3 1, C4 1, D4 1, Eb4 1, F4 1, G4 1, D5+Bb4+Bb3
    2, D5+Bb4+Bb3 2, C5+A4+F3 1, D5 1, C5+F3 1, Bb4 1, A4+F4+F3 1, G4+Eb4 1, Bb4+D4+Bb2 1, A4+C4
    1, G4+Eb3 1, Bb3 1, F4+D3 1, Eb4+C3 1, D4+Bb3+Bb2 1, A3 1, Bb3 1, C4 1, D4 1, E4 1, F4 1, G4
    1, F4+D4+Bb2 2, F4+Bb3 1, Eb4 1, D4+Bb3+Bb2 1, Eb4 1, F4+Bb3 2
"""

# Poi che volse la mia stella. 160 quarter notes.
STELLA = """
    C5+C4+C3 2, Eb4 1, D4 1, C5+Eb4+C3 1, D4 1, C4 1, Bb3 1, A4+C4+F3 1, Bb3 1, C4 1, A3 1,
    G4+Bb3+G3 2, G4+C4+C3 2, G4+A3+D3 2, F#4 1, E4 1, F#4+A3+D3 1, G4 1, E4 1, F#4 1, G4+D4+G2
    1, F#3 1, G3 1, A3 1, Bb3 1, C4 1, D4 1, Eb4 1, D4 2, D4+Bb3+G3 2, D4+A3+F3 2, D4+Bb3+G3 2,
    A4+C4+F3 1, Bb3 1, C4 1, D4 1, C5+Eb4+C3 1, D3 1, Eb3 1, F3 1, Bb4+D4+G3 2, A4+F4+F3 2,
    G4+Bb3+Eb3 1, A3 1, Bb3 1, C4 1, D3 1, F#4+A3 1, C3 1, Bb2 1, F#4+A3+A2 2, F#4+A3+D3 2,
    Bb4+Bb3+G3 1, Eb4 1, D4 1, C4 1, Bb4+Bb3+G3 2, A4+C4+F3 2, G4+Eb4+Eb3 1, D3 1, C3 1, Bb2 1,
    Eb4+G3+C3 1, D3 1, Eb3 1, C3 1, F4+Bb3+D3 1, Eb4 1, D4 1, C4 1, D4+G3 1, B3 1, C4 0.5, B3
    0.5, A3 0.5, B3 0.5, C4 2, G#4+Eb4 1, G3 1, F3 1, G4 1, F4 2, C3 2, E4 1, D4 1, C5+E4+C3 4,
    A4+C4+F3 1, Bb3 1, C4 1, A3 1, G4+Bb3+G3 2, G4+C4+C3 2, G4+A3+D3 2, F#4 1, E4 1, F#4+A3+D3
    1, G4 1, E4 1, F#4 1, G4+D4+G2 1, F#3 1, G3 1, A3 1, Bb3 1, C4 1, D4 1, Eb4 1, D4 2,
    D4+Bb3+G3 2, D4+A3+F3 2, D4+Bb3+G3 2, A4+C4+F3 1, Bb3 1, C4 1, D4 1, C5+Eb4+C3 1, D3 1, Eb3
    1, F3 1, Bb4+D4+G3 2, A4+F4+F3 2, G4+Bb3+Eb3 1, A3 1, Bb3 1, C4 1, D3 1, F#4+A3 1, C3 1, Bb2
    1, F#4+A3+A2 2, F#4+A3+D3 2
"""

# Patientia ognun me dice. 160 quarter notes.
PATIENTIA = """
    A4+F4+C4+F3 4, G4+E4+C3 3, D4 1, G4+E4+C3 2, A4+F4+F3 2, C3 2, G4+E4 2, G#4+F4+F3 2, G4 1,
    F4 1, G4+E4+C3 1, D4 1, E4 1, F4 1, G4+E4+C3 2, G#4+F4+F3 2, G4+E4+C3 2, C4 1, D4 1, E4 1,
    F4 1, G4 1, A4 1, Bb4+G4 2, Eb3 2, G#4+F4+F3 1, G4 1, F4 1, Eb4 1, D4+Bb3+Bb2 1, A3 1, Bb3
    1, C4 1, D4 1, E4 1, F4 1, G4 1, E4+C3 2, C4 2, G3 2, D3 2, E4+C3 2, C4 2, G4+E4+C3 2,
    G#4+F4+F3 2, Bb4+G4 2, Eb3 2, G#4+F4+F3 1, G4 1, F4 1, Eb4 1, D4+Bb3+Bb2 1, A3 1, Bb3 1, C4
    1, D4 1, E4 1, F4 1, G4 1, E4+C3 2, C4 2, G3 2, D3 2, E4+C3 2, C4 2, F4+C#3 2, Bb2 2, C3 2,
    G4+Eb3 2, F4+C#3 2, Bb2 2, E4+C4+G3+C3 1, D4 1, E4 1, F4 1, C3 1, E4+C4+G3 1, F4 0.5, E4
    0.5, D4 0.5, E4 0.5, F3 2, F4 2, C4 2, G3 2, F4+C4+F3 1, G3 1, G#3 1, Bb3 1, C4 1, D4 1, Eb4
    1, F4 1, G4+E4+C3 1, D4 1, E4 1, F4 1, G4+E4+C3 2, G#4+F4+F3 2, C3 2, G4+E4 2, G#4+F4+F3 2,
    G4 1, F4 1, G4+E4+C3 2, F3 1, G#4+F4 1, G4+E4+C3 2, F4+C4+F3 2, G4+E4+C3 2, C4 1, D4 1
"""

# Laudate Dio. 128 quarter notes.
LAUDATE = """
    G4+E4+C3 1.5, F4 0.5, E4 1, D4 1, G4+E4+C3 1, B3 1, C4 1, D4 1, G4+E4+C3 1, B2 1, C3 1, D3
    1, G4+E4+C3 1, B3 0.5, C4 0.5, D4 0.5, E4 0.5, F4 0.5, G4 0.5, A4+F3 1, C4 1, D4 1, E4 1,
    A4+F4+F3 1, G4+E4 1, A4+F4 1, F4+D4 1, G4+E4+C3 1, A4+F4 1, Bb4+G4 1, A4+F4 1, G4+E4 1,
    F4+D4 1, E4+C4 1, D4+B3 1, E4+C4+C3 4, B4+G4+G2 1, D4 1, E4 1, F#4 1, B4+G4+G2 2, F#4 2,
    B4+G4+G3 2, C5 0.5, B4 0.5, A4 0.5, B4 0.5, C5+A4+F3 1, E4 1, F4 1, G4 1, C5+A4+F3 2, F4 2,
    B4+G4+G2 1, A4+F4 1, G4+E4 1, F4+D4 1, G4+E4+C3 2, C4 2, A4+F4+F3 2, D4 2, G4+E4+C3 1, F4+D4
    1, E4+C4 1, D4+B3 1, C3 1, E4+C4 1, D4+B3 1, C4+A3 1, D4+B3+G2 4, D4+B3+G2 1, C4 1, B3 1, A3
    1, D4+B3+G2 1, E4 1, F4 1, D4 1, E4+C4+C3 1, D4 1, E4 1, F#4 1, G4+B3+E3 2, F#4+A3+D3 2,
    G4+B3+E3 1, A3 1, B3 0.5, A3 0.5, B3 0.5, C#4 0.5, F#4+A3+D3 4, C5+A3+F3 1, E3 1, F3 2,
    B4+D4+G3 1, C4 1, D4 1, E4 1, A4+D4+F3 2, G4+C4+E3 2, F4+F3+D3 1, B3 1, C4 0.5, B3 0.5, A3
    0.5, B3 0.5, E4+C4+C3 4, F4+D4+Bb2 2, F4+D4+Bb2 2
"""

# Paseávase el rey moro. 164 quarter notes.
REY_MORO = """
    A4+C4+A3 2, C5 2, B4+D4+G3 1, C4 1, B3 1, C#4 1, D4 2, G4+E4+C4 2, A4+C4+A3 2, F4+F3 2,
    B4+D4+G3 2, G4 2, C5+E4+A3 2, C4 1, D4 1, E4 1, F#4 1, B4+G4+G3 2, A4+F#4+D3 2, D4 2, A4+D3
    2, C5+C4+A3 2, B4+D4+G3 1, C4 1, B3 1, C#4 1, D4 2, G4+E4+C4 2, A4+C4+A3 2, F4+F3 2,
    B4+D4+G3 2, G4 2, C5+E4+A3 2, C4 1, D4 1, E4 1, F#4 1, B4+G4+G3 2, A4+F#4+D3 2, D4 2, A4+D3
    2, C5 1, A4 1, B4+G3 1, C5 1, B4 1, A4 1, G4+G3 1, F4 1, E4+G3 1, D4 1, E4+C3 1, D4 1, C4 1,
    B3 1, E4+A3 1, G3 1, F3 1, E3 1, F4+D3 2, D4 2, F4 2, E4+C#4+A3 2, D4+B3 2, G3 2, D4 1, A3
    1, D4+B3 2, E4+C#4+A3+A2 2, D4+D3 2, E4+A2 2, E4+C#4 2, F4+D3 2, D4 2, G4+B3+E3 2, C4 2,
    A4+A3+F3 2, D4 2, A4+C4 2, A3+F3 2, G4+B3+E3 2, C4+C3 1, F4 1, E4 1, D4 1, F4+A3+D3 2, E3 1,
    E4 1, E4+B3+G3 2, C4+A3 2, D4+A3+F3 2, E4+B3+E3 1, F#4 1, G4 1, A4 1, B4+E3 1, A4 1,
    C5+E4+A3+A2 2, E3 1, B4 1, B4+D4+G#3 2, E4+C4+A3+A2 2, A4 2, G#4+E4+B3+E3 8
"""

# Conde Claros. 128 quarter notes.
CONDE_CLAROS = """
    F4+C4+F3 2, A3 2, F4+C4+F3 2, A3 2, F4+C4+F3 2, A3 2, F4+D4+Bb2 2, Bb3 2, D4+Bb3+Bb2 1, A3
    1, C4+G3+C3 2, F3 2, C4+G3+C3 1, E3 1, F3+F2 1, A3 0.5, Bb3 0.5, C4 0.5, D4 0.5, C4 0.5, Bb3
    0.5, A3+F2 0.5, G3 0.5, A3 0.5, Bb3 0.5, C4 0.5, D4 0.5, C4 0.5, Bb3 0.5, A3+F2 0.5, Bb3
    0.5, A3 0.5, G3 0.5, F3 0.5, Eb3 0.5, D3 0.5, C3 0.5, D4+Bb2 0.5, Eb4 0.5, D4 0.5, Eb4 0.5,
    D4 0.5, C4 0.5, Bb3 0.5, A3 0.5, Bb3+Bb2 1, A3 1, G3+C3 1, F3 1, E3 1, D3 1, G3+C3 1, E3 1,
    F3+F2 1, A3 0.5, Bb3 0.5, C4 1, Bb3 1, C4+F3+F2 1, A3 0.5, Bb3 0.5, C4 1, Bb3 1, C4+F3+F2 1,
    A3 0.5, Bb3 0.5, C4 1, A3 1, D4+F3+Bb2 1, D4 0.5, Eb4 0.5, F4 1, Eb4 1, D4+F3+Bb2 1, Eb4 1,
    C4+E3+C3 1, E3 0.5, F3 0.5, G3 1, F3 1, C4+G3+C3 1, E3 1, F3+F2 1, C4 1, A3 0.5, Bb3 0.5, C4
    1, A3+F2 1, C5 1, A4 0.5, B4 0.5, C5 1, A4+F2 1, F4 1, D4 0.5, E4 0.5, F4 1, D4+Bb2 1, Bb4
    1, G4 0.5, A4 0.5, Bb4 1, D4+Bb2 0.5, A4 0.5, G4 0.5, F4 0.5, E4+C4+C3 1, G3 1, A3 0.5, Bb3
    0.5, C4 1, C3 0.5, Bb3 0.5, A3 0.5, G3 0.5, A3+F2 1, F3 0.5, G3 0.5, A3 0.5, G3 0.5, A3 0.5,
    Bb3 0.5, C4+F2 0.5, D4 0.5, C4 0.5, D4 0.5, C4 0.5, Bb3 0.5, A3 0.5, G3 0.5, F3 1, D3 1, E3
    1, F3 1, F4+D3 1, D4+Bb2 1, E4+C3 1, F4+D3 1, G4+Eb3 1, F4+D3 1, G4+C3 1, F4 1, E4 1, D4 1,
    G4+F4+C3 1, E4 1, A4+F4+C4+F3 2, F2 2, A4+F4+C4+F3 2, F2 2
"""

# Guárdame las vacas. 192 quarter notes.
VACAS = """
    G4+Eb3 2, Eb4 2, C4 2, Bb3 2, G3 2, Eb3 2, D4+Bb2 2, F4 2, D4 2, Bb3 2, F3 2, Bb2 2, C3 2,
    Eb4+G3 2, D4+Bb2 2, Eb4+G3+C3 2, F4 1, Eb4 1, D4 1, C4 1, B3+G2 1, A3 1, B3 1, C4 1, D4 2,
    G3 2, D3 2, G2 2, G4+Eb3 2, Eb4 2, C4 2, Bb3 2, G3 2, Eb3 2, D4+Bb2 2, F4 2, D4 2, Bb3 2, F3
    2, Bb2 2, Eb4+G3+C3 1, F4 1, Eb4 1, D4 1, C4 1, B3 1, C4+C3 2, G3+G2 2, B3 2, C4+C3 12,
    G4+Eb3 2, Eb4 1, F4 1, G4 1, F4 1, G#4+Eb3 1, G4 1, F4 1, Eb4 1, D4 1, C4 1, D4+Bb2 1, A3 1,
    Bb3 1, C4 1, D4 1, C4 1, D4 1, E4 1, F4+Bb2 1, E4 1, F4 1, D4 1, Eb4+C3 1, D4 1, Eb4 1, F4
    1, G4 1, F4 1, G#4+C3 1, G4 1, F4 1, Eb4 1, D4 1, C4 1, B3+G2 1, A3 1, B3 1, C4 1, D4 2, G3
    2, D3 2, G2 2, G4+Eb3 2, Eb4 1, F4 1, G4 1, F4 1, G#4+Eb3 1, G4 1, F4 1, Eb4 1, D4 1, C4 1,
    D4+Bb2 1, A3 1, Bb3 1, C4 1, D4 1, C4 1, D4 1, E4 1, F4+Bb2 1, E4 1, F4 1, D4 1, Eb4+C3 1,
    D4 1, Eb4 1, F4 1, G4 1, A4 1, B4 1, C5 1, B4+G2 2, G4 2, C5+C3 12
"""

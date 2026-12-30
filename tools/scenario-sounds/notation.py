"""Reads music written in a small part of the LilyPond language.

Enough for the scores of `mozart.py`: notes relative to the last one, chords,
rests, ties, triplets, ornaments and repeats. Slurs and beams are left out.
"""

import re
from dataclasses import dataclass, replace
from fractions import Fraction

STEPS = {"c": 0, "d": 2, "e": 4, "f": 5, "g": 7, "a": 9, "b": 11}
NAMES = "cdefgab"
TOKEN = re.compile(
    r"\\[a-z]+|\d+/\d+|[{}<>~]|[a-grsRq](?:is|es|s)?[!',]*\d*\.*(?:\*\d+)?|\d+\.*|-[.!]"
)


@dataclass
class Event:
    """Start and length are in quarter notes, pitches in semitones: 69 is A4."""

    start: float
    length: float
    pitches: list[int]
    short: bool = False
    trill: bool = False


def frequency(pitch):
    return 440 * 2 ** ((pitch - 69) / 12)


class Reader:
    def __init__(self, text, first):
        self.tokens = TOKEN.findall(re.sub(r"%.*", "", text))
        name, marks = first[0], first[1:]
        self.step = NAMES.index(name) + 7 * (3 + marks.count("'") - marks.count(","))
        self.length = Fraction(1)
        self.last_chord = []
        self.now = Fraction(0)
        self.scale = Fraction(1)
        self.tied = False
        self.events = []

    def pitch(self, token):
        name = re.match(r"([a-g])(is|es|s)?([!',]*)", token)
        # The nearest one of this name, then up or down by octaves.
        step = NAMES.index(name[1])
        near = self.step + (step - self.step + 3) % 7 - 3
        near += 7 * (name[3].count("'") - name[3].count(","))
        self.step = near
        change = {"is": 1, "es": -1, "s": -1, None: 0}[name[2]]
        return 12 * (near // 7 + 1) + STEPS[NAMES[near % 7]] + change

    def duration(self, token):
        found = re.search(r"(\d+)(\.*)(?:\*(\d+))?$", token)
        if found:
            whole = Fraction(4, int(found[1]))
            self.length = whole * (2 - Fraction(1, 2 ** len(found[2])))
        return self.length * self.scale * int(found[3] or 1 if found else 1)

    def sound(self, pitches, length):
        last = self.events[-1] if self.events else None
        if self.tied and last and set(last.pitches) & set(pitches):
            last.length += float(length)
        else:
            self.events.append(Event(float(self.now), float(length), pitches))
        self.tied = False
        self.now += length

    def group(self):
        """The tokens up to the closing brace, which are taken out."""
        assert self.tokens.pop(0) == "{"
        depth, inside = 1, []
        while True:
            token = self.tokens.pop(0)
            depth += (token == "{") - (token == "}")
            if depth == 0:
                return inside
            inside.append(token)

    def ornament(self):
        """Short notes just before the beat, which take their time from the last."""
        inside = self.group() if self.tokens[0] == "{" else [self.tokens.pop(0)]
        kept = self.length
        pitches = [self.pitch(t) for t in inside if t[0] in NAMES]
        self.length = kept
        each = 0.11
        start = float(self.now) - each * len(pitches)
        for i, pitch in enumerate(pitches):
            self.events.append(Event(max(0, start + i * each), each, [pitch]))

    def read(self):
        while self.tokens:
            token = self.tokens.pop(0)
            if token == "\\tuplet":
                over, under = map(int, self.tokens.pop(0).split("/"))
                if self.tokens[0] != "{":
                    self.tokens.pop(0)
                inside, rest = self.group(), self.tokens
                self.scale = Fraction(under, over)
                self.tokens = inside
                self.read()
                self.scale, self.tokens = Fraction(1), rest
            elif token == "\\repeat":
                count = int(self.tokens.pop(0))
                inside, rest, step = self.group(), self.tokens, self.step
                for _ in range(count):
                    # The same notes each time, not an octave further.
                    self.tokens, self.step = list(inside), step
                    self.read()
                self.tokens = rest
            elif token == "\\grace":
                self.ornament()
            elif token == "\\trill":
                self.events[-1].trill = True
            elif token in ("-.", "-!"):
                self.events[-1].short = True
            elif token == "~":
                self.tied = True
            elif token == "<":
                pitches, first = [], None
                while self.tokens[0] != ">":
                    pitches.append(self.pitch(self.tokens.pop(0)))
                    first = self.step if first is None else first
                self.tokens.pop(0)
                self.step = first
                self.last_chord = pitches
                length = self.duration(
                    self.tokens.pop(0) if self.tokens and self.tokens[0][0].isdigit() else ""
                )
                self.sound(pitches, length)
            elif token[0] == "q":
                self.sound(self.last_chord, self.duration(token))
            elif token[0] in "rsR":
                self.now += self.duration(token)
            elif token[0] in NAMES:
                pitch = self.pitch(token)
                self.sound([pitch], self.duration(token))
            else:
                raise ValueError(f"Not understood: {token}")
        return self


def score(text, first="c'", up=0):
    """The events of a part and its length in quarter notes."""
    reader = Reader(text, first).read()
    events = [
        replace(e, pitches=[p + up for p in e.pitches])
        for e in sorted(reader.events, key=lambda e: e.start)
    ]
    return events, float(reader.now)

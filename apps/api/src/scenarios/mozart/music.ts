import type { Language } from '@game/core'
import type { MozartStop } from './stops.ts'

type Piece = Record<Language, string>

/** By Mozart, unless they say otherwise. Years only where they are known. */
const MINUET_K1F: Piece = {
  en: 'Minuet in C major, K. 1f',
  fr: 'Menuet en do majeur, K. 1f',
  es: 'Minueto en do mayor, K. 1f',
  ca: 'Minuet en do major, K. 1f',
  it: 'Minuetto in do maggiore, K. 1f',
}
const MINUET_K2: Piece = {
  en: 'Minuet in F major, K. 2 (1762)',
  fr: 'Menuet en fa majeur, K. 2 (1762)',
  es: 'Minueto en fa mayor, K. 2 (1762)',
  ca: 'Minuet en fa major, K. 2 (1762)',
  it: 'Minuetto in fa maggiore, K. 2 (1762)',
}
const ALLEGRO_K3: Piece = {
  en: 'Allegro in B flat major, K. 3 (1762)',
  fr: 'Allegro en si bémol majeur, K. 3 (1762)',
  es: 'Allegro en si bemol mayor, K. 3 (1762)',
  ca: 'Allegro en si bemoll major, K. 3 (1762)',
  it: 'Allegro in si bemolle maggiore, K. 3 (1762)',
}
const MINUET_K4: Piece = {
  en: 'Minuet in F major, K. 4 (1762)',
  fr: 'Menuet en fa majeur, K. 4 (1762)',
  es: 'Minueto en fa mayor, K. 4 (1762)',
  ca: 'Minuet en fa major, K. 4 (1762)',
  it: 'Minuetto in fa maggiore, K. 4 (1762)',
}
const MINUET_K5: Piece = {
  en: 'Minuet in F major, K. 5 (1762)',
  fr: 'Menuet en fa majeur, K. 5 (1762)',
  es: 'Minueto en fa mayor, K. 5 (1762)',
  ca: 'Minuet en fa major, K. 5 (1762)',
  it: 'Minuetto in fa maggiore, K. 5 (1762)',
}
const PIECE_K5A: Piece = {
  en: 'Keyboard piece in C major, K. 5a',
  fr: 'Pièce pour clavier en do majeur, K. 5a',
  es: 'Pieza para teclado en do mayor, K. 5a',
  ca: 'Peça per a teclat en do major, K. 5a',
  it: 'Pezzo per tastiera in do maggiore, K. 5a',
}

/** The slow movement of a symphony. */
const andante = (number: number, work: string): Piece => ({
  en: `Andante of Symphony No. ${number}, ${work}`,
  fr: `Andante de la Symphonie nº ${number}, ${work}`,
  es: `Andante de la Sinfonía n.º ${number}, ${work}`,
  ca: `Andante de la Simfonia núm. ${number}, ${work}`,
  it: `Andante della Sinfonia n. ${number}, ${work}`,
})

/** What plays where: see tools/scenario-sounds/mozart.py. */
export const music: Record<MozartStop | 'intro' | 'ending', Piece> = {
  intro: MINUET_K2,
  salzburg: ALLEGRO_K3,
  wasserburg: PIECE_K5A,
  nymphenburg: MINUET_K4,
  schwetzingen: MINUET_K1F,
  frankfurt: MINUET_K5,
  aachen: MINUET_K1F,
  brussels: PIECE_K5A,
  versailles: MINUET_K2,
  calais: MINUET_K1F,
  london: andante(1, 'K. 16 (1764)'),
  hague: andante(5, 'K. 22 (1765)'),
  haarlem: {
    en: 'Wilhelmus, Dutch song (16th century)',
    fr: 'Wilhelmus, chant néerlandais (XVIe siècle)',
    es: 'Wilhelmus, canción neerlandesa (siglo XVI)',
    ca: 'Wilhelmus, cançó neerlandesa (segle XVI)',
    it: 'Wilhelmus, canto olandese (XVI secolo)',
  },
  // Its outer movements, by an orchestra as bad as the one Leopold heard.
  dijon: {
    en: 'Symphony No. 1, K. 16 (1764), out of tune on purpose',
    fr: 'Symphonie nº 1, K. 16 (1764), fausse exprès',
    es: 'Sinfonía n.º 1, K. 16 (1764), desafinada a propósito',
    ca: 'Simfonia núm. 1, K. 16 (1764), desafinada expressament',
    it: 'Sinfonia n. 1, K. 16 (1764), stonata apposta',
  },
  geneva: PIECE_K5A,
  zurich: MINUET_K4,
  donaueschingen: andante(4, 'K. 19 (1765)'),
  home: ALLEGRO_K3,
  ending: MINUET_K2,
}

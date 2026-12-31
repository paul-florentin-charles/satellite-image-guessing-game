import type { Language } from '@game/core'
import type { PoloStop } from './stops.ts'

type Piece = Record<Language, string>

const persia: Piece = {
  en: 'Our own tune on instruments of Persia',
  fr: 'Une mélodie à nous, sur des instruments de Perse',
  es: 'Una melodía nuestra, con instrumentos de Persia',
  ca: 'Una melodia nostra, amb instruments de Pèrsia',
  it: 'Una nostra melodia, con strumenti della Persia',
}

const centralAsia: Piece = {
  en: 'Our own tune on instruments of Central Asia',
  fr: 'Une mélodie à nous, sur des instruments d’Asie centrale',
  es: 'Una melodía nuestra, con instrumentos de Asia Central',
  ca: 'Una melodia nostra, amb instruments de l’Àsia central',
  it: 'Una nostra melodia, con strumenti dell’Asia centrale',
}

const china: Piece = {
  en: 'Our own tune on instruments of China',
  fr: 'Une mélodie à nous, sur des instruments de Chine',
  es: 'Una melodía nuestra, con instrumentos de China',
  ca: 'Una melodia nostra, amb instruments de la Xina',
  it: 'Una nostra melodia, con strumenti della Cina',
}

const mongolia: Piece = {
  en: 'Our own tune on instruments of Mongolia',
  fr: 'Une mélodie à nous, sur des instruments de Mongolie',
  es: 'Una melodía nuestra, con instrumentos de Mongolia',
  ca: 'Una melodia nostra, amb instruments de Mongòlia',
  it: 'Una nostra melodia, con strumenti della Mongolia',
}

const southeastAsia: Piece = {
  en: 'Our own tune on instruments of Southeast Asia',
  fr: 'Une mélodie à nous, sur des instruments d’Asie du Sud-Est',
  es: 'Una melodía nuestra, con instrumentos del Sudeste Asiático',
  ca: 'Una melodia nostra, amb instruments del sud-est asiàtic',
  it: 'Una nostra melodia, con strumenti del Sud-est asiatico',
}

const india: Piece = {
  en: 'Our own tune on instruments of India',
  fr: 'Une mélodie à nous, sur des instruments d’Inde',
  es: 'Una melodía nuestra, con instrumentos de la India',
  ca: 'Una melodia nostra, amb instruments de l’Índia',
  it: 'Una nostra melodia, con strumenti dell’India',
}

const estampie: Piece = {
  en: 'Fifth royal estampie, France (about 1300)',
  fr: 'La Quinte Estampie royale, France (vers 1300)',
  es: 'Quinta estampida real, Francia (hacia 1300)',
  ca: 'Cinquena estampida reial, França (cap al 1300)',
  it: 'Quinta estampida reale, Francia (1300 circa)',
}

/** European dances of his time. No free score was found for Asia, so those tunes are ours. */
export const music: Record<PoloStop | 'intro' | 'ending', Piece> = {
  intro: {
    en: 'Saltarello, Italy (14th century)',
    fr: 'Saltarello, Italie (XIVe siècle)',
    es: 'Saltarello, Italia (siglo XIV)',
    ca: 'Saltarello, Itàlia (segle XIV)',
    it: 'Saltarello, Italia (XIV secolo)',
  },
  venice: estampie,
  acre: {
    en: '“Edi beo thu”, England (13th century)',
    fr: '« Edi beo thu », Angleterre (XIIIe siècle)',
    es: '«Edi beo thu», Inglaterra (siglo XIII)',
    ca: '«Edi beo thu», Anglaterra (segle XIII)',
    it: '«Edi beo thu», Inghilterra (XIII secolo)',
  },
  ayas: {
    en: 'Ductia, a dance of the 13th century',
    fr: 'Ductia, danse du XIIIe siècle',
    es: 'Ductia, danza del siglo XIII',
    ca: 'Ductia, dansa del segle XIII',
    it: 'Ductia, danza del XIII secolo',
  },
  tabriz: persia,
  hormuz: persia,
  balkh: persia,
  pamir: centralAsia,
  kashgar: centralAsia,
  lop: centralAsia,
  dunhuang: china,
  zhangye: china,
  shangdu: mongolia,
  khanbaliq: china,
  xian: china,
  chengdu: china,
  kunming: china,
  dali: china,
  yangzhou: china,
  hangzhou: china,
  quanzhou: china,
  champa: southeastAsia,
  sumatra: southeastAsia,
  ceylon: india,
  mylapore: india,
  kollam: india,
  trebizond: {
    en: 'Trotto, Italy (14th century)',
    fr: 'Trotto, Italie (XIVe siècle)',
    es: 'Trotto, Italia (siglo XIV)',
    ca: 'Trotto, Itàlia (segle XIV)',
    it: 'Trotto, Italia (XIV secolo)',
  },
  homecoming: {
    en: 'La Rotta, Italy (14th century)',
    fr: 'La Rotta, Italie (XIVe siècle)',
    es: 'La Rotta, Italia (siglo XIV)',
    ca: 'La Rotta, Itàlia (segle XIV)',
    it: 'La Rotta, Italia (XIV secolo)',
  },
  genoa: {
    en: 'Lamento di Tristano, Italy (14th century)',
    fr: 'Lamento di Tristano, Italie (XIVe siècle)',
    es: 'Lamento di Tristano, Italia (siglo XIV)',
    ca: 'Lamento di Tristano, Itàlia (segle XIV)',
    it: 'Lamento di Tristano, Italia (XIV secolo)',
  },
  ending: estampie,
}

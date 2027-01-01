import type { ScenarioData } from './scenario.ts'
import { english, sunshineTour, wikipedia } from './sources.ts'
import { ca } from './sunshine/ca.ts'
import { en } from './sunshine/en.ts'
import { es } from './sunshine/es.ts'
import { fr } from './sunshine/fr.ts'
import { it } from './sunshine/it.ts'
import { notes } from './sunshine/notes.ts'
import { type SunshineStop, stops } from './sunshine/stops.ts'

/**
 * A concert tour of 2026, for private use. About a living person: only the
 * shows and the music, nothing about private life. To hide it from the list,
 * add `hidden: true`.
 */
export const sunshine: ScenarioData<SunshineStop> = {
  id: 'sunshine',
  year: 2026,
  article: {
    en: 'The Eternal Sunshine Tour',
    fr: 'The Eternal Sunshine Tour',
    es: 'The Eternal Sunshine Tour',
    ca: 'The Eternal Sunshine Tour',
    it: 'The Eternal Sunshine Tour',
  },
  painting:
    'https://commons.wikimedia.org/wiki/File:Ariana_Grande_Eternal_Sunshine_Tour_on_Stage.jpg',
  // A photo of the tour, so the link leads to the article about that.
  view: [-127, 22, 5, 57],
  foundKm: 50,
  hasSounds: true,
  // From "the eternal sunshine tour live", unless they were not on it.
  songs: {
    intro: '6lSYrT2y2MFTVfPtc03N0s', // yes, and?
    oakland: '53NFqOToD5FABqiaAFHx8B', // eternal sunshine
    'los-angeles': '3czUpX7SABEx3rajRDItga', // thank u, next
    austin: '6kVQH63zwMH09BfOQk10eK', // the boy is mine
    sunrise: '6m8Ac9YOyq7ryoh7odqjb0', // supernatural
    atlanta: '1L3wloyQhcgkLYe1rrSkxU', // honeymoon avenue
    'new-york': '6VKWWgWRWCWOWUO999LfdI', // safety net
    boston: '0cE80ZFLMJpQczQ9o5nNd4', // imperfect for you
    montreal: '2Od0kIdHcKBSZFdrrireX1', // like i do, from "petal"
    chicago: '060LysflCUxQKLKGLe9zJW', // petal, from "petal"
    london: '5shGj5OOnpmg4tQlFjyzZY', // For Good, from the film
    ending: '115VLfMuK4eWtSbe7ybsPz', // we can't be friends
  },
  introSources: [
    sunshineTour,
    wikipedia({
      en: 'Eternal Sunshine (album)',
      fr: 'Eternal Sunshine',
      es: 'Eternal Sunshine',
      it: 'Eternal Sunshine',
    }),
    english(
      'variety',
      'https://variety.com/2026/music/news/ariana-grande-concert-review-eternal-sunshine-tour-oakland-1236768845/',
    ),
  ],
  endingSources: [
    sunshineTour,
    english(
      'roughdraft',
      'https://roughdraftatlanta.com/2026/07/10/ariana-grande-eternal-sunshine-tour/',
    ),
  ],
  notes,
  stops,
  texts: { en, fr, es, ca, it },
}

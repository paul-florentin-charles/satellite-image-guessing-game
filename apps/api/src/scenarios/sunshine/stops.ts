import type { StopData } from '../scenario.ts'
import { english, sunshineTour } from '../sources.ts'

/** The countries, by their place in the texts: each has its colour. */
const UNITED_STATES = 0
const CANADA = 1
const ENGLAND = 2

// How everybody travelled is not known. The lines only join the cities, with
// a gentle curve so that they stay apart.

export const stops = {
  oakland: {
    traveller: UNITED_STATES,
    lat: 37.8044,
    lon: -122.2712,
    widthKm: 14,
    radiusKm: 12,
    articles: {
      en: 'Oakland, California',
      fr: 'Oakland (Californie)',
      es: 'Oakland (California)',
      ca: 'Oakland',
      it: 'Oakland',
    },
    sources: [
      sunshineTour,
      english(
        'latimes',
        'https://www.latimes.com/entertainment-arts/music/story/2026-06-07/ariana-grande-eternal-sunshine-tour-oakland-review',
      ),
      english(
        'variety',
        'https://variety.com/2026/music/news/ariana-grande-concert-review-eternal-sunshine-tour-oakland-1236768845/',
      ),
    ],
    route: [],
  },
  'los-angeles': {
    traveller: UNITED_STATES,
    lat: 34.03,
    lon: -118.3,
    widthKm: 50,
    shapeOf: 'city-los-angeles-united-states',
    articles: {
      en: 'Los Angeles',
      fr: 'Los Angeles',
      es: 'Los Ángeles',
      ca: 'Los Angeles',
      it: 'Los Angeles',
    },
    sources: [
      sunshineTour,
      english(
        'guardian',
        'https://www.theguardian.com/music/2026/jun/14/ariana-grande-eternal-sunshine-tour-review-la',
      ),
      english(
        'deadline',
        'https://deadline.com/2026/06/ariana-grande-concert-review-eternal-sunshine-tour-1236956037/',
      ),
      english(
        'nme',
        'https://www.nme.com/news/music/watch-ariana-grande-joined-by-ty-dolla-ign-for-safety-net-in-brooklyn-3957668',
      ),
    ],
    route: [[-121, 35.9]],
  },
  austin: {
    traveller: UNITED_STATES,
    lat: 30.2672,
    lon: -97.7431,
    widthKm: 22,
    radiusKm: 15,
    articles: {
      en: 'Austin, Texas',
      fr: 'Austin (Texas)',
      es: 'Austin',
      ca: 'Austin',
      it: 'Austin',
    },
    sources: [
      sunshineTour,
      english(
        'statesman',
        'https://www.statesman.com/entertainment/article/ariana-grande-austin-setlist-review-moody-center-22319035.php',
      ),
    ],
    route: [
      [-112.5, 31.9],
      [-104.5, 30.3],
    ],
  },
  sunrise: {
    traveller: UNITED_STATES,
    lat: 26.158,
    lon: -80.3256,
    widthKm: 14,
    radiusKm: 12,
    articles: {
      en: 'Sunrise, Florida',
      fr: 'Sunrise (Floride)',
      es: 'Sunrise (Florida)',
      ca: 'Sunrise (Florida)',
      it: 'Sunrise (Florida)',
    },
    sources: [
      sunshineTour,
      english(
        'newtimes',
        'https://www.miaminewtimes.com/music/review-ariana-grande-plays-first-hometown-show-in-seven-years-40563195/',
      ),
    ],
    route: [
      [-91.5, 28.2],
      [-85.5, 26.6],
    ],
  },
  atlanta: {
    traveller: UNITED_STATES,
    lat: 33.7489,
    lon: -84.39,
    widthKm: 44,
    shapeOf: 'city-atlanta-united-states',
    articles: {
      en: 'Atlanta',
      fr: 'Atlanta',
      es: 'Atlanta',
      ca: 'Atlanta',
      it: 'Atlanta',
    },
    sources: [
      sunshineTour,
      english(
        'roughdraft',
        'https://roughdraftatlanta.com/2026/07/10/ariana-grande-eternal-sunshine-tour/',
      ),
    ],
    route: [[-81.6, 29.8]],
  },
  'new-york': {
    traveller: UNITED_STATES,
    lat: 40.6826,
    lon: -73.9754,
    widthKm: 16,
    shapeOf: 'city-new-york-united-states',
    articles: {
      en: 'New York City',
      fr: 'New York',
      es: 'Nueva York',
      ca: 'Nova York',
      it: 'New York',
    },
    sources: [
      sunshineTour,
      english(
        'nme',
        'https://www.nme.com/news/music/watch-ariana-grande-joined-by-ty-dolla-ign-for-safety-net-in-brooklyn-3957668',
      ),
      english(
        'billboard',
        'https://www.billboard.com/music/features/ariana-grande-eternal-sunshine-tour-new-york-thank-u-next-1236297982/',
      ),
    ],
    route: [[-79.5, 36.6]],
  },
  boston: {
    traveller: UNITED_STATES,
    lat: 42.358,
    lon: -71.06,
    widthKm: 20,
    shapeOf: 'city-boston-united-states',
    articles: {
      en: 'Boston',
      fr: 'Boston',
      es: 'Boston',
      ca: 'Boston',
      it: 'Boston',
    },
    sources: [
      sunshineTour,
      english(
        'boston',
        'https://www.boston.com/culture/concert-reviews/2026/07/24/review-setlist-ariana-grande-at-td-garden-july-23-2026/',
      ),
    ],
    route: [[-72.3, 41.25]],
  },
  montreal: {
    traveller: CANADA,
    lat: 45.51,
    lon: -73.57,
    widthKm: 24,
    shapeOf: 'city-montreal-canada',
    articles: {
      en: 'Montreal',
      fr: 'Montréal',
      es: 'Montreal',
      ca: 'Montreal',
      it: 'Montréal',
    },
    sources: [
      sunshineTour,
      english(
        'billboardCanada',
        'https://ca.billboard.com/music/concerts/ariana-grande-montreal-concert-recap',
      ),
    ],
    route: [[-71.7, 44.1]],
  },
  chicago: {
    traveller: UNITED_STATES,
    lat: 41.8819,
    lon: -87.6278,
    widthKm: 20,
    shapeOf: 'city-chicago-united-states',
    articles: {
      en: 'Chicago',
      fr: 'Chicago',
      es: 'Chicago',
      ca: 'Chicago',
      it: 'Chicago',
    },
    sources: [
      sunshineTour,
      english(
        'wbez',
        'https://www.wbez.org/music/2026/08/05/review-ariana-grande-united-center',
      ),
      english(
        'suntimes',
        'https://chicago.suntimes.com/music/2026/08/04/review-ariana-grande-united-center',
      ),
    ],
    route: [[-80.5, 44.6]],
  },
  london: {
    traveller: ENGLAND,
    lat: 51.503,
    lon: 0.0032,
    widthKm: 12,
    shapeOf: 'city-london-united-kingdom',
    articles: {
      en: 'London',
      fr: 'Londres',
      es: 'Londres',
      ca: 'Londres',
      it: 'Londra',
    },
    sources: [
      sunshineTour,
      english(
        'nme',
        'https://www.nme.com/reviews/live/ariana-grande-london-the-o2-residency-live-review-setlist-photos-3963091',
      ),
      english(
        'attitude',
        'https://www.attitude.co.uk/culture/ariana-grande-at-the-o2-review-eternal-sunshine-tour-531659/',
      ),
      english(
        'timeout',
        'https://www.timeout.com/london/news/ariana-grande-setlist-surprise-songs-guests-090226',
      ),
    ],
    route: [
      [-75, 48.2],
      [-56, 52.6],
      [-34, 54.6],
      [-14, 54],
    ],
  },
} satisfies Record<string, StopData>

export type SunshineStop = keyof typeof stops

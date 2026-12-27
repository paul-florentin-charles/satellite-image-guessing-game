import { places } from './location.ts'

export const islands = places('island', {
  easy: [
    ['Iceland', 64.9, -18.6, 560],
    ['Madagascar', -19.4, 46.7, 1650],
    ['Sicily, Italy', 37.55, 14.1, 320],
    ['Corsica, France', 42.15, 9.1, 220],
    ['Sardinia, Italy', 40.1, 9.05, 320],
    ['Crete, Greece', 35.23, 24.9, 290],
    ['Cuba', 21.7, -79.3, 1250],
    ['Sri Lanka', 7.75, 80.75, 480],
  ],
  medium: [
    ['Mallorca, Spain', 39.62, 2.98, 120],
    ['Cyprus', 35.05, 33.2, 260],
    ['Jamaica', 18.12, -77.3, 260],
    ['Oahu, Hawaii, United States', 21.46, -157.98, 80],
    ['Malta', 35.9, 14.44, 50],
    ['Bali, Indonesia', -8.38, 115.13, 170],
    ['Taiwan', 23.75, 121, 420],
    ['Tasmania, Australia', -42, 146.6, 420],
  ],
  hard: [
    ['Socotra, Yemen', 12.48, 53.9, 160],
    ['Easter Island, Chile', -27.12, -109.35, 32],
    ['Bora Bora, French Polynesia', -16.5, -151.74, 18],
    ['Mauritius', -20.28, 57.57, 85],
    ['New Caledonia, France', -21.3, 165.4, 480],
    ['Isle of Skye, United Kingdom', 57.3, -6.25, 90],
    ['Isabela, Galápagos, Ecuador', -0.55, -91.1, 180],
    ['Madeira, Portugal', 32.75, -17, 75],
  ],
})

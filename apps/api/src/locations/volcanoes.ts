import { places } from './location.ts'

export const volcanoes = places('volcano', {
  easy: [
    ['Mount Vesuvius, Italy', 40.821, 14.426, 40],
    ['Mount Etna, Italy', 37.751, 14.994, 60],
    ['Mount Fuji, Japan', 35.3606, 138.7274, 60],
    ['Kilimanjaro, Tanzania', -3.0674, 37.3556, 80],
    ['Mauna Loa, Hawaii, United States', 19.475, -155.608, 160],
    ['Mount Teide, Tenerife, Spain', 28.2723, -16.6425, 90],
    ['Santorini, Greece', 36.404, 25.396, 24],
  ],
  medium: [
    ['Krakatoa, Indonesia', -6.102, 105.423, 70],
    ['Mount St. Helens, United States', 46.1914, -122.1956, 30],
    ['Mount Rainier, United States', 46.8523, -121.7603, 40],
    ['Popocatépetl, Mexico', 19.0225, -98.6278, 60],
    ['Piton de la Fournaise, Réunion', -21.2425, 55.7089, 70],
    ['Stromboli, Italy', 38.789, 15.213, 14],
    ['Mount Taranaki, New Zealand', -39.2968, 174.0634, 50],
    ['Taal, Philippines', 14.01, 120.998, 50],
  ],
  hard: [
    ['Mount Pinatubo, Philippines', 15.13, 120.35, 40],
    ['Mount Tambora, Indonesia', -8.25, 118, 80],
    ['Cotopaxi, Ecuador', -0.6806, -78.4378, 40],
    ['Mount Nyiragongo, DR Congo', -1.52, 29.25, 60],
    ['Eyjafjallajökull, Iceland', 63.63, -19.6, 80],
    ['Erta Ale, Ethiopia', 13.6, 40.67, 50],
    ['Mount Ararat, Turkey', 39.7019, 44.2983, 50],
    ['Mount Pelée, Martinique', 14.8096, -61.1661, 60],
  ],
})

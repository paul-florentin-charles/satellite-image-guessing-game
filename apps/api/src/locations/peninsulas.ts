import { places } from './location.ts'

export const peninsulas = places('peninsula', {
  easy: [
    ['Italian Peninsula', 41.8, 13.8, 1200],
    ['Iberian Peninsula, Spain and Portugal', 40.2, -4, 1200],
    ['Florida, United States', 28, -81.6, 750],
    ['Baja California, Mexico', 27.5, -113.2, 1250],
    ['Korean Peninsula', 37.5, 127.5, 1000],
    ['Crimea', 45.3, 34.3, 350],
    ['Arabian Peninsula', 22.5, 47, 2600],
    ['Kamchatka, Russia', 56, 159.5, 1300],
  ],
  medium: [
    ['Jutland, Denmark', 56, 9.2, 420],
    ['Brittany, France', 48.2, -3.2, 300],
    ['Peloponnese, Greece', 37.5, 22.3, 270],
    ['Yucatán, Mexico', 20, -89.2, 560],
    ['Sinai, Egypt', 29.3, 33.8, 420],
    ['Cornwall, United Kingdom', 50.4, -4.8, 200],
    ['Cape Cod, United States', 41.7, -70.2, 120],
    ['Istria, Croatia and Slovenia', 45.2, 13.9, 130],
  ],
  hard: [
    ['Kola Peninsula, Russia', 67.3, 36.5, 520],
    ['Gaspé Peninsula, Canada', 48.7, -65.5, 300],
    ['Nicoya Peninsula, Costa Rica', 10, -85.4, 170],
    ['Cape York Peninsula, Australia', -13, 142.8, 800],
    ['Paraguaná Peninsula, Venezuela', 11.9, -70, 100],
    ['Musandam Peninsula, Oman', 26.1, 56.3, 120],
    ['Banks Peninsula, New Zealand', -43.75, 172.9, 90],
    ['Snæfellsnes, Iceland', 64.85, -23.2, 130],
  ],
})

import { places } from './location.ts'

export const mountains = places('mountain', {
  easy: [
    ['Himalayas, Nepal', 28.6, 84, 900],
    ['Alps', 46.4, 9.5, 800],
    ['Andes, Bolivia and Chile', -20, -67.5, 1200],
    ['Pyrenees, France and Spain', 42.65, 0.65, 500],
    ['Caucasus Mountains', 42.7, 44, 800],
    ['Southern Alps, New Zealand', -43.6, 170.2, 600],
    ['Atlas Mountains, Morocco', 31.8, -6, 800],
    ['Apennines, Italy', 42.5, 13.5, 700],
  ],
  medium: [
    ['Rocky Mountains, Canada', 51.5, -116.5, 300],
    ['Sierra Nevada, United States', 37.5, -118.9, 400],
    ['Karakoram, Pakistan and China', 35.8, 76, 250],
    ['Southern Carpathians, Romania', 45.55, 24.6, 350],
    ['Zagros Mountains, Iran', 31.5, 50.5, 500],
    ['Alaska Range, United States', 63.07, -151, 300],
    ['Dolomites, Italy', 46.41, 11.85, 80],
    ['Tian Shan, China and Kyrgyzstan', 42.1, 80, 500],
  ],
  hard: [
    ['Appalachian Mountains, United States', 40.7, -77.5, 250],
    ['Ural Mountains, Russia', 62, 59.5, 600],
    ['Altai Mountains, Central Asia', 49.8, 86.6, 300],
    ['Drakensberg, South Africa and Lesotho', -29.2, 29.4, 200],
    ['Tatra Mountains, Slovakia and Poland', 49.18, 20.1, 80],
    ['Rwenzori Mountains, Uganda and DR Congo', 0.386, 29.87, 100],
    ['Hindu Kush, Pakistan and Afghanistan', 36.25, 71.84, 300],
    ['Cordillera Blanca, Peru', -9.12, -77.6, 150],
  ],
})

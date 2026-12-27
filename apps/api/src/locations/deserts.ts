import { places } from './location.ts'

export const deserts = places('desert', {
  easy: [
    ['Sahara, Grand Erg Oriental, Algeria', 30.5, 7, 700],
    ['Richat Structure, Sahara, Mauritania', 21.124, -11.402, 80],
    ['Namib Desert, Namibia', -24.75, 15.3, 200],
    ['Atacama Desert, Chile', -23.8, -69, 450],
    ['Death Valley, United States', 36.45, -116.87, 150],
    ['Gobi Desert, Mongolia and China', 42.8, 104.5, 1000],
    ["Rub' al Khali, Arabian Peninsula", 20, 51, 900],
    ['Taklamakan Desert, China', 39, 83, 1100],
  ],
  medium: [
    ['Uluru, Australia', -25.3444, 131.0369, 10],
    ['White Sands, United States', 32.82, -106.27, 80],
    ['Wadi Rum, Jordan', 29.58, 35.42, 50],
    ['Salar de Uyuni, Bolivia', -20.2, -67.5, 220],
    ['Simpson Desert, Australia', -24.6, 137.4, 350],
    ['Thar Desert, India and Pakistan', 27, 71, 500],
    ['Kalahari Desert, Southern Africa', -25.5, 20.8, 400],
    ['Negev, Israel', 30.6, 34.8, 150],
  ],
  hard: [
    ['Karakum Desert, Turkmenistan', 39.5, 60, 600],
    ['Kyzylkum Desert, Uzbekistan and Kazakhstan', 42.5, 64, 500],
    ['Dasht-e Kavir, Iran', 34.6, 54.8, 300],
    ['Dasht-e Lut, Iran', 30.6, 59, 300],
    ['Tabernas Desert, Spain', 37.05, -2.4, 60],
    ['Great Sandy Desert, Australia', -20.5, 124.5, 400],
    ['Sechura Desert, Peru', -5.9, -80.5, 180],
    ['Ennedi Plateau, Sahara, Chad', 17.1, 22.5, 200],
  ],
})

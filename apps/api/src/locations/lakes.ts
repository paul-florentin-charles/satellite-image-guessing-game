import { places } from './location.ts'

export const lakes = places('lake', {
  easy: [
    ['Lake Superior, Canada and United States', 47.7, -87.5, 700],
    ['Lake Michigan, United States', 44, -87, 550],
    ['Lake Victoria, East Africa', -1, 33, 420],
    ['Caspian Sea', 41.8, 50.6, 1200],
    ['Lake Baikal, Russia', 53.5, 108, 700],
    ['Lake Geneva, Switzerland and France', 46.45, 6.55, 90],
    ['Dead Sea, Jordan and Israel', 31.5, 35.48, 90],
    ['Great Salt Lake, United States', 41.15, -112.5, 150],
  ],
  medium: [
    ['Lake Titicaca, Peru and Bolivia', -15.8, -69.4, 200],
    ['Lake Tanganyika, East Africa', -6.2, 29.6, 700],
    ['Lake Malawi, East Africa', -12, 34.5, 620],
    ['Lake Garda, Italy', 45.65, 10.68, 60],
    ['Lake Como, Italy', 46.01, 9.26, 55],
    ['Lake Constance, Germany, Austria and Switzerland', 47.63, 9.37, 70],
    ['Lake Tahoe, United States', 39.09, -120.04, 50],
    ['Loch Ness, United Kingdom', 57.3, -4.45, 50],
  ],
  hard: [
    ['Crater Lake, United States', 42.94, -122.1, 20],
    ['Lake Balkhash, Kazakhstan', 46.65, 76.3, 550],
    ['Issyk-Kul, Kyrgyzstan', 42.43, 77.25, 220],
    ['Lake Toba, Indonesia', 2.68, 98.9, 110],
    ['Lake Van, Turkey', 38.63, 42.9, 150],
    ['Lake Turkana, Kenya and Ethiopia', 3.6, 36.05, 300],
    ['Lake Nicaragua, Nicaragua', 11.55, -85.4, 200],
    ['Lake Ladoga, Russia', 60.85, 31.5, 250],
  ],
})

import { places } from './location.ts'

/** Only sites large enough to make out at 10 m per pixel. */
export const monuments = places('monument', {
  easy: [
    ['Pyramids of Giza, Egypt', 29.9773, 31.1325, 8],
    ['Eiffel Tower, France', 48.8584, 2.2945, 8],
    ['Colosseum, Italy', 41.8902, 12.4922, 8],
    ['Palace of Versailles, France', 48.8049, 2.1204, 8],
    ['Statue of Liberty, United States', 40.6892, -74.0445, 10],
    ['Golden Gate Bridge, United States', 37.8199, -122.4783, 10],
    ['The Pentagon, United States', 38.871, -77.0559, 8],
    ['Burj Khalifa, United Arab Emirates', 25.1972, 55.2744, 10],
  ],
  medium: [
    ["St Peter's Basilica, Vatican City", 41.9022, 12.4539, 8],
    ['Taj Mahal, India', 27.1751, 78.0421, 8],
    ['Angkor Wat, Cambodia', 13.4125, 103.867, 10],
    ['Forbidden City, China', 39.9163, 116.3972, 8],
    ['Acropolis of Athens, Greece', 37.9715, 23.7267, 8],
    ['Sagrada Família, Spain', 41.4036, 2.1744, 8],
    ['Great Mosque of Mecca, Saudi Arabia', 21.4225, 39.8262, 8],
    ['Hoover Dam, United States', 36.0161, -114.7377, 12],
  ],
  hard: [
    ['Stonehenge, United Kingdom', 51.1789, -1.8262, 8],
    ['Machu Picchu, Peru', -13.1631, -72.545, 8],
    ['Chichén Itzá, Mexico', 20.6843, -88.5678, 8],
    ['Teotihuacan, Mexico', 19.6925, -98.8438, 8],
    ['Petra, Jordan', 30.3285, 35.4444, 10],
    ['Persepolis, Iran', 29.9352, 52.8916, 8],
    ['Borobudur, Indonesia', -7.6079, 110.2038, 8],
    ['Three Gorges Dam, China', 30.8233, 111.003, 14],
  ],
})

import { places } from './location.ts'

/** River deltas and estuaries. */
export const deltas = places('delta', {
  easy: [
    ['Nile Delta, Egypt', 30.95, 31.2, 280],
    ['Mississippi Delta, United States', 29.15, -89.25, 100],
    ['Ganges Delta, Bangladesh and India', 22.3, 89.8, 380],
    ['Mouth of the Amazon, Brazil', -0.5, -50.2, 500],
    ['Río de la Plata, Argentina and Uruguay', -35, -57.2, 400],
    ['Thames Estuary, United Kingdom', 51.5, 0.75, 100],
    ['Po Delta, Italy', 44.95, 12.4, 60],
    ['Danube Delta, Romania and Ukraine', 45.1, 29.4, 110],
  ],
  medium: [
    ['Rhône Delta, France', 43.5, 4.6, 80],
    ['Gironde Estuary, France', 45.4, -0.85, 110],
    ['Ebro Delta, Spain', 40.71, 0.72, 36],
    ['Rhine and Meuse Delta, Netherlands', 51.8, 4.1, 120],
    ['Volga Delta, Russia', 46.1, 48.4, 220],
    ['Okavango Delta, Botswana', -19.3, 22.8, 220],
    ['Mekong Delta, Vietnam', 9.9, 106.2, 260],
    ['Niger Delta, Nigeria', 5, 6.2, 320],
  ],
  hard: [
    ['Lena Delta, Russia', 72.9, 126.5, 300],
    ['Yukon Delta, United States', 62.6, -164.3, 200],
    ['Irrawaddy Delta, Myanmar', 16.3, 95.2, 280],
    ['Orinoco Delta, Venezuela', 9, -61.3, 280],
    ['Yellow River Delta, China', 37.75, 119.1, 100],
    ['Indus Delta, Pakistan', 24, 67.8, 220],
    ['Betsiboka Delta, Madagascar', -15.95, 46.35, 90],
    ['Zambezi Delta, Mozambique', -18.6, 36.1, 150],
  ],
})

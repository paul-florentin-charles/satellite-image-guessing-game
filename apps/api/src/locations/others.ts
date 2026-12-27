import { places } from './location.ts'

/** Too few places for a menu button yet: these only appear in mixed games. */
export const others = [
  ...places('landmark', {
    medium: [["St Peter's Basilica, Vatican City", 41.9022, 12.4539, 8]],
  }),
  ...places('nature', {
    medium: [['Uluru, Australia', -25.3444, 131.0369, 10]],
  }),
]

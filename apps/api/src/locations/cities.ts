import { places } from './location.ts'

export const cities = places('city', {
  easy: [
    ['Paris, France', 48.8566, 2.3522, 12],
    ['London, United Kingdom', 51.5074, -0.1278, 12],
    ['New York, United States', 40.7685, -73.9822, 20],
    ['Venice, Italy', 45.4375, 12.3358, 12],
    ['San Francisco, United States', 37.79, -122.42, 24],
    ['Sydney, Australia', -33.8568, 151.2153, 16],
    ['Rio de Janeiro, Brazil', -22.94, -43.19, 24],
    ['Dubai, United Arab Emirates', 25.15, 55.2, 26],
  ],
  medium: [
    ['Rome, Italy', 41.8931, 12.4828, 10],
    ['Barcelona, Spain', 41.3874, 2.1686, 14],
    ['Amsterdam, Netherlands', 52.3728, 4.8936, 12],
    ['Istanbul, Turkey', 41.02, 28.98, 20],
    ['Cairo, Egypt', 30.0444, 31.2357, 24],
    ['Hong Kong, China', 22.293, 114.1694, 20],
    ['Singapore', 1.29, 103.85, 24],
    ['Washington, D.C., United States', 38.8895, -77.0353, 12],
    ['Chicago, United States', 41.8819, -87.6278, 20],
  ],
  hard: [
    ['Lyon, France', 45.7578, 4.832, 10],
    ['Budapest, Hungary', 47.498, 19.045, 14],
    ['Vancouver, Canada', 49.2827, -123.1207, 20],
    ['Cape Town, South Africa', -33.9249, 18.4241, 20],
    ['Buenos Aires, Argentina', -34.6037, -58.3816, 24],
    ['Stockholm, Sweden', 59.3251, 18.0711, 14],
    ['Lisbon, Portugal', 38.7139, -9.1394, 20],
    ['Saint Petersburg, Russia', 59.9398, 30.3146, 18],
  ],
})

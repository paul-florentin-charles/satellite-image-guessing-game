import { places } from './location.ts'

export const peaks = places('peak', {
  easy: [
    ['Mount Everest, Nepal and China', 27.9881, 86.925, 90],
    ['Matterhorn, Switzerland and Italy', 45.9763, 7.6586, 16],
    ['Mont Blanc, France and Italy', 45.8326, 6.8652, 24],
    ['Table Mountain, South Africa', -33.9628, 18.4098, 20],
    ['Denali, United States', 63.0692, -151.007, 50],
    ['Mount Olympus, Greece', 40.0853, 22.3586, 50],
  ],
  medium: [
    ['Half Dome, United States', 37.7459, -119.5332, 16],
    ['Aconcagua, Argentina', -32.6532, -70.0109, 30],
    ['Aoraki / Mount Cook, New Zealand', -43.595, 170.1418, 30],
    ['Mount Elbrus, Russia', 43.3499, 42.4453, 30],
    ['Eiger, Switzerland', 46.5776, 8.0053, 18],
    ['Toubkal, Morocco', 31.0597, -7.915, 40],
    ['Zugspitze, Germany and Austria', 47.4211, 10.9853, 24],
    ['Grossglockner, Austria', 47.0742, 12.6947, 24],
    ['Ben Nevis, United Kingdom', 56.7969, -5.0036, 24],
  ],
  hard: [
    ['K2, Pakistan and China', 35.8808, 76.5158, 90],
    ['Mount Kenya, Kenya', -0.1521, 37.3084, 50],
    ['Fitz Roy, Argentina and Chile', -49.2714, -73.0433, 40],
    ['Nanga Parbat, Pakistan', 35.2375, 74.5891, 40],
    ['Annapurna, Nepal', 28.5961, 83.8203, 40],
    ['Mount Kinabalu, Malaysia', 6.075, 116.5583, 40],
    ['Triglav, Slovenia', 46.3783, 13.8367, 24],
    ['Kebnekaise, Sweden', 67.9, 18.5167, 40],
    ['Mount Logan, Canada', 60.5672, -140.4055, 160],
  ],
})

import { places } from './location.ts'

export const forests = places('forest', {
  easy: [
    ['Amazon Rainforest near Manaus, Brazil', -3.1, -60, 150],
    ['Borneo Rainforest', 1, 114.5, 1300],
    ['Sundarbans, Bangladesh and India', 21.9, 89.2, 150],
    ['Tijuca Forest, Brazil', -22.95, -43.28, 30],
    ['Olympic National Forest, United States', 47.75, -123.7, 180],
    ['Tongass National Forest, Alaska, United States', 57.3, -134, 350],
  ],
  medium: [
    ['Congo Rainforest, DR Congo', 1, 20, 600],
    ['Black Forest, Germany', 48.2, 8.2, 200],
    ['Amazon Rainforest in Rondônia, Brazil', -10.5, -63, 250],
    ['Amazon Rainforest near Iquitos, Peru', -3.75, -73.25, 150],
    ['Ardennes, Belgium, Luxembourg and France', 50, 5.5, 200],
    ['Landes Forest, France', 44.2, -0.9, 200],
    ['Fontainebleau Forest, France', 48.41, 2.68, 40],
    ['New Forest, United Kingdom', 50.86, -1.6, 60],
    ['Daintree Rainforest, Australia', -16.2, 145.35, 90],
    ['Yakushima, Japan', 30.35, 130.53, 50],
  ],
  hard: [
    ['Bavarian Forest, Germany', 48.95, 13.4, 120],
    ['Białowieża Forest, Poland and Belarus', 52.75, 23.9, 90],
    ['Monteverde Cloud Forest, Costa Rica', 10.3, -84.8, 60],
    ['Iguaçu, Atlantic Forest, Brazil and Argentina', -25.6, -54.3, 90],
    ['Kakamega Forest, Kenya', 0.28, 34.87, 50],
    ['Bwindi Impenetrable Forest, Uganda', -1.05, 29.67, 60],
    ['Valdivian Rainforest, Chile', -39.9, -72, 150],
    ['Taï Forest, Ivory Coast', 5.75, -7.1, 150],
  ],
})

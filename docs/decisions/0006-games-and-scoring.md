# 6. Five-round games, scored on accuracy and time

2026-12-27, accepted

**Decision:** a game is `ROUNDS_PER_GAME` (5) different places, optionally limited to a category and a difficulty. By default a round lasts `ROUND_SECONDS` (60) and gives up to 5,000 points:

- accuracy: `4000 × e^(-distance / 1500 km)`
- time bonus: up to 1,000, full for the first 10 seconds, then falling to 0 at 60 seconds, multiplied by the same accuracy factor

That is "classic" scoring. The player can choose another, with the same maximum of 25,000 per game:

- **Precision:** the same, with 250 km instead of 1500 km.
- **Combo:** classic points multiplied by 0.6, 0.8, 1, 1.2 or 1.4, by the number of guesses within 1,000 km just before, without a break. A perfect game averages 1.

Best scores are kept per scoring. Averages in the statistics are calculated again in classic points, so that all games compare.

When time runs out, the pin on the map is sent; with no pin the round scores 0. The server refuses guesses more than 5 seconds late.

Games can also be played with no timer: then accuracy alone gives up to 5,000 points.

Distances use the WGS84 ellipsoid (`geographiclib-geodesic`). Difficulty decides which places can come up; it does not change the scoring.

New places come first. The server finds the places a player has already been shown in their saved rounds and picks others, then goes back to those seen longest ago.

**Why:** scaling the time bonus by accuracy stops fast random guesses from paying off. A spherical Earth can be off by about 0.5%, which would show in the displayed distance.

**Consequence:** the server times each round from when the browser reports the image is visible, so loading does not count. The next image is preloaded, so a determined cheater could study it before the clock starts. Fix that before scores become competitive.

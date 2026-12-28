# 6. Five-round games, scored on accuracy and time

2026-12-27, accepted; one scoring instead of three since 2026-12-28

**Decision:** a game is `ROUNDS_PER_GAME` (5) different places, of one difficulty (decision 8), optionally limited to a category. By default a round lasts `ROUND_SECONDS` (60) and its points have two parts:

- accuracy: 80%. Half is `e^(-distance / 1500 km)`, for being roughly right, and half `e^(-distance / 250 km)`, for being close
- time bonus: 20%, full for the first 10 seconds, then falling to 0 at 60 seconds, multiplied by the same accuracy factor. Harder rounds end earlier (decision 8), but on the same curve: the same guess gives the same points at all levels, and saved scores still compare

The points of a round are multiplied by 1, 1.1, 1.2, 1.3 or 1.4, by the number of good guesses just before, without a break. A good guess is a click on the place itself when looking for a name, and otherwise one within 5 km of the centre of the image, or 10% of its width if that is more. A perfect game gives 1,000 points, so the five rounds are worth up to 167, 183, 200, 217 and 233. On the first day, only the 5 km counted (`mixed-3`, now called `mixed-near`), which is hardly possible on a sea 4,000 km wide. Before that, guesses within 1,000 km were good enough (`mixed-2`, now called `mixed-wide`), and before that it also went from 0.6 to 1.4 (`mixed-1`, now `mixed-low`), which felt like a penalty at the start. Those games keep their points and are listed apart; the leaderboards only count the new scoring.

This mixes three scorings that players could choose between for a day: classic (only the first half of the accuracy), precision (only the second half) and combo (classic with the multiplier). One scoring keeps the menu short and all scores comparable. Games saved with the old ones keep their points, but do not count for the best score. Averages in the statistics are calculated again in the current scoring, without the multiplier, so that all games compare.

**A thousand points.** Until 2026-12-28, a round gave up to 5,000 and a perfect game 30,000, which told players little. As all points only changed in proportion, the scoring kept its version, and a migration converted the saved games: divided by 30, or by 25 for the scorings whose perfect game gave 25,000. So all scores and leaderboards share one scale.

When time runs out, the pin on the map is sent; with no pin the round scores 0. The server refuses guesses more than 5 seconds late.

Easy games have no timer: accuracy alone gives all the points. Until 2026-12-28, the timer was a choice for every game.

Distances use the WGS84 ellipsoid (`geographiclib-geodesic`). Difficulty decides which places can come up; it does not change the scoring.

New places come first. The server finds the places a player has already been shown in their saved rounds and picks others, then goes back to those seen longest ago.

**Why:** scaling the time bonus by accuracy stops fast random guesses from paying off. A spherical Earth can be off by about 0.5%, which would show in the displayed distance.

**Consequence:** the server times each round from when the browser reports the image is visible, so loading does not count. The next image is loaded during the current round, but encrypted, with its size rounded up to 512 KB. The key comes with the reply that starts the clock, so the image can neither be studied earlier nor delay the round. Browsers only decrypt on HTTPS and localhost.

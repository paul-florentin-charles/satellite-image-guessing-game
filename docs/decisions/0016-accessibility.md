# 16. Accessibility

2026-12-29, accepted

**Decision:** the site aims for WCAG 2.2, levels A and AA. That is what the European standard EN 301 549 asks for since its version 4.1.1 of September 2026, and a paid version of this game would come under the European Accessibility Act, unless the company is a very small one.

**How:**

- **Keyboard:** the arrow keys move the map below a cross, + and − zoom, and the space bar puts the pin on the cross. Enter presses the main button of each screen (`useMainButton.ts`). A mouse click works as before.
- **Screens:** each is a `Screen`, which names the tab and takes the focus, because no new page is loaded.
- **Screen readers:** they hear where the cross is, the result, and once that 10 seconds are left. The names of countries are not told, as they would give answers away.
- **Time limits:** a button in the menu turns them off for all levels, and is remembered. Such a challenge is played and saved like any other, but does not count for the leaderboards, where all must have had the same time.
- **Seeing:** text has a contrast of at least 4.5, and more when the system asks for it. The page works at 400% zoom, which is like a screen 320 pixels wide. Animations stop when the system asks for less motion.

**Checks:** a test runs axe on the main screens. It cannot see colours, sizes or the map, so look at those in a browser, and play a round with the keyboard only, after changing them.

**Known limits:** guessing from images needs eyesight, and the images say no more than that on purpose. The game from names can be played by ear with the coordinates of the cross, but not comfortably. Nobody who depends on a screen reader has tried it yet.

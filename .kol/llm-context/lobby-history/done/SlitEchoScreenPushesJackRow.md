# SlitEchoScreenPushesJackRow — `ModuleSlitEcho`'s screen may shrink, so its jack row stays inside the panel

**Staged:** 2026-12-26, from a kol-monitor session (plan 20, module faces from kol-hardware)
**Change:** one style value in one file

---

## The problem, in one case

In a 3U row the Slit-Echo panel's bottom row of jacks hangs under the rack rail and is cut off.

`packages/hardware/src/modules/ModuleSlitEcho.jsx` (kol-hardware 0.15.0) draws the screen as `<canvas width={320} height={180} style={{ flex: 1, width: '100%', ... }} />` in a column with two rows under it. The consumer's draw loop sets the canvas's `width` and `height` attributes to its drawn size (kol-monitor `src/hooks/useCanvasLoop.js:85`). A flex item's automatic minimum height is its own content height, so once the attributes hold the drawn size the canvas cannot shrink below it, and the rows under it are pushed out.

Measured in kol-monitor on a fresh load, 1800 px wide, one Slit-Echo in a 3U row: panel body 366 px, its content 372 px; canvas 283.5 px with attributes 376x283; rows 36 and 44 px. The overflow grows with the rack's zoom. The user's pictures show the whole jack row under the rail.

The same happened with kol-monitor's own panel before it took the face, so this is not from the move.

## The fix

`minHeight: 0` on the canvas in `ModuleSlitEcho.jsx`. The other faces with a `flex: 1` canvas in a column were not opened.

## Rejected alternative

kol-monitor clips or restyles the face from outside. A local patch on a package face is what plan 20 took out.

## Definition of done

- [x] the jack row of `ModuleSlitEcho` sits inside a 3U panel at any rack zoom
- [x] the version is returned to kol-monitor, which bumps kol-hardware

## ✅ RESOLUTION — 2026-12-26

**kol-hardware 0.16.0**, on npm.

`ModuleSlitEcho`'s canvas has `minHeight: 0`, so the screen shrinks with its panel and the jack row stays inside.

The published tarball was unpacked once and matches the source.

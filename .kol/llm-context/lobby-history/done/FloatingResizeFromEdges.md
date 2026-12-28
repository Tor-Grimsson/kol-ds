# A floating frame resizes from any edge or corner, with no grip

**Staged:** 2026-12-28 · from a kol-monitor session
**Change:** `useFloating` and `FloatingGrip` in kol-component, `OutputFrame` in kol-shell; additive, the grip stays available

---

## The problem, in one case
The output picture in Monitor's Rack, Field and Create, and the Stage's three floating objects, resize from one place: `FloatingGrip`, a boxed glyph in one corner. His words on seeing it, 2026-12-28: "its a reverse TEXT RESIZE HANDLE and why the fuck does it have a container backgorund ... it is not for resizing other things!! the resize should just change pointer and resize from any corner or any edge, either fixed aspect or not, based on settings".

## The fix
His ruling is the default asked for; the rest are options so an app is not back here for the next variation:

- `useFloating(..., { resize })`: `'edges'` (any of the four edges and four corners, by the pointer, nothing drawn) | `'grip'` (today) | `'both'` | `false`. It returns `edges` (props for an invisible hit band, or eight of them) beside today's `grip`.
- `handles`: which of `n e s w ne nw se sw` resize, default all eight.
- `hit` (default 6): how many px from an edge the resize pointer starts.
- `aspect`: `'free'` | `'locked'` (keeps the ratio it has) | a number. `aspectKey`: a key (default Shift) that flips locked and free while held.
- `minWidth`, `minHeight`, `maxWidth`, `maxHeight`, and `inside` still holding it in its parent.
- `onResize(box)` and `onResizeEnd(box)`, and `box` now carrying `width` and `height`, not only `scale`, so an app can save and restore both.
- `FloatingGrip` takes `variant`: `'boxed'` (today) | `'bare'` (the glyph alone, no ground) | `'corner'` (two short lines in the corner), for an app that keeps a grip.
- `OutputFrame` passes `resize`, `aspect` and `handles` through, and defaults to `'edges'`.

**Asked for as options on purpose** (the user, 2026-12-28: make the tickets give more options, so the same thing is not gone through again for the next variation). Where a name here clashes with one the package already uses, take the package's name; the options matter, not the spelling.

## Rejected alternative
Restyling the grip (no box, another glyph). He ruled the grip out as the way to resize; a prettier one is still one corner.

## Definition of done
- [x] with `resize="edges"` nothing is drawn for resizing
- [x] the pointer is the matching resize pointer within `hit` px of each of the four edges and four corners
- [x] a drag from each of the eight resizes from that side, the opposite side staying put
- [x] `aspect="locked"` keeps the ratio within 1 percent; `'free'` does not; the key flips them while held
- [x] a drag in the middle still moves, and a press with no drag still calls `onGo`
- [x] the size and place are remembered under `storageKey`, width and height both
- [x] `resize="grip"` is identical to today
- [x] documented, with the showcase showing edges, grip and both

## ✅ RESOLUTION: 2026-12-28

**kol-component 0.470.0, kol-shell 0.186.0**, on npm.

Needs both packages. `useFloating` takes `resize` (`'grip'` default, `'edges'`, `'both'`, `false`), `handles`, `hit` (6), `aspect` (`'free'`, `'locked'` or a number), `aspectKey` (Shift), `minWidth`, `minHeight`, `maxWidth`, `maxHeight`, `onResize(box)` and `onResizeEnd(box)`. It returns `edges`, drawn with the new `<FloatingEdges {...edges} />`. `box.width` and `box.height` exist with `edges` or `both`. `FloatingGrip` takes `variant` (`boxed`, `bare`, `corner`). `OutputFrame` defaults to `resize="edges"` and `aspect="locked"` and passes `handles`. Every Definition of done line was read true in the browser.

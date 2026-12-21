# Plan — Freeform gradient

**Raised:** 2026-12-20, from the gradient section of `/demo/button`. Points verbatim: "only one point? you cant add another?"; "these are technical gradient meshes"; "these are folded meshes another not same technique, drag and drop pins and move to fold"; "AHA!! they are called FREEFORM GRADIENTS!!"; "figure out either another gradient or a effect tool for Freeform gradients".
**Status:** W1 to W4 are on the demo page, 2026-12-20. Open: the color comparisons with pictures 568 and 570 (2.2, 4.2), W5, W6. Research: `docs/documentation/06-research/09-freeform-gradients.md`.
**Shape:** W › phase › list.
**Laws carried:** the demo page first, `packages/` only on his yes after he has seen it. Nothing moves unless he moves it. No publish.
**How a phase closes:** on its measurable acceptance line. One browser look when the plan closes; dragging is checked on a recording.

## The answer

Freeform is another gradient, not an effect. It holds its own colors, so it belongs in the same menu as Linear, Radial, Angular, Diamond and Mesh. An effect changes a picture that is already there.

| His pictures | What it is | Where it goes |
|---|---|---|
| 567 | Mesh: a grid of rows and columns | Mesh, which we have. W1 lets it grow |
| 570 | Freeform: loose color points, no grid | New kind `Freeform`, W2 and W3 |
| 568, 569 | Soft color that stops at a sharp edge on one side, the fold | A line in Freeform with one sharp side, W4 |

## What the search found

- Illustrator's freeform gradient has two ways to draw: Points, which color the area around each one, and Lines, which carry the color along a path. Points also have a spread. [Adobe](https://helpx.adobe.com/in/illustrator/desktop/paint-and-fill/create-and-edit-gradients/create-and-apply-freeform-gradients.html), [Adobe Learn](https://www.adobe.com/learn/illustrator/web/freeform-gradients) (read through the search results, the page itself refused to load)
- The fold has a known method, diffusion curves: a line with one color on each side, both spreading outward, with a sharpness that can be set. It runs live on a graphics card. [Wikipedia](https://en.wikipedia.org/wiki/Diffusion_curve), [the paper](https://cacm.acm.org/research/diffusion-curves) (also through the search results)
- The other way to fold is pins that pull a finished gradient out of shape. The code credited to meshgradient.com works like that, with at most 16 pins. It bends colors but has no sharp edge of its own. [code](https://gist.github.com/lukepighetti/64464613a3170ce4f82dbe8a29b7b111)
- Figma has no freeform gradient; people ask for one. [request](https://forum.figma.com/suggest-a-feature-11/freeform-gradient-21880)
- CSS has no freeform gradient, so it is drawn on a canvas, as our mesh is.
- No tutorial for pictures 568 and 569 turned up, so how those two were made is not confirmed.

## W1 — Mesh takes more points

### 1.1 — Press to add, Delete to take away ("you cant add another?")
- A press on an empty spot adds a row and a column through it, with the colors already there. The mesh goes from 3 by 3 to 4 by 4.
- Delete on a middle point takes its row and column away, never below 3 by 3.
- Acceptance: after one add there are 16 points, one of them within 1 px of the press; no pixel of the picture changes by more than 8 of 255; one Delete brings back 9 points.

## W2 — Freeform draws

### 2.1 — The drawing
- A gradient is a list of points, `{ x, y, color, opacity, spread }`, and a list of lines that run through them.
- Each pixel mixes the points by how near they are; `spread` is how far a point holds its own color. One point alone fills the whole square.
- It is drawn on the graphics card through one shared canvas, since a page can hold many gradients and browsers limit how many may draw that way.
- Acceptance: the pixel under each point is within 4 of 255 of its color; one frame with 32 points at 480 by 480 pixels takes under 16 ms.

### 2.2 — His picture 570 as the test
- The same points and colors as in the picture, drawn by ours beside it.
- Acceptance: all its visible points placed; at 20 spots between the points, ours is within 32 of 255 of the picture.

## W3 — Freeform in the picker

### 3.1 — Points
- `Freeform` is last in the gradient menu and starts with 4 points colored from the stops it had.
- Press an empty spot to add a point in the color under it, drag to move, press a point to change its color, Delete to remove. They look and behave like the mesh points.
- The selected point shows a ring for its spread; dragging the ring changes it.
- Flip and rotate work as they do on the mesh.
- Acceptance: add, move, recolor, spread and remove each work by mouse, and move and remove by keyboard; moving one point changes no other point's values.

### 3.2 — Lines
- A choice of points or lines beside the menu. In lines, each press adds the next point of a curve; Escape or a press on the last point ends it.
- The color runs along the curve from point to point.
- Acceptance: on a curve between two points of one color, every pixel along it is within 8 of 255 of that color.

## W4 — The fold

### 4.1 — A line with one sharp side
- A switch on a selected line: soft on both sides, or sharp on the left or the right. The color spreads on the soft side and stops dead on the sharp one.
- The sharp edge fades out toward the line's two ends, as in picture 568.
- Dragging the line's points moves the fold.
- Acceptance: across the middle of the line the full color step happens within 2 px on the sharp side; 1 px past either end there is no step over 8 of 255.

### 4.2 — His picture 568 as the test
- The left half of 568 made with our points and lines, shown on the demo page.
- Acceptance: made with at most 12 points and 3 lines, with both of its sharp edges present.

## W5 — On the object

### 5.1 — The same points over the object
- `ObjectControlGradient` gets the kind `freeform`: the same points, lines and spread ring, laid over the object itself.
- Acceptance: a point moved on the object and one moved in the picker give the same values.

## W6 — Into the component — only on his yes after seeing the demo page

### 6.1 — The move
- W1 to W5 go from the demo page into `packages/component`, with the docs and the changelog.
- Acceptance: the demo page draws from the package and holds no copy; the Mesh and the four other kinds look the same as before.

## PARKED

### P.1 — Grain — PARKED: it is an effect and works over any fill, so it is its own piece of work
- Picture 569 has it on top.

### P.2 — Mesh with curve handles and free edges — PARKED: picture 567 bends the outside edge of a shape, and ours fills a square

### P.3 — Pins that bend a finished gradient — PARKED: look again only if the sharp line in W4 does not give the fold he wants

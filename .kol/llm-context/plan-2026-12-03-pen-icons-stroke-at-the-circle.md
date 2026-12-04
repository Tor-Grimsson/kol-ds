# Plan — pen icons, the stroke at the circle

**Raised:** 2026-12-03, his message with a picture of `pen-nib` and `pen-nib-round` side by side. Points verbatim: P1 "both need stroke fix by circle. also foundtain pen." P2 "add to a /p and park it right away, we are not doing it now". P3 (picture of `cube-dashed`, Design) "this has also stroke issues, add to same parked plan".
**Status:** PARKED on his word, 2026-12-03. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** icons use oq, never fg; the six-row shape of the iconset file; flag, do not fix, until he says; one drawing is one output; sizes round to the pixel; the parity count runs with every icon change (`docs/operations/10-figma/03-icon-work.md`).
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## W1 — The line into the circle

### 1.1 — The line stops at the circle's edge (P1) — PARKED: his word, not now

- In `pen-nib`, `pen-nib-round` and `fountain-pen` (`packages/icons/src/kol-icon-set-editor/design/`) the diagonal line runs into the ring and its round end shows inside the ring's stroke as a bump.
- Fix in the iconset file first (`iconset--kol-ds-ui`, Lud0oSRKPTyHvT9MDVIczN), then export to the code and publish kol-icons.
- `pen-nib-writing` is checked for the same joint in the same pass.
- Acceptance: in each of the three icons at 24, the line's end point lies on the ring's outer edge (distance from the ring's centre equals its outer radius, within 0.01), no part of the line's stroke falls inside the ring's hole, and the parity count shows 0 gaps.

### 1.2 — `cube-dashed`, the joints (P3) — PARKED: his word, not now

- In `cube-dashed` (`packages/icons/src/kol-icon-set-editor/design/cube-dashed.svg`) the dashes do not meet cleanly at the corners: at the top left and top right the pieces overlap as doubled strokes, and at the centre and bottom the round ends stick out past the joint.
- Fix in the iconset file first, then export and publish with 1.1.
- Acceptance: at 24, every corner of the cube is one joined path (no two separate strokes overlap anywhere in the icon, counted by script as 0 overlapping stroke pairs), every dash has the same stroke width, and the parity count shows 0 gaps.

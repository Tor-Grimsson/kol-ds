---
component: Button
source: kol-theme 0.299.0 kol-components-molecules.css:34-38
staged: 2026-12-19
status: read
deps: [Button, Menu]
---

# MenuButtonKeepsItsFill

From a kol-fxr session. A bug in the one-fill rule for buttons that open a menu.

## Now
A Button with `aria-haspopup` and no `variant` loses its fill while hovered, pressed or open. On fxr's Home the More pill (`src/editor/pages/Home.jsx`, `<Button size="md" radius="full" aria-haspopup="menu">`) is grey at rest and has no ground on hover. Picture: `~/dev/projects/kol-fxr/_local/screenshots/116-more-pill-loses-fill-on-hover.png`.

Cause: the two fallbacks differ.
- At rest: `var(--kol-btn-tone-bg, var(--kol-tone-bg, var(--kol-ui-field)))` (`kol-components-atoms.css:115`).
- Hovered, pressed or open: `var(--kol-btn-tone-bg, var(--kol-tone-bg, transparent)) !important` (`kol-components-molecules.css:35`).

A Button with no variant sets neither variable, so it falls to each rule's last value.

## Wanted
The user's ruling of 2026-12-16 as it stands: one fill at rest, hovered and open, and only the chevron turns. The hover rule's last value should be the rest rule's. The ink on line 37 has no last value at all; check it against the rest ink in the same pass.

## Done when
A Button with `aria-haspopup` and no `variant` measures the same fill and ink at rest, hovered, pressed and open, light and dark. The ghost, outline and icon ones are as they are now.

## ✅ RESOLUTION — 2026-12-19 · kol-theme@0.300.0

A Button that opens a menu and has no `variant` keeps its grey fill and its ink at rest, hovered, pressed and open.

**Remainder here:** none — kol-fxr bump kol-theme to 0.300.0 and hover the More pill on Home.


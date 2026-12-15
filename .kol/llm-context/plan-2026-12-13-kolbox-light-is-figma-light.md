# Plan — Kolbox light is neutral, after Figma light

**Raised:** 2026-12-13, the user: *"why is kolbox light piss yellow? when we made kolbox it took aim from figma"*. Then: *"canvas isnt set by figma, but the user"*, *"page and rails is fine to go ffffff, other can be close"*, and on dark: *"I want fxr dark mode as it is"*, the darker ground *"not green tint"*.
**Status:** BUILT — 2026-12-13. kol-theme 0.278.0 and kol-folio 0.8.0 published; KolboxLightNeutral filed in kol-fxr.
**Shape:** W › phase › list.
**Laws carried:** Kolbox sets colours in `packages/theme/kol-color.css` only: its light block, and one ground in its two dark blocks (1.6). The fg ladder is the ink at a percentage and is never hand-set. Editing a file with a catalog doc updates the doc (`docs/documentation/01-foundations/02-color.md`, `11-color-lookup.md`). Bump, changelog and the shipped table go out together in one publish.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright reads computed colours in the showcase under Kolbox light, and dark for 1.6.

## The cause

Kolbox light's grounds and inks were never measured. They were Gruvbox's light colours, mixed toward white and desaturated (W17, 2026-11-18, *"decided for his review"*). Only four values came from Figma: the blue, the selected tile, its glyph and the edge.

## Figma light, measured 2026-12-13 (Chrome, computed `--color-*` on figma.com, home and editor)

- Ground `#ffffff`. Secondary and hover `#f5f5f5`. Pressed, tertiary and edge `#e6e6e6`. Disabled `#d9d9d9`.
- Faint line black 10%. Inverse and toolbar `#2c2c2c`. Menu and tooltip `#1e1e1e`.
- Ink black 90%, secondary 50%, tertiary 30%; icons the same.
- Blue `#0d99ff`; its text and icon `#007be5`; selected `#e5f4ff`.
- The canvas is the user's per file, not Figma's.

## W1 — Kolbox light goes neutral

Reviewed 2026-12-13: the first draft put `#f5f5f5` on the secondary ground, which is what rails and windows draw on (Figma's are white), used a `#1a1a1a` ink that failed its own check, and set no fills. Corrected below.

### 1.1 — The grounds
- `--kol-surface-primary` and `--kol-surface-secondary` both become `#ffffff`: Figma's page, rails and windows are one white, parted by the edge. `--kol-ui-ruler-ground` becomes `#ffffff`, because it is a copy of secondary.
- `--kol-surface-inverse` becomes `#2c2c2c` and `--kol-surface-on-inverse` `#ffffff`. `--kol-accent-on-secondary` becomes `#ffffff`, because it was the Gruvbox cream.
- **Acceptance:** under Kolbox light a docked rail, a window and the page each compute `rgb(255,255,255)`; the inverse computes `rgb(44,44,44)`.

- BUILT 2026-12-13 (1.1): page, rail and window ground `rgb(255,255,255)`, inverse `rgb(44,44,44)`, read in Chrome under Kolbox light.

### 1.2 — The ink
- `--kol-surface-on-primary` and `--kol-surface-on-secondary` become `#000000`. The fg ladder follows: 48 and 32 are Figma's secondary and tertiary to the nearest step.
- **Acceptance:** `fg-48` and `fg-32` drawn on white are within 6 per channel of Figma's black at 50% and 30% (`#808080`, `#b3b3b3`).

- BUILT 2026-12-13: body text `rgb(0,0,0)`; `fg-48` on white `#858585` (5 off `#808080`), `fg-32` `#adadad` (6 off `#b3b3b3`).

### 1.3 — The fills
- His ruling 2026-12-13: page and rails go `#ffffff`, the rest comes off KOL's neutral ramp, close to Figma, not exact.
- `--kol-ui-field` and `--kol-ui-field-hover` stop being fg washes in light: field `var(--kol-neutral-949)` (`#f2f2f2`), hover and strong `var(--kol-neutral-933)` (`#eeeeee`), deep `var(--kol-neutral-878)` (`#e0e0e0`).
- **Acceptance:** an Input on a rail computes a `rgb(242,242,242)` fill; hovered, `rgb(238,238,238)`.

- BUILT 2026-12-13: an Input and a rail's fields compute `rgb(242,242,242)`; `--kol-ui-field-hover` computes `rgb(238,238,238)`. An Input draws no hover fill of its own, so the hover check reads the token.

### 1.4 — The oq ladder neutral
- `oq-08` through `oq-64` become black at that share on white, as solids: `#ebebeb`, `#d6d6d6`, `#c2c2c2`, `#adadad`, `#858585`, `#5c5c5c`.
- **Acceptance:** each step's R, G and B are equal, and each is within 2 of `255 × (1 − n/100)`.

- BUILT 2026-12-13: oq-08 to oq-64 compute 235, 214, 194, 173, 133, 92, each grey.

### 1.5 — The mode track off the canvas
- `--kol-ui-track` stops reading `--kol-ui-canvas` and takes `var(--kol-neutral-933)`. The canvas is the user's, so nothing else hangs off it.
- `--kol-ui-canvas` keeps a neutral default, `var(--kol-neutral-949)`, for when the app sets none.
- **Acceptance:** setting `--kol-ui-canvas` to red on `<html>` changes the computed `--kol-ui-track` by nothing.

- BUILT 2026-12-13: with the canvas set to red, the track still computes `rgb(238,238,238)`; canvas default `rgb(242,242,242)`.

### 1.6 — Dark's page ground loses its tint
- His ruling 2026-12-13: dark stays as fxr has it. Only `--kol-surface-primary` in the dark block and its system mirror changes, from `#1d2021` to `var(--kol-neutral-129)` (`#212121`); every copy of `#1d2021` in those two blocks follows it (`--kol-surface-on-inverse`, `--kol-accent-on-secondary`, `--kol-palette-ink`).
- **Acceptance:** under Kolbox dark the page computes `rgb(33,33,33)` and a docked rail still `rgb(40,40,40)`; `grep -c 1d2021 packages/theme/kol-color.css` returns 0.

- BUILT 2026-12-13: dark page `rgb(33,33,33)`, rail `rgb(40,40,40)`; `#1d2021` count in kol-color.css 0.

### 1.7 — Copies, docs, publish, fxr
- The old values copied into `showcase/src/previews/SwatchGrid.jsx` and `packages/folio/src/Rich.jsx` (two each) take the new ones.
- The block's header comment describes what the values are: white grounds, black ink, fills off KOL's neutral ramp. It does not name Figma (his ruling 2026-12-13); the Gruvbox and W17 sentence goes. `02-color.md` and `11-color-lookup.md` take the new values.
- Publish kol-theme. File a kol-fxr ticket: it pins kol-theme at exactly 0.275.0, so it needs the bump named.
- **Acceptance:** Playwright reads every colour token the light block sets and none has R, G and B more than 2 apart, bar the blues, status and palette. kol-theme is on npm; the ticket is in fxr's inbox.

- BUILT 2026-12-13: folio's Light and Dark canvas pairs take the new grounds. SwatchGrid's values were sample Gruvbox swatches, not a copy, and stay. `02-color.md` updated (`11-color-lookup.md` held no Kolbox value). The light block's comment describes the values and names no source. `pnpm validate` clean; published kol-theme 0.278.0, kol-folio 0.8.0; KolboxLightNeutral filed in kol-fxr. Seen on the way, not this plan's: the showcase loads the brand colours unlayered without the handback, so `--kol-accent-on-secondary` reads the brand cream there in both modes.

## PARKED
- **The light status and palette colours** (`--ui-*`, `--kol-palette-*`, the rust secondary): these are Gruvbox's light colours. They are colours, not the yellow cast, and Figma has no direct match. PARKED: separate ruling.
- **The Figma library's `kolbox light` mode:** it mirrors the code. PARKED: a kol-figma-agent run after 1.7 ships.
- **Dark's cream inverse** (`#ebdbb2`): PARKED: he ruled dark stays as it is bar the page ground.

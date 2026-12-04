---
component: IconFrame
source: kol-fxr/src/editor/layout/Table.jsx#L66
staged: 2026-12-03
status: draft
deps: [IconFrame, IconLoader]
---

# IconFramePaletteColorAnd16

`IconFrame`: a palette fill and a 16 square (plan 90 3.8, a colour tile per file kind, as Figma's file browser). From kol-fxr plan 90 § 3.8, read on kol-component 0.403.0 and kol-theme 0.247.0.

## Purpose
Every file in fxr's Home (list rows, grid cards, the Create menu, the search rows) shows its kind as a small filled square with the kind's glyph on it, one colour per kind, as Figma's file browser does. His words, 2026-12-03: "Im gonna need color containers for different file types".

## Figma, measured in its live file browser (Chrome, 2026-12-03)
The tile is 16 by 16, radius 2, the glyph white inside the 16 box. In the Create row it sits 16 in from the button's left and the label starts 8 after it; in a grid card the name starts 12 after it. Fills read: Design rgb(12,140,233), FigJam rgb(138,56,245), Slides rgb(246,80,9), Spec rgb(102,119,153).

## KOL today
`IconFrame` is the static square that holds one icon, with the button colour set as `variant` and squares 22, 26, 32, 40. It has no palette fill and no 16 square. `Tag` already takes `color` as a palette key (blue, teal, green, yellow, red, orange, purple).

## The ask
On `IconFrame`: `color`, a palette key as `Tag`'s plus `neutral` (a slate; Figma's Spec tile is the reference), filling the frame with `--kol-palette-<key>` and drawing the glyph in an ink that reads on it (white on the dark fills, the dark ink on the light ones: kolbox dark's yellow #fabd2f and green #b8bb26 need the dark ink); and a 16 square at radius 2 with a 12 glyph. fxr's eight, for the preview: design blue `pen-nib`, motion purple `keyframe`, morph teal `swap`, patch green `rack-h`, document neutral `file-text`, type project red `type`, tuned form orange `drafting-compass`, deck yellow `presentation`. Drawn by fxr in `kol-fxr/_local/screenshots/154-file-kind-colour-tiles.png`.

## Why
Every control and mark in fxr is KOL's (his ruling, 2026-12-03); nothing is drawn locally meanwhile.

## Recreation notes
- Acceptance: `<IconFrame size="2xs" color="blue" icon="pen-nib" />` (or whatever the 16 rung is named) measures 16 by 16, radius 2, glyph 12, fill `--kol-palette-blue`; all eight keys, kolbox light and dark, the glyph's contrast on its fill at least 3 to 1.
- Nothing is built locally in fxr meanwhile.

## Built

kol-component 0.404.0 and kol-theme 0.248.0 (not yet published). `IconFrame` takes `color` (blue, teal, green, yellow, red, orange, purple, neutral): the fill `--kol-palette-<key>`, the glyph in `--kol-palette-<key>-ink`, else `--kol-palette-ink`, with no ring. It also takes `size="3xs"`, the 16 mark rung at radius 2 with a 12 glyph; "2xs" was not used because IconToggle's 2xs is already 20. New tokens are `--kol-palette-neutral` (#667799, kolbox light #665c54, kolbox dark #928374) and the inks: white, with the dark ink on default yellow and orange and on every kolbox dark fill. The glyph prop stays `name`, as before (`<IconFrame size="3xs" color="blue" name="pen-nib" />`). Measured, all eight in four themes: 16 by 16, radius 2, glyph 12, the fill the palette key. The lowest glyph contrast per theme: default green 3.01, kolbox light yellow 3.77, kolbox dark neutral 4.47; default light and dark are the same palette.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.404.0

IconFrame takes color (the seven palette keys plus neutral) and size="3xs" (16 by 16, radius 2, glyph 12). The glyph prop stays name. The neutral slate values are a first pick, open to change. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.404.0 and kol-theme 0.248.0.


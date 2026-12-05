# IconsPlayRoundedCollapseLayers — Icons: a rounded play, and Collapse layers

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/093-ticket-8-icons.png`
**How each row was checked, 2026-12-04:** "KOL" was measured in fxr's built app with fxr's patches removed (scripts `kol.mjs` and `kol2.mjs` in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`). "Figma" was read from Figma's own page in Chrome (computed styles). A row checked any other way says so.

## What is asked

| # | Icon | KOL | Figma |
|---|---|---|---|
| 1 | `play` | a triangle with three sharp corners (measured in plan 93 3.1) | measured from the page: a rounded triangle drawn as an outline in a 24 box. Its path, as the shape to match and not to copy in: `M6 5.903C6 4.43 7.604 3.517 8.87 4.269l10.15 6.028c1.307.776 1.305 2.669-.003 3.442l-10.15 5.995c-1.228.724-2.768-.11-2.863-1.5L6 18.098zm1 12.195a.9.9 0 0 0 1.357.774l10.152-5.995a1 1 0 0 0 .002-1.72L8.359 5.129A.9.9 0 0 0 7 5.903z` |
| 2 | Collapse layers | none; fxr uses two arrows meeting a dashed line, which reads as flip | three lines with a small up and down chevron at their right. **From his picture only** (`~/dev/projects/kol-fxr/_local/tmp/043-plan-94-references/11`): the button does not show in Figma's page until the Layers head is hovered, and it could not be read |

## Not in this ticket
The six align and two flip icons. Figma's are filled bars against a thin guide line (measured from the page). His word is that KOL already has filled variants; fxr swaps to those (plan 94 6.6).

## What fxr patches today
`kol-fxr/src/editor/ui/RightRail.jsx`: `play-round` registered inline.

## Done when
- [ ] `play` (or a named variant) has rounded corners; fxr's inline icon is deleted.
- [ ] A collapse-layers icon exists.

## Build note 2026-12-04

Built in kol-ds-ui, code only, not published (kol-icons, minor). State 🟠 addressed.

- Row 1: `play` redrawn, no second name. The set's drawing rules give a straight point a 2 px corner, so `play` itself takes it: a 14 by 16 triangle (was 10 by 12, Figma's footprint), corners r 2, stroke 1.5. `play-solid`, `play-reverse` and `play-reverse-solid` follow so the pair stays one base mirrored (the duplicates gate still reads them as a mirror). The carets keep their sharp triangle, so his W5 ruling "caret and transport on one filled triangle" no longer holds as drawn: for his ruling.
- Row 2: `collapse-layers` in the editor set's `design` group: three lines (4 to 13 at y 6, 12, 18) and a 4 by 2 chevron each side closing on the middle (16 to 20). No SVG came with the ticket; drawn from his picture (`043-plan-94-references/11`), for his review. Tagged, inventory updated.
- Renders at 16, 24 and 32 in light and dark: `_local/tmp/014-fxr-94-icons-palette-card/icons-{light,dark}.png`.
- For fxr after the publish: use `play` and `collapse-layers`, delete `play-round` from `RightRail.jsx`.
- Figma: the iconset file draws the old `play` family and has no `collapse-layers`; it needs the same drawings.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-icons 0.78.0**, confirmed on the registry 2026-12-05. `play` rounded (its points take 2 corners), its family and the transport row on its footprint; `collapse-layers` drawn as a pair with `collapse-all` from Figma's Layers icon (four lines, the down chevron level with the first, the up with the last). In the kol-icons 0.78.0 changelog.

**Remainder in kol-fxr:** bump kol-icons 0.78.0; use `play` and `collapse-layers` and delete the inline `play-round` in `RightRail.jsx`. The other drawing changes in 0.78.0 are listed in `RowWeightRenameListRow`.

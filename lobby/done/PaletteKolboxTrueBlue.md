# PaletteKolboxTrueBlue — Palette (kolbox): a true blue

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/094-ticket-9-palette.png`
**Where the numbers come from:** "page" = read from Figma's own page in Chrome on 2026-12-04 (computed styles, 1680 wide). "picture" = measured from his screenshot. "his word" = he said it. Anything else is marked.

## What is asked
One colour.

| Thing | KOL today | Figma | Source |
|---|---|---|---|
| kolbox palette `blue` | a grey green (#83a598 dark, #076678 light) | 12, 140, 233 (#0C8CE9), the fill of Figma's primary button and of a design file's tile | page |

## What fxr patches today
`kol-fxr/src/editor/files/kindIcon.js`: the design file's tile takes `--kol-accent-primary` through IconFrame's fill variables, because the palette's `blue` is not blue.

## Held back: brown, magenta, light gray
The Type screen's 12 colour labels (after Glyphs) need three colours KOL does not have. fxr wrote them as hex values from memory of Glyphs (`kol-fxr/src/typelab/views/GlyphCell.jsx`). They are not verified against Glyphs, so they are NOT in this ticket.

## Done when
- [ ] A kolbox palette key gives #0C8CE9; fxr's fill override is deleted.

## Build note 2026-12-04

Built in kol-ds-ui, code only, not published (kol-theme, minor). State 🟠 addressed.

- `--kol-palette-blue` under kolbox is `#0c8ce9` in dark, system dark and light (`kol-color.css`). Light takes the same value, not Figma light's `#0D99FF`: white on that reads 2.99, under 3 to 1; white on `#0c8ce9` reads 3.53.
- Dark adds `--kol-palette-blue-ink` white (IconFrame's documented `--kol-palette-<key>-ink` hook): every other kolbox dark fill keeps the dark ink, blue takes white as Figma's tile does.
- Measured on the showcase IconFrame page: the blue tile fills rgb(12, 140, 233) with a white glyph in kolbox dark and light; the default theme's blue is unchanged (rgb(55, 64, 211)). Pictures: `_local/tmp/014-fxr-94-icons-palette-card/palette-tiles-kolbox-{dark,light}.png`.
- `showcase/src/index.css`: under a theme variant the seven palette hues revert to the theme's (its unlayered chart palette had hidden kolbox's palette in every preview).
- For fxr after the publish: `KIND_FILL` in `src/editor/files/kindIcon.js` can go; `KIND_COLOR.editor` `blue` gives the tile.
- Figma: the library's kolbox modes still carry Gruvbox's blue for the palette; they need `#0c8ce9` in both.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0**, confirmed on the registry 2026-12-05. `--kol-palette-blue` under kolbox is `#0c8ce9` in dark and light, with a white `--kol-palette-blue-ink` in dark. In the kol-theme 0.252.0 changelog.

**Remainder in kol-fxr:** bump kol-theme 0.252.0; delete `KIND_FILL` in `src/editor/files/kindIcon.js`; `KIND_COLOR.editor` `blue` gives the tile.

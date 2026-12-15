# PaletteGlyphsLabelColours — three palette keys, Glyphs' own label colours, measured

**Staged:** 2026-12-05 · from a kol-fxr session (plan 95 3.4, `.kol/llm-plan/95-after-the-tickets.md`), on kol-theme 0.254.0
**Follows:** `SelectionHeadSplitAndFigmaGaps` row 10, answered "no until measured: send Glyphs' own six values".
**How it was measured:** not from a picture. Glyphs 4's own framework was asked: `+[GSGlyphsInfo labelColors]` in `/Applications/Glyphs 4.app/Contents/Frameworks/GlyphsCore.framework`, called under `NSAppearanceNameAqua` and `NSAppearanceNameDarkAqua`, each colour converted to sRGB. Script and output: `~/dev/projects/kol-fxr/_local/tmp/048-plan-95/glyphs-labels/` (`lc.m`, `labels.txt`).

## What is asked

Three keys in kol-theme `kol-color.css`, beside the existing palette keys, the same value in light and dark (Glyphs does not change its label colours with the appearance):

| Key | Light, sRGB | Dark, sRGB | Hex |
|---|---|---|---|
| `--kol-palette-brown` | 166, 122, 51 | 166, 122, 51 | `#a67a33` |
| `--kol-palette-magenta` | 250, 92, 171 | 250, 92, 171 | `#fa5cab` |
| `--kol-palette-light-gray` | 191, 191, 191 | 191, 191, 191 | `#bfbfbf` |

fxr's three hex values turn out to be Glyphs' own, to the channel. On return fxr's `src/typelab/views/GlyphCell.jsx` reads the keys and its hex values go.

## For the record: all twelve, as Glyphs returns them

| # | Label | sRGB, light and dark |
|---|---|---|
| 0 | red | 217, 66, 15 |
| 1 | orange | 252, 158, 28 |
| 2 | brown | 166, 122, 51 |
| 3 | yellow | 247, 230, 0 |
| 4 | light green | 171, 242, 97 |
| 5 | green | 10, 145, 10 |
| 6 | teal (Glyphs: light blue) | 15, 153, 250 |
| 7 | blue | 0, 51, 224 |
| 8 | purple | 128, 23, 201 |
| 9 | magenta | 250, 92, 171 |
| 10 | light gray | 191, 191, 191 |
| 11 | neutral (Glyphs: charcoal) | 64, 64, 64 |

The other nine draw KOL's palette in fxr, not these values; nothing is asked for them.

## Build note 2026-12-05

Built in `packages/theme/kol-color.css`, in the base block beside the existing palette keys, so every theme and both modes get the same value: `--kol-palette-brown: #a67a33`, `--kol-palette-magenta: #fa5cab`, `--kol-palette-light-gray: #bfbfbf`. By the palette's own ink rule (the dark ink where white reads under 3 to 1): `--kol-palette-magenta-ink` and `--kol-palette-light-gray-ink` are the dark ink (white reads 2.92 and 1.84), brown keeps the white ink (3.85). Not measured in a browser. Ships with the next kol-theme release.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.255.0**. `--kol-palette-brown` `#a67a33`, `--kol-palette-magenta` `#fa5cab` and `--kol-palette-light-gray` `#bfbfbf` in the base block of `kol-color.css`, the same in every theme and mode, with `--kol-palette-magenta-ink` and `--kol-palette-light-gray-ink` as the dark ink. Confirmed on the registry and in the 0.255.0 changelog 2026-12-05. Not measured in a browser.

**Remainder in kol-fxr:** `src/typelab/views/GlyphCell.jsx` reads the three keys and drops its three hex values.

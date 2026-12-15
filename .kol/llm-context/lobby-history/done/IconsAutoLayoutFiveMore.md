# IconsAutoLayoutFiveMore — five auto layout icons fxr draws with the nearest KOL name

**Staged:** 2026-12-05 · from a kol-fxr session (plan 95 1.7), on kol-icons 0.79.0
**Source:** his picture 15, Figma's Auto layout section at 2x: `~/dev/projects/kol-fxr/_local/tmp/043-plan-94-references/15-figma-auto-layout.png`. fxr's built section beside it: `~/dev/projects/kol-fxr/_local/tmp/048-plan-95/al2.png`.

## What is asked

Five glyphs measured from picture 15, as rows 3 and 6 of `SelectionHeadSplitAndFigmaGaps` were. Each sits in a 16 box in fxr's rail.

| # | Control | fxr draws today | Figma's, in picture 15 (2x pixels) |
|---|---|---|---|
| 1 | Resize to fit, right of W and H | `resize-fixed` (a line with two end caps) | a rounded square with a corner mark inside, top left and bottom right, at 506 to 530 across, 214 to 238 down |
| 2 | Gap field's leading icon | `space-evenly-horizontal` / `-vertical` (three bars between two lines) | two brackets facing out with a dot between, at 316 to 338 across, 281 to 301 down |
| 3 | Horizontal padding's leading icon | `fold-horizontal` (two arrows meeting a line) | a rounded square with two upright bars inside, at 122 to 146 across, 406 to 430 down |
| 4 | Vertical padding's leading icon | `fold-vertical` | the same square with two level bars, at 314 to 338 across, 406 to 430 down |
| 5 | Individual padding, right of the padding row | `stroke-sides` (a square of four loose sides) | a rounded square inside a rounded square, at 506 to 530 across, 406 to 430 down |

Names are yours; fxr swaps them in `src/editor/shell/properties/AutoLayout.jsx` on return. Nothing else is asked: the head button (`layer-autolayout`), the four flows, Wrap and the settings sliders read right.

## Build note 2026-12-05
Measured pixel by pixel from picture 15 at 2x, scaled by 1.5 to the 24 grid (grid prints and numbers in kol-ds-ui `_local/tmp/144-ticket-icons-five/`); picture beside ours in `_local/screenshots/009-ticket-icons-five-more.png`. No existing icon is any of the five drawings (candidates rendered beside the crops). Unreleased, kol-icons Editor set, group `design`. fxr swaps:
- `resize-fixed` for `resize-to-fit`: Figma's 12 by 12, ours 12 by 12; 8 of 216 lit pixels differ. The name was an alias of `contract-cross` (arrows in) and is now this drawing.
- `space-evenly-horizontal` / `-vertical` for `gap-between`: 10 by 10, ours 10 by 10; 4 of 88 differ.
- `fold-horizontal` for `padding-horizontal`, `fold-vertical` for `padding-vertical`: 12 by 12, ours 12 by 12; 12 of 204 differ (corners and bar ends).
- `stroke-sides` for `padding-individual`: 12 by 12, ours 12 by 12; 8 of 256 differ. Figma's inner shape is four loose sides with a gap at each corner, not a second rounded square, and is drawn so.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-icons 0.80.0**. `resize-to-fit`, `gap-between`, `padding-horizontal`, `padding-vertical` and `padding-individual`, each measured against his picture 15 (sizes in the build note). `resize-to-fit` is no longer an alias of `contract-cross`. `padding-individual` is drawn as measured, four loose sides, which differs from the ticket's description. Confirmed on the registry and in the 0.80.0 changelog 2026-12-05.

**Remainder in kol-fxr:** swap the five nearest-name icons for these five names.

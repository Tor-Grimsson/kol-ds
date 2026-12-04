---
component: Button
source: kol-fxr/src/editor/pages/Home.jsx#L525-L531
staged: 2026-12-03
status: draft
deps: [Button, ButtonGroup, Tooltip]
---

# ButtonControlSize32

A 32 rung for `Button` under the kolbox theme, labelled and icon-only. From kol-fxr plan 90 § 1.3 (gap 3, and the `TileButton` half of gap 4); the user's answer: *"32 becomes a control size, on Button and the tool tile"*.

## Purpose
Figma's file browser and editor chrome put 32 buttons in the top bars (Share, View options, Star, Export) and a 32 icon tile beside the rails. Under `data-theme-variant="kolbox"` every Button is 24 at every `size`, so fxr forces `h-8!` and `size-8!` on seven call sites and keeps its own `TileButton`.

## Why (fxr places)
Labelled, 32 tall:
- `src/editor/pages/Home.jsx:525` Share, `tone="outline" className="h-8!"` (padding left at kolbox's 12).
- `src/editor/ui/RightRail.jsx:103` Export, `tone="primary" className="h-8! px-2!"` (8 in).
Icon-only, 32 square:
- `src/editor/pages/Home.jsx:527` View options and `:531` Star, `tone="outline" className="size-8! px-0!"`, a 20 glyph.
- `src/editor/ui/LeftRail.jsx:77`, `src/tune/TunerScreen.jsx:198`, `src/typelab/TypeScreen.jsx:799`: `iconOnly="panel-left" className="size-8! text-text!"` (kolbox's 16 glyph).
The tile (gap 4, its first half):
- `src/editor/ui/TileButton.jsx:17-27`: a hand-rolled `<button>` 32 by 32, radius 5, no fill at rest, the field fill on hover, an 18 glyph on kolbox's 1 px line; `active` the selected tint (`--fxr-accent-selected` #394360 dark, #e5f4ff light, with `--fxr-accent-on-selected`); `filled` the field at rest, one step stronger on hover (over a picture); `join` 'left' or 'right' squares the inner corners for two tiles 1 apart. Used by fxr's `SplitButton` main half and the landing's arrows.

## KOL today (0.395.0)
- `packages/component/src/atoms/Button.jsx:135`: `size` is xs, sm, md, lg; the size class carries padding and type.
- `packages/theme/kol-components-atoms.css:1900-1901`: `[data-theme-variant="kolbox"] { --kol-btn-h: var(--kol-ctl); ... }`, so every rung is 24 (`--kol-ctl`, `kol-design-tokens.css:237`); lines 320-323 square the icon-only button on `--kol-btn-h` too. Nothing in kolbox reaches 32.
- `ButtonSplit iconOnly` (`molecules/ButtonSplit.jsx` header, "a 32 tile and a 16 by 32 ⌄") draws the 32 tile only with its ⌄ attached.
- The dock's slot (the tile's armed and lit looks) ships as `ToolRailSlot` in kol-shell 0.137.0 (`packages/shell/src/ToolRail.jsx:117-132`); that half of gap 4 is struck on fxr's side, not asked here.
- `docs/documentation/01-foundations/09-sizes.md:72` names `--kol-ctl-32` (`md` in the default ladder); line 97 lists "the tool dock's cells 32" among kolbox heights that are not the control.

## Anatomy
Button as it is; only the height (and the icon-only square) change at the new rung.

## Variants
Every tone, labelled and `iconOnly`, at the new rung.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `size` | `'lg'` under kolbox | `'md'` | kolbox `lg` = 32 (`--kol-ctl-32`); xs, sm, md stay 24 |

## Styling
- Labelled at 32: height `--kol-ctl-32`, padding 12 (kolbox's `--kol-btn-px`), type the UI text 11 / 16 as now. fxr's Export at 8 in is fxr's call to drop.
- Icon-only at 32: 32 square, radius 4 (`--kol-radius-4`; fxr's 5 is off the token and drops), the glyph 20 for a solo glyph at 32 (Home's View options and Star); the 1 px line as every kolbox glyph.
- Pressed (`pressed`): kolbox's lit look today (the field and the ink). fxr's `--fxr-accent-selected` tint for "its menu is open" is a fxr literal; proposed the KOL `--kol-accent-tint` with the accent ink, decided for review.
- `filled` maps to `tone="secondary"` (kolbox: the field at rest, the strong field on hover). `join` maps to `ButtonGroup layout="joined"`. Neither is asked.
- Drop on recreation: `h-8!`, `size-8!`, `px-0!`, `px-2!`, `text-text!` at the call sites.

## States & interactions
hover, pressed, disabled (40 %), focus (the accent 1 px, 1 out), as kolbox's other rungs.

## Dependencies
Tooltip (an icon-only button with an `aria-label` names itself, as now).

## Recreation notes
- Rung name decided for review: kolbox `lg` = 32 keeps md (the default size) at 24, so no kolbox call site moves. If the DS would rather give kolbox a full ladder, say which key is 32.
- `MenuTrigger` and the header trigger in `MenuTriggerLeadingAndMenuHead` ride this rung (32 tall).
- Acceptance: under kolbox, `<Button size="lg">Share</Button>` measures 32 tall; `<Button size="lg" iconOnly="star">` 32 by 32 with a 20 glyph; `size="md"` still 24.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0 (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch-fxr-plan90/`.
- Files: `packages/component/src/atoms/Button.jsx` (`--kol-btn-icon-solo-lg` read for an lg icon-only glyph), `packages/theme/kol-components-atoms.css` (`.kol-btn.kol-btn-lg` reads `--kol-btn-h-lg`, the lg square and its hover layer `--kol-btn-layer-lg`; kolbox sets `--kol-btn-h-lg: var(--kol-ctl-32)`, the glyph 20, the layer the whole box), `docs/documentation/01-foundations/09-sizes.md`, `showcase/src/docs/components/Button.mdx`, the inventory.
- Measured under kolbox: `size="lg"` labelled 32 tall; `size="lg" iconOnly` 32 by 32 with a 20 glyph; `size="md"` 24 (labelled and icon-only). The default theme is unchanged.
- Decided for review: the rung is kolbox `lg`, as the ticket proposed; pressed keeps kolbox's lit look (the `--kol-accent-tint` idea not built); `filled` and `join` not built (not asked).

## Amended 2026-12-03: two findings from fxr's swap pass (plan 90 § 2.1)

### The split's icon tile (gap 4, `SplitButton`)
`ButtonSplit iconOnly` is the shipped tile fxr's `SplitButton` should be, and it falls short:
- KOL `packages/component/src/molecules/ButtonSplit.jsx:64-80`: the main half 32 square with a fixed 22 glyph (`size={22}`, line 68), no way to set the drawn size or nudge it; no filled ground at rest (`kol-components-molecules.css`, `.kol-btn-split--icon`: fill on hover and open only).
- fxr `src/editor/ui/SplitButton.jsx:20-48`: main half 32 by 32 and arrow half 16 by 32, 1 apart, outer corners 5; the glyph box 18 by default (`glyph`), set so the drawn glyph is Figma's (Present's play drawn 14 by 16, so a 32 box for that icon), `shift` px right for a glyph that reads off-centre (the play 1 right); a hover on either half fills both with the field; `filled` the field at rest on both halves, one step stronger on hover (over a picture); open: the arrow half the selected tint (`--fxr-accent-selected`), the main half unfilled; the chevron drawn 6 by 3 in an 8 box. Used on the right rail's Preview and the frozen phone landing.
Ask: `ButtonSplit iconOnly` takes `iconSize` (the main glyph's box, default 22 as now) and a `filled` boolean (the field at rest on both halves); the hover fills both halves as fxr's does (decided for review: KOL's per-half hover may be the DS's ruling; say which). The 1 px nudge (`shift`) is decided for review: proposed left out, since the glyph's own drawing should be centred in your icons.

### The accent mark (gap 25)
`Button variant="accent" iconOnly` draws no fill under kolbox.
- fxr: the accent mark that opens the main menu, 24 square (`--kol-kolbox-ctl`), radius 4, the accent ground with the on-accent ink, your icons' `wave` at 16, hover 110 % bright: `src/editor/pages/Editor.jsx:358-361`, `src/editor/pages/Randomiser.jsx:230`, `src/editor/ui/LeftRail.jsx:180, 184`.
- KOL: `packages/theme/kol-components-atoms.css:1901`, `.kol-btn.kol-btn-icon` points every tone variable at `--kol-btn-icon-bg` and `--kol-btn-icon-fg`, which kolbox sets to transparent and oq-64 (lines 2010-2011). The icon-only rule wins over `kol-btn-accent`, so the accent mark reads as a grey glyph on nothing (measured in fxr: transparent ground, oq-64 ink).
Ask: an icon-only Button with an explicit ground (`variant="accent"`, and `tone="primary"`, `"secondary"`, `"inverted"`) keeps that ground under kolbox; only the unset and ghost icon buttons take the bare icon look. Acceptance added: under kolbox, `<Button variant="accent" iconOnly="wave" aria-label="Main menu">` has the accent primary as its background and the on-accent ink, 24 square.

## Built (amendment)

2026-12-03. kol-component 0.397.0 / kol-theme 0.242.0 (unpublished). `ButtonSplit iconOnly` takes `iconSize` (22 by default) and `filled` (the split's fill at rest on both halves, the hovered half the strong fill; unset oq-08 and oq-16). `shift` left out. An icon-only Button with an explicit ground (`variant="accent"`, the primary and secondary aliases, `tone` primary, secondary or inverted) keeps it; the one-set fold's ruling ("kolbox's icon button reads no tone") stands for unset and ghost. Checked under kolbox: the accent icon button is 24 square on the accent primary with the on-accent ink (light #1d4ed8 / #ffffff, dark #3b82f6 / #ffffff), the labelled accent Button the same. The first measure read #3c3836 because the showcase's own unlayered accent override (showcase/src/index.css, the 2026-09-30 neutral accent) beat kol-theme's layered kolbox block in every preview; that override now applies only with no theme variant, and a theme variant takes its own accent (`revert-layer`). The component never read the wrong token; ghost and unset stay transparent; the filled split shows the field on both halves with an 18 glyph. Decided for review: the hover stays per half (Figma's dock, W16.3), not both halves.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.397.0

kolbox Button lg is 32, labelled and icon-only (20 glyph); md stays 24. The amendment: ButtonSplit iconOnly takes iconSize and filled, shift left out, hover kept per half (decided for review); an icon-only Button with accent, primary, secondary or inverted keeps its ground under kolbox (24 square on the accent, measured light and dark). Details in the Built blocks above.

**Remainder here:** none — kol-fxr bump kol-component 0.397.0 and kol-theme 0.242.0.


## Follow-up 2026-12-03

His ruling: both hovers exist and both are in use, so both ship as variants of `ButtonSplit iconOnly` (kol-component 0.398.0, kol-theme 0.243.0, unpublished). `variant="tool"` (the default) is Figma's dock as before: the hovered half fills alone. `variant="action"` is fxr's SplitButton: a hover on either half fills both (with `filled`, both at rest and the strong fill on hover), outer corners 5 and square where they meet, and while open the ⌄ takes `--kol-accent-tint` with the accent ink and the main half is unfilled. `kolbox` and `folio` draw as before. The default glyph box stays 22. Checked under kolbox, light and dark: hovering either half of `tool` filled only that half; hovering either half of `action` filled both; open read the accent tint.

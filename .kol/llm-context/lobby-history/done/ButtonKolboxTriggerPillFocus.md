# ButtonKolboxTriggerPillFocus — Button (kolbox): the menu trigger, a pill, and the focus ring

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/087-ticket-2-button.png`
**How each row was checked, 2026-12-04:** "KOL" was measured in fxr's built app with fxr's patches removed (scripts `kol.mjs` and `kol2.mjs` in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`). "Figma" was read from Figma's own page in Chrome (computed styles). A row checked any other way says so.

## What is asked

| # | Thing | KOL, measured | Figma, measured |
|---|---|---|---|
| 1 | Menu trigger, hover | no fill | fill 56, 56, 56 |
| 2 | Menu trigger, label | 13 / 22 at 550 | 13 / 24 at 500 |
| 3 | Menu trigger, corners | 5 | 4 |
| 4 | Chevron with a long name | pushed out of the button (plan 93 1.1's check, failed before the patch) | the name is cut with an ellipsis; the chevron keeps its place |
| 5 | Pill shape | no prop for it (`Button.jsx` has no shape) | the create buttons: 32 high, corners full, fill 56, 56, 56, a 16 icon 16 in, the label 8 after it, 16 to the end |
| 6 | Joined group, corners | 4 | 5 |

## The focus ring
His words: *"FUCKING FOCUS RING!! ... figma does not have it."* Measured:

| Case | KOL | Figma |
|---|---|---|
| After a pointer press on a button | no ring | no ring |
| After a pointer press on a layer row | no ring | not tested |
| After Tab | a 1px ring, grey (178, 178, 178) | a ring too: 1px, the accent blue (seen on the Recents row) |
| The menu trigger after its menu closes with Escape | no ring drawn (width 0) | not tested |

So both draw a ring only after the keyboard is used. His picture of the ring (`043-plan-94-references/10`) was taken after he pressed Enter.

**The ask: no focus ring at all in kolbox**, as he ruled. This goes further than Figma, which keeps a blue one after Tab.

## Already right in KOL, no change asked
- A pressed (open) trigger has no border in KOL. The old patch for it is not needed.
- The chevron's glyph is 6 by 3 in KOL and 5.2 by 3.1 in Figma. His *"the chevron is too big"* is not explained by its size; it wants a look at its stroke, side by side.
- The joined group's pressed cell is not the accent: it is a dark cell with a 1px inside line, as Figma's. Its grey differs (KOL's tinted grey; his ruling was to keep KOL's greys).

## What fxr patches today
`kol-fxr/src/editor/ui/HomeRail.jsx` (the Home trigger), `kol-fxr/src/editor/pages/Home.jsx` (`PILL`).

## Done when
- [ ] Items 1 to 6 read from a page equal the Figma column within 1px.
- [ ] No kolbox control draws a ring on focus, by pointer or by keyboard.
- [ ] fxr's patches are deleted and its checks still pass.

## Build note 2026-12-04
Built in kol-ds-ui, code only, not published (needs kol-theme minor and kol-component minor). State 🟠 addressed.
Measured on the showcase previews (`Menu?variant=long`, `Button?size=lg`, `ButtonGroup`, kolbox dark and light), script `_local/tmp/013-fxr-tickets-plan-94-menu-button-input/button.mjs`:
1. Menu trigger hover: the field fill (`--kol-menu-trigger-hover-bg: var(--kol-ui-field)`, fg-06 in dark). That is 56 on Figma's 44 grey rail ground, as Figma; 43 on the preview's darker page ground. Unset themes keep no hover, as before.
2. Not built: the 13 / 22 at 550 is not MenuTrigger's type (it draws the UI text 11 / 16); it is the `kol-ui-document` role fxr puts on its label (13 / 22 at the title weight). 13 / 24 at 500 is no role on the type ramp (`15-type-ramp.md`, ui set), so it needs his ruling before it is a role.
3. Trigger corners: already 4 on a KOL MenuTrigger under kolbox (measured 4); the 5 fxr read is not KOL's.
4. A long name: the label truncates, the chevron stays inside the 200 trigger (MenuTrigger wraps a chevron trigger's label; Button lets its icon row shrink; `.kol-btn-svg` never shrinks).
5. Pill: already a prop, `radius="full"`. Under kolbox it is now 16 in at each side: lg 32 high, corners full, the field fill, the 16 glyph 16 in, the label 8 after it, 16 to the end.
6. Joined group corners 5 (`--kol-btn-group-r`, the pressed cell too).
Focus ring: none under kolbox (one theme rule, `outline: none` on every `:focus-visible` but a `variant="field"` button, and the box-shadow rings of ViewToggle, MediaTile and the card; the checkbox's ring var to 0). Measured: Button after a press and after Tab, MenuTrigger after Escape, a group cell after Tab, all `outline none`. Not covered: SliderStops' thumb, whose focus look is its selected look.
Files: `packages/theme/kol-components-atoms.css`, `kol-components-molecules.css`, `packages/component/src/atoms/Button.jsx`, `molecules/Menu.jsx`, previews `Menu.jsx` (`long`) and `Button.jsx` (pill), inventory and control chrome docs.

## Build note 2026-12-05
Focus ring re-ruled (plan-2026-12-05-closing-type-float-tickets W4.2, his "yes"): no ring after a mouse press, the part's own ring when the keyboard reaches it, kolbox like every theme. The kolbox blanket (`outline: none !important` on every `:focus-visible`, and the box-shadow rings of ViewToggle, the card and MediaTile) is out of `kol-components-atoms.css` (kept in `_local/retired/133-kolbox-focus-blanket/`); no `:focus:not(:focus-visible)` rule was needed, every ring already draws on `:focus-visible` only. The checkbox's ring is back (1px accent, 4 off). Measured on the showcase, kolbox dark and light (`_local/tmp/017-closing-theme/probe.mjs focus`): after a mouse click Button, Input, menu trigger, ButtonGroup cell, checkbox and ViewToggle draw no outline and no shadow (6 of 6); after Tab, Button, menu trigger, group cell and checkbox draw `outline: 1px solid` in the accent, ViewToggle its inset 2px shadow (5 of 6). The Input draws no outline in any theme: its focus is the field's own line (the label's 1px outline), after a click as after Tab, kept as ruled. The default theme's six are unchanged, before and after. The "no ring at all" item of Done when is withdrawn by this ruling.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0 and kol-component 0.405.0**, confirmed on the registry 2026-12-05. Items 1 and 3 to 6 shipped: the trigger's hover takes the field fill, corners 4, a long name cut with the chevron kept, the pill as `radius="full"` 16 in at each side, joined corners 5. Item 2 (the trigger label 13 / 24 at 500) not built, by his ruling of 2026-12-04: "no" (relayed by the main thread). The focus ring: on Tab only, as every theme (ruled 2026-12-05; "no ring at all" withdrawn). In the changelogs of both versions.

**Remainder in kol-fxr:** bump kol-theme 0.252.0 and kol-component 0.405.0; delete the Home trigger patch in `HomeRail.jsx` and `PILL` in `Home.jsx` (use `radius="full"`); the trigger label keeps fxr's own type; rerun fxr's checks.

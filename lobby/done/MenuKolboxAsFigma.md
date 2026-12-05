# MenuKolboxAsFigma — Menu (kolbox): nine changes to match Figma's menu

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/086-ticket-1-menu.png`
**How each row was checked, 2026-12-04:** "KOL" was measured in fxr's built app with fxr's patches removed (scripts `kol.mjs` and `kol2.mjs` in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`). "Figma" was read from Figma's own page in Chrome (computed styles). A row checked any other way says so.

## What is asked

| # | Thing | KOL, measured | Figma, measured |
|---|---|---|---|
| 1 | Panel corners | 12 | 13 |
| 2 | Row corners | 4 | 5 |
| 3 | Space above and below the line between groups | 4 | 7 |
| 4 | A row whose submenu is open, while the pointer is inside the submenu | solid accent, 12, 140, 233 | dim: white at 5% on the panel |
| 5 | Submenu position | 4 right of the panel, its top level with the parent panel's top (74 above its row in the menu measured) | 4 right of the panel, its top 8 above its own row's top |
| 6 | Group label | text 8 in from the panel, 11 / 15 at 400 | text 16 in from the panel, 11 / 16 at 450. Same colour (white at 70%), same 24 height |
| 7 | Icon column | 16 wide | 24 wide, the icon centred |
| 8 | A taller row | one height, 24 | Figma's Create menu ("More"): rows 40 high, corners 5, a 24 icon column 16 in, 7 above and below the line |
| 9 | The trigger's wrapper | `inline-flex`, so a trigger cannot fill its row | n/a: fxr's Home button fills the rail's head and passes `rootClassName` to do it |

## Already right in KOL, no change asked
- A hovered row: solid accent 12, 140, 233 in both.
- Row height 24, row inset 8, label type 11 / 16 at 450, label colour.

## What fxr patches today
`kol-fxr/src/editor/ui/HomeRail.jsx` and `kol-fxr/src/editor/pages/Home.jsx` (the two menus' `panelClassName`), `kol-fxr/src/editor/kolbox.css` `.kol-menu-panel` (the submenu's position).

## Wrong in fxr's patches, do not copy
- fxr makes every lit row dim. That is only right for item 4.
- fxr gives the 40 row corners 6. Figma's are 5.

## Not asked
A submenu at a short window flips further than needed (plan 91 11.1). Not checked in Figma, so not in this ticket.

## Done when
- [ ] Items 1 to 8 read from a page using the published Menu equal the Figma column within 1px.
- [ ] fxr's patches are deleted and its checks still pass.

## Build note 2026-12-04
Built in kol-ds-ui, code only, not published (needs kol-theme minor and kol-component minor). State 🟠 addressed: on disk, not installable yet.
Measured on the showcase preview (`/components/preview/Menu?variant=groups|rows|tall`, kolbox dark; light the same geometry), script `_local/tmp/013-fxr-tickets-plan-94-menu-button-input/menu.mjs`:
1. Panel corners 13 (`--kol-menu-r: var(--kol-radius-13)`).
2. Row corners 5 (`--kol-radius-5`).
3. 7 above and below the group rule.
4. The open submenu's row while the pointer is in the submenu: fg-06 (white at 6% in dark, the nearest stop of the ladder; there is no 5). With the pointer on the row it stays solid accent.
5. Submenu 4 right of the panel, its top 8 above its own row's top (`--kol-menu-flyout-on-row: 1`, `--kol-menu-flyout-dy: -8`).
6. Group label 11 / 16 at 450 (the label weight), 24 high, its text 16 in from the panel. The text was already 16 in on a KOL `MenuLabel`; fxr's 8 is its own heading, not the KOL label.
7. Icon column 24, the glyph centred (`--kol-menu-icon-w`, the `w-4` utility left the row so the theme can size it).
8. `Menu size="lg"`: rows 40, corners 5, the 24 icon column 16 in, 7 about the rule.
9. Not built: `rootClassName` already replaces the wrapper's `inline-flex`; passing it is the way to fill a row.
Files: `packages/theme/kol-components-molecules.css`, `packages/component/src/molecules/Menu.jsx`, `MenuItem.jsx`, `showcase/src/previews/Menu.jsx` (the `tall` preview), inventory and tokens docs.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0 and kol-component 0.405.0**, confirmed on the registry 2026-12-05. Items 1 to 8 shipped as built 2026-12-04: panel corners 13, rows 5, 7 about the group rule, the open submenu's row dim (fg-06, the nearest stop to white at 5%), the submenu 8 above its row, the group label 11 / 16 at 450 and 16 in, a 24 icon column, `Menu size="lg"` with 40 rows. Item 9 needs no build: `rootClassName` already replaces the wrapper. In the changelogs of both versions (kolbox Menu; Menu `size="lg"`).

**Remainder in kol-fxr:** bump kol-theme 0.252.0 and kol-component 0.405.0; delete the two menus' `panelClassName` patches in `HomeRail.jsx` and `Home.jsx` and the `.kol-menu-panel` submenu rule in `kolbox.css`; the Create menu takes `Menu size="lg"`; the Home trigger keeps passing `rootClassName`; rerun fxr's checks.

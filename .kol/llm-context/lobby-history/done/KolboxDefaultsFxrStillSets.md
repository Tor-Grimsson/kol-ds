# KolboxDefaultsFxrStillSets — kolbox: the defaults fxr still sets on KOL controls

**Staged:** 2026-12-05 · from a kol-fxr session (after the nine plan 94 tickets were adopted on kol-theme 0.252.1 and kol-component 0.405.1)
**His word, 2026-12-05:** *"these are ds components with overwrites?"* kol-fxr is the only app on the kolbox skin, so a kolbox default that fxr has to set again is a default that is wrong. He approved this ticket.
**How each row was checked:** kol-fxr's built app, kolbox dark, Chrome, 1680 by 898 at 1x, once with fxr's override and once without (`~/dev/projects/kol-fxr/_local/tmp/047-nine-tickets-return/`, `before.txt` against `after.txt`, measured on kol-theme 0.252.0 and kol-component 0.405.0; neither later patch version touched these).

## What is asked

Each row is a KOL control that fxr still overrides. The ask is that kolbox draws the right column with nothing set by fxr.

| # | Control | KOL under kolbox, measured | What fxr sets, and draws |
|---|---|---|---|
| 1 | Input, the label before the value (`.kol-input-lead`: X, Y, W, H in the right rail) | JetBrains Mono 12 / 16 at 400 | Inter 11 / 16 at 400, through `--kol-input-affix-font`, `-size`, `-lh`. The value beside it is Inter 11 / 16 since 0.252.0, so the label and the value are two faces in one field |
| 2 | AccountMenu `compact`, the cut round the picture | `--kol-account-chip-cut-color: var(--kol-surface-primary)`, 29, 32, 33 | the rails' ground, `--kol-surface-secondary`, 40, 40, 40. On a rail the default draws a dark ring, not a gap. Every chip fxr draws sits on a rail |
| 3 | Button `radius="full"` with a node before the label (an `IconFrame` tile as a child) | 0 between the tile and the label | 8, by `gap-2!`. `iconLeft` takes an icon name only; a tile cannot go through it |
| 4 | MenuTrigger `chevron`, the chevron after the label | 8 after the label | 3 after the label and 7 from the edge (`--kol-btn-gap: 3px`, `--kol-menu-trigger-chevron-pr: 7px`), from Figma's header (plan 91 2.2) |
| 5 | MenuTrigger, open | a 1px border appears (`--kol-btn-pressed-border-w: 1px`), the mark, name and chevron move 1 right | no border, nothing moves (`--kol-btn-pressed-border-w: 0px`). Low: he does not mind 1px, but the override is there |
| 6 | Menu, a row with an icon | the label 8 after the 24 icon column (48 from the panel's edge) | the label 4 after it (44 from the edge), by `[&_.kol-menu-row]:gap-1`, Figma's Home menu (plan 91 2.4). The `lg` Create menu is right at 8 |
| 7 | Menu, the line between groups | 68, 68, 68 (the edge line) | the ink at 12% (`--kol-menu-rule-ink: var(--kol-fg-12)`), his picture 03 (plan 93 1.2) |

## What fxr patches today
- `kol-fxr/src/editor/kolbox.css`: the `[data-rail="right"] .kol-input` rule (row 1), the `.kol-account-chip` line (row 2).
- `kol-fxr/src/editor/pages/Home.jsx`: `PILL = 'gap-2!'` (row 3).
- `kol-fxr/src/editor/ui/HomeRail.jsx`: the Home trigger's class (rows 4, 5), the Home menu's `panelClassName` (rows 6, 7).

## Not asked
- The Home trigger's corner, 4 against the 5 fxr sets on every other kolbox button: fxr's own two rules, not KOL's.
- The trigger's label type (13 / 22 at 550): ruled fxr's own, 2026-12-04.

## Done when
- [x] Rows 1 to 7 read from fxr's built app equal the right column with fxr's override deleted.
- [x] fxr's five patches above are deleted and its checks still pass.

## Build note 2026-12-05

Built in kol-theme 0.253.0 and kol-component 0.406.0 (not published). Every row is a value kolbox sets on a variable the part already reads, except row 3 (a theme rule for every theme) and row 6 (one new variable, `--kol-menu-row-gap`, read by MenuRow, unset 8). Measured with Playwright on the showcase, kolbox dark and light, no consumer override (`_local/tmp/023-kolbox-defaults/`, `before.json` against `after.json`):

| # | Measured | Before | After | fxr can delete |
|---|---|---|---|---|
| 1 | `.kol-input-lead` face | JetBrains Mono 12 / 16 at 400 | Inter 11 / 16 at 400 | `kolbox.css`, the `[data-rail="right"] .kol-input` rule |
| 2 | the chip's cut colour, dark / light | 29, 32, 33 / 247, 246, 240 | 40, 40, 40 / 246, 244, 234 (surface secondary) | `kolbox.css`, the `.kol-account-chip` line |
| 3 | pill, tile to label | 0 | 8 (every theme; a square Button stays 0) | `Home.jsx`, `PILL = 'gap-2!'` |
| 4 | chevron trigger, after the label / from the edge | 8 / 10 | 3 / 7 | `HomeRail.jsx`, `[--kol-btn-gap:3px] [--kol-menu-trigger-chevron-pr:7px]` |
| 5 | labelled trigger open, border / shift | 1px / 1 | 0px / 0 | `HomeRail.jsx`, `[--kol-btn-pressed-border-w:0px]` |
| 6 | icon row, after the icon column / from the panel's edge | 8 / 48 | 4 / 44 (`lg` stays 8) | `HomeRail.jsx`, `[&_.kol-menu-row]:gap-1` in `panelClassName` |
| 7 | group rule ink | the edge line, 68, 68, 68 | `--kol-fg-12` | `HomeRail.jsx`, `[--kol-menu-rule-ink:var(--kol-fg-12)]` in `panelClassName` |

The default theme computes the same before and after on rows 1, 2, 4, 5, 6 and 7. Row 3 changes a pill in every theme by design. Row 6 needs both packages; with kol-theme 0.253.0 on an older kol-component the row stays at 8. The Home trigger's `[--kol-btn-r:var(--kol-radius-4)]` stays fxr's (Not asked).

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.253.0 and kol-component 0.406.0**. The seven kolbox defaults as built (the Build note table), confirmed on the registry 2026-12-05. kol-fxr measured all seven rows equal in its built app with its five patches deleted (kolbox dark, Chrome, 1680 by 898; build, checks, controls and docs:check green).

**Remainder in kol-fxr:** none.

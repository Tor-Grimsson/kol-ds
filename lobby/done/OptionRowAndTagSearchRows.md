# OptionRowAndTagSearchRows — OptionRow and Tag: the search panel's rows

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/090-ticket-5-optionrow-and-tag.png`
**Where the numbers come from:** "page" = read from Figma's own page in Chrome on 2026-12-04 (computed styles, 1680 wide). "picture" = measured from his screenshot. "his word" = he said it. Anything else is marked.

## What is asked
Four changes, all read from Figma's file search panel.

| # | Thing | KOL today | Figma | Source |
|---|---|---|---|---|
| 1 | OptionRow, one line (lg) | 40 with a 16 tag; 46 once the tag is 24 | 40 | page |
| 2 | OptionRow, two lines (lg) | 54 | 48 | page |
| 3 | OptionRow's leading mark | hugs the mark; the label 8 after it | a 24 column, the mark centred; the label 12 after the column | page |
| 4 | OptionRow's hint | mono 12 | the row's own type, 11 / 16 at 450, white at 70% | page |
| 5 | Tag used as a filter chip | 16 high, a pill, 10 px uppercase mono | 24 high, 8 a side, corners 6, fill 56, 56, 56, the row's type, as written (not uppercase) | page |

## What fxr patches today
`kol-fxr/src/editor/ui/HomeRail.jsx`, the search panel's `<section>`: row padding 7, the chip's height, corners, fill and type, the hint's type; the leading column is a wrapper fxr adds.

## Done when
- [ ] The five rows read from a page equal the Figma column within 1px.
- [ ] fxr's class list on the search panel is deleted.

## Build note 2026-12-04
State 🟠 `addressed`: built in kol-ds-ui, code only, not published (kol-component, kol-theme). Measured on the showcase's OptionRow page, kolbox, size lg, dark and light (Playwright computed styles):
- 1: one line with a 24 chip, 40 (lg pad `--kol-option-row-py-lg`, kolbox 7; unset 10, so the default theme is unchanged).
- 2: two lines, 48.
- 3: lg's mark in a 24 column, the label 12 after it (`--kol-option-row-lead-w` / `-lead-mr` on `.kol-option-row--lg`, kolbox only).
- 4: the hint Inter 11 / 16 at 450, fg-72 (the ladder's stop for white at 70%); its own rule `.kol-option-row-hint`, unset the mono 12 at fg-48.
- 5: a `Tag` inside an OptionRow under kolbox: 24 high (`--kol-ctl`), 8 a side, corners 6, the field fill, the row's type and ink, not uppercase. Scoped to a Tag in a row, so fxr's other tertiary tags (file tags, the plan chip) keep their look.
fxr can drop its class list on the search panel's `<section>` and the two `mr-1 flex w-6 justify-center` wrappers on that bump.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0 and kol-component 0.405.0**, confirmed on the registry 2026-12-05. The five rows as built 2026-12-04: lg 40 with a 24 chip and 48 with two lines, a 24 leading column with the label 12 after it, the hint in the row's type (`.kol-option-row-hint`), a Tag in a row 24 high, 8 a side, corners 6, the field fill, not uppercase. In the changelogs of both versions.

**Remainder in kol-fxr:** bump kol-theme 0.252.0 and kol-component 0.405.0; delete the class list on the search panel's `<section>` in `HomeRail.jsx` and the two `mr-1 flex w-6 justify-center` wrappers.

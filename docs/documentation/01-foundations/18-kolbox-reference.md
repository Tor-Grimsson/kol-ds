---
title: Kolbox reference
type: reference
status: canonical
created: 2026-12-06
updated: 2026-12-13
verified: 2026-12-06
description: Kolbox's values read live off kol-fxr
aliases:
  - kolbox-reference
  - kolbox-values
  - fxr-reference
covers:
  - surfaces
  - lines
  - ink roles
  - type roles
  - sizes
  - controls
  - menus
  - windows and popovers
  - focus
  - fxr parts against KOL parts
sources:
  - packages/theme/kol-color.css
  - packages/theme/kol-design-tokens.css
  - packages/theme/kol-type-ui-classes.css
  - packages/theme/kol-components-molecules.css
  - ../kol-fxr/src/editor/kolbox.css
tags:
  - domain/tokens
  - domain/color
  - domain/typography
related:
  - "[[19-styles|The two Styles]]"
  - "[[13-tone-lookup|tone lookup]]"
  - "[[09-sizes|sizes]]"
  - "[[10-opacity|opacity]]"
  - "[[03-typography|typography]]"
---

# Kolbox reference

Both Styles side by side, every value computed: [[19-styles|The two Styles]].

What Kolbox looks like, read off kol-fxr's own screens with `getComputedStyle`, and the KOL variable
that carries each value. This is the sheet media and every other Kolbox page is measured against
(plan-2026-12-06-media-kolbox W4).

**Corners are 4 in KOL, not the 5 measured below** (his word 2026-12-13: "4 px is better then 5px"). Every "radius 5" in these tables is fxr's value as read; KOL's controls, menu rows, tooltips and wells draw 4. **A measured 13 is 12 in KOL** (his word 2026-12-16): menus, the tool dock and the file cards draw 12, as windows do.

**How it was read.** fxr at 1440 by 900, dark (its default), on 2026-12-06: Home (`/#/home`), the
editor on Poster draft (`/#/editor`), its nine menus, the search popover, the colour picker, the style
editor, Sign in and the Media window. Light was not read live: its values are kol-theme's kolbox
light block (`kol-color.css`). Pictures: `_local/trash/_media/167-kolbox-reference/`.

**Columns.** *fxr* is the live value. *Read on* names the element. *KOL variable* is what carries it in
kol-theme, or **none yet**. *Media* is media's value under Kolbox (5218, the same day): **same**, or
what differs.

## Surfaces

| Role | fxr | Read on | KOL variable | Media |
|---|---|---|---|---|
| Page ground (rails and main, one fill) | `#282828` | Home's rail `aside` and main; the editor's rails | `--kol-surface-secondary` | same |
| Menu panel | `#1d2021` | every `.kol-menu-panel` | `--kol-menu-bg` (`--kol-ui-field`, the button's own fill, 2026-12-28, in place of fxr's colour; `.kol-menu-panel--tertiary`, `--sunken`, `--primary`, `--secondary` pick another) | same (2.1) |
| Floating surface (dock, search popover) | `#282828`, radius 13, the four-part shadow | the tool dock, Home's search | `.kol-kolbox-surface`, `--kol-menu-shadow` | none drawn |
| Window and popover panel | `#282828`, radius 12, the same shadow | Sign in, colour picker, style editor, Media window (`.kol-panel-shell`) | `.kol-panel-shell` | MediaPicker: see 5.1 |
| Canvas | `#393939` | the editor's canvas | `--kol-ui-canvas` | not used (5.2) |
| Field fill | white 6% | Search field, colour row, Position fields, Design tab | `--kol-ui-field` (`--kol-fg-06`) | same |
| Strong fill (active tab in a filled track) | white 24% | the colour picker's Custom tab | `--kol-ui-field-strong` (`--kol-fg-24`) | not used |
| Selected row | `#394360` (57 67 96) | Home's Recents row, 224 by 28 | `--kol-ui-selected` | same (1.2) |
| Glyph on the selected tile | `#7cc4f8` | the editor's nav rail, current page | **none yet** (fxr's `--fxr-accent-on-selected`) | not used |
| Accent (primary button, picked tool) | `#0c8ce9` | Export, the Select tool | `--kol-accent-primary` | same |
| Well (view toggle) | white 6%, radius 5; its picked segment `#1d2021`, 24 by 24 | Home's grid and list toggle | **none yet** (fxr reads `kol-btn-group--icons-sunken`) | `#282828`, no well (5.2) |
| Swatch frame (file kind) | the kind's palette colour, 16 by 16, radius 2 | Home's file rows | `--kol-palette-*` | not used |

## Lines

| Role | fxr | Read on | KOL variable | Media |
|---|---|---|---|---|
| Region line (rail edge, rail head, section top, popover rule, dock divider) | 1px `#444444` | `aside::before`, the rail head's `::before`, `.kol-section--kolbox::before`, `.kol-color-popover-rule--kolbox`, the dock's 1 by 24 divider | `--kol-ui-line` | same (1.1) |
| Outlined field edge | 1px `#444444`, radius 4 | All types, Last modified, the bucket MenuDropdown | `--kol-ui-line` | same |
| Menu divider | 1px white 12%, the panel's full width, 7 above and below | the account, file and More menus, the Move to submenu | `--kol-menu-rule-ink` (`--kol-fg-12`), `--kol-menu-rule-my` | same |
| Caret (MenuDropdown chevron) | 8 by 8, stroke 1px on screen (non-scaling), `#b2b2b2` | All types | `--kol-oq-64`, `.kol-dd-caret` | 0.75px on screen (5.3) |
| Icon stroke | 1 in a 24 box, drawn at 16, `#b2b2b2` | Home's rail icons | `.kol-kolbox-icon` | same |
| Focus | 1px solid `#b2b2b2`, offset 0, on `:focus-visible` only | a colour swatch reached by Tab; a MenuDropdown opened by mouse draws none | **none yet**: fxr forces it (`kolbox.css`, `outline-color: var(--color-muted) !important`); KOL draws `--kol-focus-ring`, the accent | accent (7.1) |

## Ink roles

| Role | fxr | Read on | KOL variable |
|---|---|---|---|
| Text | `#ffffff` | rows, values, headings | `--kol-surface-on-primary` |
| Muted (column heads, meta, keys, crumbs, idle tabs, dimmed rows) | `#b2b2b2` | Name, Size, `⌘S`, Drafts, Prototype, Tune | `--kol-oq-64` |
| Hint (a filter's help text) | white 72% | Filter by resource type | `--kol-fg-72` |
| Header name, dimmed | white 80% | Home's `Home` | **none yet** |
| On accent | `#ffffff` | Export | `--kol-accent-on-primary` |
| Link | `#8ec07c` | Sign up | `--kol-palette-teal` |

A dimmed row is the muted ink, never opacity: Tune and Morph in Effects + are `#b2b2b2` at full opacity.

## Type roles

Every Kolbox text is Inter but the display sizes (`kol-sans-display-*`) and the wordmark, which are TG Rot Condensed. Mono appears in fxr only where it is a defect (the Media window's count
line, P23) or a file key. Ordered so each reads below the one above; this is the map W6 reads.

| # | Role | fxr | Read on | KOL variable | Media |
|---|---|---|---|---|---|
| 1 | Page title | Inter 13/22, 550, white | the editor's `Poster draft`, Home's `Home` (white 80%) | `.kol-ui-document` (`--kol-ui-document-*`) | 13/22 550, the title and a rail's title (`.kol-rail-head-title`) |
| 2 | Current crumb | Inter 13/22, 450, white, 0.005em | Home's `Recents` header, the Media window's last crumb | the crumb role | same |
| 3 | Crumb | Inter 13/22, 450, `#b2b2b2` | the Media window's `Media` and `/` | the crumb role | same |
| 4 | Section heading | Inter 11/16, 550, white | Page, Layers, Position, Starred | `.kol-ui-section`, `--kol-ui-title-weight` 550 | the Rail's section headings (`.kol-settings-heading`) |
| 5 | Row name, strong | Inter 11/16, 550, white | Home's file names | `--kol-ui-row-strong-weight` | not used |
| 6 | Row, value, control text | Inter 11/16, 450, white, 0.005em | rail rows, menu rows, X and Y values, buttons | `.kol-ui-row`, `--kol-ui-list-row-weight` 450, `--kol-ui-text` | same |
| 7 | Control label (a field's lead) | Inter 11/16, 400, `#b2b2b2` | Position's `X`, `Y` | `--kol-ui-lead-weight`, `--kol-ui-meta-ink` (read by `--kol-label-*`) | the settings labels, as written |
| 8 | Column head, meta, menu group label | Inter 11/16, 450, `#b2b2b2` | Name, Size, `14.8 KB`, `Not signed in` (menu head) | `--kol-ui-meta-*`, `--kol-ui-meta-ink`; `--kol-menu-label-*` | the count line, the window's sizes and status (`.kol-media-picker-meta`) |
| 9 | Key | Inter 11/16, 450, `#b2b2b2`, right-aligned | `⌘S`, `⌥⌘⏎`, `⌘,` | `--kol-menu-kbd-*` | a menu's keys. The Shortcuts tab's keys are the key mark itself since 2026-12-08 (`KbdKeys`, SettingsSections `type: 'key'`; `.kol-settings-key` is gone) |
| 10 | Small meta | Inter 11/15, 400, `#b2b2b2` | Recent (search), `%` | `.kol-ui-help`, `--kol-ui-meta-ink` | not used |
| 11 | Canvas label | Inter 10/14, 500, `#b2b2b2` | the frame's `Frame` | fxr's own (`text-meta`) | not used |

Preview roles (media's preview pane; fxr has none): the name takes row 5, a label row 8, a value
row 6. These are assigned by role, not read.

## Sizes

| Role | fxr | Read on | KOL variable |
|---|---|---|---|
| Control height | 24 | Dropdowns, fields, tabs, menu rows | `--kol-ctl` (`--kol-ctl-24`) |
| Large control | 32 | Home's Design and More pills, Export, the Search field, tool slots | `--kol-ctl-32` |
| Menu row, large menu | 24; 40 in More (`kol-menu-panel--lg`) | every menu | `--kol-menu-row-h` |
| Rail row | 28 selected box, 32 pitch | Home's places | `--kol-rail-row-h` (NavRow `sm`) |
| List row | 48 | Home's file list | drawn by the list's own row |
| Rail width | 240 (nav strip 49) | Home and the editor | `--kol-rail-docked-w`, `-collapsed` |
| Rail head | 48, 64 in the editor (title over crumb) | rail tops | drawn by RailHeader |
| Section | 16 under, its line on top, title 16 in | the right rail | `.kol-section--kolbox` |
| Windows | Sign in 480, Media 820 by 656, style editor 320, colour picker 240 | as named | `--kol-modal-w` 480, `--kol-popover-w` 240, `--kol-window-media-w` and `-h` (MediaPicker), `--kol-popover-w-lg` 320 |
| Search popover | 380 | Home's search | `--kol-search-popover-w` |

## Controls

| Control | fxr | Read on | KOL |
|---|---|---|---|
| Button, filled | 24 or 32, radius 5, fill white 6%, 0 border, label 11/16 450 | Done, Cancel; Home's pills (radius full) | `.kol-btn`, `--kol-btn-r` (fxr sets 5, kol-theme 4) |
| Button, primary | `#0c8ce9`, radius 5, label white | Export, Use, Sign in | `.kol-btn` primary |
| ToolSplit | 32 by 32 main plus 16 menu half, radius 5 split, no fill at rest; the picked tool fills accent | the play button, the dock's tools | `.kol-btn-split-*` |
| MenuDropdown, outlined | 24, 1px `#444`, radius 4, padding 7 and 3, label 9 in | All types, Last modified, Media's bucket | `.kol-dd-field--outlined` |
| MenuDropdown, filled | 24, radius 4, no fill at rest, fill white 6% while open, no border | the zoom `63%` | `.kol-dd-field--filled` |
| MenuDropdown, the plain select | 24, the field fill as the Input (white 6% dark, ink 8% light), radius 4, no line; `variant="outline"` the 1px line on no fill | every plain `MenuDropdown` (not `variant="kolbox"`) | `.kol-dd-trigger`, filled in both Styles since 2026-12-12 |
| Field | 24 (32 for search), fill white 6%, radius 5 (8 for search), 0 border; value Inter 11/16 450 | Position, Search | `.kol-input`, `--kol-input-r` (fxr sets 5, kol-theme 4) |
| Colour row | 24, fill white 6%, radius 4, swatch 14 radius 2, hex uppercase | Page, Fill | `.kol-color-row-*` |
| Tabs, open track | track transparent, padding 4, radius 8 (the tab's 4 plus the padding, 2026-12-08); active tab white 6%, radius 4; idle ink `#b2b2b2` | Design, Prototype | `.kol-tabs-track--md` |
| Tabs, filled track | track white 6%, radius 6 (the tab's 4 plus its padding of 2, 2026-12-08); active tab white 24% | the colour picker's Custom, Libraries | `.kol-tabs-track--sm` |
| Tag (chip) | 24, radius 6, fill white 6%, no border, Inter 11/16 450, no forced case, padding 8 | the search popover's Type:, By:, In: | `.kol-tag--tertiary.kol-tag--sm`; media's Tags field is not this (7.4, 7.5) |
| Option row | 40, radius 4, padding 7 and 8, hint right in white 72% | the search popover's filters | `.kol-option-row--lg` |

## Menus

One panel for all nine: `#1d2021`, radius 13, padding 8, no border, the four-part shadow, at least 160
wide, 4 under its trigger, a submenu 4 beside its row. Rows 24 (40 in a large menu), radius 5,
padding 8, Inter 11/16 450 white; the lit row is the accent. Every value is a `--kol-menu-*` variable
under Kolbox (`kol-components-molecules.css`).

Row anatomy, x from the panel's edge: a check 12 wide at 18, its label at 40; an icon 16 at 20, its
label at 44; a check and an icon both, check 18, icon 40, label 64; in a large menu the icon at 20 or
22, the label at 48; a key right-aligned in `#b2b2b2`; a submenu chevron 8 at the row's end.

| # | Menu | Trigger | Rows | Parts | Variant (8.1) |
|---|---|---|---|---|---|
| 1 | Home's account | `Home ⌄` | icon rows; Settings… `⌘,` | head: 40 avatar over the name, 108 tall; two dividers | icon |
| 2 | Home's sort | Last modified | ✓ Last modified, Created, Name | none | choice |
| 3 | A file's right-click | context menu | icon rows; Move to › | submenu: ✓ Drafts, divider, New folder… | icon |
| 4 | Not signed in | the account chip | Sign in… (icon) | head: a grey label, `--kol-menu-label-*` | icon |
| 5 | The editor's file | `Poster draft ⌄` | Save `⌘S` … Files… `⌘O` | three dividers | plain |
| 6 | The play split | ToolSplit's menu half | ✓ ▷ Present `⌥⌘⏎`, Preview `⇧Space` | none | choice with icons |
| 7 | Zoom | `63% ⌄`, the filled MenuDropdown | Zoom in `⌘+` … Zoom to 100% `⌘1` | head: a 24 field (`.kol-input` sm) | plain |
| 8 | Effects + | the section's plus | icon rows, four with ›, Tune and Morph dimmed | none | icon |
| 9 | Home's More | the More pill | 40-high rows, coloured app tiles, icon rows | one divider | icon, large |

## Windows

| Part | fxr | KOL part | Answer |
|---|---|---|---|
| Window head | 40 high, padding 8 8 8 16, title Inter 11/16 550 | `.kol-panel-shell` header | same |
| Sign in | 480, Input 32, Cancel and Sign in 24, link teal | `ModalDialog`, `Input`, `Button`, `Link` | fxr composes KOL parts: nothing to build |
| Style editor | 320 by 144, panel shell, name field, colour row, Done, Delete style | `PopoverPanel`, `ColorInputRow`, `Button` | fxr composes KOL parts (`Styles.jsx`): nothing to build |
| Colour picker | 240 by 487 (399 in a shorter window), panel shell, filled tab track, spectrum, hex and alpha fields, a `#444` rule, swatch grid | `PickerFill`; fxr's `PopoverPaint.jsx` is it carried class for class | ruled (10.1): KOL's is the one picker; fxr's four other paint kinds stay fxr's |
| Search popover | 380, field 32, Type: By: In: chips with hints, Recent rows | `SearchPopover` (10.1) | built, read live equal |
| Home rail | 240, account head, search, places, Starred, account chip | `HomeRail` (10.1), on `NavRow` with `iconColor` and `lit` | built, read live equal |
| Media window | 820 by 656, panel shell, bucket MenuDropdown, crumbs, columns, count, slider, Cancel and Use | fxr's own `WindowMediaPicker.jsx`; KOL's `MediaPicker` (3.1) | **differs**, and fxr's own carries P8 (a darker `#1d2021` listing well, radius 4, no region lines) and P23 (a mono count): measure against the page rule in 5.1, not against this window |

## Overrides

fxr's `src/editor/kolbox.css` sets three things over kol-theme, so KOL's Kolbox and fxr's screens
differ there until KOL takes them:

- Control corner 5 (`--kol-btn-r`, `--kol-input-r`); kol-theme's Kolbox sets 4.
- Focus in the muted ink at any element (`!important`); kol-theme draws the accent.
- A menu's empty check column kept on icon rows when another row is checked (menu 6). KOL's `choice` list holds it since 8.2; fxr's rule can retire.

## Related

- [[13-tone-lookup|Tone lookup]] for the control tones
- [[09-sizes|Sizes]] for the height ladder
- [[10-opacity|Opacity]] for the `fg` and `oq` ladders
- [[03-typography|Typography]] for the type classes

---
component: MenuTrigger
source: kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141
staged: 2026-12-03
status: draft
deps: [MenuTrigger, Menu, Avatar, Button]
---

# MenuTriggerLeadingAndMenuHead

A leading slot and a chevron on `MenuTrigger`, and a `head` slot on `Menu`. From kol-fxr plan 90 § 1.3 (gap 2). The user's answer: no "workspace" name in KOL; slots on `MenuTrigger` and `Menu`. Not to be built as a `WorkspaceSwitcher` change.

## Purpose
Figma's file browser heads its rail with the team's logo and name: a 32 trigger (logo, name, small chevron) that opens a menu headed by the logo at 40 with the name under it. fxr's Home rail head and its right rail's title menu both need the trigger; Home needs the head.

## Why (fxr places)
- `src/editor/ui/HomeRail.jsx:128-141` (HomeHead): `Button variant="kolbox" tone="ghost" className="gap-1.5! px-2! text-section! text-text!"` with "Home" and your icons' `chevron-down`, a `Menu` anchored to it with `groups`.
- `src/editor/ui/RightRail.jsx:36-38`: the rail title as a menu, `Button ... className="-ml-2 gap-1.5! px-2! text-rail-title! text-text!"` with the title and a chevron (title 14 / 20 at the title weight).
- Measured in Figma (plan 90 table, his screenshots at 2x, halved):
  - trigger 32 tall; a round logo of 24 with a 1 px ring, 4 in from the left; gap 9; the name 12 or 13 px semibold (cap height 9); a small chevron, 10 in from the right.
  - menu 232 wide (8 past the search field's right edge), right under the button (at most 1), radius 12, 1 px border; a round logo of 40 centred at its head with the name under it; rows 24 tall, inset 8, label 44 from the menu's edge.

## KOL today (0.395.0, `packages/component/src/molecules/Menu.jsx`)
- Lines 40-47, `MenuTrigger`: always `Button variant="tab" size="sm"`; `size` is destructured and dropped; a labelled trigger takes `icon` as `iconLeft` and has no chevron. `iconComponent` as a node drops in verbatim for any glyph (`atoms/Button.jsx:167`), so a leading Avatar works only by passing a dummy `icon` name, and would also replace a right glyph.
- Lines 129-134 and 291-296, `Menu`: `children` sit above the rows inside the same scrolling column (`MenuList`); there is no head part with a layout of its own.
- kolbox already ships radius 12, 8 in, rows 24 (`packages/theme/kol-components-molecules.css:2992-3010`); width is `minWidth` at the call site.
- `molecules/WorkspaceSwitcher.jsx:16-18`: a plain `Dropdown`, no logo, no head. Leave it.

## Anatomy
```
MenuTrigger (32)
  leading  (the caller's node: Avatar 24 ring)
  label
  chevron  (12 box)
Menu
  head     (above search and rows, does not scroll with them)
    MenuHead: avatar (40, centred), label under it
  rows
```

## Variants
None. Slots and one boolean.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `MenuTrigger` `leading` | ReactNode | none | a node before the label, in place of `icon` (OptionRow's word) |
| `MenuTrigger` `chevron` | boolean | false | the small chevron after the label |
| `MenuTrigger` `size` | Button sizes | `'sm'` | honoured, so kolbox `lg` gives 32 (ticket `ButtonControlSize32`) |
| `Menu` `head` | ReactNode | none | above the search and rows, outside the scroll |
| `MenuHead` `avatar`, `label` | ReactNode, ReactNode | | the head's layout: avatar centred, label under it |

## Styling
- Trigger at 32: padding-left 4 (so a 24 leading sits 4 in), gap 9 between leading and label, padding-right 10 to the chevron's box. Label the UI text at the title weight; Figma reads 12 or 13 semibold, decided for review against kolbox's 11 / 16 (the DS keeps one UI text unless he says).
- Chevron: kolbox's `--kol-btn-chevron` (12 box, the 8 glyph).
- Hover and open: as `MenuTrigger` does now (ground only while open); fxr's ghost trigger shows the field on hover. Decided for review: keep MenuTrigger's rule.
- Head: avatar 40 (`Avatar size="md"`) centred, the label under it centred, the UI text; spacing from his screenshots is not measured beyond the 40 and the centring, so the DS takes the menu's own 8 rhythm and says so.
- Drop on recreation: `gap-1.5! px-2! text-section! text-rail-title! text-text!`, `-ml-2`.

## States & interactions
Trigger: rest, hover, open (`pressed`), focus. Head: static, no row behaviour, not in the arrow-key order.

## Dependencies
`Avatar` (24 with `ring`, ticket `AvatarSize24RingRemove`), `Button` 32 (ticket `ButtonControlSize32`).

## Recreation notes
- No "workspace" in any name (his word).
- Acceptance: under kolbox, `<MenuTrigger size="lg" leading={<Avatar 24 ring/>} chevron>Kolkrabbi</MenuTrigger>` measures 32 tall, the avatar's left 4 from the trigger's, label 9 after it, the chevron's right 10 from the trigger's; `<Menu minWidth={232} head={<MenuHead avatar={<Avatar size="md"/>} label="Kolkrabbi"/>}>` draws the 40 avatar centred above the rows, and the head stays put when the rows scroll.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0 (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch-fxr-plan90/`.
- Files: `packages/component/src/molecules/Menu.jsx` (MenuTrigger `leading`, `chevron`, `size`; Menu `head`; new `MenuHead`), `packages/component/src/index.js`, `packages/component/src/molecules/AccountMenu.jsx` (its icon-only trigger no longer passes `size`), `packages/theme/kol-components-molecules.css` (`.kol-menu-trigger--lead`, `--chevron`, `.kol-menu-trigger-body`, `.kol-menu-head`, `.kol-menu-head-label`; kolbox `--kol-menu-trigger-lead-pl` 4, `-lead-gap` 9, `-chevron-pr` 10), `showcase/src/previews/Menu.jsx` (variant `head`), `showcase/src/nav/classification.js` (MenuHead a member of Menu), the inventory.
- Measured under kolbox: the trigger 32 tall, the avatar 4 in, the label 9 after it, the chevron's box 10 from the right; the menu 232, the head's avatar 40 centred, the head stays put while the rows scroll.
- Decided for review: the label keeps kolbox's UI text at the label weight (11 / 16 / 500), not Figma's 12 or 13; hover and open as MenuTrigger's rule (ground only while open); the head's spacing is the menu's own padding and an 8 gap; MenuTrigger's `size` is honoured with sm the default, so AccountMenu's icon-only trigger stops passing its `md` to stay the sm it drew.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

MenuTrigger takes leading, chevron and size; Menu takes head; new export MenuHead. Decided for review: the label keeps the UI text 11/16/500. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


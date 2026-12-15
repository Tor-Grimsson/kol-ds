---
component: AccountMenu
source: kol-fxr/src/editor/ui/HomeRail.jsx#L160-L169
staged: 2026-12-03
status: draft
deps: [AccountMenu, Avatar, Menu]
---

# AccountMenuShowsName

The account's visible name as part of `AccountMenu`'s trigger. From kol-fxr plan 90 § 1.3 (gap 18).

## Purpose
Home's rail foot shows the account as Figma's does: the circle and the user's name beside it, one control that opens the account menu. fxr draws the chip and then a second, hand-made button for the name.

## Why (fxr places)
- `src/editor/ui/HomeRail.jsx:160-169`: `<AccountMenu initial src name="Account" .../>` (the compact chip) inside a span, then `<button data-account className="min-w-0 flex-1 truncate rounded-control text-left text-row text-text ... hover:text-accent">{account?.name}</button>` with the same `onClick`, then a `Menu` anchored to the chip. The foot: 48 tall, padding 12, gap 8, a 1 px line on top (fxr's layout, stays).

## KOL today (0.395.0, `packages/component/src/molecules/AccountMenu.jsx`)
- Header and lines 24-31: `compact` is the xs Avatar (20) and a 12 chevron, 4 apart; `name` only names the trigger for a screen reader (`aria-label`).
- Lines 32-38: the full form is an icon-only `MenuTrigger`; no visible name either way.

## Anatomy
```
trigger (one button)
  Avatar xs
  name      (new, visible, truncates)
  chevron   (compact, as now)
```

## Variants
None new; a boolean on both forms.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `showName` | boolean | false | draws `name` beside the circle inside the trigger; the trigger then grows to fill its row and the name truncates |

## Styling
- Name: the UI text 11 / 16 in the ink (fxr's `text-row`, 400), 8 after the avatar (fxr's gap), truncating.
- Hover: fxr turns the name the accent; decided for review: the chip's own hover for the whole trigger, no accent ink.
- Drop on recreation: the second button, `text-row`, `hover:text-accent`.

## States & interactions
rest, hover, open (the menu), focus (the accent 1 px). One press target.

## Dependencies
Avatar, Menu (as now).

## Recreation notes
- When `showName`, `aria-label` falls back to the visible name.
- Acceptance: `<AccountMenu compact showName name="Tor" />` is one `button` whose text is "Tor", the avatar and the name 8 apart.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0 (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch-fxr-plan90/`.
- Files: `packages/component/src/molecules/AccountMenu.jsx` (`showName`, both forms), `packages/theme/kol-components-molecules.css` (`.kol-account-name`, the UI text in the ink at 400), `showcase/src/previews/AccountMenu.jsx` (variant `name`), the inventory.
- Measured: `<AccountMenu compact showName name="Tor" />` is one `button` (no button inside it), text "Tor", accessible name "Tor", the avatar and the name 8 apart; it fills its row and the name truncates. The full form's trigger is MenuTrigger with the circle as `leading`.
- Decided for review: hover is the chip's own, no accent ink; `aria-label` stays `name`, which is the visible name.

## Amended 2026-12-03: the chip's size (measured in fxr's swap pass, plan 90 § 2.1)
KOL's compact chip measures 36 by 20; fxr's own chip, drawn on Figma's, measures 51 by 24.
- fxr `src/editor/nav/AccountMenu.jsx:13-24`: a 24 picture circle (initial 11 / 16 at 500 on a field mix, else the `user` glyph at 14); over its right edge the chevron's disc, a 28 box: 2 of ring in the panel colour round a 24 disc on the field (hover one step stronger), set 3 over the picture's edge and 2 past it above and below; the chevron drawn 6 by 3 (an 8 box) on kolbox's 1 px line; 2 of padding at the right. 51 by 24 in all.
- KOL `packages/component/src/molecules/AccountMenu.jsx:24-31`: the xs Avatar (20) then the 12 chevron in oq-64, 4 apart; kol-theme `.kol-account-chip` (`kol-components-molecules.css:3145-3149, 3180`) fills the avatar with the field under kolbox.
Ask, added: under kolbox the compact chip draws Figma's: the avatar at 24 (ticket `AvatarSize24RingRemove`) and the chevron on its own 24 disc in the field, ringed 2 in the ground, overlapping the picture by 3; 51 by 24. Acceptance added: under kolbox `<AccountMenu compact>` measures 51 by 24.

## Built (amendment)

2026-12-03. kol-component 0.397.0 / kol-theme 0.242.0 (unpublished). The compact chip's chevron sits in its own box; kolbox sets `--kol-account-chip-avatar` 24, `-pr` 2 and `-caret-*` (a 28 box: a 24 field disc with a 2 ring in the ground, 3 over the picture's edge, the strong field on hover). The default theme is unchanged. Checked under kolbox, light and dark: 51 by 24, avatar 24. Decided for review: the ring is `--kol-surface-primary`; the chevron stays your icons' 12 glyph.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.397.0

AccountMenu showName on both forms (one button, the name 8 after the circle). The amendment: under kolbox the compact chip measures 51 by 24, the avatar 24 and the chevron on its own field disc ringed 2, 3 over the picture. Decided for review: the ring is the primary surface. Details in the Built blocks above.

**Remainder here:** none — kol-fxr bump kol-component 0.397.0 and kol-theme 0.242.0.


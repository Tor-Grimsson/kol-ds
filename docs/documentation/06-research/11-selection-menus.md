---
title: Selection menus
type: reference
status: active
created: 2026-12-20
updated: 2026-12-20
description: Checkbox and radio menus in other systems
aliases:
  - menu select
  - checkbox menu
  - radio menu
tags:
  - domain/research
  - domain/components
related:
  - "[[INDEX|research]]"
  - "[[10-picking-lists|picking lists]]"
---

# Selection menus

A selection menu is a button that opens a menu whose rows tick several things on and off, or pick one of a set, and stay open while you do it. This builds on [[10-picking-lists|picking lists]], which settled that this is a Menu (actions and settings, the trigger keeps its own label) and not a Dropdown (a form value, the trigger shows it).

## Lookup

| System | Checkbox rows | Radio rows | Mark side and shape | Stays open by default | Close or stay | Trigger label | Indeterminate | Submenu | Shortcuts | Disabled | Destructive | Space and Enter |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| shadcn, current styles (Base and Radix builds) | `DropdownMenuCheckboxItem` | `DropdownMenuRadioGroup` + `RadioItem` | Right, a check for both kinds (`absolute right-2`, row `pr-8`) | Base build yes, Radix build no | Inherited from the primitive | Fixed in every example ("Open", "Notifications", "Payment Method") | Not used | Yes, nested two deep | `DropdownMenuShortcut`, right | `disabled`, 50% opacity | `variant="destructive"` on plain items only | From the primitive |
| shadcn, classic new-york | Same parts | Same parts | Left; check for checkbox, filled dot for radio (`absolute left-2`, row `pl-8`) | No (Radix) | `onSelect` preventDefault | Fixed | Not used | Yes | Yes | Yes | Yes | From Radix |
| Radix DropdownMenu | `CheckboxItem` | `RadioGroup` + `RadioItem` | Yours: `ItemIndicator` goes where you put it; docs put a check before the label for both | No | `onSelect` with `event.preventDefault()` keeps it open | Not addressed | `checked="indeterminate"`, `data-state="indeterminate"` | `Sub`, `SubTrigger`, `SubContent` | Yours (demo uses a right slot) | `disabled`, skipped by arrows | Not built in | Both activate the item |
| Base UI Menu | `CheckboxItem` | `RadioGroup` + `RadioItem` | Yours: `CheckboxItemIndicator`, `RadioItemIndicator` | Yes: `closeOnClick` is `false` on CheckboxItem, RadioItem and LinkItem, `true` on Item | `closeOnClick` per item | Not addressed | No | `SubmenuRoot`, `SubmenuTrigger` (opens on hover, 100 ms) | Yours | `disabled` | Not built in | Not stated |
| React Aria Menu | `selectionMode="multiple"` | `selectionMode="single"` | Leading; starter draws a check for multiple and a dot for single | Not stated on the page | `shouldCloseOnSelect` on Menu, MenuSection or MenuItem | Fixed ("View"); value shown beside, not on it | No | `SubmenuTrigger`, 200 ms | `<Keyboard>` slot, trailing | `isDisabled`, `disabledKeys` | Not built in | Not stated |
| Material Web | `selected` + `keep-open` on `md-menu-item` | Same | Not specified; selected fill is secondary container | No | `keep-open` per item | Not addressed | No | `md-sub-menu`, 400 ms | `end` slot | `disabled` | No | Not stated |
| Material 3 Compose | `SelectableDropdownMenuItem` (Expressive adds `CheckableDropdownMenuItem`) | `SelectableDropdownMenuItem`, "behaving like a radio button" | Left, `selectedLeadingIcon` check; the row's shape changes when selected | Up to the app (sample closes) | The app sets `expanded` | Exposed menu shows the value in a field | No | Yes | `trailingContent` | `enabled` | No | Platform |
| Apple HIG | Toggled items with a checkmark (Format > Font) | Pop-up button, one pick | Checkmark; side not stated in HIG; AppKit mixed state is a horizontal line | No: "the menu closes" for both pull-down and pop-up | n/a | Pull-down keeps its title; pop-up updates to the pick | AppKit `mixedStateImage` | Chevron after label; one level, about five rows | Shown when the app has one | Dimmed, never hidden | Red text plus a confirm | Platform |
| WAI-ARIA APG | `menuitemcheckbox` | `menuitemradio` split by `separator` | n/a | Space: yes; Enter: no | Key decides | Not addressed | `aria-checked="mixed"` exists in ARIA | `aria-haspopup`, `aria-expanded` | n/a | `aria-disabled`, still focusable | n/a | Space toggles and stays; Enter activates and closes |
| Figma | Not documented in a citable form; skipped | | | | | | | | | | | |

## Anatomy

Every part a complete one has, and who has it.

- **Trigger.** A button with `aria-haspopup="menu"` and `aria-expanded`. All systems. Its label is fixed or an icon (shadcn, React Aria, Apple pull-down).
- **Panel.** The floating list, `role="menu"`, own width or the trigger's (shadcn defaults to `w-(--anchor-width)` with `min-w-32`, examples set `w-32` to `w-48`). All systems.
- **Group.** Rows that belong together, `role="group"`, named by its heading. Radix `Group`, Base UI `Group`, React Aria `MenuSection`, M3 Expressive `DropdownMenuGroup`.
- **Group heading.** Small muted text naming a group, never reached by arrow keys. Radix `Label`, Base UI `GroupLabel`, React Aria `Header`, shadcn `DropdownMenuLabel`.
- **Separator.** A rule between groups; M3 Expressive also allows a gap instead (one or two per menu, none in a scrolling menu). All systems; APG requires one around a radio set.
- **Checkbox row.** Toggles on its own, `menuitemcheckbox`, `aria-checked`. Radix, Base UI, shadcn, React Aria (multiple), Material, APG.
- **Radio group.** Holds one value and its change handler. Radix and Base UI `RadioGroup` (`value`, `onValueChange`), React Aria section with `selectionMode="single"`.
- **Radio row.** One pick of the group, `menuitemradio`, `aria-checked`. Radix, Base UI, shadcn, React Aria, APG.
- **Row icon.** An icon before the label, kept even on checkbox and radio rows (shadcn Checkboxes Icons, Radio Icons, Complex). shadcn, React Aria, Material, Apple ("all items in a group, or none").
- **Mark (indicator).** Its own part, only drawn when checked, in a fixed column so labels line up whether checked or not. Radix `ItemIndicator`, Base UI `CheckboxItemIndicator` and `RadioItemIndicator`. Shape: check for checkbox; check or filled dot for radio; dash for indeterminate.
- **Shortcut.** Muted keys at the row's trailing end. shadcn `DropdownMenuShortcut`, React Aria `Keyboard`, Apple.
- **Description.** A second line under the label. React Aria `slot="description"`, M3 `supportingText`.
- **Submenu trigger and panel.** A row with a trailing chevron that opens a side panel; it shows an open state while its panel is up. Radix, Base UI, shadcn, React Aria, Material, Apple.
- **Disabled row.** Dimmed, not pickable. All systems; APG keeps it focusable, Radix skips it.
- **Destructive row.** Red text and red icon, red-tinted hover. shadcn `variant="destructive"`, Apple (with confirm). Never a checkbox or radio row in any example.
- **Inset.** Left padding on a row or heading with no icon, so its text lines up with rows that have one. shadcn `inset` on Item, Label, SubTrigger, CheckboxItem and RadioItem (`pl-8`). Apple advises a submenu over indenting.

## States

Every state.

Row states:

- **Rest.** Label, optional icon, empty mark column.
- **Lit.** One state for pointer hover and arrow keys: Radix `data-highlighted`, Base UI `data-highlighted` (Base can split hover from it with `highlightItemOnHover={false}`), React Aria `data-focused` and `data-hovered`.
- **Pressed.** React Aria `data-pressed`; Base UI trigger `data-pressed`.
- **Checked.** Mark shown. Radix `data-state="checked"`, Base UI `data-checked`, React Aria `isSelected`. M3 also fills and reshapes the row.
- **Unchecked.** Mark hidden, column kept. `data-state="unchecked"`, `data-unchecked`.
- **Indeterminate.** Dash in the mark column. Radix only (`data-state="indeterminate"`); AppKit mixed state; ARIA `aria-checked="mixed"`.
- **Disabled.** Dimmed (shadcn 50%), no lit state. `data-disabled`.
- **Disabled and checked.** Mark still shown, dimmed (shadcn "Activity Bar" can be either).
- **Destructive.** Red text and icon; lit state turns a red tint, not the accent.
- **Submenu open.** The submenu trigger keeps the lit fill while its panel is up. Radix `data-state="open"`, Base UI `data-popup-open`, React Aria `data-open`.

Trigger states:

- **Rest.**
- **Hover.**
- **Open (pressed).** Radix `data-state="open"`, Base UI `data-popup-open`, ARIA `aria-expanded="true"`.
- **Focus visible.**
- **Disabled.** Radix and Base UI `data-disabled`. Apple: keep it openable even when every row is unavailable.

## Behaviour

Stay-open rules:

- Base UI is the reference for MenuSelect: checkbox and radio rows stay open by default, plain action rows close. Set per row.
- Radix, Material and Apple close on every pick; you opt out per row (`preventDefault`, `keep-open`).
- APG ties it to the key: Space on a checkbox or radio row changes it and stays open; Enter activates and closes.
- React Aria sets it at menu, section or row level with `shouldCloseOnSelect`.

Keys:

| Key | On the trigger | In the menu |
| --- | --- | --- |
| Enter | Opens, lights the first row | Activates the row and closes; on a submenu trigger, opens it |
| Space | Opens, lights the first row | Checkbox: toggles and stays. Radio: picks and stays (APG). Radix treats it like Enter |
| Down | Opens (first row) | Next row; wraps in Base UI and Material, not in Radix by default (`loop`) |
| Up | Opens on the last row (APG, optional) | Previous row |
| Home, End | | First and last row (APG, when not wrapping) |
| Right, Left | | Open and close a submenu |
| Escape | | Closes the top menu, focus back to the trigger |
| Tab | | Closes all menus and moves on (APG, Base UI) |
| A letter | | Type-ahead to the next row starting with it; Material clears the typed buffer after 200 ms |

Focus return: on close, focus goes back to the trigger (Radix, APG Escape, Base UI `finalFocus` default; Material `skipRestoreFocus` turns it off).

Hover: submenus open on hover after a delay (Base UI 100 ms, React Aria 200 ms, Material 400 ms).

What the trigger says: a fixed label or icon. No surveyed menu writes its checked rows into its trigger; only a pop-up button or select shows its value (Apple pop-up, M3 exposed menu), and that is Dropdown's job. Apple adds: offer one row that clears several toggles at once (its "Plain" example).

## Gap

The gap against KOL Menu today.

1. No radio row role: a picked row is `indicator: 'dot'`, which keeps `role="menuitem"` with no `aria-checked` (`packages/component/src/molecules/MenuItem.jsx:99`).
2. No radio group: no `{ value, onValueChange }` holder; the app works out which row is picked itself (`packages/component/src/molecules/Menu.jsx:100`).
3. The `dot` indicator draws a check and a dot, one hidden by the theme per context (`MenuItem.jsx:110`, `MenuItem.jsx:113`, `packages/theme/kol-components-molecules.css:93`); one mark per kind is missing.
4. Checkbox rows exist (`check`, `menuitemcheckbox`, `aria-checked`) (`MenuItem.jsx:99`); the mark column is the trailing `kol-menu-check` after the label, despite its `lead` name (`MenuItem.jsx:109`).
5. No indeterminate: `aria-checked={!!check}` can't say `mixed`, and there is no dash mark (`MenuItem.jsx:100`).
6. Stay-open is menu-wide only (`closeOnSelect`), and every non-submenu row closes by default, checkbox rows included (`Menu.jsx:113`, `Menu.jsx:273`, `MenuItem.jsx:92`); there is no per-row rule.
7. Space does nothing in the open menu; only Enter activates (`Menu.jsx:249`).
8. No Home or End (`Menu.jsx:245`).
9. Type-ahead matches one letter only, no typed buffer (`Menu.jsx:250`).
10. Headings are plain divs; groups have no `role="group"` or `aria-labelledby` (`packages/component/src/molecules/MenuList.jsx:21`, `MenuList.jsx:45`).
11. `groups` drops row fields: only `check` is copied, so `checked`, `onClick`, `tone`, `indicator`, `href` and `tooltip` are lost (`Menu.jsx:81`, used at `MenuList.jsx:70`).
12. Disabled rows are skipped by the arrows (`Menu.jsx:232`), as Radix does; APG would keep them focusable. Fine to keep, but decide it.
13. Already there: headings (`MenuLabel`), separators (`MenuDivider`), row icon and `inset` spacer (`MenuList.jsx:47`), shortcuts (`kbd`, `shortcut`), danger tone (`MenuList.jsx:48`), disabled with tooltip, submenu with open state (`MenuList.jsx:57`), one lit state for hover and keys (`Menu.jsx:226`), Escape and focus return (`Menu.jsx:198`).
14. Trigger: `MenuTrigger` has rest, hover and open (`kol-btn-pressed`) and is always a full `Button` with its size and padding (`Menu.jsx:28`, `Menu.jsx:34`); there is no variant for a trigger that only opens the menu.

## Sources

- [shadcn Dropdown Menu, Base build](https://ui.shadcn.com/docs/components/base/dropdown-menu), [Radix build](https://ui.shadcn.com/docs/components/radix/dropdown-menu); example sources in [apps/v4/examples/base](https://github.com/shadcn-ui/ui/tree/main/apps/v4/examples/base) and [radix](https://github.com/shadcn-ui/ui/tree/main/apps/v4/examples/radix); mark placement in [style-vega.css](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/styles/style-vega.css) and the classic [new-york-v4 dropdown-menu.tsx](https://github.com/shadcn-ui/ui/blob/main/apps/v4/registry/new-york-v4/ui/dropdown-menu.tsx)
- [Radix DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu) and its [docs source](https://github.com/radix-ui/website/blob/main/data/primitives/docs/components/dropdown-menu.mdx)
- [Base UI Menu](https://base-ui.com/react/components/menu)
- [React Aria Menu](https://react-aria.adobe.com/Menu)
- [Apple pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons), [pop-up buttons](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons), [menus](https://developer.apple.com/design/human-interface-guidelines/menus), [NSMenuItem mixedStateImage](https://developer.apple.com/documentation/appkit/nsmenuitem/mixedstateimage)
- [Material 3 menus](https://m3.material.io/components/menus/overview), [Material Web menu](https://material-web.dev/components/menu/), [Compose SelectableDropdownMenuItem](https://developer.android.com/reference/kotlin/androidx/compose/material3/SelectableDropdownMenuItem.composable), [M3 Expressive menus (9to5Google)](https://9to5google.com/2025/11/22/material-3-expressive-menus/)
- [WAI-ARIA APG Menu Button](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/), [Menu and Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/)

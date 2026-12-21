---
title: Picking lists
type: reference
status: active
created: 2026-12-20
updated: 2026-12-20
description: How design systems handle multi-pick lists
aliases:
  - multi select
  - combobox
  - dropdown multiple
tags:
  - domain/research
  - domain/components
related:
  - "[[INDEX|research]]"
  - "[[11-selection-menus|selection menus]]"
---

# Picking lists

## Lookup

| System | Several picks in one list | Many settings behind one button | Field that suggests | Typed text kept | Trigger with several picks | Long list |
| --- | --- | --- | --- | --- | --- | --- |
| shadcn (Base UI build) | Dropdown Menu checkbox items; no official multi-select | Dropdown Menu with radio groups and submenus | Combobox, own part; `multiple` adds chips | Not documented | Chips in the field | Not documented |
| Base UI | Select `multiple`, stays open | Menu with `RadioGroup`, `CheckboxItem`, submenus | Combobox (list only) and Autocomplete (free text), two parts | Autocomplete only | Function child, docs show "JavaScript (+1 more)" | Scroll arrows, `virtualized` past about 1,000 rows |
| Radix | Select is single only; DropdownMenu `CheckboxItem` | DropdownMenu `RadioGroup` plus `CheckboxItem` | None | n/a | n/a | `ScrollUpButton` and `ScrollDownButton` |
| React Aria | Select `selectionMode="multiple"`, stays open by default | Menu sections with selection | ComboBox and Autocomplete, two parts | ComboBox `allowsCustomValue` | Selected text, or TagGroup in `SelectValue` | Popover max height scrolls; Autocomplete search inside Select |
| MUI | Select `multiple` | Menu | Autocomplete, own part | `freeSolo` | Chips or custom `renderValue`; `limitTags` gives "+N" | Virtualized demo with 10,000 rows |
| Mantine | MultiSelect, own part (pills) | Combobox primitive with groups | Autocomplete and TagsInput, own parts | Autocomplete, TagsInput | Pills in the field | `maxDropdownHeight`, `limit` |
| Ark UI | Select `multiple`, `closeOnSelect` | Menu | Combobox, own part | `allowCustomValue` | `valueAsString` | `fitViewport`, `--available-height`, virtualized example |
| Apple HIG | Pop-up button is one pick only; several picks go to a pull-down button | Pull-down button with submenus | Combo box, own control (macOS) | Yes, not added to the list | Pop-up shows the pick; pull-down keeps its own title | Menus scroll at screen height; keep them short |
| Material 3 (web) | Menu items with `selected`, `keep-open` | Menu with submenus | Separate text field menu | n/a | n/a | Overflow scroll, off when submenus are used |
| Figma | No | Family and weight as two pickers side by side; Type settings in its own popover | Font family field filters as you type | No | Current value of each picker | Font list filters and scrolls |
| WAI-ARIA APG | Listbox `aria-multiselectable`, Space toggles | Menu with `menuitemradio` groups split by separators | Combobox pattern | "List autocomplete with manual selection" | n/a | Home and End past 5 rows, type-ahead past 7 |

## shadcn examples

The shadcn Dropdown Menu examples are one part.

The [shadcn Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu) examples are all the same Menu with different row kinds. Submenu nests `DropdownMenuSub` twice. Checkboxes and Checkboxes Icons use `DropdownMenuCheckboxItem` under a heading, with one row disabled. Radio Group and Radio Icons use `DropdownMenuRadioGroup` with a check on the picked row. Avatar is an avatar trigger opening an account menu. Complex mixes groups, headings, icons, shortcuts, submenus and a red Sign Out row. Nothing about the trigger, popup or keys changes between them; only the rows do.

What that means for us:

- Dropdown `multiple` is checkbox rows in a list. Ticking rows does not need its own part, which backs Multiple.
- MultiSelect's columns map onto radio groups under headings in one menu, which backs retiring it under MultiSelect.
- The line to hold: a Menu runs actions and settings, and its trigger keeps its own label. A Dropdown picks a value for a form field, and its trigger shows that value. Dropdown `multiple` stays a listbox for that reason, even though it looks like the Checkboxes example.

## Multiple

Dropdown with `multiple`.

Keep it as a prop on Dropdown, not a part of its own. Base UI, React Aria, MUI and Ark all do it as one prop on Select; only Mantine splits out a MultiSelect, and that is a field with pills, not a button.

- The list stays open after each pick. React Aria makes this the default for multiple; Ark exposes `closeOnSelect`.
- The trigger names the first pick and counts the rest ("Large +1 more", Base UI's shape), falling back to the placeholder when empty. A bare "2 picked" hides what was picked.
- Roles: trigger `combobox` (Base UI) or button with `aria-haspopup="listbox"`; list `listbox` with `aria-multiselectable="true"`; rows carry `aria-checked`, which the APG recommends for multiple.
- Keys: Space toggles the focused row, Enter toggles too, Escape closes, Home and End jump, type-ahead finds.

Sources: [Base UI Select](https://base-ui.com/react/components/select), [React Aria Select](https://react-aria.adobe.com/Select), [MUI Select](https://mui.com/material-ui/react-select/), [Ark UI Select](https://ark-ui.com/docs/components/select), [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

## MultiSelect

MultiSelect: columns of settings in one button.

Retire it. No system surveyed ships a popup laid out in columns, one setting per column. When several one-pick settings live behind one button, every system uses a menu with labelled radio groups stacked and split by separators (Radix DropdownMenu, Base UI Menu, shadcn Dropdown Menu, APG `menuitemradio`). Figma does not even do that for type: family and weight are two pickers side by side.

- If an app later needs size, weight and style together, it builds a Menu with three radio groups, or three Dropdowns in a row like Figma.
- Trigger of such a menu: a fixed label or icon (Apple pull-down), not a joined "Large, Bold, Italic" string.
- Keys per APG: Space on a radio row picks it and keeps the menu open; Enter picks and closes.

Sources: [shadcn Dropdown Menu](https://ui.shadcn.com/docs/components/base/dropdown-menu), [Base UI Menu](https://base-ui.com/react/components/menu), [Radix DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu), [APG Menubar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/), [Apple pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons), [Figma text properties](https://help.figma.com/hc/en-us/articles/360039956634).

## Combobox

Combobox: a field that suggests.

Keep it as its own part; do not fold it into Input as `suggestions`. Every system surveyed keeps it separate: Base UI (Combobox and Autocomplete), React Aria (ComboBox and Autocomplete), MUI (Autocomplete), Mantine (Autocomplete, TagsInput), Ark (Combobox), Apple (combo box). The role changes from `textbox` to `combobox` with `aria-expanded`, `aria-controls`, `aria-activedescendant` and `aria-autocomplete="list"`, and arrow keys, Enter and Escape change meaning. That is a different control, and a prop that silently swaps all of it makes Input harder to reason about. The only precedent for the prop form is the native `<input list>` with `<datalist>`, which no design system copies.

- Ours keeps the typed text, which is APG "list autocomplete with manual selection". Base UI calls that Autocomplete and reserves Combobox for list-only; MUI calls it `freeSolo`; React Aria `allowsCustomValue`; Ark `allowCustomValue`.
- For the tag field, the target is Mantine TagsInput shape: picks become pills, Enter adds the typed text, comma splits.
- Keys: Down opens and moves in, Up goes to the last row, Enter accepts, Escape closes then clears, Alt+Down opens without moving.

Sources: [APG Combobox](https://www.w3.org/WAI/ARIA/apg/patterns/combobox/), [Base UI Combobox](https://base-ui.com/react/components/combobox), [React Aria ComboBox](https://react-aria.adobe.com/ComboBox), [MUI Autocomplete](https://mui.com/material-ui/react-autocomplete/), [Mantine TagsInput](https://mantine.dev/core/tags-input/), [Ark UI Combobox](https://ark-ui.com/docs/components/combobox), [Apple combo boxes](https://developer.apple.com/design/human-interface-guidelines/combo-boxes), [shadcn Combobox](https://ui.shadcn.com/docs/components/base/combobox).

## DropdownGroup

Do not build it as a wrapper part. In every system a group is a sub-part inside one list: `Select.Group` with `Select.GroupLabel` (Base UI, Radix), `ItemGroup` (Ark), `Combobox.Group` (Mantine), sections (React Aria). The label is not reachable by arrow keys and names the group with `role="group"` and `aria-labelledby`. Give Dropdown grouped options in its data (`{ label, options }`) and a group header row; for several settings at once, see MultiSelect.

Sources: [Base UI Select](https://base-ui.com/react/components/select), [Radix Select](https://www.radix-ui.com/primitives/docs/components/select), [Mantine Combobox](https://mantine.dev/core/combobox/), [APG Listbox](https://www.w3.org/WAI/ARIA/apg/patterns/listbox/).

## Long lists

Lists long enough to scroll.

Cap the list at the room left in the viewport and scroll inside it; this is a Dropdown setting, not app work.

- Height: Ark's `--available-height` and Mantine's `maxDropdownHeight` both cap to what fits; Base UI and Radix add scroll arrows at the ends.
- Keys: Home, End and type-ahead are required past about seven rows (APG).
- Past a few dozen rows add a filter field inside the popup (Base UI filterable Select, React Aria Autocomplete in Select); past about 1,000, virtualize and set `aria-setsize` and `aria-posinset` (Base UI, MUI, Ark).

Sources: [Ark UI Select](https://ark-ui.com/docs/components/select), [Mantine MultiSelect](https://mantine.dev/core/multi-select/), [Radix Select](https://www.radix-ui.com/primitives/docs/components/select), [Material Web Menu](https://material-web.dev/components/menu/).

## Many settings

Many settings in one button.

Use a Menu: labelled radio groups for one-pick settings, checkbox rows for on and off, separators between groups, submenus when it grows past one screen. The trigger keeps its own label or icon. This is Radix, Base UI, shadcn and Apple pull-down buttons. When each setting matters on its own, put separate Dropdowns in a row instead, as Figma does for type.

Sources: [Base UI Menu](https://base-ui.com/react/components/menu), [Radix DropdownMenu](https://www.radix-ui.com/primitives/docs/components/dropdown-menu), [Apple pop-up buttons](https://developer.apple.com/design/human-interface-guidelines/pop-up-buttons), [Apple pull-down buttons](https://developer.apple.com/design/human-interface-guidelines/pull-down-buttons).

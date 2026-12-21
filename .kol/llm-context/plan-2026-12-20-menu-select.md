# Plan — MenuSelect, a complete selection menu

**Raised:** 2026-12-20, his review of `/demo/button`. Pictures 601 to 607 (shadcn Dropdown Menu: Submenu, Checkboxes, Checkboxes Icons, Radio Group, Radio Icons, Avatar, Complex), 609 to 614. Verbatim: "why not just fucking have it as a seperate component then ?? ... account for 4 other versionsn of this in a new fuckign component"; on the first try: "menu select is fucking so lazy ... this is nothiing complete nothign ... sit the fuck down and PLAN you dumass, research online".
**Research:** `docs/documentation/06-research/11-selection-menus.md` (14 gaps in our Menu, with file and line).
**Status:** W1 to W3 built 2026-12-20 as code only, unmeasured, on his word ("no checks just code change and i review"); 0.1 taken as approved by "go on plan". Open: his review, then W4.
**Shape:** W › phase › list.
**Laws carried:** Menu stays the one floating list, and its gaps are fixed in Menu, not faked in MenuSelect; every Menu user behaves as before; MenuSelect itself is on the demo page first and in the package after his look; nothing deleted, retired to `_local/retired/`; docs and changelogs change with the part.
**How a phase closes:** on its measurable acceptance line. One look in dark and light when the plan closes; the full validate once at the very end, on his yes.

## W0 — Rulings

### 0.1 — My proposals, for his yes — TALK
- **Mark:** on the right, a check for checkbox and radio rows alike, a dash for mixed. The same place as Dropdown and Menu today.
- **Trigger text:** its own label ("View", "Notifications"), never what is ticked. Showing the value is Dropdown's job.
- **Closing:** checkbox and radio rows keep it open, action rows close it. Space changes a row and stays; Enter changes it and closes.
- **Trigger looks:** Button's own looks, an icon alone, or an Avatar. No new look.

## W1 — Menu learns selection, in the package

Measured on the showcase's menu pages (`/components/menu`), since the demo section comes later.

### 1.1 — Row kinds
- A row with `type: 'checkbox'` or `type: 'radio'` gets `menuitemcheckbox` or `menuitemradio` and `aria-checked` true, false or mixed; mixed draws a dash (`MenuItem.jsx:99`).
- A bare `checked` or `check` row with no `type` stays exactly as today, role and closing included. About twenty menus rely on that.
- The theme rule that keeps an empty mark column covers `menuitemradio` too (`kol-components-molecules.css:2118`).
- Acceptance: typed rows carry the right role and `aria-checked`; in one panel the shortcut's right edge is the same on a checked and an unchecked radio row; a bare `checked` row still has today's role.

### 1.2 — Radio groups
- A group is `{ group: 'Theme', value, onChange, rows }`, each row with its own `value`. `rows`, not `items`, because `items` already means a submenu.
- Menu flattens it to a heading plus radio rows before MenuList filters and maps, so search and the mark column see them. The heading names the group for screen readers without a wrapper that changes row spacing.
- `groups` stops dropping row fields: `onClick`, `tone`, `indicator`, `href`, `tooltip`, `checked` (`Menu.jsx:81`).
- Acceptance: a press on a radio row leaves exactly one `aria-checked="true"` in its group; the row pitch inside a group equals the pitch outside it; a row given through `groups` fires its `onClick`.

### 1.3 — One pick function, close rules and keys
- Picking moves into one function that knows the row and the key, in place of `row.click()` plus the click delegate (`Menu.jsx:249`, `:273`).
- Rows with a `type` stay open on a press and on Space; Enter picks and closes the whole menu, submenus included, with focus back on the trigger. A row's own `closeOnSelect` wins.
- A menu set to `closeOnSelect={false}` stays open on Enter too, as today (Dropdown `multiple`, MultiSelect, the table's Columns menu).
- Home and End go to the first and last enabled row; type-ahead keeps what was typed for 500 ms. Space, Home and End do nothing special while the search field has focus.
- Acceptance: Space on a typed checkbox row flips it and the panel stays; Enter flips it, closes and focuses the trigger; Enter on a radio row in a submenu closes everything; a space typed in a menu's search field lands in the field; a press on a bare `checked` row closes the panel; a Dropdown pick closes and shows the value.

### 1.4 — Row sizes
- The panel gets an `sm` size, so rows are 24, 28, 32 and 40 for xs, sm, md and lg (`Menu.jsx:267`, `MenuItem.jsx:81`).
- Acceptance: row heights measure 24, 28, 32 and 40.

## W2 — MenuSelect

### 2.1 — The part
- MenuSelect is a Button and a Menu. The trigger is Button itself with `aria-expanded` and the pressed class while open, so every Button look works; `iconOnly` and `avatar` replace the label.
- `items` mix action rows, checkbox rows, radio groups, headings, separators, row icons, shortcuts, `inset`, disabled rows, a danger action row and submenus (a submenu can hold a radio group).
- Props: `label`, `variant`, `icon`, `iconOnly`, `avatar`, `size`, `items`, `align`, `minWidth`, `disabled`. Values live in the rows; MenuSelect holds none.
- Acceptance: one panel renders every row kind with no page errors; the trigger text equals `label` whatever is checked; the open trigger shows its pressed state on primary, outline, ghost and text.

### 2.2 — The demo section
- Six cells, his pictures in KOL: Checkboxes (a heading, one disabled row), Checkboxes with icons, Radio group, Radio with icons, Submenu (two deep, one holding a radio group), Complex (actions with shortcuts, a View group of checkboxes, a Theme submenu with radios, Account rows, a danger Sign out).
- A states grid: row states (rest, lit, checked, unchecked, mixed, disabled, disabled and checked, danger, submenu open) and trigger states (rest, hover, open, disabled) on primary, outline, ghost, text and icon alone.
- Sizes xs to lg in the examples; the Properties rail lists every prop.
- Cells open on a press, never all at once, and no row is lit until the pointer or a key is on it (the first try showed a blue row in every panel).
- Acceptance: six cells and the grid on `/demo/button` with no page errors; a panel opens on a press, stays open after a checkbox press, and has no lit row once the pointer has left it.

## W3 — Beside the others

### 3.1 — One line each, and the warnings
- Menu: actions. MenuSelect: actions plus settings that tick or pick; the button keeps its name. Dropdown: one value for a field; the button shows it. InputSuggest: a field that suggests as you type.
- The warnings name the real thing: Dropdown `multiple` says "MenuSelect with checkbox rows" (`Dropdown.jsx:80`, `:139`); MultiSelect says "MenuSelect with a radio group per setting" (`MultiSelect.jsx:22`); the retirements rows match.
- Acceptance: both warning strings read as above; `families/01-core.md` and the four showcase pages carry the lines; `validate-retirements --check` clean.

## W4 — MenuSelect into the package, after his look at W2

### 4.1 — Sync
- `molecules/MenuSelect.jsx` exported from the index; showcase page `menu-select.md` with the six examples; inventory and `families/01-core.md`; both changelogs.
- The demo imports it from the package and keeps no copy; the first try's code goes to `_local/retired/311-menu-select-first-try/`.
- Acceptance: the demo imports `MenuSelect` from `@kolkrabbi/kol-component`; `/components/menu-select`, `/components/menu`, `/components/dropdown`, `/components/context-menu` and `/components/input-suggest` open, pick and close with no page errors; the full validate passes on his yes.

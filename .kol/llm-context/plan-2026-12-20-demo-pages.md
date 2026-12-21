# Plan — Demo pages: per tier, one rule, the menu parts, nesting

**Raised:** 2026-12-20, his review of `/demo/button`, pictures 644 to 669. Verbatim: "I just want a rule that is followed!", "MenuPanel holds MenuList, and MenuList holds MenuRow rows (on ButtonBase) plus headings and lines. this is what im talking about, bring this in", "thats like breaking the law, and jjst creating noise for me to track later", "the file is getting very slow, we might want to make sections?"
**References:** Figma's menus (649 to 655); kol-fxr `src/editor/kolbox.css:192`; the showcase's Core list (665 to 669).
**Status:** W1 to W4 built on the demo pages 2026-12-20, except 2.3's package move of MenuSelect, which waits on his yes. Open: his look.
**Shape:** W › phase › list.
**Laws carried:** demo page first, package after his look; only package parts on a demo page; state names come from the code; nothing deleted.
**How a phase closes:** on its measurable acceptance line. One look in dark and light when the plan closes; the full validate at the very end, on his yes.

## W1 — Pages per tier (first, so nothing below is done twice)

### 1.1 — Three pages
- Every `_local/reference/*.jsx` is a route, so three files: `atoms.jsx`, `molecules.jsx`, `organisms.jsx`, sorted by the `tier` each section already carries. The frame, the cell, the section list and the rail move to one shared file.
- `button.jsx` goes to `_local/retired/311-demo-button-page/` once the three load.
- Load time of `/demo/button` is measured before, and each new page after.
- Acceptance: three routes, each listing only its own sections, each loading faster than `/demo/button` did.

## W2 — One rule for every section

### 2.1 — Sizes, grid, examples
- His rule: the sizes row on top, then the dashed grid of looks by states, then the examples. Every section.
- Grid columns are state names from the code. InputSuggest has none of its own, so it takes Input's: rest, hover, typing, disabled. Dropdown's grid is rest only (657).
- Acceptance: every section reads sizes, grid, examples; no column name outside the part's code or its base part's.

### 2.2 — InputSuggest `lg`
- The size passes through to Input and the panel, but the rows are fixed at xs: the rows follow the size, and `lg` is added.
- Acceptance: its sizes row reads xs, sm, md, lg, and each list's row height matches Menu's at that size.

### 2.3 — Only package parts
- The comment box leaves the page, to `_local/retired/312-demo-comment-box/`.
- MenuSelect is the one demo-first part left (`LabeledControlSectionLabel` dropped 2026-12-20: it is LabeledControlSection's own `label`): it moves into the package on his yes (the open W4 of `plan-2026-12-20-menu-select.md`), and the page imports them.
- Textarea gets two examples in its place: under a LabeledControl with a `description`, and with an `error`.
- Acceptance: the page defines no part of its own; every part on it is a package export.

## W3 — The menu parts

### 3.1 — The ground
- Panel 12 and rows 4 are as logged and are right on the page. The ground is not: kolbox sets `--kol-menu-bg` to `--kol-surface-primary` (`kol-components-molecules.css:1994`), lighter than the page. It becomes `--kol-surface-deep`. BREAKING (look): every menu in every app.
- Acceptance: a menu panel's computed ground equals `--kol-surface-deep` in dark and light; the theme changelog says so.

### 3.2 — Four sections, bottom up
- All four exist in code and are exported: `MenuRow` (on ButtonBase), `MenuList`, `MenuPanel`, `Menu`. No new part.
- MenuRow: its states by the code's names (rest, highlighted, checked, mixed, disabled, danger, submenu).
- MenuList: rows with headings and lines.
- MenuPanel: the box holding a MenuList, at each size.
- Menu: the floating whole from a trigger. Dropdown, MenuSelect and InputSuggest say they draw it.
- Acceptance: four sections in that order on the Molecules page.

## W4 — Nesting shown

### 4.1 — "Built from" on every section
- Each section takes a `parts` list, kept by hand beside its intro. It shows under the intro and in the rail's Properties, each name a link to that part's section, across pages.
- Acceptance: MenuSelect reads Button and Menu; Menu reads MenuPanel, MenuList and MenuRow; every section built on another part has its list.

## PARKED — the next plan, one part at a time
- Atoms: Avatar, Badge, Checkbox, Divider, IconLoader, Kbd, Link, Progress, Switch.
- Molecules: Accordion, Alert, Breadcrumb, Card, Carousel, CodeBlock, Collapsible, ContextMenu, ControlsCard, EmptyState, Field, Item, Media, MenuBar, MenuNavigation, NavRow, Pagination, PopoverPanel, RadioGroup, ResizeHandle (his "resizable", 646), Rich text, ScrollArea, Skeleton, Stepper, TabsRow, Toast, Tooltip, Tree (with the file tree, 619).
- Organisms: AlertDialog, CommandOverlay, DatePicker, ModalShell, Questionnaire, Rail, Table.
- After Core: Chart, Files, Schedule, fxr's panels, chess.

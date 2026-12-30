# Plan: what the code owes Figma

**Raised:** 2026-12-29, his word: "also plan what you owe in figma. for goal loop". The list is `.kol/llm-context/figma-owed.md`, 2026-12-27 to 2026-12-29, plus what the tables plan and the terminal change add.
**Status:** built 2026-12-29, all ten loop lines closed; `figma-sync` reads 0 violations. Open: the His and Parked sections, untouched.
**Shape:** W › phase › list.
**Laws carried:** the code is the source; a master is measured from the running part, never drawn by eye. All Figma work is done by the `kol-figma-agent`, in the background, with `/kol-figma` loaded first. Nothing in the library is deleted: what leaves goes to the library's trash page. His verdicts are his: a part marked `no-drawing` by an agent stays so until he rules.
**How a phase closes:** on its measurable acceptance line. One look when the plan closes: a picture of each changed master beside its part in the showcase, in `_local/tmp/`, and the few he has to judge in `_local/screenshots/`. `figma-sync` passes at the end.

## What is where

| Thing | Where |
|---|---|
| The KOL library | the file `/kol-figma` names |
| The verdicts and the masters still owed | `figma/sync-verdicts.json`, `figma/masters-owed.json` |
| Code Connect files | `figma/*.figma.js` |
| The owed list | `.kol/llm-context/figma-owed.md` |

## W1: Housekeeping in the library

### 1.1 `AppShell` is `AppClassic`

- The master at `51:64708` and its section are renamed `AppClassic`. `figma/AppClassic.figma.js` is published in place of the old `AppShell` mapping.
- **Closes when:** the node at `51:64708` is named `AppClassic`, and Code Connect lists `AppClassic` and no `AppShell`.

### 1.2 `MobileAnnouncementCard` to the trash

- The master `618:33629` moves to the library's trash page. Its name comes out of `figma/masters-owed.json` and `figma/sync-verdicts.json`.
- **Closes when:** `618:33629` is on the trash page, and neither file names it.

## W2: Icons

### 2.1 New and redrawn icons

- New: `square-dashed`, `home-nav`, `file-nav`, `folder-nav` and their solids, `home-solid`, `columns-solid`, `panels-top-left-solid`, `users-solid`.
- Redrawn: `home`, `folder`, `folder-solid`, `users`.
- Each is the code's SVG, on the 24 grid, as a component in the icon library.
- **Closes when:** all 15 names exist as components, and each one's outline equals the SVG in kol-icons.

## W3: Parts that changed

### 3.1 Controls

- `ToggleGroup` gets its `segmented` look.
- The mobile sizes: Button, ButtonSplit, ButtonGroup (icons and stack), ToggleGroup, tabs, Input, Stepper, and MenuDropdown round at 32, 40 and 44.
- Every menu loses its light line. A menu's button has no open look: MenuTrigger with a chevron, the Zoom dropdown, Home's name, PhoneTopBar's name and More.
- ColorInputRow's swatch sits on the text line.
- **Closes when:** each master's size, corner and fill measure the same as the running part, to 1.

### 3.2 Layers and Schedule

- LayerRow and LayerStack: the selected fill, the block corners, the group icon, the gap of 8.
- Schedule (`51:68196`): the card, the hour grid, the all-day row, the now line, the month's lines, the order of the bar.
- **Closes when:** both masters measure the same as the running parts, to 1.

### 3.3 Mobile and the rails

- PhoneNav (round), PhoneRail (8 round it, corners of 32) and on a tablet, PhoneTopBar (round, see-through), the rail grip, NavRow and NavGroup chevrons.
- `DashboardBar`'s mobile row. HomeSections on the Chassis Home; chess's mobile Home has Start with two buttons and no Play button.
- **Closes when:** each master measures the same as the running part at 390 wide, to 1.

### 3.4 The terminal

- Terminal's slide-in, its floating corner of 12 and its home. `TerminalWindow`'s line is lit on Tab only: its master has a rest and a Tab state and no click state.
- **Closes when:** the masters carry those states and corners, measured.

## W4: Screens

### 4.1 Folio and Docs

- Folio's Home, the reader's rail and top bar, Resume and Print. Dashboard's bar. Docs' right column. Schedule's page margins.
- **Closes when:** each screen in the library is an instance of the current masters and measures the same as the app at 1440 wide, to 2.

### 4.2 Folio's doc pictures

- The four pictures in `docs/documentation/_assets/folio` (library, reader, landing, host-pages) are taken again from the running app. The old ones go to `_local/retired/`.
- **Closes when:** the four files are dated today and the old four are in `_local/retired/` with an INDEX row.

## W5: Tables

After `plan-2026-12-29-tables.md` has closed, not before.

### 5.1 `Table`

- The master takes the new cell, `simple` flush at its edges, a hovered row, a picked row, the footer's fill, the caption under it and a right-aligned column.
- The data table is one more master: the box, the row above, the row below, the checkbox column and the menu at a row's end, built from the library's own Checkbox, Input, Button and menu.
- **Closes when:** both masters exist, and their row height, padding and fills measure the same as the showcase's Table page, to 1.

## The loop

In this order. A line is ticked when its "Closes when" is true. A line that cannot close is noted here with what stopped it, and the loop goes on.

- [x] 1.1 `AppShell` is `AppClassic`
- [x] 1.2 `MobileAnnouncementCard` to the trash
- [x] 2.1 New and redrawn icons
- [x] 3.1 Controls
- [x] 3.2 Layers and Schedule
- [x] 3.3 Mobile and the rails
- [x] 3.4 The terminal
- [x] 4.1 Folio and Docs
- [x] 4.2 Folio's doc pictures
- [x] 5.1 `Table`

`figma-owed.md` is emptied of each line as it closes; what stays is listed under His and Parked below.

## His

Not in the loop. Each waits on his word.

- The parts an agent marked `no-drawing`: `FloatingEdges`, `FilledTriggers`, `A4Page`, `A4Canvas`, `DocsSite`, `AppClassic`, and the eight mobile screens (`MobileHome`, `MobileFiles`, `MobileFileList`, `MobileBrowse`, `MobileWork`, `MobileTools`, `MobileStart`, `MobilePlaces`).
- One ruling on `CollectionTable`, `ProsePreview`, `SectionCardItem` and `WebsiteFooter`.
- The 41 kol-chess rows that left `figma/sync-verdicts.json` with the package, and the masters for `ChessGameCard full` and `ChessResultMark`: chess is its own repo now.

## Parked

- PARKED, for the next library round (2026-11-14): Quick Look by media kind, and the `fg-inverse` and `oq-inverse` scales in the library's variables.
- PARKED, blocked on his library publish: the gap map's icons frame in kol-float--style, node `51:2365`, every tile a linked instance.
- PARKED, after the type work (2026-11-14): the surface greys measured against Figma's.

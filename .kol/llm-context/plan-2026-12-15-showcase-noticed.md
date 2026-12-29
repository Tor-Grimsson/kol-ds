# Plan — Noticed on the showcase

**Raised:** 2026-12-15, his words: *"dont work on these just log them as something i noticed on showcase in a seperate parked plan"*
**Status:** DONE 2026-12-15. Built, checked in one round with its two sister plans, and published: kol-theme 0.288.0, kol-search 0.5.0, kol-markdown 0.2.2, kol-component 0.450.0, kol-shell 0.168.0, kol-workshop 0.59.0, kol-folio 0.10.0. Left: his look.
**Shape:** W › phase › list.
**Pictures:** his, `_local/trash/_media/256-showcase-noticed/1.png` to `13.png`, and `19.png`, `20.png`; Kolbox dark.
**How a phase closes:** the measured line under it, `pnpm validate` and `pnpm validate:render` green, then his look.

The cause under each is read from the code or measured on the showcase 2026-12-15. A fix marked *proposed* is not ruled.

## W1 — Kolbox's own look

### 1.1 — The search field in the shortcuts window is too small (1.png)
- ✅ Built 2026-12-15 in 2.1 of `plan-2026-12-15-folio-switcher.md`, the same fault: the shortcuts window's kind of field measures 32.
- *"isnt the search input too small here?"*
- Measured: the field is 24 high, the rows under it 32. `kol-components-organisms.css:938` asks for 32 (`--kol-input-h: 32px` is on the element) and the control shell's own height (`kol-components-atoms.css:17`) wins.
- **Acceptance:** the field measures 32, in this window and in Search.

### 1.2 — Sunken where Kolbox has none (2.png, 12.png)
- *"here I see alot of sunken? thats's not how kolbox looks is it?"* and *"this sunken seems quite out of place?"*
- `ButtonGroup layout="joined"` turns its default tone into `sunken` (`packages/component/src/molecules/ButtonGroup.jsx:181`), so the picked cell is near black. Seen in Segmented Toggle, Inspector Panel and the Search tabs.
- The View Toggle preview draws its own "SUNKEN" row (`showcase/src/previews/ViewToggle.jsx`, `ToneOnAWash`), and the preview ground starts on sunken (`showcase/src/lib/PreviewCard.jsx`, `readGround`).
- *Proposed:* 2.1 removes the first; 3.1 moves the View Toggle row behind Show all; the preview ground starts on Primary.
- **Acceptance:** on Home in Kolbox, 0 controls compute the sunken surface.

### 1.3 — Mono in the text field (3.png)
- *"I also still see mono like f.e. here in the text field."*
- `--kol-textarea-font: var(--kol-font-family-mono)` under Kolbox (`packages/theme/kol-components-atoms.css:1176`), set on purpose in kol-component 0.385.0 and missed when mono began to follow the Style on 2026-12-12. Input beside it is already Inter.
- **Acceptance:** a Textarea in Kolbox computes Inter, in Default TG Rot Mono.

### 1.4 — The picked dot sits too high in a menu row (8.png)
- *"mutliselect dot indicator isnt centered in the row, its too high."*
- Measured: the dot's middle is 4.5 above the row's. The glyph is a block with a -5 margin inside an inline wrapper (`packages/component/src/molecules/MenuItem.jsx:132`). Every menu with a dot has it.
- **Acceptance:** dot and row middles within 0.5, at both row sizes.

### 1.5 — A menu's icons sit right of its text line (19.png Folio, 20.png Figma)
- *"us vs. figma, you see the alignment issue?"*
- The 16 icon is centred in a 24 slot (`--kol-menu-icon-w: 24px`, `packages/theme/kol-components-molecules.css:2001`), so it starts 4 right of the line that rows without an icon start on.
- The slot becomes 16 and the gap after it 8 (`:2049` sets 4). The label then starts 24 in from the line, as in Figma; it is 28 now.
- It is KOL's one `Menu`, so every app's menus change. The large menus and the fused ones (a Dropdown's list) have their own values and are measured, not moved.
- **Acceptance:** in a Kolbox menu that mixes both kinds of row, the icon's slot and the plain label start at the same x within 0.5, and the icon row's label 24 after it. A Dropdown's list is 1.1 of `plan-2026-12-15-one-search.md`.

## W2 — One segmented control

Built at the root: the joined group itself draws the track for a horizontal pick-one, so the dashboards, chess, the tools and kol-website change too. Look at those in the check.

### 2.1 — Segmented Toggle goes, TabsRow's track takes its place (12.png, 13.png)
- *"this segmented toggle I throught we replaced with tabsrow? … like this one took the role right?"*
- Half done: on 2026-12-06 only `ButtonGroup layout="joined" variant="track"` moved to `TabsRow variant="track" choice` (`docs/operations/01-release/04-retirements.md:132`). `SegmentedToggle` is a deprecated name for the plain joined group, which still draws the old look. The rail's Group by has the look he means.
- Showcase users: `pages/Search.jsx`, `GroupBy.jsx`, `Components.jsx`, `DevTools.jsx`, `lib/DocTabs.jsx`, `blocks/inspector-panel.jsx`, `shell-rail-states.jsx`, `templates/gallery.jsx`, `sets/controls/pages/AppControls.jsx`, the Home card. Packages: `PageControls`, `AlignmentGrid`, kol-content's `WorkViewToggle`, kol-folio's `LibraryFront`. Read each before moving it: some only mention the name.
- *Proposed:* every pick-one moves to the track; the joined group's default look joins the retirement ledger.
- **Acceptance:** 0 live uses of `SegmentedToggle` in this repo outside its alias.

## W3 — Showcase previews

### 3.1 — The six previews that still stack (6.png, 7.png)
- *"did we maybe still owe showcase rewrite? … as in not showing more then one variant per page. other in options."*
- The rewrite was built 2026-12-13 (`docs/operations/09-phase-log/2026-12-13-family-pages.md`, 1.2): 156 previews draw one component, the rest behind Show all. His rule there: *"indeed yes preview should be one component per card"*.
- Six got past its check: AppFloatNav, CommandOverlay, ContentCard, TabsRow, TaskRow, ViewToggle. The check (`scripts/lib/preview-stack.mjs`) reads only the body of `default`, and these stack inside a helper it calls.
- The check follows the helpers first and must name the six; then each of the six draws one and moves the rest to `examples`, labelled.
- **Acceptance:** the check fails on the six before they are changed and finds 0 over all previews after; each of the six is opened and shows one component.

### 3.1b — Look props are picked in the menu
- The preview menu knows Variant, Tone, Size, Align, State and Background only, so TabsRow's `type` and `overflow` had nowhere to go but the stack.
- *Proposed (2026-12-06):* a preview declares any other look prop as data, `props = { type: [...], overflow: [...] }`, and the menu draws a column for each. TabsRow is the first; its size is a column too.
- **Acceptance:** Tabs Row draws one row; type, overflow and size each change that row from the menu.

### 3.1c — The rest of the parked note of 2026-12-06
- Background takes a typed hex beside Sunken, Primary and Secondary. His words: *"we should at least have a # input option"*.
- TabsRow's `onClose` and `onMinimise` are retired: the only use found is its own preview. *Proposed.*
- ButtonSplit's examples show it opening a `Menu`, as fxr's file title does. *Proposed.*
- **Acceptance:** a typed hex is the ground behind the preview and is still there after a reload; 0 uses of `onClose` or `onMinimise` on TabsRow (Header and ModalHeader have their own); the ButtonSplit example opens its menu on press.

### 3.2 — The Tooltip card shows no tooltip (5.png)
- *"how is this tooltip?"*
- The preview is a plus button and the tooltip shows only on hover (`showcase/src/previews/Tooltip.jsx`).
- *Proposed:* the preview draws it open.
- **Acceptance:** the label is visible on the card without a pointer.

### 3.3 — A card title underlines (4.png)
- *"and the title is a link, with underline, what rule is that?"*
- No rule: `hover:underline` written by hand on the wall's card title (`showcase/src/lib/LandingWall.jsx:27`). The title does link to the component's page.
- *Proposed:* keep the link and the brighter ink on hover, drop the underline.
- **Acceptance:** no underline on hover.

## W4 — The showcase's rails

### 4.1 — Left rail, uneven indents (9.png, 10.png)
- *"this seems like too much left padding?"* and *"inconsistent also because 'start' has different left padding?"*
- Two indents add up: a group's list gets `pl-6` (`packages/workshop/src/shell/ShellRail.jsx:108`) and a group inside a group 24 more (`.shell-nav-nest`, `packages/theme/kol-components-workshop.css:468`). So Atoms sits 48 in and Introduction 24. Rows without an icon (Accordion) then start left of their own parent's label.
- **Acceptance:** each level steps in by 24, and a row without an icon lines its text up with its parent's label or further in.

### 4.2 — Right rail, This page is glued to its line (11.png)
- *"left rail 'this page' needs gap right? its glued against the indicator."* (It is the right rail in the picture.)
- Measured: 7 between the line and the text, the row's ordinary padding.
- *Proposed:* 12.
- **Acceptance:** 12 between the line and the text on every row.

### 4.3 — Right rail, components listed with a file icon (11.png)
- *"in links from Button down to Deck screen chrome all use file as icon? arent those components?"*
- They are. `RightRail.jsx` writes `name="file"` for every related link and the link carries no kind.
- *Proposed:* the showcase passes the icon its left rail already has for that kind (`component-01`), `file` stays for documents.
- **Acceptance:** on Tabs Row, the eight component links draw `component-01`.

# Plan — The showcase in Figma, kolbox only

**Raised:** 2026-12-17, the user: *"we are gonna publish this and push and do a little figma exercise, I want in figma ds a new file for atoms molecules and organisms and what else is in the new showcase and you will build whats there. that way its not everything at once, many may be in figma already, we will only build kolbox versions and then we can move on"*.
**Status:** W0 published and pushed 2026-12-17. W1 built 2026-12-17, not published: his look and the Figma publish wait for him. Was open: W1 (new pages in the library, not a new file), run in one goal loop with the code plan's 2.65 and W6. Replaces `plan-2026-12-16-figma-core-and-tools.md`, which stays parked as written.
**Shape:** W › phase › list.
**Laws carried:** the KOL Figma law (`/kol-figma`): the code is the truth, a master is measured from the live showcase, never drawn by eye; variables and text styles bound, no loose values. Never delete: what leaves goes to `_trash`. A saved Figma version before each W. He publishes Figma files, never an agent. Names are the code's names.
**How a phase closes:** on its measurable acceptance line. One look when the plan closes: each Figma page beside its showcase pages, kolbox light and dark.

## The cause

The showcase was cut to a small kolbox set, and the Figma library still holds the old, larger one in both looks. New pages in the library that hold only what the showcase shows, in kolbox, are the size that can be kept level with the code.

## W0 — Publish the code

### 0.1 — Publish and push — published 2026-12-17: 14 packages (icons 0.82.2, theme 0.297.0, component 0.456.0, framework 0.90.0, shell 0.173.0, hardware 0.13.5, workshop 0.59.1, dashboards 0.25.0, content 0.19.2, store 0.5.2, notes 0.3.2, chess 0.19.1, print 0.2.2, folio 0.14.0), all 53 gates clean, shipped list and lockfile updated, a release ticket in nine repos. Pushed the same day.
- The publish of `plan-2026-12-16-small-kol-code.md` as built (component 0.456.0, theme 0.297.0, framework 0.90.0, shell 0.173.0, dashboards, folio), with its tickets out to the other repos. Then he pushes.
- **Acceptance:** every bumped package is on npm at its changelog's version; `docs/operations/01-release/02-shipped-packages.md` says so; the lockfile installs; the tickets are filed.

## W1 — New pages in the library (ruled 2026-12-17: *"no not a new file, same file new pages"*; reviewed against the file the same day)

### 1.1 — The chapter and its colours ✅ done 2026-12-17: 23 kolbox values fixed, 184 colours 0 off in both kolbox modes, six pages in kolbox dark
- The file already has kolbox: `kol-color` carries four modes, Light, Dark, kolbox dark and kolbox light. The default mode is not changed: every old page and every file that uses the library would change colour with it.
- A new chapter "Showcase" after "Library", written as the file writes its chapters, with six pages: Atoms, Molecules, Organisms, Charts, Files, Workbox. Each page is set to kolbox dark; light is the page's mode switched, never a second drawing.
- Kolbox values that differ from the published theme (0.297.0) are corrected, and tokens the theme has and the file lacks are added. No new collection, no Foundations page: Colors, Typography and Sizes are there.
- **Acceptance:** 0 kolbox values that differ from the theme's, light and dark; Light and Dark unchanged; the six pages exist in kolbox dark.

### 1.2 — The masters ✅ done 2026-12-17: one master per part on all six pages, within 1px of the code except Figma Inter text width (1 to 4px); code-forced law 16 exceptions listed for his ruling
- The six pages show 111 parts. About half have a master in the file. Some of those have an old name (ToggleSwitch is Switch, ToggleCheckbox is Checkbox, ProgressBar is Progress); the rest are built.
- One part, one master, under the code's name. A master in the file is moved to its new page and changed in place, so every instance of it keeps working. It is never built a second time.
- Its properties become the code's: Button's `tone` (default, ghost, primary, outline, inverted) becomes `variant` (primary, secondary, outline, ghost, destructive, link). A value the code no longer has goes to `_trash`, where its instances still hold.
- A change to a master shows on the old pages and, after he publishes, in the other files that use it. That is meant.
- Order: Atoms, then Molecules, since each is built from the one before; then Organisms, Charts, Files and Workbox side by side. One worker to a page.
- Dropdown, Combobox, Menu, MenuBar, MenuNavigation, ButtonSplit, Tooltip, Schedule and the four corner icons wait for the code plan's 2.65.
- **Acceptance per page:** every part on that group's showcase pages has exactly one master in the file; each measures within 1px of the code at 1280 wide, light and dark; 0 unbound fills, strokes or text styles; the KOL audit script passes.

### 1.3 — The examples ✅ done 2026-12-17: every showcase example on the six pages, instances only, 0 detached, 0 fakes; left out by name: ModalShell Move and resize, Workbox Open a day (behaviour only); within 2px of the showcase at 1280 except Figma Inter text width; pictures in `_local/trash/_media/312-goal-run/figma-final/`
- One section per showcase page, named as the page: its masters on top, then its examples in the showcase's order, in preview frames of 288, 384 or 480 high, as the code has them.
- About 300 examples. Each is made of instances only. What opens is drawn open. An example that differs from another only in motion or behaviour is left out and named in the section.
- Pictures, code and texts are the showcase's own.
- **Acceptance per page:** every example is there or named as left out; 0 detached or hand-drawn parts; beside the showcase page at 1280 nothing differs by more than 2px.

### For his review (from the W1 run)
- Code-forced law 16 exceptions: no gap on DocsToc, CommandOverlay, Combobox, Tree, Menu, MultiSelect, Files and Schedule rows; filled active rows on TreeRow and StepList; two lit Schedule running cards. The audit's `fg/12` rule name is out of date.
- The kol-figma `audit.js` and `nesting-check.js` MASTER_PAGES lack the six Showcase pages 3565:69274 to 69279.
- RailHeader title in the old Light and Dark modes lost its capitals and 6% letter spacing (text case can't follow a mode); kolbox matches the code.
- New names forced by law 7: MenuNavigation `twoColumns` (code `columns={2}`), RadioGroup and ToggleGroup `option 3`/`option 4`, Button `kind` beside `variant`. New mode collections: kol-kbd, kol-table, kol-breadcrumb, kol-search-input.
- About 10 kol-color code-syntax strings name the default look, not kolbox (e.g. command/group-ink).
- Code bug seen, not built: `.kol-btn { position: relative }` comes after `.kol-overlay-close` in kol-components-atoms.css, so FullscreenOverlay's close button sits in the flow and the content drops 26.

## PARKED
- The design tools in Figma: their own plan, after this one.
- The old pages: left as they are until he rules on them.

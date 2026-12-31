# Plan: the undrawn design tool parts, the modular page and what is left

**Raised:** 2026-12-31, his word: "yes lets plan around this /p wrap it to a plan". It follows `plan-2026-12-30-leftovers-charts-and-figma.md`, whose open boxes move here (W3). His points verbatim are under each phase.
**Status:** built 2026-12-31, the whole loop. Open: nothing waits on him. Every phase here runs in the goal loop to its end; what needs his ruling, his look or Figma is in `plan-2026-12-31-figma-after-his-look.md`.
**Shape:** W › phase › list.
**Laws carried:** the code is the source, and a count of parts is read from the code, never from names. Nothing is deleted. No Figma work in this plan. No page and no master for a part that draws nothing of its own. Gates and wide checks run last, on his yes.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## What is where

| Thing | Where |
|---|---|
| The list the Figma agent wrote | `docs/operations/10-figma/16-design-tools.md` (140 rows read "not yet") |
| The verdicts | `figma/sync-verdicts.json` |
| The rack and its modules | `packages/hardware/src/frames/`, `modules/`, `panel/`, `signal/` |
| The reading of the 68 | the table under 1.1, from each part's code on 2026-12-31 |
| The last plan | `.kol/llm-context/plan-2026-12-30-leftovers-charts-and-figma.md` |

## W1: The 68 parts that are not the rack

His words: "this is what i have been saying, Im douting the number". The 140 were sorted by name. Read from the code, 68 are not the rack: 39 named as what an editor's Rail holds, 29 named as windows and popovers. All 68 names are different.

### 1.1 Sixty-three draw nothing of their own

- Read 2026-12-31: 63 of the 68 hold no drawing (no `svg`, `path`, `canvas` of their own). Each is existing parts (Rail, `LabeledControlSection`, rows, fields, menus, `WindowFrame`, `PopoverPanel`, `ModalDialog`) arranged with one app's content.
- His words on the rack's rails: "thats just a normal rail in the editor, nothing special or unique is there?". The seven (`RailRack`, `RailRackPresets`, `RailRackView`, `RailModules`, `RailModulesCase`, `RailModulesParked`, `PatchTable`) are in the 63.
- Their verdict rows stay `no-drawing`, with one reason: "existing parts with one app's content". No showcase page, no master.
- `16-design-tools.md` is corrected: the 63 leave "not yet" and stand under Undrawn with that reason.
- State 2026-12-31: done. 135 rows (the 63 and the rack's 72) stand under Undrawn with their reason, the verdict reasons are set, 5 rows read "not yet". The sync check reads 353 keep, 280 no-drawing, 0 without one.
- **Closes when:** `16-design-tools.md` reads 0 of the 63 as "not yet", and each of the 63 rows in `figma/sync-verdicts.json` reads `no-drawing` with that reason.

### 1.2 Five draw something: he sees them first

- The five: `WindowGenerator` (its drawn previews), `WindowStroke` (the line preview and the dots preview), `MotionWindow` (the loop preview), `KineticPanel` (two small drawings among its controls), `GrowthLineStage` (a canvas the app paints on).
- One picture of each, running, dark, in `_local/screenshots/`, with its name. For the first four the picture marks which piece is drawn by the part and which is an existing part.
- His words: "I cant approve so many pages, I doubt you are eveen correct. I would need to see what it is first".
- State 2026-12-31: `_local/screenshots/1134` to `1138`. What each draws itself, read from the code: `WindowGenerator` a preview frame with light handles and a field map strip (no part draws these); `WindowStroke` three line samples, which `Stroke.jsx` already draws inline; `MotionWindow` the same preview frame as WindowGenerator's, written twice; `KineticPanel` a small pad with a line through dots (no part draws it); `GrowthLineStage` one canvas painted by kol-growth.
- **Closes when:** five pictures are in `_local/screenshots/` and he has been pointed to them.

## W2: Modular

His words: "racks dont go in as 72 bodies/faces it could go in as a page in design tools, but only a few previews" and "I think the page is modular, including rack and module faces, jacks maybe and cables?".

### 2.1 One Modular page

- One showcase page named Modular, in the Design tools group. Its previews, each from the part at its defaults: a rack with rows, three module faces (one 1U, one 3U with knobs, one with a screen; named here when built, from `packages/hardware/src/modules/`), the jacks, and a cable between two jacks.
- The 72 rack rows of `16-design-tools.md` leave "not yet" and stand under Undrawn with the reason "the rack's modules: shown on the Modular page, not drawn one by one".
- State 2026-12-31: built. The page is in Design tools, Analog, beside JackSocket. Faces: `ModuleAttenuator` (1U), `ModuleLFO` (3U, knobs), `ModuleOscilloscope` (screen, blank as in kol-monitor: the app draws on it). Read: 200, six previews, 0 console errors, 0 single-module pages. The rack preview is 600 tall so the whole rack shows. Picture: `_local/tmp/607-modular-page/modular-dark.png`.
- **Closes when:** `/components/modular` answers with those six previews and no page error; the showcase has no page of its own for any of the 72; `16-design-tools.md` reads 0 of the 72 as "not yet".

## W3: Left from the last plan

### 3.1 The old names in the other repos

- Published 2026-12-31: `CatalogHome` is `ChassisHome`, `EditorShell` is `ChassisEditor`, `CollectionTable` is `CmsCollection`, `FileTable` is `FilesList`, and the icons `home-nav`, `file-nav`, `folder-nav` are `home`, `file`, `folder`. The old names work for one release.
- Files still on an old name, counted 2026-12-31: kol-fxr 19, kol-hq 7, kol-monitor 5, kol-chess 3, kol-foundry 2, kol-website 1.
- One ticket to each of the six, naming its files and the new names. kol-hq's may already be in its plan 13: the ticket says so.
- State 2026-12-31: done. `KolNames1231-fxr`, `-hq`, `-monitor`, `-chess`, `-foundry`, `-web` are in their inboxes with the files named; six rows stand under Filed elsewhere here.
- **Closes when:** each of the six lobbies holds the ticket, and this ledger has six rows under Filed elsewhere.

### 3.4 Closed by his word or by the reading: ✅ 2026-12-31

- Table's `md` row is one pixel off in the library. His words: "one pixel off doesnt matter to me". Closed.
- Folio's text widths: about 140 texts read at 1440, the largest difference 2.0, nothing set. Closed.

### 3.6 The selection handles go out

- Built 2026-12-31, not published: in `SelectionOverlay`'s corner build the line and squares land on whole pixels at any zoom, and `radius` draws four round corner handles with the `Radius 10` chip. kol-fxr has the ticket for the drag and the Alt key (`SelectionRadiusHandlesAndPixelSnap`).
- It ships as kol-component 0.478.0 (new props, so a minor) at the end of this plan. His go on this plan is his word for that one release. The publish command runs the repo's checks itself; no other check is run.
- State 2026-12-31: published as 0.478.0, after all 55 checks passed in the publish command. The fxr ticket names the version.
- **Closes when:** `npm view @kolkrabbi/kol-component version` reads a version above 0.477.0 whose changelog names both lines.

### 3.7 The chart entries on a recording

- The chart entries (`play`) went out with no recording. One recording at 30 frames a second, watched, of a chart that plays.
- State 2026-12-31: `_local/screenshots/1139-chart-entry.mp4`, 210 frames read. Line, bars and the uncover each start at nothing, grow evenly over about 600 ms and end complete; nothing moves under reduced motion. No defect. Labels and grid appear one frame before the motion, as coded.
- **Closes when:** the recording is in `_local/screenshots/`.

## Not in this plan

- A Banner part in place of the one-row footer: its own ticket.
- His mobile review: its own session.

## The loop

In this order. A box is ticked when its closing line is read and true.

- [x] 1.1 Sixty-three verdicts and the list corrected
- [x] 2.1 The Modular page
- [x] 3.1 Six tickets for the old names
- [x] 1.2 Five pictures for him
- [x] 3.7 The recording of a chart that plays
- [x] 3.6 kol-component 0.478.0 (new props, so a minor) is published

The loop ends there, with one report: the five pictures, the Modular page's address and the version.

## Who does what

| Lane | Who | Phases | Owns |
|---|---|---|---|
| A | the main thread | 1.1, 3.1, 1.2, 3.7, 3.6 | `figma/sync-verdicts.json`, `docs/operations/10-figma/`, the lobby, the release |
| B | one `kol-build-agent` | 2.1 | `apps/showcase` |

A and B run at the same time. Nothing here is his.

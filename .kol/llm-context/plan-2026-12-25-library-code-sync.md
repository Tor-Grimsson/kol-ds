# Plan — A lighter design system: skim, merge, then sync code, library and Code Connect

**Raised:** 2026-12-25, him. Points verbatim: P1 "you are saying that there are things in the library that arent in the code?" P2 "how can that be? can we for the last fucking time collect what is missing and sync these once and for all?" P3 "the point of all of this is to skim uneccessary and outdated components, merge what can be merged and to lighten the ds."
**Status:** DONE — 2026-12-25, built on his one go. The apps are their own plan: `plan-2026-12-25-lighter-apps.md`.
**Shape:** W › phase › list.
**The point (P3):** fewer parts. Nothing is drawn or linked until it has earned its place; a gap is first a reason to ask whether the part should exist.
**In one line:** three lists exist (what the code exports, what the library draws, what Code Connect links) and nothing compares them; this makes one table of all three, closes every gap, and adds a check that fails the day they drift.
**The cause:** the library was drawn from the showcase's list, Code Connect files were written by hand one part at a time, and no check compares either to the code's exports.
**Files:** the library `pkH8n7uJB7rIZltD92GtFk`; `figma/*.figma.js`, `figma/icons/`, `figma/unmapped/`; today's map `_local/retired/412-figma-work/504-code-connect-map/map.md`.
**Laws carried:** the code is the truth; nothing deleted (Figma to `_trash`, code and files to `_local/retired/`); he publishes the Figma file; no new variable or style.
**How a phase closes:** on its acceptance line. One audit and one look when the plan closes.

## W1 — One table

### 1.1 — The three lists side by side — ✅ built 2026-12-25
- A script, `scripts/extract-figma-sync.mjs`, writes one row per part and per icon: exported by the code (which package), has a master in the library (node), has a Code Connect file. The library side is read once into `figma/masters.json`, a snapshot kept in the repo.
- Each code part also carries who uses it: files in this repo's packages and apps, and files in each consumer repo (fxr, website, atlas, hq, mirror, monitor, branding), and the parts whose props and markup overlap it most.
- Known from today's map: 93 code parts with no master; 171 component masters and 117 icon masters with no file; 1 master with no code (SettingsChoice). Not known yet: code parts with neither a master nor a file.
- Read only. The table is `docs/operations/10-figma/15-sync-table.md`, generated.
- **Acceptance:** every export of the published packages and every icon has a row; every master on the 18 library pages has a row; every code row has its use counts; the gaps are four counts.

### 1.2 — A verdict on every part — ✅ ruled 2026-12-25
- Ruled by him: "yes" on the list, with two changes. "CurveEditor stays." The Docs set ships whole ("Docs is a set ... how are we supposed to ship Docs to a potential user without those?"): DocsRail, DocsCards, DocsTopRail, DocsSearchField, DocsHome and DocsCopyPage stay.
- The count: 720 parts now. 68 retire, 43 merge into a named part, 23 stay in code and lose their export: 586 after. Of those, 305 have nothing to draw and 281 belong in the library.
- The list is `figma/sync-verdicts.json`; the reasons, `_local/retired/412-figma-work/505-sync-verdicts/verdicts.md`. Included on his yes: the five he kept on 2026-12-13 (CurveOverlay, LiveCard, LiveDot, DashSlotCard, Candlestick) go; the three float strips FolioDashboard draws go; the old names (Slider, Knob, Dropdown, IconToggle and the rest) go.
- DocsHeader, DocsFrontmatter and DocsArticle go: they are the workshop package's older reader, not the Docs set.

### 1.3 — The code gets lighter — ✅ built 2026-12-25
- Built: 68 retired (`_local/retired/323-parts-cut/`), 42 merged (`325-parts-merged/`), 22 lost their export (`324-inner-parts/`). Two stayed after reading: KanbanColumn (a plain lane, not Kanban's board) and DocFrontmatter (kol-workshop's reader draws it bare). The count is 588, not 586. Published: kol-theme 0.306.0, kol-component 0.465.0, kol-framework 0.92.0, kol-dashboards 0.28.0, kol-hardware 0.15.0, kol-content 0.21.0, kol-shell 0.181.0, kol-workshop 0.61.0, kol-notes 0.4.0, kol-folio 0.19.0. The root `showcase/` and `workbench/` no longer resolve their imports; they are the apps plan's.
- Checked before the cut, 2026-12-25. kol-chess imports two leaving names, in four files: `Dropdown` (`src/play/PlayPage.jsx`, `src/play/NewGameDialog.jsx`) and `DashTableCard` (`src/insights/InsightsPage.jsx`, `src/stats/StatsPage.jsx`); they move in 1.4. Of the three merges judged from docs, RailActions into ButtonGroup holds; FieldSeparator and MenuFlyout are not the same thing as their pair and stay.
- Retired parts leave the packages for `_local/retired/`, each with a ledger row, its showcase page, example and doc out.
- Merged parts: the kept part gains the prop, variant or slot; users in this repo move; the old name leaves the same way. FolioDashboard is redrawn on TabsRow, Buttons, StatusBar and RailHeader in place of the three float strips.
- The 23 inner parts keep their code and leave their package's index.
- Published as one release of each touched package.
- **Acceptance:** 0 matches in `packages/*/src` and `apps/` for any retired or merged name; the ledger has a row for each; `pnpm extract:figma-sync` counts 586 parts.

### 1.4 — The other repos move in the same pass (his word: "can we skip ticket and just go in and change?") — ✅ built 2026-12-25
- Built: all seven on the new packages, 0 imports of a leaving name, each builds. kol-branding published kol-styleguide 0.38.0 and kol-resume 0.4.0. kol-chess, kol-atlas, kol-monitor and kol-mirror were far behind, so they crossed many releases and their look changes; nobody has looked at any of the seven in a browser. kol-atlas then froze itself on these versions (his ruling there).
- No tickets. In mirror, monitor, atlas, branding, fxr, website and chess: each leaving name is changed to the part that replaced it (Slider to ControlSlider, Knob to ControlKnob, Dropdown to MenuDropdown, IconToggle to Toggle, Label to LabeledControl, and each merge's new prop), and the repo is bumped to the new packages.
- kol-branding takes Chip, SectionHeader and Graphic home as its own files, Graphic's 53 drawings with them, and stops importing them ("can kol-branding just disconnect those and keep local?").
- Each repo: every import from the KOL packages resolves, and the changed files parse. The browser look and the push are his.
- **Acceptance:** 0 imports of a leaving name in the seven repos; 0 unresolved KOL imports in any of them.

## W2 — The library catches up with the code

### 2.1 — Masters for the kept parts that have none — ✅ built 2026-12-25
- Built: 54 drawn, within 1px, looked at in light and dark; Behaviours, ContentCollection and KindPreview set to `no-drawing` (his to confirm). Not matched, the library lacks the variable: the dashboards Card's light ground (`--kol-dash-card-bg`), `--kol-ui-selected`, `--kol-ui-track`, `--kol-ui-track-active`; three nested icons cannot be resized (DocsRail chevron, Kbd command, gear). Nine exemptions added to the skill's `audit.js` wait for his ruling.
- Only what 1.2 kept, about 50 parts. Each built from the code and measured in the browser, on the page its showcase group maps to, in batches by family. MenuList and MenuRow first: their masters exist as `_MenuList` and `_MenuRow` and only need publishing under their names.
- **Acceptance:** every kept, drawable part has a master within 1px of the browser; 0 audit errors.

### 2.2 — What the library draws and the code lacks — ✅ built 2026-12-25
- Built: of 35, 8 to `_trash`, 4 folded into the kept part, 22 made private, 1 renamed (FpsChip). 11 icon masters without a drawing to `_trash`; `monitor` was in NavRail site's Monitor row and is `activity` there now, an agent's pick for his eye.
- SettingsChoice goes to `_trash`, with any other master 1.1 finds without code and the master of every part 1.2 retired. A merged part's master becomes a variant or property of the kept one.
- **Acceptance:** 0 masters on the library pages without a code part.

## W3 — Code Connect catches up with both

### 3.1 — Icons are generated, not written — ✅ built 2026-12-25
- Built: `pnpm figma:icons` (`scripts/write-figma-icons.mjs`); 876 files, a second run changes nothing.
- One script writes every icon's file from the icon set and `figma/masters.json`. The 117 missing ones appear, and a new icon gets its file on the next run.
- **Acceptance:** icon files equal icons that have a master, 0 written by hand; the script run twice changes nothing.

### 3.2 — A file for every drawn component — ✅ built 2026-12-25
- Built: 177 files written, `figma/unmapped/` is gone, 1162 docs parse with 0 errors, 0 property names a master lacks.
- The 171 masters without a file get one, written from the code. The 93 in `figma/unmapped/` are repointed as their masters land and move back up; exempt ones go to `_local/retired/`.
- **Acceptance:** `figma/unmapped/` is empty; every master with a code part has a file; parse reads all with 0 errors; 0 property names a master lacks.

### 3.3 — Publish — ✅ built 2026-12-25
- He published the file; `pnpm figma:connect` ran once. Ten parts read back from Figma with their snippet: Legend, Histogram, AudioTile, ModalShell, EmptyState, KnobCv, StatusBar, DocsRail, ButtonBase, MenuList. EmptyState's two phone variants print a missing-snippet note for their empty slots; the master's specimen slots are empty there.
- He publishes the Figma file. Then `pnpm figma:connect`, once.
- **Acceptance:** 0 failed; ten parts picked from this plan's work return their snippet from Figma.

## W4 — It cannot drift again

### 4.1 — The check — ✅ built 2026-12-25
- Built: `pnpm validate:figma-sync`, gate `figma-sync` in the validate run (56 gates, all clean). It failed with one link file moved away and with one verdict removed, and passed again with both back. The snapshot step is in the kol-figma skill, section 7; `PAGE-SETUP.md` names Atoms `25:11`, and `ICON-WORK.md` says the new file has no `_icon-work` page.
- `pnpm validate:figma-sync`, in the validate run that guards every publish: fails when a code export has no master and no exemption, when a master has no code part, or when a drawn part has no Code Connect file.
- `figma/masters.json` is rewritten by the Figma agent at the end of every run that adds, renames or trashes a master; that step goes into the kol-figma skill, with the two page addresses in `ICON-WORK.md` and `PAGE-SETUP.md` that still name the old file.
- **Acceptance:** the check passes on the synced state; it fails when one export is added without a master, and when one file is removed.

## Close — ✅ 2026-12-25
- Audit 0 errors on the library pages; the new masters were looked at in dark and light. The sync table's four gap counts are 0 for parts. Code counts 588 parts (586 planned, KanbanColumn and DocFrontmatter stayed); 282 are drawn and linked, 306 have nothing to draw.
- After close, same day, on his three points: the "85 icons" was a miscount (80 were the solid side of a set that has a master; the table now counts them so). `play-large`, `pause-large` and `record` are built as sets with the solid switch; the nine app marks are back from `_trash` with `IconIdentity` files and NavRail site's Monitor row is on `monitor` again. The grounds: `ui/track`, `ui/track-active` and `ui/card` are library variables holding the code's values, 26 fills bound; the code token is `--kol-ui-card` (was `--kol-dash-card-bg`, no alias), in kol-theme 0.306.2 and kol-dashboards 0.28.1. The check also fails on an icon with no master: 0.
- The three audit scripts once on the library pages; one look at the pages that gained masters, dark and light.
- **Acceptance:** 0 errors, 0 unlinked; the sync table's four gap counts are 0; code counts 586 parts; library and Code Connect each count the 281 that are drawn.

## PARKED
- Consumer files (fxr's and the others) swapping their instances to this library, and retiring the old one: his call when.

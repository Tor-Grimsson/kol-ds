# Plan — Figma: Media finished, Folio and Workshop in, what is out retired

**Raised:** 2026-12-09, him: "so next we want to deal with figma, we want to finish the media, get folio in there and workshop, and retire what is out". Media's own points (P1 to P6) stay verbatim in `plan-2026-12-06-media-page.md`.
**Status:** DRAFT — 2026-12-09. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** KOL Figma LAW and PAGE-SETUP (`~/.claude/skills/kol-figma/`), read before the first write; code first, Figma copies code (LAW 21); screens are layout instances with slots, built from masters (law 2); nothing deleted, out means `_trash` with the `_` prefix; one Figma worker at a time, and the main agent looks at every screen beside its live picture before it is reported (media-page, 2026-12-06: an agent's report is never the evidence); ARCHITECTURE §11, the audit and any wide check run last and on his yes; publishing the library is his. Library: `❖ library--kol-ds-ui` `n48kE2bJtrFjl7wxst30xH`.
**How a phase closes:** measurable acceptance line first, then each screen's live picture and Figma render side by side in `_local/screenshots/`, looked at by the main agent. The whole-file audit runs once, in W5, on his yes.

## W1 — Measure first

### 1.1 — What the file holds against what the code ships
- Cause: the last read of the library is 2026-12-06; since then kol-theme went 0.256.0 to 0.265.0, kol-component 0.409.0 to 0.416.0, kol-folio was born, and the Media explorer went back to production (2026-12-07), so the stopped Media screens may already be stale.
- One read of the file, no writes: every page and section with its node id, every screen with the app and state it claims, every master with its code part (or none).
- One read of the code: the parts exported by `kol-component`, `kol-shell`, `kol-workshop`, `kol-folio` and `kol-framework` today, and the deprecated and dropped names on the retirement ledger since 2026-12-05.
- Output `_local/trash/191-figma-three-apps/gap.json`: in Figma and not in code, in code and not in Figma, and per Media screen whether its live state still exists.
- Acceptance: the file exists; every count in W2 to W4 is read from it, not from this plan.

- **Measured 2026-12-09:** `_local/trash/191-figma-three-apps/gap.json`. Library 20 pages, 322 masters; five packages export 657 names; 99 masters have no export of their name (13 Specimen masters, 28 parts of an export, 3 `_` parts, 55 none), 182 component exports have no master. Media: 11 screens built, all 11 stale (captured 12-06, the explorer changed 12-07 and 12-08); 12 doc frames empty; all 17 states still exist in code, e07 and e08 are now one settings window with two tabs, w01 is the compact window in every skin. No Folio screen or master anywhere; one Workshop screen, `1:12021` in layout--kol-ds-ui; ShellLayout `1470:6292`, RailRow `1258:4880`, RailSection `1258:4988` predate today's redraw. kol-folio exports only `Folio`, so 3.1 counts the parts its screens draw, not its exports.
- Corrections to this plan from the read: `3255:6003` and `3285:39545` are already in `_trash`; e01 to e03 desktop are built from MediaLibrary instances; `MarkdownTable` is not on the retirement ledger (it left the barrel, the code is still in `MarkdownBody.jsx`); `optic-reaction-f0` `3281:39545` sits in `_trash` without its `_`.

### 1.2 — The state lists for Folio and Workshop — ✅ ruled 2026-12-09
- **Ruled 2026-12-09, his "yes" to both lists.** Folio, 12 states: library grid, library list, a book picked, one shelf, a document, an original in Quick Look, the writer in Split, the writer in Code format, the writer with both rails open, the settings window, the search window, the landing.
- Workshop, 9 states: home, a component page, a doc page, the Group by page, the search window, the search page, the settings window, the rail in icons mode, the phone nav drawer.
- Each state Default beside Kolbox at 1440×900, as Media.
- **Ruled 2026-12-09, phones:** "I think phone layout even if its not its own, just as a standard?" Every state gets its two phone screens at 390×844, in all three apps, whether or not the phone layout differs. The only state without one is a state that cannot be reached at 390 wide (Media's grid and filters: the phone header has no such buttons), named in its frame's header.
- Media's states are ruled (media-page 1.1). Folio's and Workshop's are not: 1.1 lists every route and state each app has (`apps/folio`: library, shelf, a document, the writer, settings; the showcase frame on `kol-workshop`: home, a component page, a doc page, the search window, the settings window, Group by).
- He rules which states get a screen, and whether Folio and Workshop get phones for every state as Media does.
- Acceptance: a ruled list per app in this plan, each state with its route.

## W2 — Media finished

### 2.1 — The stopped plan, to its end
- Carries `plan-2026-12-06-media-page.md` whole: its W1 (structure, `_trash`, phones), W2 (Default from today's masters, each screen copied from live, the split's menu in the split) and their acceptance lines stand unchanged.
- Starts from that plan's Status line: open are e05 Default, e06 to e10, w01, v01 to v03, h01, h02, the phones, 1.2's trash, script node `3285:39545`, and section `media-kolbox (one build)` `3255:6003`.
- Screens 1.1 marks stale (the explorer changed 2026-12-07) are recaptured and rebuilt, not patched; the live captures in `_local/tmp/175-media-page/live/` are retaken for those states.
- The explorer body is rebuilt from masters inside the MediaLibrary slot (the stopped build's loose frames were a law 2 departure).
- Acceptance: media-page's own lines, every one; 0 loose frames or text at a screen's slot level on the Media page.
- **e01 built 2026-12-09:** Default desktop `3365:3020`, Kolbox desktop `3365:4232`, Default phone `3371:3535`, Kolbox phone `3371:4564`, in doc frame `3277:9438`; each a PageShell with MediaLibrary in the page slot. Inks per element on the live variable (desktop 67 of 68, phones 49 of 50, both last misses fixed in the master). New: ColumnBrowser `stack=true` `3370:26174`, MediaLibrary `phone=true` `3370:29963`; SearchInput fill to `ui/field`; Breadcrumb on `breadcrumb/font`. Looked at by the main agent beside live (`_local/trash/_media/191-figma-three-apps/e01/compare/`): strings, case and inks equal; open: the split's chevron is drawn larger than the code's on all four, and phone rows sit 2 px low from the back row down.

## W3 — Folio in

### 3.1 — Masters for what kol-folio draws
- Cause: `@kolkrabbi/kol-folio` 0.1.0 is new today; its screens have no masters, or old ones from the 2026-11-23 folio layout that predate the package.
- Each part kol-folio exports that 1.1 lists as missing is measured in `apps/folio` at 2x and built on the page of its tier; a part that already has a master is checked against the code, not redrawn.
- Acceptance: code-not-Figma is 0 for kol-folio's exports in `gap.json`; every measured box within 0.5 px of the code.

### 3.2 — The Folio page
- A page `Folio` set up as PAGE-SETUP says, one section per view, one doc frame per ruled state (1.2), built by the Media page's method: live picture, element data, masters, side by side.
- Screens are captured on the fixture as it is, catalogue strings included. Ruled 2026-12-09: "there is nothing private in my figma, doesnt matter". (The catalogue stays out of the npm package; that rule is the package's, not Figma's.)
- Acceptance: every ruled state has its screens; per screen the visible strings equal the live page's, 0 unbound fills or strokes on text and vectors.

## W4 — Workshop in

### 4.1 — The frame's masters match today's code
- Cause: the showcase frame was redrawn today (rails draw `NavRow`, Group by is a `TabsRow` track, the bar's tools are one joined icon group, the page sits on `--kol-page-ground`, the search window has a tab per space); the library's `ShellLayout` and its rail parts are from before.
- `ShellLayout`, `RailRow`, `RailSection` and the search and settings windows are measured in the showcase at 2x and brought to the code; a part that is now another part in code (`RailRow` drawing `NavRow`) is that part's instance in Figma too.
- Acceptance: each measured box within 0.5 px; 0 masters on the Workshop screens that the code no longer draws.

### 4.2 — The Workshop page
- A page `Workshop`, sections per view, one doc frame per ruled state (1.2), same method as 3.2, captured from the showcase.
- Acceptance: as 3.2, on the Workshop page.

## W5 — What is out, retired

### 5.1 — Masters and screens the code no longer has
- Cause: code retired parts through 2026-12-06 to 12-09 (aliases dropped, code block header classes deprecated, `MarkdownTable` out of the framework barrel, Folio's screens out of `apps/folio`) and Figma was not told.
- Every in-Figma-not-in-code row of `gap.json` goes to `_trash` in one dated section, `_`-prefixed, after its instances are swapped to the part that replaced it; a row whose code is only deprecated stays and is listed.
- Acceptance: in-Figma-not-in-code is 0 outside `_trash`; 0 instances of a trashed master outside `_trash`.

### 5.2 — Audit, records, his publish
- On his yes: the whole-file audit. Then the phase log row, the Figma playbook entries, AGENT-CONTEXT pointing at the three pages, and the working pictures out of `_local/screenshots/`.
- Acceptance: audit errors 0 on Media, Folio and Workshop and none new elsewhere against the last run (Atoms 7, Molecules 27, Organisms 3); the count of changed components handed to him for the publish.

## Not done — the log

Kept as each worker hands back. Checks were switched off on his word ("please just fucking buuildt the fucking thing im asking"), so this lists what a worker saw and left, not what was measured.

### Deleted (against the never-delete rule)
- `3311:4353` and `3312:4477`: the two stale e04 grid screens (Default and Kolbox desktop, built 2026-12-06), Media page `3221:24459`, section Explorer `3277:9425`, doc frame e04. Deleted by the Media worker on 2026-12-09 after the "build only" order, instead of moved to `_trash`. Back only through Figma's version history (File, Show version history, a version from before 2026-12-09 afternoon, copy the two screens).
- `3390:22677`: the Folio worker's own first draft of f01 Default 1440, Folio page `3382:6301`, removed by its rebuild helper on 2026-12-09, before the no-delete message.
- The partial settings and search window screens from the Folio worker's failed runs, Folio page `3382:6301`, section Windows `3382:6467`, ids not recorded. Removed the same way, before the no-delete message.

### Media
- e01: the split's chevron is drawn larger than the code's on all four screens.
- e01: phone rows sit 2 px low from the back row down.
- e01: the full comparer was not rerun after the last master edits (search field fill, breadcrumb root ink).
- `accent/primary` resolves to on-primary in Dark where the code says #0c8ce9; the chevrons use `column-browser/disclose-ink` instead.
- Built desktop pairs only: e03 `3390:15621` `3390:16393`, e04 `3391:32944` `3391:33322`, e05 `3391:64573` `3391:65076`, e06 `3391:57302` `3391:57644`, e08 `3391:82896` `3391:83175`.
- e02 (video picked, preview) not reported by the worker: not built.
- e07 settings and e10 bucket menu not built: the capture never opened them.
- e09 (what is in the buckets) not built: no library master for it.
- w01, v01 to v03, h01 to h03 not built.
- Phones for e03 to e08 not built: rows, grid and filters are unreachable at 390; search and shortcuts phones skipped for time.
- e04: folder tiles have no folder glyph (MediaTile `pick=false` has no preview slot).
- e05: ContentFilters shows 4 of 13 Kind tags and 5 of 7 Tags, no Favourites group.
- e06, e08: no dimmed backdrop; e08 has no Settings and Shortcuts tabs; the screen behind shows the file preview where live shows the folder.
- `--kol-kbd-ink`, `--kol-tag-ink`, `--kol-ui-lead-ink` have no Figma variable; those inks stay the master's.
- Masters changed: ColumnBrowser/row gained `layout=rows, state=default, file=true`; new `column-browser/row-band`; `column-browser/row-min-h` 32 to 24 and `row-py` 7 to 3.
- The other stale screens are still on the page; doc frames not re-laid; no playbook entries.

### Workshop (page `3384:45436`)
- Page text uses the markdown-page site variant (no docs variant exists); on the component and doc pages the frontmatter list comes first, so the title is off screen.
- The right rail shows the Group by contents on every page.
- Overlays sit in the page slot, not over the frame.
- The settings window is the old HubSettingsRail with its text overwritten.
- The search window has no tab per space; the bar's space tabs did not show either.
- About 46 text inks unbound where the code's variable has no Figma counterpart (tag ink, button tone fg, label colour, ui success).
- Taxonomy glyph `atomic-atomic-01` is missing from Iconset; `atomic-atoms` stands in.
- Page ground binds `media/page-ground`: no generic page-ground variable exists.

### Folio (page `3382:6301`)
- Built f01 to f11, Default and Kolbox at 1440 and 390 (44 screens): f01 `3391:25337`, f02 `3391:33662`, f03 `3391:35093`, f04 `3391:36445`, f05 `3391:54358`, f06 `3391:54748`, f07 `3392:10875`, f08 `3392:12321`, f09 `3392:13104`, f10 `3391:73505`, f11 `3391:74850` (1440 Default ids; the rest in the playbook entry of 06:45).
- f12 landing not built: no landing master.
- f08 built without a live capture (the capture failed).
- No compare pictures. The one comparer run (f01 Default 1440) had 45 of 122 inks wrong: Input fill, primary Button tone, card cover. Not fixed.
- Markdown parts have no docs variant; article is used.
- Quick Look has no dimmed backdrop.
- Search hints sit in the row's shortcut text.
- The writer's phone screens hide both side rails.
- Masters built: FolioBrowser/head, foot, shelves-label, top-bar; FolioShelf/list-row; ReaderPage `3391:49824`; Jacket; CatalogPage browser; variables `ui/row-font`, `ui/help-font`, `folio/page-x`, `folio/grid-x`.
- Masters changed: ContentCardRecord now set `3386:15819` (ratio, selected); NavRow labels on `ui/row-font`, icons on `surface/on-primary`; list-row top padding 20.

### Retired goes to `_stash`, not `_trash` (ruled 2026-12-09)
- His words: "put in _stash instead and see whats in trash, if something is being retired, then _stash as well, I put in a arthcive doc". A retired master goes to `_stash`, `_`-prefixed; a retired thing already in `_trash` moves to `_stash` too. Drafts, scripts and broken copies stay in `_trash`. He moves `_stash` into an archive himself.

### Retire list, corrected 2026-12-09
- W1.1's "55 masters with no export" was read against five packages only. Grepped against every package: 42 of the 55 have code (kol-dashboards 28, kol-content 9, kol-notes `Notes`, kol-component `OriginPicker` and `KnobPanel`, `ContentCardRecord` inside ContentCard, `ThemeTile` in the showcase). They stay.
- No code of their name, 13: List, TabVertical, Prose, Modal, CardTab, StatTile, RankedListRow, Favicon, PreviewFact, CategoryPageToc, CommandGroup, TimelineRail, plus TabsRow stacked (a variant, not a part). Each to be checked as a part drawn inside a live component before it goes.

### Retire, done 2026-12-09
- `_stash` page `3394:34551` made after `_trash`. 32 sections and nodes moved from `_trash` to `_stash`, 0 deleted; list in `_local/trash/191-figma-three-apps/trash.json`. Stale e01 screens in `_stash` section `3394:34552`; `_List`, `_Favicon`, `_TimelineRail` in `3394:34553`; `_SpecimenFontCard`, `_SpecimenDisplay` stashed.
- Not done: 11 Specimen masters stay because they still have instances (Typography page and the Specimen sections on Molecules and Organisms); CardTab stays (one instance on Molecules/Cards); `_Previews`, `_Specimen mapping`, `_Kolbox Icons`, `_Float (set sheet)` left in `_trash` as unmarked.

### Media, second pass 2026-12-09
- Page re-laid, 0 overlaps. Built: e10, e07, e06 and e08 phones, v01, v02, h01 (ids in the playbook entry). Menu variables `menu/row-h` 24, `row-px` 8, `pad` 8 set on his permission; e10 menu rows now 24.
- Not done: e09 and h02 (out of time); w01 (capture never ran); v03 (no Get info master, MediaViewer has no facts list); h01 and h02 phones (out of time); h03 (MediaLibrary/tags `1074:3674` is loose text, not a master). Their doc frames stand empty on the page.
- v01 and v02 phones reach Quick Look from the keyboard only (frame headers say so). e08 desktops still use the old ShortcutsOverlay where code draws a PanelShell. h01 uses AppShell because AppHub `64:674` does not resize below 1600. v02 starts at the bucket column; the live horizontal scroll is not drawn.
- Folio: section `_Landing` and 12 loose TabsRow and ToggleSwitch instances found at 0,0 moved to `_stash` (`3397:66817`). Workshop and Folio pages re-laid, 0 overlaps.

### Grab from fxr's Figma file, not from scratch (ruled 2026-12-09)

His word: in Figma we can grab from fxr's Figma file instead of drawing from scratch. `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`) holds kol-fxr's parts (Frame, Panels) and screens (Home and Library, Editor, Labs, Morph, Randomiser, Monitor, Write, Type and Tuner, Phone). The fxr parts the DS took over on 2026-12-09 (HomeRail, SearchPopover, RailSwitcher, the settings window, NavRow, the record card, the canvas, the vector tool) are drawn there already. The next Figma pass starts from those frames: carry them into the library, then correct them against the code. It does not redraw them.

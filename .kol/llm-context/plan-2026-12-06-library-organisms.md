# Plan — the library's Organisms page answers to the code

**Raised:** 2026-12-06, the user, on ❖ library--kol-ds-ui Organisms (`1103:28124`). Points verbatim: `plan-2026-12-06-library-organisms-points.md` (beside this file); cited here as O-<node>.
**Status:** DRAFT — 2026-12-06. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** the KOL Figma law (every rule, the audit at 0 errors); Figma copies the code, so the code is read before any node is touched; atomic tiers are the code's (`packages/component/src/{atoms,molecules,organisms}`); no slash in a component name; a website or branding part lives in its own repo's file, not KOL's; nothing deleted, a leaving node goes to the library's `_stash` page; no git.
**How a phase closes:** measurable acceptance line first, the Figma audit and `pnpm validate` green, then a screenshot of the page against his own words.

## The cause, once

The page was built by listing every export and drawing each one where it fell, without asking three things the code answers: who uses it (a KOL part, or a website/branding part that KOL happens to ship), which tier it is (its folder), and whether another node already draws it. So website parts sit beside editor parts, rows and cells sit as organisms, three settings Rails and two timelines and two colour pickers stand apart, and nothing of kolbox or fxr's editor is there at all.

## W1 — Every node answered from the code (all points)

### 1.1 — The register
- One row per component node on the page: its code file, tier folder, users in kol-ds-ui and in the other repos (grep), the repo that owns it, duplicates on the page, and a verdict (keep, move tier, merge into, move to another file, rebuild, stash).
- His direct questions are answered in it in one line each: SpecimenFontFace, AppHub/header-actions, MediaViewer vs the media app's viewer (asked again with the media app's video open: "is it called quickloook or media player?"; the code: that window is `QuickLookFrame` holding `MediaPlayer`, its bar `PlaybackBar`, opened by `FileQuickLook`; `MediaViewer` is the website's fullscreen paged gallery, a different part), LayerStack vs LayerStackRow, ShellNavColumn and "shell", PortableTextRenderer vs markdown-page, TableCell/Row/Table tiers, CommandOverlay vs the shortcuts overlay, where the fxr/kolbox parts built today are.
- Acceptance: every node id in the points file and every other component on `1103:28124` has a row with a code path (or "no code") and a user count; 0 rows without a verdict; he reads it before W2 starts.

## W2 — Website and branding parts leave KOL's library (O-1365:13455, 13487, 13519, 13551, 13583, 1808:46222, 1365:11773, 1365:10748, 1716:55663, 1104:144305)

### 2.1 — Where each goes — TALK
- From the register: SectionCards, SectionCta, the work section, SiteHero, StackHero, ArticleHeader, StickyNav, SectionFaq, markdown-page/document and the document layouts go to the file of the repo that uses them (kol-website, kol-branding) or to `_stash` when nothing does.
- He rules per part where it lands.

### 2.2 — Move them
- Acceptance: 0 nodes on Organisms whose register owner is not kol-ds-ui; each moved part lives in the file he ruled, with its instances relinked (0 detached).

## W3 — Tiers and names are the code's (O-LayerStack, ToolPalette, Table, CommandOverlay, RailTabs, WorkToggle, NavRail)

### 3.1 — Each node on its tier's page
- A part whose code sits in `atoms/` or `molecules/` (or is drawn from a row, a cell, a tool slot, a group, a footer) moves to that page; a part with no code of its own is folded into the component that draws it.
- Names lose the slash: `NavRail/row`, `ToolPalette/tool`, `AppHub/header-actions`, `markdown-page/*` become their code names or fold away.
- Acceptance: every component's page equals its code folder (0 mismatches in the register); 0 component names containing `/`.

## W4 — One Rail system (O-1104:144302, 1487:13752, the Rail page)

### 4.1 — The Rails set — TALK
- His proposal: a RAILS set whose containers are rail-vertical and rail-horizontal (four components), content made as its own components and slotted in, and a variant per UI that uses a Rail (workshop with a left/right toggle, rail-studio, fxr's editor Rails); the same system for navigation header and footer.
- Rail, RightRail, RailHeader, RailFoot, RailNav, RailActions, RailSwitcher, RailTabs, RailHint and the three settings Rails (SettingsPanel, HubSettingsRail, the settings Rail variant) are mapped onto it in the register; he rules the set's shape.

### 4.2 — Build it
- Acceptance: one Rail set and its slotted content components; 0 other Rail components left on Organisms; phone/desktop only where the code differs (0 variant pairs that draw the same); the audit 0 errors.

## W5 — Duplicates merge (settings x3, timeline x2, colour picker x2, command overlay x2, heroes)

### 5.1 — One drawing per code part
- TimelineDock and TimelineRail, ColorPickerPopover and the other picker, CommandOverlay with shortcuts and the shortcuts overlay, SectionHero / PageHero / SiteHero / StackHero: each pair is one component or two with a reason the code gives, as the register says.
- Acceptance: 0 pairs on the page drawing the same code component; each merged one carries every variant the code has.

### 5.2 — One viewer: MediaViewer — ruled 2026-12-06
- He, 2026-12-06: "ok weird tho Media media media, seeems like they overlap or at least they could overlap?" `MediaViewer` (the website's paged gallery) and `FileQuickLook` (`QuickLookFrame` over a list) both dim the page, show one file and page through a list; only the window differs.
- Ruled ("right agreed thats what i meant"): one `MediaViewer`, `window` true (Quick Look: `QuickLookFrame`'s header, copy, download) or false (the bare gallery with caption), a toggle in Figma; `MediaPlayer` stays the player inside it for video and audio. `FileQuickLook` folds into it. A code change first (kol-component), then the one drawing.
- Extended 2026-12-06 (his: "why cant they be the same component?"): the inline preview is MediaViewer's third variant. The preview column of `ColumnBrowser.jsx`, the file preview of `MediaLibraryPages.jsx` and the Media window's preview in `MediaPicker.jsx` fold into it: the file (picture, or `MediaPlayer` for video and audio) with its facts, in place, no dim. Three variants: the gallery (overlay, bare), Quick Look (overlay, window), the preview (inline).
- Acceptance: one viewer component in code and in the library; every opener (media, folio, kol-website's galleries) on it; 0 visual change in each opener's Default.

## W6 — Wrong drawings redrawn from the code

### 6.1 — Each against its live page
- LabeledControl's control wraps one letter per line (O-1104:144317); WalkthroughPanel's text has no line height, and it is a stepped carousel (O-1104:144318); CanvasStudio's fps is a variant of loose layers, it becomes a boolean over a component (O-1104:144319); ContentFilters' four variants become the code's props (O-1365:11380); Table's four variants and float label against the code's (O-1365:11033); WorkToggle's icons and the search's open state (O-1365:10812); MenuBar's capsule (O-1365:13359); MediaViewer drawn as the media app's viewer (O-2932:11595).
- MediaLibrary and MediaTile (layers clip, image, a separate border box; images not scaling) are rebuilt on the Media page (`3221:24459`) under plan-2026-12-06-media-kolbox W11.
- Every content frame fills its parent where the code's box does.
- Acceptance: each listed node matches its live showcase preview box for box at the same size; 0 text with an unset line height on the page; 0 content frames hugging where the code fills.

### 6.2 — A Loader component — TALK
- His proposal: GrowthLineStage leaves; a `Loader` component with a variant per KOL loader. He rules which loaders it holds.

## W7 — kolbox and fxr's editor parts in the library (O-LayerStack, ToolPalette, TimelineDock)

### 7.1 — Where they are, and bring them
- The register says where today's fxr/kolbox parts were built (kol-fxr's own Figma file or the library); the editor parts (layers, tools, timeline, NavRow, Menu) get their Kolbox look as a variable mode on the one component, never a second component.
- Acceptance: LayerStack, ToolPalette, TimelineDock and NavRow each show a Kolbox mode equal to fxr's editor read live at the same size.

## W8 — A Showcase page (O-1335:5127)

### 8.1 — Workshop drawn as screens
- The workshop instance under ShellNavColumn moves to a new SHOWCASE page; its views (Components, Blocks, Sets, Docs, Apps, Development, a component page, Rails open) drawn as 1440×900 screens from library instances, as kol-website's file draws its site.
- Acceptance: the page holds one screen per workshop view, every part a library instance (0 detached, 0 local components), each equal to its live showcase page.

## W9 — Close

### 9.1 — Log, tickets, publish
- Phase log entry; tickets to kol-website and kol-branding for the parts moved into their files; he publishes.
- Acceptance: the audit 0 errors on every changed page; the register's every verdict done; tickets filed.

## Order

W1 first (nothing moves until he has read the register). Then W2 and W3 together, W5, W4 (after his ruling), W6, W7, W8, W9.

**Folded 2026-12-06:** 5.2 (one MediaViewer) continues in plan-2026-12-06-media-one-build W2 and W3.

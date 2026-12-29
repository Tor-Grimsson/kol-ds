# Plan — The showcase into Figma, then a simple file

**Raised:** 2026-12-21, after plan-2026-12-20-menu-parts.md closed; his review of the Figma file (pictures 690 to 701).
**Status:** W1 to W3 built 2026-12-21 (W3: demo sections for 28 molecules, 7 organisms and `/demo/tools`; 23 Figma sets); code published the same day. 3.7 (PhoneRail at phone size, PhoneCatalog) built 2026-12-21. Open: 2.6 his 73 asks. W4 (the app screens) removed 2026-12-21 on his word: not yet.
**Shape:** W › phase › list.
**Laws carried:** the kol-figma LAW; Figma built by the kol-figma-agent in the library (n48kE2bJtrFjl7wxst30xH), never published (his click); kolbox only; no disabled state; `_ButtonBase`, Button and Toggle are his and follow the code.
**The Figma rule, every part:** built on its tier's page as W2 leaves it; one set, its grid only, no examples, no disabled; two values are a true/false; nested parts are real instances; colours only from the kept set.
**"The showcase"** is the new one: ui.kolkrabbi.io, `apps/showcase` (its catalog in `apps/showcase/src/catalog.js`).
**How a phase closes:** on its acceptance line. One look when the plan closes.

## W1 — The five old names leave (code) — ✅ built 2026-12-21

His word (2026-12-21): "if its just names then fine to remove". Only the second names go; the parts stay.
- BezierPathEditor (is Bezier), ColorPicker (is PickerFill), ControlGradient (is ObjectControlGradient), Combobox (is InputSuggest), MultiSelect (is MenuSelect).
- Readers moved first: the showcase's 8 files reading ColorPicker read PickerFill. Then the exports and shims leave `packages/component/src/index.js`; a shim file that is only the old name moves to `_local/retired/` with its INDEX row. CHANGELOG line; the catalog doc's old-name lines updated.
- Acceptance: 0 readers of the five names across the repo and the other repos; the showcase builds its pages with no warning; the five names gone from the package's exports.

## W2 — A simple Figma file, first — ✅ built 2026-12-21

His words (2026-12-21): "remove duplicated and noise to _trash, its fine. I have a copy ... then we try to simplify as we can the file, and when its very simple and nice to work in, then we build f.e. Media or Folio, which should then happen very naturally, because we will have already made all the components that they use." The colours and sizes are settled (menu-parts plan W1, W2).

Example of the problem (pictures 694 to 696): Atoms is three pages (Library Atoms 309:88, Showcase Atoms 3565:69274, Atoms-worked 3705:40235); the worked one is ours, the other two may hold something, nobody knows. The same for Molecules and Organisms.
Kept always: the Iconset page (29:2). Kolbox only: no classic look is built, imported or kept; a classic master or mode is noise.

### 2.1 — The list
- Every page, section and master in the library: duplicate (two masters for one code part), noise (examples, stand-alone frames, old drafts, unlinked copies) or kept. A master is kept only if a code part has its name.
- Written to `_local/retired/412-figma-work/328-figma-simplify/list.md`, one line a thing, with its node id.
- Each old page (Library and Showcase Atoms, Molecules, Organisms) read against its worked page: what on it is not on the worked page, and whether a code part has that name.
- Where the list can't tell (a master with no code name, a frame of his), it goes to him as a question with a picture, never guessed.
- Acceptance: every page covered; every duplicate names the one it loses to.
### 2.2 — Into `_trash`
- Duplicates and noise go to `_trash` (1544:1773) with the `_` prefix; instances that used a duplicate are swapped to the kept master first. Version "before simplify 2026-12-21" saved before; he also keeps his own copy.
- Acceptance: 0 unlinked instances; invalid assets 0; nesting check 0 fakes on every master page.
### 2.3 — The pages
- Today (picture 704) Atoms, Molecules and Organisms are each three pages: the Library one, the Showcase one and the worked one. After: one each, under Library, built from the worked page plus what 3.1 keeps from the other two.
- The file's pages after: Cover; ➤ Library: Atoms, Molecules, Organisms, Modules, Iconset, Utilities, Charts, Files, Workbox; ➤ UI Views: Folio; ➤ Styles: Colors, Typography, Sizes + effects; `_trash`, `_stash`. The Showcase chapter is gone; Charts, Files and Workbox move under Library.
- Masters on each page in nesting order, rows of about six, one gap. Empty pages removed.
- Acceptance: the page list is exactly the one above; the audit's master-off-master-page is 0; every page reads in a screen or two.

### 2.4 — Styles
- Text styles, effect styles and the other collections cut to kolbox, as W1 does colours; the Colors, Typography and Sizes pages redrawn from what is left.
- Departure (2026-12-21): kol-color keeps its classic Light and Dark modes, because the Folio app still runs classic in code and its 28 screens pin them; nothing new is built on classic.
- Acceptance: no classic style left; the classic modes held only by Folio; each Styles page shows only what exists.
### 2.5 — The old pages (his review, 2026-12-21, pictures 697 to 701)
- Docs and img-docs (four screenshots only), Workshop and img-workshop (outdated), Media and img-media (W4 rebuilds it): to `_trash`.
- Folio: left alone; the img-folio screens move onto the Folio page, img-folio removed.
- Workbox (Schedule, the dashboard): left alone.
- Charts and Files: checked against the showcase (`/charts`, `/components/files`); what differs is listed, then fixed by the Figma rule. Files stays, beside Media.
- Acceptance: the UI Views chapter holds Folio only; Charts and Files lists have 0 open lines.
### 2.6 — His 73 asks — TALK
- The things the list could not tell, each with a picture: `_local/trash/328-figma-simplify/ask/README.md`. His answer per line, then each is kept or goes to `_trash`.
- Acceptance: 73 of 73 answered and done.

## W3 — The rest of the showcase on the demo pages and in Figma — ✅ built 2026-12-21

Still missing (2026-12-21): 28 molecules, the showcase's 7 organisms, Charts, Files, Workbox, about 25 tool parts including Foundry, and the Blocks (two since the menu-parts plan 4.4).

Built onto W2's pages, never onto the old ones. The unused parts wait (his word, 2026-12-21); nothing is retired first. Each part: a demo section first (sizes, grid, examples), then its Figma set by the Figma rule.

### 3.1 — Molecules (28): Accordion, Alert, Breadcrumb, Card, Carousel, CodeBlock, Collapsible, ContextMenu, ControlsCard, EmptyState, Item, LinkPreview, Media, MenuBar, MenuNavigation, NavRow, Pagination, PopoverPanel, RadioGroup, ResizeHandle, Rich text, ScrollArea, Skeleton, Stepper, TabsRow, Toast, Tooltip, Tree.
### 3.2 — Organisms (7): AlertDialog, CommandOverlay, DatePicker, ModalShell, Questionnaire, Rail, Table.
### 3.3 — Charts, Files, Workbox: Chart, Files, Schedule.
### 3.4 — The tools: Alignment, Bezier, Canvas, Color, Stroke, Functions, Analog, Time, Phone (those not already in Figma).
### 3.5 — Foundry: GlyphMetrics, TypeTester, VariableLoader, VariablePlayer.
### 3.6 — Blocks: the two sidebars, as screens of their parts' instances.
### 3.7 — PhoneRail at phone size, and PhoneCatalog — ✅ built 2026-12-21
- PhoneRail was built at desktop row size. The phone sizes are in the fxr phone designs: `◇ style-kolbox--kol-ds-ui` (`SgfHBi22F7tYO7GHIorUbv`) "Mobile views" `149:27986` (twelve screens at 428 by 926) and the breakpoint sheet `149:27241`; fxr's own PhoneRail master is in `fxr--kol` (`uaSKxmR49yOgWg9c3fTwpi`) section "Phone, proposed (plan 81)" `153:6812` (kol-fxr plans 63 and 81). Rebuild its rows from those, then build PhoneCatalog.
- Acceptance: PhoneRail's row heights equal the mirror file's; PhoneCatalog is a set by the Figma rule.
- Built: measured from the live code at 390 by 844 with touch (the code won over the fxr designs where they differ). PhoneRail 3914:18927 rows 44, tabs 48; PhoneCatalog set 3937:19464 with `_PhoneCatalogRow` 3937:19367 (rows 48). LabeledControl's label is 96 in the Phone mode: the labelWidth=74 variant's label is bound to ui/label-w (76, 96 phone, the code's --kol-label-w).

Acceptance (each): every showcase page of the batch has a demo section and a Figma set; less what W4 retired.

## PARKED
- Code Connect for every kept set: any time; weighed when a W closes.
- The unused parts (`_local/retired/413-notes-and-plan-drafts/326-clean-house/parts.md`): waits on his word.
- Publishing the library: his click.
- kol-mirror and kol-monitor import component files that no longer exist (Knob, RotaryDial and others; `parts.md`): theirs to fix, filed to them, not built here.
- The three retired block addresses (`/blocks/login`, `/blocks/settings-window`, `/blocks/media-grid`) show a bare title: send them to `/blocks`.

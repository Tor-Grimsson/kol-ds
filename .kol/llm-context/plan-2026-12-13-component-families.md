# Plan — Every component has a family, and the usage count is true

**Raised:** 2026-12-13, him, while reading the unused-components page (`docs/documentation/00-overview/07-unused-components.md`). Points verbatim:
- P1: "this is a recurring problem when we dont use tags or grouping things get out of context"
- P2: "can you not see any metadata of where these come from, what groups together?"
- P3: "does fxr editor, fontlab and the tools there also have grouping in ds?"
- P4: "we have fontmatter in the component pages, so literally nothign stops us from grouping things and tagging cross use does there?"
- P5: "its confusing because its called dashboard, but its a todolist planner view for me. it needs a new name to avoid this confusion. and it affects the grouping"
- P6: "yes it sounds good, but review with fable and then write it in a plan"
**Status:** BUILT — 2026-12-13, W1 to W6.6 and publish 1 to 3. Nothing open.
**Shape:** W › phase › list.
**Laws carried:** the taxonomy's contract (`docs/documentation/03-components/00-taxonomy.md`): every roster component is classified, absence is a red build, a key with no export is a red build too. One source, generated outward (`showcase/src/nav/classification.js` is the hand-written layer; the usage pages and index are generated). Nothing deleted; a catalog doc moves with its file; another repo changes only by ticket; publish at the end of the plan, after `pnpm validate` is green.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, then Playwright against his own words.

## Build order (review 2026-12-13, Fable)

2.3 first (one list of components, so every later count is against the same list), then W1, 2.1, 2.2, 2.4, W3, W4, publish, W5, 6.2 to 6.6, publish, and 6.1 last. 6.1 is a redraw of 14 parts and the only phase whose result is a look; it ends on one sheet for him, and nothing else waits behind it.

## What was read (2026-12-13, the review)

- KOL classifies a component on two axes today, Tier and Function, both in `classification.js`, both enforced by `scripts/validate-roster.mjs`. There is no axis for what a component belongs to. `SHOWN_IN` hangs about 30 parts off a parent and is the only trace of one.
- 86 components have a hand-written page with a `tags` list in its `meta` (`showcase/src/docs/components/*.mdx`). 567 have only a generated usage page (`showcase/src/usage/components/*.md`), written by `scripts/extract-usage.mjs`, with no tags.
- The usage count is wrong for at least five components the 2026-12-09 audit listed as unused. The index holds 0 apps and 0 internal for each:
  - Toast: kol-fxr writes `<ToastHost />`; the counter matches `<Toast` only.
  - MediaLibraryProvider: used inside `MediaLibrary`, in its own file.
  - DocsSearchField: used inside `DocsTopRail` and `DocsHome`, in its own file; it has no index row at all.
  - LiveDot: `LiveCard` in kol-dashboards renders it; internal count is 0 all the same.
  - WebsiteNavbar: kol-website's foundry writes `<WebsiteNavbar` (`apps/foundry/src/TypefacePageNext.jsx`); the index says no app. Cause not yet known.
- The index covers 546 names; the showcase lists 660 pages. The audit counted the other 114 from source by hand.
- Three lists disagree today: 660 showcase pages, 546 names in `usage-index.json`, about 400 in `FUNCTIONS_BY_NAME`. 2.3 makes them one before anything is classified.
- `showcase/src/usage/component-origins.json` already holds where 224 components came from (repo, source file). It answers P2 for those and no page shows it.
- The families he named today: Dashboard (metrics only), Planner (Folio's to-do view, a working name), Timeline, Website, Media, and by question the fxr editor and the type lab.

## W1 — The family axis (P1, P3, P4, P5)

### 1.1 — The family list — ruled 2026-12-13
- A closed list of families, one per component, proposed: Core (the basics every family uses), Editor, Type lab, Media, Timeline, Dashboard, Workbox (alias planner), Reader, Website, Docs, Chess, Store, Hardware, Showcase.
- Ruled 2026-12-13: the list is fine for now ("family names are fine for now"). The to-do view is the family **Workbox**, with `planner` as its alias, so both names find it ("call it workbox with planner tagged? so both mean the same?"). A family can carry aliases: `family/workbox` is the tag, and the alias list maps `planner` to it for search and docs.
- Acceptance: the list is written into `00-taxonomy.md` as the third axis, with one line per family saying what belongs.

### 1.2 — Every component classified
- `FAMILY_BY_NAME` in `classification.js`, one family per roster component. DECIDED, placement in this order, first match wins: (1) his rulings on `07-unused-components.md`; (2) the package: kol-chess Chess, kol-dashboards Dashboard, kol-store Store, kol-hardware Hardware, kol-workshop Docs, kol-folio Reader; (2b) the name, when a subject word leads it (Media, Doc, Glyph, Curve, Calendar, Chess; added in the build, the first seed put DocsHome in Editor); (3) `component-origins.json`: the origin repo's family (kol-fxr Editor, kol-website Website, and so on); (4) `SHOWN_IN`: the parent's family; (5) a part used by two or more families is Core; (6) the only consumer's family (fxr editor Editor, type lab Type lab, kol-website Website, showcase-only Showcase); (7) otherwise Core. Each placement is written with the rule number that made it, in a comment, so a wrong one is traceable.
- `validate-roster.mjs` fails on a component with no family and on a family not in the list.
- Acceptance: `node scripts/validate-roster.mjs` is clean with the family check on; 0 components without a family; every entry carries its rule number.
- BUILT 2026-12-13: `showcase/src/nav/families.js` (re-exported by classification.js), seeded by `scripts/place-families.mjs` (`--check` lists any component without one). The seed's plain rules misplaced generic parts by their one consumer (Accordion in Website, ModalDialog in Type lab), so two rules were added: a kol-component atom or molecule stays Core with one consumer, and 36 hand moves (rule 0) are in the script's `BY_HAND`. 775 placed: Core 310, Editor 110, Hardware 90, Dashboard 55, Docs 53, Website 40, Media 23, Reader 20, Showcase 18, Chess 17, Workbox 15, Type lab 10, Timeline 8, Store 6. The roster gate fails on no family, a family not in the list, or a key no barrel exports.

### 1.3 — The family on every page
- `extract-usage.mjs` writes the family, and the origin where `component-origins.json` has one, into each generated usage page and into `usage-index.json`. The hand-written pages get `family/<name>` in their `tags` from the same source, by script, never by hand.
- The tag namespace `family/` is added to the tag taxonomy.
- Acceptance: every one of the usage pages and every component `.mdx` carries exactly one family; a script that compares them to `FAMILY_BY_NAME` finds 0 differences.
- BUILT 2026-12-13: `extract-usage.mjs` writes `family` and `origin` into each index row and a Family and Origin line on each usage page; `sync-mdx-frontmatter.mjs` derives one `family/<name>` tag per MDX page and replaces any other. `family/` is in `.kol/docs-framework/03-tag-taxonomy.md` and the tag gate's closed set; T4 (no one-member tag) skips `family/`, a closed generated axis. The roster gate fails on any drift between `families.js`, the index and the MDX tags: clean.

### 1.4 — The showcase groups by family
- The components index and the sidebar can be grouped and filtered by family, beside Tier and Function.
- Acceptance: on `/components`, choosing a family lists exactly the components `FAMILY_BY_NAME` gives it, checked by Playwright for three families against the source.
- BUILT 2026-12-13: Group by has a third choice, Family (switch, sidebar, Group by page); `/components/family/<key>` lists a family. The registry's old `family` field meant the package and is renamed `pkgDir` (roster, registry, sidebar, Packages and Components pages). Playwright: Workbox (15), Timeline (8) and Type lab (10) list exactly the source's top-level names; Chess lists 16 of 17, ChessControlsProvider being a provider the index never lists on any axis; no page errors.

## W2 — The usage count is true (P2, P4)

### 2.1 — A part used through its file's other exports counts as used
- Cause: the counter matches `<Name` in JSX and nothing else. A component rendered by a sibling export of the same file (Toast by ToastHost, MediaLibraryProvider by MediaLibrary, DocsSearchField by DocsTopRail) is counted through that sibling's uses.
- Acceptance: Toast, MediaLibraryProvider and DocsSearchField each show at least one app in `usage-index.json`.
- BUILT 2026-12-13: `count` and `apps` stay direct; each row gains `via` (the KOL components that draw it, sibling exports of its file included) and `appsVia` (the apps those reach, followed through hosts of hosts), and the usage page a Drawn by line. Toast reaches kol-fxr through ToastHost, MediaLibraryProvider six apps through MediaLibrary, DocsSearchField kol-fxr through DocsTopRail, DocsHome and DocsCopyPage.

### 2.2 — The two unexplained misses
- LiveDot (internal 0, though LiveCard renders it) and WebsiteNavbar (no app, though the foundry writes it): find the cause first, then fix it at the cause.
- Acceptance: the cause of each is written here; LiveDot shows internal > 0 and WebsiteNavbar shows kol-website.
- BUILT 2026-12-13, the causes: WebsiteNavbar's index was stale (546 rows from an old run; the rerun finds kol-website). LiveDot was really undrawn: LiveCard drew its own copy of LiveDot's count row, so LiveCard now draws LiveDot (internal 3; kol-dashboards bump due). A third cause turned up and was the bigger one: the counter dropped a paired tag whose lazy self-close match ran on past 700 characters, so real uses went uncounted; every match now counts (4,109 uses to 4,566; components with real use 448 to 473).

### 2.3 — Every roster component is in the index
- The index and the roster come from one enumeration, so the 114 pages the index skips today are counted the same way as the rest.
- Acceptance: the count of names in `usage-index.json` equals the roster's count; `validate-roster.mjs` fails if they differ.
- BUILT 2026-12-13: the index was stale, not short (rerun: 546 to 775). The extractor now reads the showcase's Specimen barrel like the roster and lists ModalProvider and PopoverPanel with no usage; 29 usage pages whose component had left were retired (`_local/retired/205-stale-usage-pages`). `validate-roster.mjs` fails on a roster component missing from the index, an index name no barrel exports, or a usage page with no component. 775 components, 775 index rows, 775 pages; clean.

### 2.4 — Cross-use on the page
- Each usage page and index row carries the apps that use it as `used-by/<repo>` tags, generated from the index.
- Acceptance: for 10 components picked across families, the `used-by` tags equal the apps a source search finds.
- BUILT 2026-12-13: each index row has `tags` (`family/<name>`, then `used-by/<repo>` per app) and each usage page a Tags line. Checked against a plain grep of every consumer root for Button, Accordion, MediaLibrary, ChessBoard, TaskCard, WebsiteNavbar, Slider, CurveEditor, GlyphCell and RackCase: 0 differ.

## W3 — The audit again, on true numbers

### 3.1 — The unused list regenerated
- `07-unused-components.md` is rebuilt from the index and the families: grouped by family, each with its decision, his words kept.
- Acceptance: no component he ruled "in use" or "keep" today appears as unused without its family and reason; the count of unused names is stated with the script that produced it.
- BUILT 2026-12-13: `scripts/build-unused-page.mjs` rebuilds the page by family: his 91 rulings as rows with decision, use (direct, or through the host that draws it) and pictures; the other unused names listed per family as not ruled; his words carried over. 206 of 775 components have no app and no reach. Of the 41 to retire, 40 have 0 apps, 0 reach and 0 internal uses; ProductDetailLayout's 3 internal are the showcase prints set W4 takes with it.

## W4 — Retire what he ruled out (2026-12-13)

### 4.1 — The ruled names leave the tree
- The names `07-unused-components.md` marks Retire: Retired (20), Folio float (12), App chrome (9). Each goes to `_local/retired/NNN-<group>/` with its preview and page, its export leaves the barrel and the roster, and the retirement ledger gets a row.
- A name in a file with kept exports is cut out of the file, not moved with it: StatusStrip, AccountFooter and DataStatus share `packages/shell/src/WorkspaceStrips.jsx` with FooterStrip and PeriodNav (kept, Workbox); CanvasHint shares `CanvasReadouts.jsx` with SelectionMeasure, ZoomReadout and SceneBreadcrumb (kept). The cut code is saved to the retired folder.
- Whatever inside KOL still draws a retired name goes with it: `showcase/src/sets/prints-store.jsx` draws ProductDetailLayout (its section, `lib/prints.js` and the `placements.js` rows for ExhibitOverview, ExhibitPage and ProductDetailLayout leave too).
- Removing an export is breaking: each package that loses one takes a minor bump with BREAKING in its changelog and the names listed.
- Runs after W2, so each name is checked on the true count before it goes.
- Acceptance: each of the 41 has 0 apps on W2's counter and 0 uses in kol-fxr, kol-website, kol-chess, kol-mirror and kol-foundry by source search (checked 2026-12-13: none); inside KOL its only uses are its own preview and the showcase files named above; after, `pnpm validate` is clean, the showcase builds, and none of the 41 is exported.
- BUILT 2026-12-13: the 41 are out of every barrel and in `_local/retired/206-unused-components/` (files, the four cut parts as `.cut.jsx`, previews, MDX and usage pages, two workbench stories, pictures). The prints set keeps its river; its product section, the dead card click and the "click a print to open it below" line went with ProductDetailLayout. kol-workshop's emptied `compositions` folder and kol-content's `gsap` peer went too. Classification, families, placements, descriptions, catalog rows (34 doc table rows), READMEs, two gate lists and the ledger updated. Regenerating descriptions from source showed 69 headers opening with a paragraph, hidden by a stale file the build regenerates anyway; each now opens with a short sentence. `pnpm validate` clean; 11 showcase pages load with no errors. Bumps: kol-component 0.438.0, kol-dashboards 0.21.0, kol-shell 0.158.0, kol-workshop 0.56.0, kol-store 0.5.0, kol-content 0.19.0.
- Left for later, not in the acceptance: the retired parts' CSS rules are still in kol-theme (dead, harmless); a theme sweep can take them.

## Publish 1 — 2026-12-13

kol-component 0.438.0, kol-shell 0.158.0, kol-workshop 0.56.0, kol-dashboards 0.21.0, kol-store 0.5.0, kol-content 0.19.0 published after `pnpm validate` clean.

## W5 — One name per job (rule 16, his rulings 2026-12-13)

### 5.1 — ControlSection
- `LabeledControlSection` is renamed `ControlSection`, label optional; the old name stays an alias on the ledger. This is the group for controls with or without a label, so parts like FoldedHead and LinkCard stop being made.
- The rename changes no behaviour: `ControlSection` keeps the fold it has today (DECIDED; 36 files in KOL and 21 in kol-fxr use it, and taking the fold away is a different change). Rule 16's open line is closed that way in `06-one-system.md`.
- KOL's 36 files move to the new name in the same change; kol-fxr's 21 get a line in a ticket, and the alias keeps them working meanwhile.
- `InspectorSection` folds into it; its 1 user moves.
- Acceptance: `ControlSection` is exported and drawn with and without a label in both Styles; `InspectorSection` and `LabeledControlSection` are aliases on the ledger with 0 uses inside KOL.
- BUILT 2026-12-13: `ControlSection` in `SettingsPanel.jsx` with `variant="inspector"` carrying InspectorSection's render; `LabeledControlSection`, `InspectorSection`, `Section` and `RailSection` are aliases (ledger rows and a History line). 40 files in KOL moved, 0 old-name uses left. `molecules/InspectorSection.jsx`, `Section.jsx` and the two alias previews and pages are in `_local/retired/207-inspector-section/`. The barrel reader now reads `A as B` exports, which surfaced `Dialog`, `InTooltipKolbox` and `KolboxShell` (placed, the last two off-roster as aliases). SettingsPanel's preview has a `section` variant: titled, untitled and inspector. Rule 16's open line closed in `06-one-system.md`; kol-fxr's line added to the open KolRelease0437Breaking ticket. Ships in publish 2 (kol-component 0.439.0; kol-shell and kol-folio peer on it).

### 5.2 — PasswordInput in the sign-in window
- KOL's `WindowSignIn` draws its password fields with `PasswordInput`, so the reveal is there.
- Acceptance: every field of type password in WindowSignIn renders PasswordInput's reveal button.
- BUILT 2026-12-13: WindowSignIn draws a field with `type: 'password'` as `PasswordInput` (same props, the `kolbox` look and rail preset). Checked on the preview: 1 password field, 1 Show password button; a press unmasks it and a second masks it again. Ships with kol-shell in publish 2.

### 5.3 — The Workbox name
- Folio's "Dashboard" place, its to-do and planning view, is renamed Workbox (a Folio change in this repo): the label, the route `/workbox` and the host's prop `workbox`.
- The host's `dashboard` prop and the `/dashboard` route are public: the prop stays as an alias on the ledger and the old route redirects.
- Acceptance: no Folio label calls the Workbox "Dashboard"; `/dashboard` lands on `/workbox`; a host passing `dashboard` still gets the place.
- BUILT 2026-12-13: `<Folio workbox>` puts a Workbox place at `/workbox`; `dashboard` is read as `workbox` (ledger row), and `/dashboard/*` redirects to the same path under `/workbox` when the place exists. The fixture app passes `workbox` and its stand-in reads Workbox. Checked in the Folio app: `/dashboard` lands on `/workbox`, the page says Workbox and never Dashboard. Ships with kol-folio in publish 2.

## Publish 2 — 2026-12-13

kol-component 0.439.0, kol-shell 0.159.0, kol-folio 0.7.0 published after `pnpm validate` clean (W5, 6.2, 6.3; 6.4 and 6.5 are showcase only).

## Publish 3 — 2026-12-13

kol-component 0.440.0, kol-shell 0.160.0, kol-dashboards 0.22.0 (6.1 with the variant plan) after `pnpm validate` clean. 6.1's sheet waits for his look.

## W6 — The kept parts drawn right (his rulings on `07-unused-components.md`)

### 6.1 — The Workbox out of float (built last)
- Cause: the Workbox's 14 parts (KanbanColumn, TaskCard, ProjectCard, TaskRow, SizeChip, ValueField, PeriodNav, TopControlsBar, FooterStrip, RailFlyout and the four calendars) were drawn in the float exploration and never moved: round 16 panels, capsule pills, mono numbers (checked on the local pictures, 2026-12-13).
- Each is redrawn on KOL's own parts and tokens, both Styles.
- DECIDED, the look: panels take the Style's surface and radius tokens (no 16 radius), chips are `Tag`, numbers take the Style's type, controls come from kol-component (Button, Dropdown, SegmentedToggle), nothing hand-styled.
- Acceptance: none of the 14 uses a `kol-app-*` class, an `--kol-app-*` token, `rounded-full` or a radius over the Style's largest control radius; each draws in Default and Kolbox with no page error; under Kolbox 0 text nodes compute JetBrains Mono; one sheet of all 14 in `_local/screenshots/`, Default and Kolbox, for his look. The checks say the float is gone; only he can say it looks right, so this is the plan's one stop and it comes last.
- BUILT 2026-12-13: the 13 files carry no `kol-app-*`, `--kol-app-*`, `kol-float*`, `floatSurfaceClass`, `rounded-full` or radius over 4 (grep empty); the card ground (`_shared/card.js`) is radius 4 on the field fill with the focus ring, chips are `Tag`, type is the Style-following `kol-mono-*`, PeriodNav, TopControlsBar and RailFlyout are bars on the secondary surface with the line. Rendered in Default and Kolbox: no page error, 0 JetBrains Mono text under Kolbox for all 14 (Default draws it, so the switch is real). Sheet: `_local/trash/_media/screenshots/001-before-888/132-workbox-out-of-float.png`. Still float, outside the 14: DocumentCapsule (the round breadcrumb in TopControlsBar), FloatActionMenu, MenuFloat and ProgressLine's track; their own pass. Ships in publish 3 (kol-component, kol-shell, kol-dashboards).

### 6.2 — RecordManager named for what it is
- A table after Framer's CMS with an edit panel; it takes a name that says so, the old name an alias.
- DECIDED: the name is `CollectionTable` (Framer's CMS calls these collections).
- Acceptance: `CollectionTable` is exported, RecordManager is its alias on the retirement ledger with 0 uses inside KOL.
- BUILT 2026-12-13: `organisms/CollectionTable.jsx` (moved from RecordManager.jsx, same render), the barrel exports both names, the ledger has the row; the preview, the CMS set, the maps and the catalog rows use the new name. No repo outside KOL used it. Its `kol-record-manager*` classes keep their names. Ships with kol-component in publish 2.

### 6.3 — ProsePreview fixes
- The pullout draws mono in Kolbox; the list shows one level. The pullout follows the Style; the list shows nested levels.
- Acceptance: in Kolbox the pullout's computed font is not mono; the preview's list has at least two levels.
- BUILT 2026-12-13: measured first: the pullout already computes Inter in Kolbox (its `kol-helper-12` follows the Style since kol-theme 0.277.0), so no change there. Both lists now carry a nested level under Item two; measured depth 2 in both Styles. Ships with kol-component in publish 2.

### 6.4 — The specimen set
- SpecimenDisplay draws float; SpecimenFontCard draws empty (text the colour of its card).
- Acceptance: SpecimenDisplay uses no `kol-app-*` class or token; SpecimenFontCard's text contrast against its card is at least 4.5.
- BUILT 2026-12-13: SpecimenDisplay and its Chip carry no `kol-app-*` class or token, in source or in the rendered DOM (0 and 0); the float look was in the old pictures, not the code. SpecimenFontCard drew `text-auto` on its fixed white card, so a dark theme turned the ink light on white; both layouts now ink `--kol-color-black` on `--kol-color-white`, measured 18.6 in light and dark. Showcase only, no publish.

### 6.5 — Outdated previews
- MediaLibraryProvider's page borrows an old media tool; WebsiteNavbar's shows the "Voyager" demo. Each preview shows the current part, Default and Kolbox.
- DECIDED: MediaLibraryProvider's page draws `WindowMedia` with the provider; WebsiteNavbar's draws the navbar kol-website's foundry uses, with KOL's own wordmark and links.
- Acceptance: each preview renders the named component (found in the DOM by its root class), no page error, in both Styles; the old demo text ("Voyager") is gone.
- BUILT 2026-12-13: KOL has no part called WindowMedia; the Media window that reads a provider is `MediaLibrary variant="modal"` with no client, so MediaLibraryProvider's own preview mounts the provider and opens that window from it (out of SHOWN_IN and the no-preview list). The website fixture (`showcase/src/lib/websiteFixture.jsx`) now carries Kolkrabbi's wordmark and logomark from kol-identity and the foundry's six links and Instagram, so WebsiteNavbar, TakeoverMenu and WebsiteFooter all drop VOYAGER. Checked in both Styles: the window opens listing the buckets; the navbar frame shows the Kolkrabbi wordmark and Our Fonts to Contact, no "voyager" anywhere, no page error. Showcase only.

### 6.6 — Chess against kol-chess
- kol-chess is its own repo and imports `@kolkrabbi/kol-chess`. Compare KOL's chess parts with what kol-chess draws and say which is newer.
- DECIDED: where kol-chess has a newer local copy of a part, KOL takes the newer version and kol-chess gets a ticket to import it back; where kol-chess's part is app-only, it stays there.
- Acceptance: one line here per chess part: current, behind (with the kol-chess file), or kol-chess's own.
- BUILT 2026-12-13 (searched kol-chess's `src` for a file or a definition of each name):
  - Current in KOL, no copy in kol-chess: ChessAnalysisLayout, ChessBoard, ChessBoardWithControls, ChessBoardWithSidebar, ChessBoardFullscreen, ChessSidebar, GameArchiveTable, NotationPanel, PlaybackControls, VariationTree, AlternativeControlsMock, SetupPanel, PiecePalette, GamePicker, MaterialSummary, useChessKeyboardShortcuts, ChessPiece, ChessHero, ChessControlsProvider, buildMoveTree. kol-chess imports the ones it uses from the package (`board/Rail.jsx`, `board/Stage.jsx` and the pages).
  - kol-chess's own, staying there: `board/Rail.jsx` and `board/Stage.jsx` (its compositions of KOL's parts), `play/`, `insights/`, `database/`, `stats/`, `openings/`, `engine/`, the pages and Shell.
  - Behind: none in KOL. kol-chess itself pins `@kolkrabbi/kol-chess` `^0.10.0` (locked 0.10.0), which cannot reach 0.13.0; that is kol-chess's bump to make.

### 6.7 — DocumentCapsule off float
- Raised 2026-12-13 after 6.1: the round capsule (DocumentCapsule) still floats inside TopControlsBar. Done meanwhile: ProgressLine off float (kol-dashboards 0.23.0) and the Workbox parts' doc pages rewritten.
- Reviewed 2026-12-13: the first draft swapped in the `breadcrumb` look. That look ignores `menuItems`, `status` and `onBack` and opens on a slash, so the bar would lose its menu, save state and ←. Dropped.
- DocumentCapsule's default look gets 6.1's treatment and keeps every part (← · name ▾ · status): radius 4 on the secondary surface with the line, no shadow, no `floatSurfaceClass`, `kol-mono-*` type; its menu card is the bar surface, as PanelsRestore's became. `surface` is accepted and does nothing. The `breadcrumb` look is untouched.
- Its family moves from Docs (placed by its name) to Workbox by rule 7: TopControlsBar is its only consumer.
- MenuFloat and FloatActionMenu stay float: they are the overlay parts AppFloatNav, HubHome, PhoneScreens and Header draw, and FloatActionMenu is always the round inverted button (his ruling, HomeDockRound4).
- **Acceptance:** the grep of 6.1 (`kol-app`, `kol-float`, `floatSurfaceClass`, `rounded-full`) returns 0 in `DocumentCapsule.jsx`; in the TopControlsBar preview, which passes no `menu`, no element in the bar computes a radius over 4px or a box shadow, in Default and Kolbox, and the ←, the ▾ menu and its rows still work; `familyOf('DocumentCapsule')` is Workbox; `pnpm validate` clean; kol-shell published.

- BUILT 2026-12-13: grep 0 in `DocumentCapsule.jsx`; the TopControlsBar preview has no element over radius 4 and no shadow in Default and Kolbox, the ← is there, the ▾ opens Rename and Duplicate; family Workbox; `pnpm validate` clean; kol-shell 0.161.0 published.

### 6.8 — A Workbox board to demo in apps/folio (after 6.7)
- Raised 2026-12-13: he wants to see the redrawn Workbox parts working together. `apps/folio`'s Workbox page is a placeholder (`fixture/dashboard.jsx`: an EmptyState, "The host's board draws here.").
- The fixture becomes a board from the parts, on fixture data in `apps/folio/src/fixture/`: TopControlsBar over three KanbanColumns of TaskCards (Lobby, Doing, Done), a ProjectCard with its ProgressLine, PeriodNav over CalendarWeek, and FooterStrip at the foot. kol-dashboards is added to the app's dependencies (`workspace:*`).
- Nine of the redrawn parts show here; TaskRow, SizeChip, ValueField, RailFlyout and the other three calendars stay on their showcase previews.
- The board draws inside Folio's own frame (`FeaturePage`); if TopControlsBar doubles Folio's top chrome, the bar is left out of the board and said so.
- The app only, never published; kol-folio is untouched.
- **Acceptance:** `/workbox` in apps/folio draws 3 KanbanColumns, at least 6 TaskCards, 1 ProjectCard and 1 CalendarWeek (counted by each part's root class), with no page error, in Default and Kolbox, the Style set through Folio's own switch; under Kolbox 0 text nodes inside the board compute JetBrains Mono; a picture of each Style goes to `_local/screenshots/` for his look.

- BUILT 2026-12-13: `/workbox` draws 3 lanes, 7 TaskCards, the ProjectCard and CalendarWeek, with PeriodNav and FooterStrip, no page error, in Default and Kolbox (set through the saved Style); under Kolbox 0 text nodes in the board compute JetBrains Mono (59 under Default). The bar does not double Folio's frame, which draws only the page title. Pictures: `_local/trash/_media/screenshots/001-before-888/133-workbox-board-default.png`, `134-workbox-board-kolbox.png`.

## Left out, on purpose

- `variant="kolbox"` and the second builds it draws: their own plan, `plan-2026-12-13-no-variant-names-a-style.md`.

- A second family per component. One family, many `used-by`; a part two families share is Core.

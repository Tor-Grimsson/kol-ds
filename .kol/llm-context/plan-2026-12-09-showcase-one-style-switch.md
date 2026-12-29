# Plan — showcase previews: one shape, one Style switch, one set of states

**Raised:** 2026-12-09, him, on ui.kolkrabbi.io. Points verbatim:
- P1 (button-group, preview menu open on Theme): "this f.e. sows the same thing on theme, and we still show kolbox as variant? or theme ? its very confusing"
- P2: "that only adresses one part of a much larger issue doesnt it … you didnt evean read properly"
- P3 (button-group preview): "what is this preview? there is no rhymer or reason is there? bunch of components to the left and top middle with text... 'ready to start' this is a joke. this is not only a split button, its a inline code bullshit bug"
- P4 (button-split preview): "stale styles … button split doesnt even carry the hover states we set in media before"
- P5: "calendar heatmap, which is a part of charts graphs and pies, sholud thhey not group same as module panels? maybe we dont need this in atoms? also doubt this is an atom to begin with"
- P6 (candlestick preview): "same thing, but much bigger for some reason, what rule? no on eknows"
- P8 (card page): "this has multiple icons text styles in puts and more and more it cant be a molecule, its too defauled right?"
- P9 (card page, Kolbox): "and kolbox get mono here for some reason"
- P10 (a component page's frontmatter block): "frontmatter eats uyp so much space, just fold it close , hidden wiht hunhide toggle in settings, its not relevant info unless your dev on the site"
- P11 (carousel page): "carlousel? hmmm weird … weird MOLECULE?"
- P12 (catalog-grid page): "cool catalog grid, apparently invinsible ?"
- P13 (chart-head page): "chart head???? ermmm ok , glorified label? is this really a DS component"
- P14 (chart-with-legend page): "weird chart iwth legened bugged out"
- P15 (chess-board page): "its not just a chess board, its obvioulsy a chess SET, and too me, like module panel, and charts and pies stats dashbord elements, they belong with 1. chessboard, 2. chess pieces 3. chess siderail 4. chess players etc. from chess repo not sure if it belogs in molecules?"
- P16 (chip page): "chip? right, this is a chip a specific chip , but not 'chip' … its a brand guide type or color labels?"
- P17 (close-button page): "the weridest component of all time >>CLOSE BUTTON< I mean I laugh outlodu its so silly"
- P18 (color-field, color-ramp, color-swatch pages): "color field, hmmm … different then color input row apparently ?? and color RAMP … annnnd color swatch... like are we ok goys??/ this makes no sense"
- P19 (combobox page): "combobox? weird name for a bugged out broken dropdon?"
- P20 (content-card page): "why are we showing million variatns at the same time? I mean I though the point was to show a SINGLE component, then we can opt in to see more, but bombarding use with a stack of same card variants,.. its just rude"
- P21 (content-item page, Kolbox): "and in kolbox here we see a defaultl mono whatever the fuck component"
- P22 (content-media page): "content media whateve rthat is"
- P23 (content-row page, an empty card): "content row (invisibl I guess)"
- P24 (content-text page): "content text, obviously has to have 2 of the same instance in preview"
- P25 (context-menu page): "context menu, DEFAULT in mono breaks the rule ugly AF component, doubt its in use"
- P26 (continue-card page): "folio card heyooo … but blends in with the mono, so totally broken … isnt this card to specifci to be molecule??? … why wouldnt we group folio comps like this together? trying to make atoms and molecules remain reletively pure?"
- P27 (copy-button page): "another bullshit button hhahahahahah … copy button jesus fuck my life"
- P28 (cover-tile page): "cover tile, akak folio...."
- P29 (dash-alert-card page): "whatever the fuck this si"
- P30 (dash-chart-card page): "oh more dashboard pie chart"
- P31 (nav list, nine Dash entries): "dash dash dash all the same"
- P32 (data-status page): "DATA status, now i have seen it all, liek breadrcrums and data status.. right"
- P33 (divider-label page): "divider label .. with text lable??!"
- P34 (on the walk): "the list is just never ending … what can we do?"
- P35 (on the rule): "those mono obviously dont share the css rule we set for main components. so either its very important component ant then it sholud definitely adopt it, or its unused then its trash?"
- P7 (capture-card page): "capture card?? no idea what this isbut sures hell aint a component its a composite component , so cant be an atom"
**Status:** PARKED, unfinished — 2026-12-09. 2026-12-13: W1 and W2 taken over by `plan-2026-12-13-family-pages.md` W1; 2.3 built by plan-2026-12-13-no-variant-names-a-style; W4 replaced by the families (plan-2026-12-13-component-families). W0 (the audit) ran; the 81 retire candidates are not moved, waiting on his yes. W1 to W9 not built. The page walk stopped at Divider Label (P33); open rulings: the set list (4.1), names (5.3), the colour merge list (8.1), the unused skins (2.4), the "inline code bug" (P3).
**Shape:** W › phase › list.
**Laws carried:** KOL owns what an app draws; one name per thing (Mode is light, dark or system; Style is Default or Kolbox, as in every app's Settings › Display); never touch user-facing text without his word (renames here are his P1); nothing deleted, out goes to `_local/retired/`; catalog docs updated in the same change; no middot.
**How a phase closes:** measurable acceptance line first, gates green (`node scripts/validate-all.mjs`, `pnpm validate:open`), then Playwright against his words.

## What was read (2026-12-09)
- 534 preview files, each free-form JSX with a `stage` size; 82 stack three or more unlabelled examples in one card (ButtonGroup: a titled CTA block centred, then four groups left-aligned). Variants a preview exports hide behind the card's dropdown. Only 86 components have a written docs page with a Variants section; the rest have nowhere else to show an example, so the one card took all of them.
- The card's "Theme" column (`showcase/src/lib/PreviewCard.jsx` 124, 171) adds `data-theme-variant="kolbox"` for Kolbox and nothing for Default, while `showcase/index.html` pins the whole site to Kolbox. Default can never draw: Get started measured 24 high, Inter 11, radius 5 under both picks.
- One thing, six names: `data-theme-variant` (attribute, 55 files), `kol-style` (storage), Style (Settings), skin (118 files), Theme (this card, Button docs), and `variant="kolbox"` / `variant="folio"` props, accepted and ignored since 2026-12-08, still passed at about 240 call sites (Button 87, LabeledControl 38, TabsRow, Input and Dropdown 19 each). kol-theme also carries `minimal` and `folio` colour skins no app sets.
- ButtonSplit has three builds: its own menu (the Export PNG pair the card shows first), `onMenu` (media's bucket split, where the hovers were set) and `iconOnly`. The card's first build is not the one media tuned. The live CSS is current (10 `kol-btn-split--action` rules, as local), so it is not a stale deploy: the card shows a build that never got the states.
- Charts: kol-dashboards ships about 15 (LineChart, TrendChart, Candlestick, Histogram, ScatterPlot, DonutChart, FunnelChart, Heatmap, CalendarHeatmap, Sparkline, WorldMap, SegmentBar, ProportionBar, WeeklyBars, ChartWithLegend), filed one page each under Molecules, three of them under Atoms. They take the card's `md` stage (28rem wide) and each draws its own height, so sizes differ with no rule.
- kol-dashboards' 36 cards (CaptureCard, TaskCard, ProjectCard, NoteCard, the Dash*Card set and on) are composites, each filed as its own Molecule page; CaptureCard's only use is MetricsDashboard and its own preview. kol-dashboards' `Card` is the dashboard card's frame (header with tabs, Menu, Buttons and icons, a foot) filed as a Molecule under the bare name Card; its preview fills it with a projects table that is not Card's own.
- Use, from `showcase/src/usage/usage-index.json`: 128 of 546 components are used by no app and no KOL part (kol-component 136 and kol-dashboards 35 have no app use; 23 dashboards parts have none at all).
- Type: components pick a font by class name, not by role. `kol-helper-12` is a mono class (`kol-type-mono-classes.css` 119), so dashboards' Card header and rows draw JetBrains Mono under Kolbox, where Kolbox's UI is sans. 171 component files use `kol-helper-*` or `kol-mono-*` directly (kol-component 95, kol-dashboards 17, kol-workshop 13). Kolbox gets sans only where a component was patched one by one (about 50 `font-family-sans` rules under kolbox, media's list and the search window among them), so every unpatched component stays mono.
- Carousel: its preview caps the slider at 36rem inside a `full` stage, left-aligned, so the second slide is cut mid-card; the slides are blank grey boxes with hard-coded `font-mono` labels. Five sliders are built separately: Carousel, MediaViewer, FeaturedCarousel and ParallaxShelf each set up Embla on their own, and the shell's AppCarousel runs on GSAP Draggable.
- 160 components ship with no preview on purpose (`NO_PREVIEW` in `showcase/src/nav/classification.js`, each with a reason such as CatalogGrid's "rendered in the CatalogPage and StudioCreate previews"), yet each still gets its own page with nothing on it. The module faces already solve this with `SHOWN_IN`: no page of their own, drawn where they live.
- ChartHead is TopStats' header: `Card.Head` with a TabsRow and a MenuMore, used by TopStats alone and by no app, yet exported and paged as its own component.
- ChartWithLegend's preview draws one white Sparkline under a legend naming two series in blue and green, then the same Sparkline again with its empty, invisible legend row: two unlabelled examples, and a legend that names lines the chart does not draw. The legend takes its `items` apart from the chart, so nothing ties a dot to a line.
- kol-chess exports 18 parts (ChessBoard and its four board builds, ChessSidebar, NotationPanel, PlaybackControls, VariationTree, SetupPanel, PiecePalette, GamePicker, MaterialSummary, GameArchiveTable, ChessPiece, ChessHero and on), each filed in an atomic tier. The showcase already has a Sets section (`/sets`, `showcase/src/sets/`), where "Chess apparatus" and "Metrics dashboard" show the assembled thing, but the parts are not there.
- Chip is a fixed 192 by 64 tile, a 48 square slot then a title and a meta line, drawn for font and colour specimens: its uses are kol-styleguide's SpecimenFontCard, SpecimenDisplay and LayoutColor, WindowSwatches and TaskRow. The bare word "chip" is also TabsRow's `variant="chip"` and sits beside Tag, Pill and SizeChip. Card (kol-dashboards' frame) has the same fault: a generic name on a specific thing.
- CloseButton is a Button with an X and a tooltip, made on his ruling of 2026-09-03 so the close control stops drifting across four call sites (`packages/component/src/molecules/CloseButton.jsx`); 12 app uses, 21 in KOL. The component earns its keep; its own page, with the tooltip open under a lone X, does not.
- Colour has about 18 components, most in kol-component, each its own page: ColorSwatch (the square, described as an atom, filed a molecule), ColorField (swatch, name and hex, read only, 41 app uses) beside ColorInputRow (the same row, editable), ColorRamp (a row of big labelled swatches) beside SettingsRamp, SwatchGrid, SwatchTile, SwatchStack, SwatchCaption and Chip (another labelled swatch tile), then the picker parts (ColorPickerPopover, HueStrip, SBSquare, WheelTriangle, PaletteHarmonyWheel, EyedropPick, SwatchControls). The same thing (a colour with its name) is drawn by at least six builds.
- Combobox is a SearchInput over Dropdown's list (`MenuList` in a `kol-menu-panel--fused` panel), built apart from Dropdown: the panel is meant to fuse with a Dropdown field, so under a SearchInput it floats with a gap and its own corners, and its rows keep the empty check column. No app uses it. Dropdown cannot filter by typing.
- ContentCard's card opens on `state="specimens"`, a grid of six cards of one kind, and its covers draw the "MISSING" placeholder because the preview passes no pictures; its dropdown carries 8 kinds by 7 states.
- ContentItem's preview switches Grid and List with `SegmentedToggle`, the retired name for `ButtonGroup layout="joined"` (deprecated 2026-11-06, still imported in 12 files). ButtonGroup's joined layout got Kolbox's look only for icon cells (W31.2); with text labels it draws the Default look under Kolbox, a black lit cell and mono capitals.
- The content-card system is five pages: ContentCard and ContentRow (the card and the row), ContentItem (one or the other by layout, no app uses it), ContentMedia (the card's picture slot) and ContentText (its text block). ContentMedia's preview is six "MISSING" boxes, one per ratio.
- ContentRow's card drew empty on his screen; a fresh headless visit (light and dark) draws the row, 640 wide, title white in dark, no page errors. The cause on his side is not found yet.
- ContextMenu is in use (kol-fxr, kol-monitor, kol-website; 12 KOL uses). Its preview draws its own rows of file names and a hint in `kol-mono-14` and `kol-mono-12`, not KOL parts, and exports `variants = ['default']`, a picker with one choice. 74 preview files set mono type by hand (119 places).
- kol-dashboards' cards are several subjects in one package: reading (ContinueCard "resume a book", CoverTile "a book as its cover", NoteCard "a reading note"), work (ProjectCard, TaskCard, KanbanColumn), links and sources (LinkCard, SourceCard) and live numbers (LiveCard). ContinueCard draws its kicker and "Last read" line in mono beside sans text.
- Buttons are built more than once: Button, and ActionButton (its own `<button>`, a GSAP icon swap and its own Tooltip), with CopyButton an ActionButton that copies; ButtonGrip and SplitToolButton draw their own `<button>` too. CopyButton's lone square draws a different ghost than Button's icon-only one.
- The book jacket is drawn twice: kol-folio's `Jacket` (`packages/folio/src/parts.jsx` 111) and a copy typed into CoverTile's preview (`showcase/src/previews/CoverTile.jsx` 6), which then shows two tiles. CoverTile takes any node as its cover.
- DashAlertCard draws a storage summary (B2 storage, buckets, uploads), not an alert; every line, its 18.4 GB figure included, is mono, because the seven `dash-*` type classes (`kol-components-dashboards.css` 88 to 192) set `--kol-font-family-mono` themselves, and its data carries middots.
- The eight Dash cards are each a page under Molecules; five draw through `Card.jsx`, three (DashAlertCard, DashMetricCard, DashStackedBarCard) draw their own frame. DashChartCard heads a donut with a line-chart icon, all text mono.
- DataStatus (`packages/shell/src/WorkspaceStrips.jsx` 90) is a Badge and a timestamp in a row, one of five shell strips exported from that file (AccountFooter, StatusStrip, FooterStrip, PeriodNav, DataStatus); no app and no KOL file uses it.
- DividerLabel (`packages/component/src/molecules/DividerLabel.jsx`) is a text span and its own `h-px` line, not the Divider atom; Divider takes no label. Divider: 156 app uses; DividerLabel: 9, 0 in KOL.
- Page shape differs too: Candlestick's page opens with a properties block (Title, Type, Status, Tags, Source) above the title, Button Group's does not.
- The right rail's Links (Knob, Labeled Jack and on) are his own pins, the same on every page by design; not a fault.
- The "inline code bug" in P3 is not yet understood. TALK: his picture or a word on what he sees.

## W0 — Audit every page against the rules, first (P34, P35)

### 0.1 — The audit script and contact sheet
- A read-only script opens all 533 component pages in Default and Kolbox and checks each against the rules raised so far: mono set by hand (fonts not from a role), more than one instance stacked, "MISSING" placeholders, a one-value picker, a part with its own page, a subject part under Atoms or Molecules, its own `<button>` or line in place of the KOL part, 0 uses, an empty card.
- It writes one row per page to `audit-2026-12-09-component-pages.md` beside this plan (page, uses, rules broken, keep or retire) and a contact sheet of every preview in both Styles to `_local/screenshots/`.
- Acceptance: one row per page; contact sheet opened by him; his walk resumes only on what the rules missed.
- Run 2026-12-09: 660 pages, rows in `audit-2026-12-09-component-pages.md`, sheets `_local/trash/_media/screenshots/001-before-888/112` to `122`. Keep 568, retire 81, check 11, after the retire candidates were rechecked for imports by any name (`audit-2026-12-09-retire-evidence.md`).

### 0.2 — Keep or retire, by use (P35)
- A component with app uses adopts the shared rules (type by role, KOL parts, one preview shape); one with 0 app uses and 0 KOL uses moves to `_local/retired/` with its page, on his yes per batch. This replaces the TALK in 5.4.
- Acceptance: every row of 0.1 marked keep or retire; 0 kept components failing a rule after W1 to W9.

## W1 — One preview shape (P3)

### 1.1 — One component, more on request (P3, P20) — ruled 2026-12-09
- His rule (P20): the card shows a SINGLE component, its main use, centred; more is opt-in. Every other example sits behind a "Show all" in the card, each labelled, never on screen by default.
- A preview file exports `default` (the one) and `examples` (`[{ label, render }]`); the code tab reads the shown one's source. Every preview uses real content: pictures from the showcase's fixtures, never the "MISSING" placeholder.
- Built first on ButtonGroup, ButtonSplit and ContentCard, shown to him, then 1.2.
- Acceptance: on those three, the card draws exactly one component until "Show all" is pressed; 0 "MISSING" placeholders; his look.

### 1.2 — Every preview takes the shape
- The 82 stacked previews split into main use plus labelled examples; the hidden `variants` become examples, so nothing sits behind the dropdown.
- Acceptance: a gate counts top-level examples in each `default` export: 0 files over one; 0 `variants` exports left.

### 1.2b — No card is ever empty (P23)
- A script opens every component page in both Styles and both modes, each picker value, and fails a card whose preview area holds nothing visible (no element over 8 by 8 with an ink or fill differing from the ground).
- ContentRow first: found on his screen, then fixed at its cause.
- Acceptance: the script prints 0 empty cards.

### 1.3 — The frontmatter block hidden by default (P10)
- The block above the title (`DocFrontmatter`, `packages/component/src/molecules/DocFrontmatter.jsx`) is hidden on every page; a toggle in Settings shows it, remembered across visits.
- Acceptance: with the toggle off (the default), 0 component pages draw the block; on, every component page with frontmatter draws it; the choice survives a reload.

### 1.4 — No empty pages (P12)
- A component with no preview of its own shows the preview of the part that draws it, named as such ("Shown in CatalogPage"), as the module faces do; one with nowhere it is drawn gets a preview or goes on the 5.2 list.
- Acceptance: 0 component pages with no preview card.

## W2 — One Style switch, one name (P1)

### 2.1 — The site's Style comes from the shell
- The showcase takes the shell's `useStyle('kolbox')` and the Style row in Settings › Display, as folio and fxr do; the pinned attribute leaves `index.html`.
- Acceptance: Style set to Default, `<html>` carries no kolbox and Get started measures Default's size; Kolbox, 24 high, Inter 11; the choice survives a reload.

### 2.2 — Previews follow it
- The card's Theme column goes; Background stays, read as "Secondary bg" alone.
- Acceptance: 0 `data-theme-variant` set by PreviewCard; the menu lists exactly Sunken, Primary and Secondary bg.

### 2.3 — The dead theme words leave the call sites
- The ~240 `variant="kolbox"` and `variant="folio"` props are taken out of every call site in this repo; the components stop accepting them on the next minor, with kol-fxr and kol-website ticketed for theirs.
- Docs and comments say Style for the choice and Kolbox for the look; "theme variant" and "skin" go.
- Acceptance: `grep 'variant="kolbox"\|variant="folio"'` over packages, showcase and apps prints 0; "Theme" names only Mode in the showcase UI.

### 2.4 — The unused colour skins — TALK
- `minimal` and `folio` in `kol-color.css`: retired, or kept for a reason he names.

## W3 — One set of states per component (P4)

### 3.1 — ButtonSplit's three builds share media's states
- The own-menu and `iconOnly` builds take the hover, pressed and open fills media's `onMenu` build has, from the same rules.
- Acceptance: hovering each half of each build on the card gives the same fill as media's bucket split, measured by computed colour, in both Styles.

### 3.2 — One button build (P17, P27)
- ActionButton's icon swap (the glyph that turns to a tick on press) becomes a Button prop; ActionButton, CopyButton and CloseButton become Button presets, shown on Button's page (5.2), kept as exports. ButtonGrip and SplitToolButton draw through Button unless the script in 3.4 shows a part Button cannot reach.
- Acceptance: `<button` appears in one button source file in kol-component; CopyButton's rest, hover and pressed fills measure equal to Button's icon-only ghost in both Styles.

### 3.2b — Divider takes a label (P33)
- Divider gets a `label` prop drawing the text before its own rule; DividerLabel becomes an alias for it on the ledger, its 9 uses move, and it shows on Divider\'s page.
- Acceptance: 0 `kol-divider-label-rule` spans in source; 0 DividerLabel imports in apps; 1 Divider page.

### 3.3 — Combobox is Dropdown that filters (P19)
- Dropdown takes `filterable`: its own field takes typing and narrows its own list, in its own fused panel. Combobox becomes that, kept as an alias on the retirement ledger.
- Acceptance: one list build (Dropdown's); with `filterable`, typing "bl" leaves exactly /blog; the open panel measures the same as Dropdown's, joined to the field with no gap; 0 empty check columns when nothing is checkable.

### 3.4 — Every component with more than one build
- The same check across every component that keeps two or more builds, listed first by a script.
- Acceptance: the list is written here; each row measures equal states across its builds.

## W4 — A domain package is a set, its parts on the set's page (P5, P6, P7, P8, P14, P15)

### 4.1 — The rule, and which sets — TALK
- His aim (P26): Atoms and Molecules stay general-purpose parts; anything built for one subject lives in that subject's set. A set is one page in Sets, the assembled thing first, then a tab per family of parts, as `/components/modules` does. The rule follows purpose, not package: a reading card from kol-dashboards belongs to the Folio set.
- Proposed sets: Hardware (kol-hardware), Chess (kol-chess), Dashboards (charts, metric cards, LiveCard), Folio (kol-folio with ContinueCard, CoverTile and NoteCard, drawn with kol-folio\'s one `Jacket`, the preview\'s copy retired), Work (ProjectCard, TaskCard, KanbanColumn), Colour (W8), Content cards (W9). kol-growth, kol-store, kol-notes and kol-content listed for his ruling.
- Acceptance: his yes on the list, each set with its members written here.

### 4.2 — Chess
- The Chess set: the apparatus, then tabs Board (ChessBoard and its builds), Pieces, Side rail (ChessSidebar, NotationPanel, VariationTree, MaterialSummary), Controls (PlaybackControls, SetupPanel, PiecePalette, GamePicker) and Games (GameArchiveTable, players).
- Acceptance: 0 kol-chess pages left in the atomic tiers; the set page draws every part kol-chess exports.

### 4.3 — Dashboards: charts and cards
- The Dashboards set: the metrics dashboard, then tabs by family (lines, bars, pies, grids and maps, cards). Every chart draws in the same frame, the same width and height, so a candlestick and a heatmap sit at one size. A legend reads its series from the chart it sits under, so every dot names a drawn line in that line's colour.
- Acceptance: 0 kol-dashboards pages left in the atomic tiers; every chart's frame measures the same width and height; every legend dot's colour equals a drawn series' stroke.

### 4.3b — The Dash cards are one card on the Dashboards set (P29, P30)
- The eight Dash cards draw through `Card.jsx` and become its fillings, shown as one Card tab on the Dashboards set; their eight Molecules pages go, and DashTooltip shows on the Charts tab with the charts it serves. A card\'s head icon follows its chart.
- Acceptance: 8 of 8 Dash cards import `Card.jsx`; 0 Dash entries in the Molecules nav.

### 4.4 — Hardware
- `/components/modules` and the rack parts move into a Hardware set the same way.
- Acceptance: 0 kol-hardware pages left in the atomic tiers.

### 4.5 — Folio, Work and the sets he rules in from 4.1
- Each the same way.
- Acceptance: 0 pages of a ruled set package left in the atomic tiers.

## W5 — The tiers mean what they say (P5, P7)

### 5.1 — Atoms are atoms (P5, P7, P8)
- A script lists every component filed as an atom or molecule that renders another KOL component beyond its tier allows (an atom renders none, a molecule renders atoms only); each moves to the tier its parts put it in.
- Acceptance: the script prints 0.

### 5.2 — A part or a preset of one component is not its own page (P13, P17)
- A script lists every component no app uses and only one other KOL component draws (ChartHead inside TopStats), and every component that is one other component with fixed props (CloseButton, a Button with an X); each loses its own page and shows on its parent's page as a named part or preset. The components stay exported.
- Acceptance: the list is written here; 0 of its rows keep a page of their own.

### 5.2b — The shell\'s strips are one page (P32)
- AccountFooter, StatusStrip, FooterStrip, PeriodNav and DataStatus show as the parts of the app shell\'s edges on one page, each named under it; DataStatus goes on the 5.4 list.
- Acceptance: 1 page for the five strips; DataStatus on the 5.4 list.

### 5.3 — Names say what the thing is (P8, P16) — TALK
- A list of components with a generic name on a specific thing, each with a proposed name: Chip (the specimen tile for a font or a colour, used by the brand guide), Card (the dashboard card's frame), and any more the list turns up. He names them; the old names stay as aliases on the retirement ledger.
- Acceptance: his names on the list; each renamed with its alias, its docs and its catalog row in the same change.

### 5.4 — What nothing uses (ruled in 0.2)
- The 128 components no app and no KOL part uses, listed with their package for his ruling: retire to `_local/retired/` or keep with a reason.

## W6 — Type by role, so each Style sets the font (P9)

### 6.1 — The roles and what each Style draws
- The small labels, row text, numbers and captions components use get role classes (the `kol-ui-*` set Kolbox already reads), and each Style sets the role's font: Default as today, Kolbox sans.
- Acceptance: on dashboards' Card under Kolbox, 0 text nodes in JetBrains Mono outside code; under Default, `pnpm measure:skins` prints 0 for every component.

### 6.2 — ButtonGroup's joined text cells in Kolbox (P21)
- The joined layout's text cells take Kolbox's segmented look (the lit cell, sans 11) as its icon cells already do; the 12 `SegmentedToggle` imports move to `ButtonGroup layout="joined"`.
- Acceptance: on ContentItem under Kolbox, the Grid and List cells measure sans and Kolbox's lit fill; 0 `SegmentedToggle` imports outside its own file.

### 6.3 — The 171 files move to roles; the patches retire
- Every `kol-helper-*` and `kol-mono-*` in component source becomes its role, and the seven `dash-*` classes read their role\'s font instead of setting mono; the per-component Kolbox font rules go to `_local/retired/`.
- The 74 preview files that set mono by hand draw their stand-in content with KOL parts (a row is a ListRow or ContentRow, a hint is the role class), and a picker with one choice is dropped.
- Acceptance: 0 `kol-helper-*` or `kol-mono-*` in `packages/*/src` and `showcase/src/previews` outside code and specimen parts; 0 kolbox `font-family-sans` patches left in `kol-components-*.css`; 0 previews exporting a one-value picker list.

## W7 — One slider (P11)

### 7.1 — Carousel is the one build
- MediaViewer, FeaturedCarousel, ParallaxShelf and AppCarousel slide through Carousel instead of setting up their own; Carousel is the track and its arrows, a molecule, and the four that compose it take the tier their parts give them (5.1).
- Its preview shows real pictures at the card's width, centred, with nothing cut by the stage.
- Acceptance: `embla-carousel` and `Draggable` imported only by `Carousel.jsx` in `packages/*/src`; the four still drag, loop and keep their arrows as before, checked on their previews.

## W8 — Colour: one family, one build per thing (P18)

### 8.1 — The merge list — TALK
- One build per thing: the swatch (ColorSwatch, every size); the row (ColorField and ColorInputRow as one row, editable or read only); the labelled tile (SwatchTile, SwatchStack, SwatchCaption and Chip's colour use as one); the ramp (ColorRamp, SettingsRamp and SwatchGrid as one, row or grid); the picker parts stay as they are.
- Acceptance: his yes on the list, each merge named with what it keeps.

### 8.2 — The merges, and one Colour page
- Each merge built with the old names kept as aliases on the retirement ledger; the call sites move to the one build.
- The colour family sits on one page with a tab per thing (Swatch, Row, Tile, Ramp, Picker), as the sets do in W4, not as 18 pages under Atoms and Molecules.
- Acceptance: one source file per thing on the list; 0 colour pages left in the atomic tiers; the app call sites draw the same as before, by `pnpm measure:skins` on each.

## W9 — The content-card system on one page (P22)

### 9.1 — One page, parts named on it
- ContentCard's page holds the system: the card first, then on request the row (ContentRow), and the parts named under it (ContentMedia the picture slot, ContentText the text block) with their props. ContentItem, used by no app, goes on the 5.4 list. The four lose their own pages.
- Acceptance: 1 content-card page; 0 pages for ContentMedia, ContentText, ContentRow and ContentItem; every part shown with a real picture, 0 "MISSING".

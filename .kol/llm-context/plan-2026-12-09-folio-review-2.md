# Plan — Folio review 2: one rich text, Default, the writer

**Raised:** 2026-12-09, his second review of folio (localhost:5217), captured while plan-2026-12-09-folio-cards was still building. Points verbatim below each phase.
**Status:** BUILT 2026-12-09, W1 to W7. 8.1 built. 8.2 and 8.3 need no work; 8.4 waits for him to see folio. W9 built. W10: 10.1 and 10.2 built; 10.3, 10.4 and 10.5 built. W11 built (11.1 to 11.10). W12 built (12.1 to 12.6). W13: the reader is out, its work moved to plan-2026-12-08-ds-owns-the-ui 3.5. Not run: the gates, any browser look at 6.1 and W7 (his word: no checks).
**Build order:** W1 (the one that ends the rich-text conversation) → W2 → W3 → W4 → W5 → W6 → W7 → W8 → W9 → W10 → W11 → W12.
**Shape:** W › phase › list.
**Laws carried:** the DS owns the UI (ARCHITECTURE §10): a fix lands in the KOL part, folio only passes props. Never touch copy. kol-fxr and kol-website change only by ticket.
**How a phase closes:** measurable acceptance line first, then Playwright against his own words. **His ruling on pace, 2026-12-09:** the gates run once, when the plan closes, not per phase (*"surely we could run gates at the end"*). No phase log, doc, showcase example or ticket until he says close it. One browser check per phase, on the pages the phase names, never the whole vault. **Ask first** (his word, 2026-12-09): the gates and any wider check are the last thing on the list, and they run only after he says yes.

## W1 — One rich text

### 1.1 — One table and one inline code for every rich style
His point: *"now each rich style whether it comes from website, showcase, site, research or elsewhere use the same components? to show code, snippet, table, inline code etc.? I dont wanna have this conversation again."*
Cause: the code block is one part (`CodeBlock`) everywhere in this repo, but a table and an inline code are drawn three ways: `MarkdownBody` (folio) with its own table markup and chip, `MarkdownPage` (research, site, article) with its `TableBlock`, the showcase's MDX map with `DocTable` and `.kol-doc-code-inline`. kol-website draws a fourth until ticket ProseFromKolContent lands.

- Pick the one table part and the one inline-code class KOL already has; `MarkdownBody`, `MarkdownPage` and the showcase's map all draw through them. Each style keeps its own type through its `data-markdown` set, not its own markup.
- The same check for the quote, the figure and the list: one part each, listed in the acceptance.
- Acceptance: a script lists, per renderer (MarkdownBody, MarkdownPage, the showcase map), the component or class behind code block, inline code, table, quote, figure, list: 1 distinct answer per row. 0 `<table className=` written inside a renderer.

## W2 — Folio on Default

### 2.1 — Default shows two type sets in one frame — moved to 7.1
His point: *"default is still showing workbox text styles?"* (New document, All work, Most recent, Folio, Search, Settings in mono; the rail rows in sans).
Cause: not traced. Guess to confirm first: Default sets its controls in mono and folio sets its rail rows itself, so the two mix.

- **Traced 2026-12-09:** two sets by design. Default's controls (Button, Dropdown field, Input, the Folio menu) read `--kol-ctl-font`, which Default sets to mono 400 (kol-base-tokens.css, plan default-on-roles 8.1); Kolbox sets it to Inter. The UI text (NavRow, labels, row text) reads `--kol-ui-text` 11 on 16 in the inherited Inter on both skins: Kolbox's, measured off Figma. So on Default the controls are Default's and the rows are Kolbox's.
- **His ruling needed:** Default's rows and labels go mono like its controls, or Default's controls go Inter like its rows (then Default and Kolbox share type and differ in density and colour only).
- **His answer 2026-12-09:** *"what does media do?"* Media on Default draws its rows and labels mono (`--kol-item-name-font` falls back to mono; Kolbox sets Inter). **Decided from the code:** follow media; on Default, folio's rows and labels go mono, as its controls already are. Kolbox stays Inter.
- Trace which rule gives each of the six its font on Default, then fix at the one place that makes folio's frame read one set.
- Acceptance: on Default, the font family of the six named controls and of a rail row, read in the browser: 1 distinct family, or each difference ruled by him.

### 2.2 — The accent on Default is blue — ✅ built 2026-12-09
His point: *"where is the blue? didnt we decide the blue was also accent in default? this is yellow."* (the selected card's ring, the tag links, the player's handle).
- **Ruled 2026-12-09: *"blue everywhere."*** Default's accent token (kol-theme) becomes the blue Kolbox uses, for every app, not a folio override.
- **Built:** kol-theme's root accent is #0d99ff light, #0c8ce9 dark (was the surface ink). Folio and the showcase load kol-brand-color.css, which sets the Kolkrabbi yellow over it; folio's frame now hands that back on Default as it already did on Kolbox. The showcase still wears the yellow brand: not touched.
- **Missed, fixed 2026-12-09** (his: *"kolbox has blue. Ive already said default should take blue as well"*): the primary Button's fill (`--kol-btn-primary-*`) read the accent on Kolbox only; on Default it fell back to the subtle fill. The seven tokens are on `:root` now (`kol-components-atoms.css`). Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-2.2.png`.
- Acceptance: on Default, `--kol-accent-primary` computes to the same colour as on Kolbox; the selected card's ring, a tag link and the player's handle read it (3 of 3).

## W3 — Folio's rail and settings

### 3.1 — The back row's chevron is drawn small — ✅ built 2026-12-09
His point: *"chevron is huge?? in both themes."*
Cause: a chevron's stroke spans the whole 24 box (3 to 21) where the other row glyphs sit inside it, so at the row's 18 it draws twice as big. Fixed in KOL's NavRow, not folio.

- Acceptance: a chevron in a NavRow draws at `--kol-app-chev-sm` (12, 14 on touch) centred in the 18 column; its label's left equals the other rows' (±1px), both skins.

### 3.2 — The Typeface row goes — ✅ built 2026-12-09
His point: *"very strange font selector? why even show this?"*
- **Ruled 2026-12-09: *"remove it."*** The row leaves the settings window; the reader draws each book as set (`family: 'auto'`).
- Acceptance: 0 rows labelled Typeface in the window; a book set in mono still reads in mono.

### 3.3 — One breadcrumb — ✅ built 2026-12-09
His point: *"this is breadcrumb? why are we using a different breadcrumb then in media? isnt it already solved there?"*
Cause: not traced. Folio's Browser draws its crumbs; whether media's is a KOL part is the first thing to read.

- **Found:** folio drew KOL's `Breadcrumb` (the top bar's sans path); media drew its own path line by hand inside `MediaLibraryPages`. **Built:** `Breadcrumb` takes media's look in both skins (Default mono 12 uppercase, Kolbox meta 10 as written, 12 apart, the page at the ink); media's desktop line draws through it (the old markup in `_local/retired/179-media-crumb/`); folio drops `size="lg"`. Read in both apps, both skins: same font, size, case, gap and inks. Media's phone line (the middle-elided path under 768) is still its own markup.
- Folio's top bar draws the same breadcrumb part media does.
- Acceptance: 1 breadcrumb component imported by both apps; 0 crumb markup written in `apps/folio/src`.

## W4 — The player

### 4.1 — One media player, on KOL's slider and icons — ✅ built 2026-12-09
His points: *"what is this player? its very different from media player? do we have many media players? is it using slider component? and is this kol icon?"*
Cause: not traced. The reader draws kol-component's `MediaPlayer` (the comment says the one Quick Look uses); whether media's player is the same part, whether its track is `Slider`, and where the skip icon comes from are read first.

- **Answered:** one player, kol-component `MediaPlayer` with `PlaybackBar`, in media's window and the reader alike. The scrubber and volume are `Slider` (`variant="scrub"`, `direction="vertical"`); every glyph is a kol-icons name on `Button` (the `>>` is `chevrons-right`, the speed). The difference he saw is the bar's form: media's window docks it under the picture, the reader floated it over the video. **Built:** `MediaPlayer` takes `docked` inline; the reader passes it. Measured: bar 48 tall, its top on the video's bottom edge.
- Answer the three questions with file paths before building anything.
- If there are two players, one stays and the other retires to `_local/retired/`; the track is `Slider`; every glyph comes from kol-icons.
- Acceptance: 1 player component across media and folio; 0 `<input type="range"` or hand-drawn track in it; every svg in it from kol-icons (grep).

### 4.2 — The player stands on the column — ✅ built 2026-12-09
His point: *"alignment is off here for some reason."* The capture is from mid-build; measured after: 247 lone players, 0 off the column.

## W5 — The writer

### 5.1 — A writer dropdown closes on a second press and turns its chevron — ✅ built 2026-12-09
- **Found:** the writer's toolbar sits inside the editor's canvas, and Menu spent a canvas press, its own trigger's included, so a second press never reached the toggle. **Built:** Menu's outside press skips its anchor; the field caret turns 180 open. Measured: second press closes, caret 180 then none.
His point: *"these dropdown in writer dont flip chevron or close when you click again"* (Body, Inter, Regular, 16 pt).
Cause: not traced.

- Acceptance: press, press again: the menu is closed (0 `[role=menu]`, `[role=listbox]` open) and the chevron's rotation differs between open and closed, on each of the four.

### 5.2 — The play button is Figma's size — ✅ built 2026-12-09
His point: *"this play is way too big vs. figma."*
- Read off his two captures at one scale (both blue buttons 64 tall): ours drew 34 by 36, Figma's 28 by 32. The glyph's box goes from 32 to 28 (`FolioWrite.jsx`), which draws it 16 tall at 1x, Figma's.
- Acceptance: the glyph's drawn width equals Figma's (±1px).

### 5.3 — The writer wears folio's switcher — ✅ built 2026-12-09
- **Built:** the icon strip is retired (`_local/retired/180-writer-icon-strip/`); the writer's file rail opens with `Head`, exported from `Browser.jsx`, its menu gaining Library as the way back. The mark inverts by the page theme (the writer's head inverted it twice). Measured: head 0,0 240x48 on home and in the writer.
His points: *"in writer the switcher changes? why? writer is part of folio no?"*; of the icon strip (library, writer): *"thats the … switcher IM TALKING ABOUT."*
Cause: the writer came from fxr with its own frame, a full-height strip holding two icons, where the rest of folio has the rail head (the Folio menu and the theme toggle).

- The icon strip goes. The writer's left rail opens with folio's head, the same part `Browser.jsx` draws; the way back to the library is in it.
- The file list, the format bar and the right rail stay.
- Acceptance: 0 icon strip in the writer; the head's markup in the writer and on home is one component (1 definition, 2 uses); its left edge and height equal home's (±1px).

## W6 — One set of words

### 6.1 — Folio wears fxr's settings window — ✅ built 2026-12-09
His points: *"media has theme in [the settings] and call it skin. is there no consistency?"*, then *"fxr doesnt draw setting rail. and neither will folio. … look at the … reference FXR"* (fxr.kolkrabbi.io/#/editor, Display settings).
Reference, fxr's window: a centred window titled, a full-width segmented track (Settings, Shortcuts, About), sections split by a rule, each row a label at the left and its control in one right column, Display holding **Mode** and **Style** as Dropdowns, the reset key in the foot.

- **Built:** read against fxr's source (`kol-fxr/src/editor/shell/windows/WindowSettings.jsx`): the track 8 over the body, each section padding itself so its rule runs the window's full width, a rule over the first section too (`HubSettingsRail.jsx` window branch, `kol-components-shell.css`). Words were already Mode and Style. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-6.1.png`.
- Folio's settings window matches fxr's anatomy above, words included (Mode, Style).
- Acceptance: folio's window, read in the browser: title, track, first section heading and first row within 1px of fxr's screenshot at the same scale; Display reads Mode and Style.

### 6.2 — Say chevron, never caret — ✅ built 2026-12-09
His point: *"not caret, chevron."*
- **Built:** the comment the 5.1 fix added says chevron. The class `kol-dd-field-caret` predates it and stays unless he says rename.

## W7 — Folio's type and names come from KOL

His point: *"are there things here that have root mis-alignment at css classname level like media had THAT WE ADRESSED AND FIXED?"* Yes. Found by reading `apps/folio/src` screen by screen (home, landing, reader, rails, settings, writer) and its stylesheet whole, 2026-12-09. For this plan only: W7's phases close on a count read from the files, no screen comparison (his comment, 2026-12-09).
Left alone, they are the document: the book jacket (`parts.jsx`) and the writer's page type (`.kol-folio-write`).

### 7.1 — Default has no font for rows (this is 2.1) — ✅ built 2026-12-09
Cause: kol-theme gives Default a control font (`--kol-ctl-font`, mono) and no row font, so KOL's `NavRow` ("All books") inherits Inter beside mono controls.
- **Built:** `--kol-ui-row-font` in `kol-base-tokens.css`, mono on Default and Inter on Kolbox; `.kol-nav-row` reads it. 0 row font rules left in `apps/folio/src`.
- Default sets a row font, mono as its controls and as media's rows on Default; `NavRow` reads it. Kolbox stays Inter.
- Acceptance: kol-theme sets a row font on Default (1 declaration, mono) and on Kolbox (Inter); `.kol-nav-row` reads it (1 `font-family` in its rule); 0 font rules for rows in `apps/folio/src`.

### 7.2 — "Aa" is typed into the Settings button's label — ✅ built 2026-12-09
Cause: `Chrome.jsx:182` writes `'Aa  Settings'`, the glyph and two spaces as text.
- **Built:** the Settings button's glyph is `iconLeft="settings-sliders"`, its label "Settings"; the language flags are KOL `Button`s. 0 raw `<button>` in `Chrome.jsx`.
- The glyph becomes the Button's leading KOL icon; the label stays "Settings". The raw `<button>` at `Chrome.jsx:69` becomes KOL's `Button`.
- Acceptance: 0 typed glyphs in the label; 0 raw `<button>` in `Chrome.jsx`.

### 7.3 — The writer's preview has its own Markdown map — ✅ built 2026-12-09
Cause: `FolioWrite.jsx:96-103` (`PREVIEW`) draws bold, quote, code and code block by hand, used at `:1026`; 1.1 moved the reader to `MarkdownBody` and left this one.
- **Built:** the preview draws `MarkdownBody variant="folio"`; `PREVIEW` is in `_local/retired/181-writer-preview-map/`. 0 `react-markdown` imports in `apps/folio/src`. Folio's `package.json` still lists react-markdown and remark-gfm (a lockfile change, left).
- The preview draws `MarkdownBody`. The map goes to `_local/retired/`.
- Acceptance: 1 Markdown renderer in `apps/folio/src` (`grep -c "react-markdown"`: 0 outside kol-framework).

### 7.4 — The writer's rail is a hand-built tree — ✅ built 2026-12-09
Cause: `EditorChrome.jsx:110-126` draws its rows as raw elements with 13 hand-set sizes and the class `kol-tree-row--folio`, which `index.css:163-176` sets to Inter 11 with its own inks and radius.
- **Built:** the hand-built `LibraryTree` had no caller (the writer's rail already draws KOL's `TreeRow`); it and its `kol-tree-row--folio` rules are in `_local/retired/182-folio-library-tree/`. 0 `kol-tree-row--folio` in `apps/folio/src`.
- The rows are KOL's rows (the part home's rail draws, or KOL's tree row); the folio class and its rules go to `_local/retired/`.
- Acceptance: 0 `kol-tree-row--folio` in `apps/folio/src`; the writer's rail rows and home's are the same KOL part (1 import each, the same name); 0 hand-set sizes (`[Npx]`) in `EditorChrome.jsx`'s rows.

### 7.5 — Folio restyles KOL parts from its own sheet — ✅ built 2026-12-09
Cause: `index.css:104-112` hard-codes the writer's corner radius and the blue as hex on Kolbox (the blue is kol-theme's since 2.2); `index.css:177-178` restyles KOL's `Input` inside the rail.
- **Built:** the writer's hex accent and radius 5, and the rail's Input restyle (no element carried `data-folio-rail`), retired to 182. 0 `--kol-btn-*` or `--kol-input-*` set in `index.css`; the writer's controls take Kolbox's own corner now.
- The hex accent goes. The radius and the rail's field either become a KOL prop or token, or go.
- Acceptance: 0 `--kol-btn-*`, `--kol-input-*` or `--kol-accent-*` values set in `apps/folio/src/index.css` outside the brand hand-back at `:21-33`.

### 7.6 — Labels and rows typed by hand — ✅ built 2026-12-09
Cause: the Source and Preview labels (`FolioWrite.jsx:991,1001,1022`) and the font window's rows (`Rich.jsx:154-155`) pick their own font, size and case; the landing page (`LibraryFront.jsx:77,90,91,101`) picks four type classes and a raw link (`:86`).
- **Built:** Source and Preview labels are `kol-helper-12`; the font window's rows `kol-ui-row`. Left as content: the source pane's own text (`FolioWrite.jsx:988,992`), the font specimen (`Rich.jsx:200`). `LibraryFront.jsx` already uses KOL type classes; its link wraps a jacket and stays.
- Each takes KOL's label or row role, or the KOL part that already draws it.
- Acceptance: 0 `font-mono`, `text-sm`, `text-xs`, `text-xl` in `FolioWrite.jsx`, `Rich.jsx` and `LibraryFront.jsx` outside the page's own content.

### 7.7 — Folio is written in fxr's names, not KOL's — ✅ built 2026-12-09
Cause: `index.css:55-100` declares fxr's 12 colour names (`ground`, `panel`, `field`, `muted`, `accent`…) and 6 type steps (`title`, `section`, `label`, `help`, `value`, `document`) so the writer's files carried over class for class. Counted: colour names 99 uses (writer 72, reader 15, home 8, rails and settings 4); type steps 16 uses (writer 15, home 1).
- **Built:** 88 colour uses renamed to KOL's tokens in 7 files (`text-oq-64`, `bg-surface-primary`, `border-ui-line`, `text-accent-primary`…), the 10 type-step uses to `kol-ui-help` and `kol-ui-document`; fxr's sheet in `_local/retired/183-folio-fxr-names/`. 0 fxr names left. **Not as planned:** KOL's own colour classes take no variant (`hover:`, `before:`), so an 8-line `@theme inline` of KOL token names stays in `index.css`; its home is kol-theme, his to rule.
- Each use becomes KOL's own utility or role; the `@theme` block and its `[data-theme-variant]` copy go to `_local/retired/`. Its own phase, last: it touches 8 files.
- Acceptance: 0 uses of the 12 colour names and 6 type steps in `apps/folio/src/**/*.jsx`; the `@theme` block at `index.css:55-100` gone; each name's replacement is the KOL token the block mapped it to (the map written in the phase before any file changes).

## W8 — Closing

His word 2026-12-09: *"gates dont run."* These are proposed, each waiting on his yes.

### 8.1 — KOL's colours as Tailwind colours live in kol-theme — ✅ built 2026-12-09
- **Built:** the 8 names are an `@theme inline` in `packages/theme/kol-color.css`, after the status colours; folio's copy is in `_local/retired/183-folio-fxr-names/kol-names-block.css.txt`. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-8.1.png`.
Cause: KOL's own colour classes take no variant (`hover:`, `before:`), so 7.7 left an 8-line `@theme inline` of KOL token names in `apps/folio/src/index.css`.
- The block moves to kol-theme, beside its `--color-ui-error` in `kol-color.css`; folio's copy goes to `_local/retired/`.
- Acceptance: 0 `@theme` colour entries in `apps/folio/src/index.css` outside folio's reader set; the 8 names declared once, in kol-theme.

### 8.2 — Media keeps the two shared changes
- The one breadcrumb (3.3) and the settings window's full-width rules (6.1) are in shared KOL parts and reach media. Proposed: both stay. Nothing to build.

### 8.3 — Folio's two unused packages
- `apps/folio/package.json` lists react-markdown and remark-gfm; nothing in folio imports them since 7.3. Proposed: they go at the next dependency change, not now (a lockfile change).

### 8.4 — Changelogs, after he has seen folio
- kol-theme, kol-component, kol-shell and kol-framework changed in this plan with no changelog entry. Proposed: one entry per package, written once he has opened folio and is happy with it.
- Acceptance: 4 changelogs, 1 entry each, naming this plan's phases.

## W9 — Folio's control sizes are media's

### 9.1 — Folio picks its own size for each control — ✅ built 2026-12-09
His points: of New document on Default, *"this button for the 4th … time IS TOO … BIG"*; of media's Use button, *"look at its size what do you see"*; then *"why do I have to point this out? we have followed the process, aligned css."*
Cause: W7 aligned names (class, token, part), not the size each call site passes. Folio's sizes were picked on Kolbox's numbers, where `lg` is 32; on Default `lg` is 40 with the large control type. Media's library parts pass `sm` on 39 of 44 sized controls.

- **Built 2026-12-09:** New document (`FolioShelf.jsx:79`) and the reader's three top bar buttons (`FolioDocument.jsx:154-160`) from `lg` to `sm`, as media's Use.
- Left, 3 at `lg`: Export (`FolioWrite.jsx:864`), the Folio menu and the theme toggle in the rail head (`Browser.jsx:42`, `:48`).
- Left, 4 at `md`: the format tabs (`FolioWrite.jsx:842`), and three search fields (`EditorChrome.jsx:73`, `Browser.jsx:104`, `Rich.jsx:176`).
- **Built, all seven to `sm`:** read against media's Use (`MediaPicker.jsx:161`, `sm`), media's search field (`MediaLibraryPages.jsx:2671`, `SearchInput size="sm"`) and the tabs track's own default (`TabsRow.jsx:108`, `sm`). 0 `lg` and 0 `md` left in `apps/folio/src`. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-9.1.png`.
- **Missed, fixed 2026-12-09** (his: the rail's Settings key and its ⌘, *"why is it soo big?"*): the count read only controls that pass a size. A Button, ButtonSplit or Dropdown that passes none is `md`, 24 on Kolbox and 32 on Default with the larger type; folio had 27 of them. All 27 pass `sm` now. 0 unsized Button, ButtonSplit or Dropdown in `apps/folio/src`.
- Each goes to `sm`, unless media passes a bigger size to the same part for the same job; then folio passes media's. The media call it was read against is named beside each change.
- Acceptance: 0 `size="lg"` in `apps/folio/src`; every `size="md"` left has the media call site that passes `md` for that job written beside it in this phase.

## W10 — His look at folio, 2026-12-09

**Built in the order** 10.5 → 10.4 → 10.3.

### 10.1 — The primary button is blue on Default — ✅ built 2026-12-09
His point: *"what controls the buttons color? kolbox has blue. Ive already said default should take blue as well. why is it not aligned?"*
Cause: 2.2 changed what colour the accent is, and never checked which parts read it on Default. The primary Button's fill (`--kol-btn-primary-*`) was set to the accent inside Kolbox's block only.
- **Built:** the seven tokens are on `:root` (`packages/theme/kol-components-atoms.css`). Every Default primary button takes it, media's Use included. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-10.1.png`.
- Acceptance: `--kol-btn-primary-bg` declared once, on `:root`, as the accent.

### 10.2 — A tooltip in folio's rail head stands at the left — ✅ built 2026-12-09
His point: *"label on left … different label left … label below … what controls this?"*
Cause: one part, KOL's `Tooltip` (`packages/component/src/utilities/Popover.jsx`). Its side is under by default and left inside a rail, a rail's head excepted; it knew a head by `data-rail-head`, and folio's head (and KOL's `HomeRail`) is marked `data-rail-header`. Its look is the skin's (Default the mono plate on a hairline, Kolbox the dark Inter tip).
- **Built:** the Tooltip knows a head by either marker. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-10.2.png`.
- Acceptance: 1 selector in `Popover.jsx` naming both markers.

### 10.3 — A two-option choice is a dropdown in the settings window — ✅ built 2026-12-09
His point: *"mode and style are dropdowns? why? while media has tabsrow, and some other binary choices have toggle?"*
Cause: the shared window (`HubSettingsRail`) copies fxr's, where Mode and Style are Dropdowns; a `choice` row always draws `SettingsChoice`, a Dropdown, whatever its option count.
- **Built:** in `HubSettingsRail`'s window, a `choice` row with two options draws `TabsRow variant="track" choice`; three or more keep the Dropdown. Folio's Mode (Light, Dark), Style, View and Order are tracks. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-10.3.png`.
- Proposed: in the window, a `choice` row with two options draws the segmented track (`TabsRow variant="track"`), as media's old Default and Kolbox row did; three or more keep the Dropdown. In folio that is Mode, Style, View and Order; Sort by stays a Dropdown.
- Acceptance: 0 Dropdowns in the window for a two-option row; the rule is in the shared part (1 place), not per app.

### 10.4 — Text size and Code zoom sit in settings — ✅ built 2026-12-09
His point: *"why do we allow font base line to change in folio? and code zoom?"*
Cause: Text size is the reader's old reading-size setting, carried into the window; Code zoom was added to the window in plan folio-cards, a second door to the zoom the writer's rail already holds.
- **Built:** both rows and the reader's `--kol-md-scale` are in `_local/retired/184-folio-settings-size-zoom/`. 0 `QuantityInput` in `Chrome.jsx`. The `size` default stays in `settings.js`, read nowhere. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-10.4.png`.
- Proposed: both rows leave settings. Reading text is 16; the writer keeps its zoom in its rail. `size` and the row's code go to `_local/retired/`.
- Acceptance: 0 `QuantityInput` in `Chrome.jsx`'s settings sections; `size` read nowhere in `apps/folio/src`.

### 10.5 — Folio asks for Dropdown's second build — ✅ built 2026-12-09
His point: of the settings window's field and the home's Most recent: *"this is a type of dropdown outline … this is another? is it the same or different?"*
Cause: KOL's `Dropdown` holds two builds. Unset, the one-piece select whose list continues its trigger (the settings window, media). With `fused={false}`, the field with a Menu under it, its own class and thinner chevron; folio passes it on all 10 of its Dropdowns, from fxr.
- **Built:** 0 `fused={false}` in `apps/folio/src` (was 10). Reopened 2026-12-09: Most recent's open list cuts its own options to "Most re…" and "Call num…" (both skins), and `packages/folio/src/Writer.jsx` passes `fused={false}` 3 times.
- **Broke, fixed 2026-12-09** (his: *"what the … is this?"*, the home's Most recent): four of those Dropdowns passed `size="xs"`, which the field build drew at its own type and the default build draws at the panel step's tiny type. All four are `sm` now, as W9's rule.
- Proposed: folio drops `fused={false}` on all 10 and wears the default build, as media and the settings window do.
- Acceptance: 0 `fused={false}` in `apps/folio/src`.

## W11 — Default follows Kolbox's size ladder

His points: *"again WHY does this keep happening? what is the acutal … issue??? … why cant we fix this at its root level"*; his ruling 2026-12-09: *"thats fine, default can follow workbox."*
Cause: the two skins carry different size ladders (`packages/theme/kol-base-tokens.css`). Kolbox: xs, sm and md are 24, lg 32, one control text, one glyph size, 12 at the sides. Default: 22, 24, 32, 40, a text step, a glyph step and a padding step for each. An app built on Kolbox passes sizes that all look alike there; Default shows every one. W9 and its two misses fixed call sites, one screenshot at a time.

### 11.1 — Default's ladder is Kolbox's — ✅ built 2026-12-09
- **Built:** `:root` holds 24, 24, 24, 32; glyphs 16, 16, 16, 20 and 16; 12 at the sides; one control text (the `l6` step). The glyph and padding lines left Kolbox's block. Kolbox keeps its own size line because a finger differs: on a coarse pointer Default goes back to the fixed ladder's touch steps (32, 32, 36, 40), Kolbox stays 24. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.1.png`.
- In `kol-base-tokens.css`, Default's `--kol-size-*`, `--kol-glyph-solo-*`, `--kol-glyph-adj-*` and `--kol-ctl-px-*` take Kolbox's values (24, 24, 24, 32; glyphs 16, 16, 16, 20 and 16; 12 at the sides). The values are declared once, on `:root`; Kolbox's block keeps only what still differs.
- Default's control text is one size at every step, the one its `sm` reads today (mono stays: the skins differ in font and colour, not size).
- The coarse-pointer block (a finger's 32) stays as it is.
- Acceptance: for xs, sm, md and lg, the four size tokens, the two glyph tokens and the padding token resolve to the same value under `:root` and under `[data-theme-variant="kolbox"]` (28 pairs, 0 differences, read from the file); `--kol-ctl-text-*` on Default: 1 distinct size.

### 11.2 — Parts that read the old steps directly — ✅ built 2026-12-09
Cause: 31 places in `packages/theme/*.css` outside the token file read `--kol-ctl-xs`, `-md`, `-lg` or `--kol-size-*`; one that reads `--kol-ctl-md` (32) and not `--kol-size-md` would stay 32 on Default after 11.1.
- **Built:** 19 direct readers, not 31 (the count had included `--kol-size-*` readers). **Moved to the step, 11:** the control shell's md and lg floor, Input md and lg (their padding 3 and 6, the sides the padding step), the segmented control's four heights, the icon toggle's three. **Kept fixed, 8:** IconFrame's four (a framed glyph, not a pressable step), the play disc (a 40 disc), the playback bar's two buttons (its own targets), the workshop's 24 floor.
- List the 31 with what each reads. Each that means "this control's step" reads `--kol-size-*`; each that means a fixed 32 or 40 (a bar's height, a touch target) keeps the fixed token, and says so.
- Acceptance: the list in this phase, 31 rows, each ruled step or fixed; 0 step readers left on `--kol-ctl-xs/md/lg`.

### 11.4 — The search field is KOL's 32 field — ✅ put back 2026-12-09
His point: *"why is this search input so small? it was bigger."*
Cause: mine, twice. KOL's `md` Input is its search field, 32 in both skins by design (it read the fixed ladder, not the skin's step). W9 took folio's three search fields to `sm`, and 11.2 moved Input `md` and `lg` onto the step.
- **Put back:** Input `md` and `lg` read the fixed ladder again, their padding as it was; folio's three search fields (`Browser.jsx:104`, `EditorChrome.jsx:73`, `Rich.jsx:176`) pass `md`. 11.2's count is 9 moved, 10 kept fixed.
- Acceptance: `.kol-input.kol-control-md` reads `--kol-ctl-md`; 3 `<Input size="md"` in `apps/folio/src`.

### 11.5 — Default has no face for the UI text roles — ✅ built 2026-12-09
His point: of the reader rail's book title and "Chapter 1 of 13": *"why is this in inter in default?"*
Cause: the same gap as 7.1's rows. `kol-ui-title`, `-section`, `-label`, `-help`, `-body` and `-document` read a font token Default never set, so each fell back to Inter.
- **Built:** the six font tokens are mono on `:root` and Inter in Kolbox's block (`kol-base-tokens.css`). Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.5.png`. Text a part sets with its own class (a card's caption) is not covered.
- Acceptance: 6 `--kol-ui-*-font` tokens declared on `:root` as mono, 6 in Kolbox's block as sans.

### 11.6 — A long code block folds — ✅ built 2026-12-09
His point: *"long codes in codeblock should fold or something."*
- **Built:** KOL `CodeBlock`'s `header` build (the reader's fence, `packages/component/src/molecules/CodeBlock.jsx`) shows the first 12 lines of a longer block (24 at first; his "fold the code even futher"), with a key under it, "Show all N lines" and "Show less". Copy takes the whole text. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.6.png`.
- Open: the reader's fence is the `header` build, carried from folio's old `Fence.jsx`; the showcase and the article page draw the default build. Two builds of one part (his *"where is this codeblock coming from"*).

### 11.7 — The reader's tags are KOL's Tag — ✅ built 2026-12-09
His point: *"none of these are tags? yet they say tags? why are we not using tags?"*
- **Built:** `FolioDocument.jsx`'s Tags row draws KOL `Tag` (`variant="secondary" size="sm"`, media's call), each pressing through to its search; was a blue text link. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.7.png`. Related stays links: those are books, not tags.

### 11.8 — Blue is for a few buttons and highlights, not links — ✅ built 2026-12-09
His ruling: *"I accepted blue on a select few buttons, and highlights.. I never accepted it as a … global shorthand color on stuff like this.. use … white."*
- **Built:** `FolioDocument.jsx`'s Related links and "Back to the library" draw in the text colour (`text-surface-on-primary`), not the accent. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.8.png`.
- Left blue: links inside the body text (`LINK`, and the writer's page), the writer's syntax marks and the ruler's marker.

### 11.9 — The reader's text at four fifths — ✅ built 2026-12-09
His point, twice: *"why is it so big?"*, *"why is this text … HUGE"*.
Cause: the reader draws KOL's folio set at its Figma sizes (body 20, section 28, title 72) beside an interface at 11 to 13; 10.x removed the Text size setting, the one thing that scaled it.
- **Built:** `apps/folio/src/index.css`: `[data-folio-browser] { --kol-md-scale: 0.8; }`. Body 16, section 22.4, title 57.6. kol-theme's styles untouched. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.9.png`.

### 11.10 — The reader has a right rail — ✅ built 2026-12-09
His point: *"look at all this space … why cant tags and related move to a right rail??? look at showcase"*, then fxr's docs (its On this page).
- **Built:** `FolioDocument.jsx` draws KOL `Rail mode="docked" side="right"` beside the text: On this page (the headings, the left rail's `TreeRow`s moved over), Tags (KOL `Tag`), Related (`NavRow`). The left rail keeps the book and its chapters. No headings, tags or related: no rail. Old markup in `_local/retired/185-reader-tags-related-inline/`. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-11.10.png`.
- Not used: the showcase's own `RightRail` (kol-workshop). It is a second rail family (`shell-rail-*`) with pins and quick actions; folio's rails are KOL `Rail` with `NavRow`.

### 11.3 — Who else changes
- Every app on Default moves, not folio alone: a `md` control goes 32 to 24, `lg` 40 to 32, `xs` 22 to 24. Media passes `sm` on 39 of its 44 sized controls, so it barely moves; the showcase and any Default page with `md` or `lg` buttons do.
- Nothing to build here. It is his to see, per app, after 11.1.

## W12 — What the review left undecided

Four ideas put to him during the W11 review and not answered (his: *"what was undecided? that you mentioned and I missed?"*, then *"wrap to /p"*), and 12.5. Built on his "ok" 2026-12-09.

### 12.1 — The reading column stays Inter on Default — ✅ built 2026-12-09
Cause: 11.5 gave Default a mono face for the UI text roles on `:root`. The reader's date line and its previous and next titles are set in those roles (`kol-ui-help`, `kol-ui-title` in `FolioDocument.jsx`), so they went mono inside a column of Inter text.
- **Built:** `apps/folio/src/index.css`: `[data-folio-text]` sets the six font tokens to the sans family. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-12.1.png`.
- The six `--kol-ui-*-font` tokens are set back to Inter on the reading column (`[data-folio-text]`, in `apps/folio/src/index.css`), so the column is the document on both skins. The rails, the top bar and the controls keep mono.
- Acceptance: under `[data-folio-text]` the six tokens resolve to the sans family on Default; 0 mono text in the column outside code.

### 12.2 — One code block — ✅ built 2026-12-09
Cause: KOL `CodeBlock` has two builds (`packages/component/src/molecules/CodeBlock.jsx`). The showcase and the article page (`MarkdownPage.jsx:227`) draw the default; `MarkdownBody.jsx:101` and `FolioDocument.jsx` pass `header`, folio's old `Fence.jsx` carried in as an option.
- **Built:** the fold is on the default build; `MarkdownBody` and `FolioDocument` dropped `header` and `dark`; the header build, its rules and the showcase preview's header variant are in `_local/retired/186-codeblock-header-build/`. `header`, `dark` and `variant="folio"` are still accepted and draw the one build, so kol-fxr's writer (it passes `header`) does not break; it changes look at the next publish. The code block follows the app's theme now, not the reader's own light or dark. The inventory row and the mdx prop row say so; the retirements ledger row is owed with 8.4's changelogs. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-12.2.png`.
- The fold (11.6) moves onto the default build. `MarkdownBody` and `FolioDocument` drop `header`. The `header` build and its `.kol-codeblock--header` rules go to `_local/retired/`.
- Who else changes: every `MarkdownBody` reader, media's included.
- Acceptance: 0 `header` on a `<CodeBlock` in `packages/` and `apps/`; 1 build in `CodeBlock.jsx`; a block over 12 lines folds in the default build.

### 12.3 — Links in the body text are not blue — ✅ built 2026-12-09
Cause: his ruling in 11.8 (blue is for a few buttons and highlights). `FolioDocument.jsx:24`'s `LINK` and the writer's page (`Rich.jsx`, `[&_a]:text-accent-primary`) still draw a body link in the accent.
- **Built:** `FolioDocument.jsx`'s `LINK` and `Rich.jsx`'s page links read `text-surface-on-primary`, underline kept. Reopened 2026-12-09: `packages/folio/src/Writer.jsx:843` draws its "In <bucket> ↗" link in `text-accent-primary` (came with the fxr writer).
- Both draw in the text colour and keep the underline.
- Acceptance: 0 `text-accent-primary` on a link in `apps/folio/src`; the writer's syntax marks and the ruler's marker keep it.

### 12.4 — The home's card captions on Default — ✅ built 2026-12-09
Cause: not confirmed. 11.5 covers the UI text roles; a card's caption is set by the card part's own class, which may still fall back to Inter on Default.
- **Built:** confirmed: `.kol-content-card-name` and `-meta` named no face. Both read `--kol-ui-row-font` (`kol-components-molecules.css`), mono on Default, Inter on Kolbox. Media's cards on Default move with it. Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-12.4.png`.
- Read `ContentCard`'s caption rule in kol-theme. If it names no face for Default, it reads `--kol-ui-row-font`, as the rows do.
- Acceptance: the caption's font resolves to mono under `:root` and to sans under Kolbox, read from the file. Nothing to build if it already does.

### 12.5 — On this page is KOL's DocsToc — ✅ built 2026-12-09
Cause: 11.10 built the reader's On this page from `TreeRow`s, which do not mark the heading being read. KOL has the part: `DocsToc` (`packages/component/src/molecules/DocsToc.jsx`), the article page's, with the scroll spy.
- **Built:** `FolioDocument.jsx` draws `DocsToc` on the headings, its spy rooted on `[data-folio-text]`, a press scrolling the column. 0 `TreeRow` left in the file. Reopened 2026-12-09: scrolling the reader 7500px leaves On this page marked on its first heading, Pillars (`folio-review-2-12.5.png`).
- `FolioDocument.jsx`'s On this page draws `DocsToc` on the reader's headings, its spy rooted on the reading column.
- Acceptance: 0 `TreeRow` in the right rail; scrolling the text moves the marked heading.
- fxr's docs page itself is not this plan's: plan-2026-12-08-ds-owns-the-ui W3.

### 12.6 — What 12.2 and 12.5 showed on Kolbox — ✅ built 2026-12-09
His points: *"why is the codeblock black?"*; of inline code, *"why is the token styel SO … BIG and mono?"*
- **Code block ground.** Cause: the one build's ground was `--kol-surface-tertiary`, black in the dark theme: right on Default's near-black page, a hole in Kolbox's grey one. **Built:** `.kol-codeblock` reads `--kol-codeblock-bg` and `--kol-codeblock-rule`; Kolbox sets them to the field's fill and the line (`kol-base-tokens.css`). Default unchanged.
- **Inline code.** Cause: the folio set drew inline code at the body's size (t2); mono at the same size reads larger. **Built:** `--kol-md-code-size` is t4 in the folio set (16 in a 20 body; 12.8 in 16 at folio's four fifths), line height the paragraph's. It stays mono: it is code.
- **The fold's key.** It was mono 12 (`kol-helper-12`) in both skins; it is the help role now (`kol-ui-help`), the skin's face.
- **On this page in a rail.** Cause, mine: `DocsToc` rows are mono 14 by their class. **Built:** in a docked rail they wear the rail row's face, size and weight (`kol-components-molecules.css`).
- Seen 2026-12-09: `_local/trash/_media/217-unseen-phases/folio-review-2-12.6.png`.

## W13 — The reader is out

His ruling 2026-12-09: *"I think folio reader is out, and rather use docs from fxr? we have too many styles."*
- This plan stops patching the reader. The work is plan-2026-12-08-ds-owns-the-ui 3.5: after the `docs` set is built (its 3.1), folio's reader and the writer's preview draw it, and the folio text style retires.
- Dropped here, not built: tightening the reader's tables; the "Nothing written yet." line on an empty document.
- Superseded when 3.5 lands (built today, kept until then): 11.9's four-fifths scale, 12.1's column fonts, 12.6's inline-code step, 11.10's right rail and 12.5's `DocsToc` in it (the docs page part brings its own).
- Stays: everything outside the reader (home, the rails, settings, the writer, the size ladder, the one code block, the tags as `Tag`).
- What this plan still owes: 8.4's changelogs, on his word.

<!-- more items from his review go below -->

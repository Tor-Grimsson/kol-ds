# Plan — folio, finished: a proper home, all DS, one reading style

**Raised:** 2026-12-06, the user, on `apps/folio` (localhost:5217). Points verbatim:
- P1 "I'd like a better home … this 100vh version was made for a specific thing, i dont mind holding it as a variant or something, but I would like folio to have a propper home. I think it was even designed?"
- P2 "is everything in folio using ds components or is anything inlined? … row items and stack of items … and this?" (the All books table, the Fresh on your shelf cards, the reader's left rail)
- P3 "what paddings are there set? are they DS? are there max width? or full width? AND has this been drawn in figma?"
- P4 "3 focus states in one rail? 2 greys different size color and radius, and the blue focus."
- P5 "why is the text here padded relative to other things? … is width just random?" (the reader's head, the table running wider than the text)
- P6 "does the fixture include everything it needs? where can i see code snippets? media? audio video? files? etc."
- P7 "this cant be a correct use of a button?" (`New document+`)
- P8 "the demos are so short, its almost impossible to understand the markdown style set? what markdown style is in use? we have a few right?"
- P9 "weird settings, weird focus, and layout shifts on click" (the Aa Settings popover)
- P11 (2026-12-06, review) "ok but another think we have done million back and forth with fxr and making component adjustments, why are none of those in use?" … "fxr can be a good reference BUT NOT AS AN ABSOLUTE LAW"
- P12 "look at the 'hero' what is it? a card? a component? anything" … "how did you allow that? when the plan specifically said NOT to do that?"
- P13 "in showcase you have a header componetn? can you not make a variant for folio? … same screenshots shows a sort of hero component?" … "I also still see a bunch of website components in kol-ds-ui figma file" (n48kE2bJtrFjl7wxst30xH, node 1104:144308)
- P14 "look at the borders here. fxr uses ink roles. but I see full opacity divider/borders that are ugly af"
- P15 "why cant you click on the columns to reorder? with a little shevron?" … "add to table as variant??" … "I missing the border below column header row -- and alignement is off"
- P16 the folio card: "ITS FUCKING FOLIO" … "take the fucking '4 chapters' and 'Work' stack it vertically and place on right justified against the title" (a hover-over-artwork trial was shown and refused: "no i liked it before")
- P10 "this writer also lives in fxr as 'writer' … its definitely tailored to fxr but its also been tuned in dev better then ours … topbar went into [the main menu]"
**Status:** BUILT. W1 to W4 and W7 built 2026-12-06; 5.2 done 2026-12-06 and closed 2026-12-09; the six rulings closed 2026-12-28 in `_local/retired/412-figma-work/159-folio/7.6-verdicts.md` (plan-2026-12-27-next-chess-move-side-rail-folders W7); W6 struck 2026-12-28: Folio's screens were drawn in the library on 2026-12-23. Was: DRAFT — 2026-12-06, one go (his word: "I dont see how this cant be done in one go? I dont need to rule on parts"). Nothing built. Waits on nothing but W5's fixture.
**Shape:** W › phase › list.
**Laws carried:** a local copy of what the DS ships is a defect; data is consumer-injected, the package never fetches; carry-through means verbatim; a new look goes on an artifact board before code; Figma is drawn from code, never by eye (kol-figma); never rm; he publishes the library; kol-website's record waits on this ("so record in kol-website can finally get its shape").
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words above; motion on a recording.

## What is true today (read 2026-12-06)

- **Home (P1).** `/` is `FolioFront` (`LibraryFront.jsx`, the WATERCOOLER 100vh landing). `/library` is the shelf. His folio design exists in Figma: zzzb4WqmCsDTPlP95Weo2M 228:12990 (the original, which record's `/demo-3` mocked), and in the float file 879P1yBsBPqpdGI5a5v2Y5 the frames `folio-reader` 475:978 and `folio-article` 475:979 plus the web-style page 455:336247. The home's design is ebook-float--exploration 264:829 and its version 264:735 (W2).
- **Inlined (P2).** Folio imports kol-component in 10 files, but keeps about 20 parts of its own: `Frame`, `Flags`, `LangToggle`, `Marked`, `SearchOverlay`, `SettingsMenu`, `KeysPanel`, `Masthead` (Chrome.jsx); `Cover`, `BookCard`, `BookTable`, `ContinueCard` (FolioShelf.jsx); `FolioFrame`, `SectionHead`, `Mark`, `Wordmark`, `Profile`, `Jacket`, a second `ContinueCard` (parts.jsx); plus `Rich`, `CodeEditor`, `Fence`, `Media`. The table, the shelf cards and the reader's contents list are all local.
- **Paddings and widths (P3, P5).** Raw values, not DS spacing: `pb-[34px] pt-[40px]`, `mt-[48px]`, `pt-[27px]`, `gap-[18px]`. Text column `max-w-[72ch]`, code `max-w-[120ch]`, page `max-w-[1440px]`; a table is `data-wide` and runs the full grid while the text holds 72ch, which is the width jump he saw.
- **Fixture (P6).** 13 markdown files (three books, The Raven, Gettysburg in two languages, one markdown sampler with 2 code fences). No audio, video, image, PDF or code file.
- **Markdown styles (P8).** The DS has at least three: `kol-reader-prose` (folio, kol-type-reader-classes.css), `kol-doc-*` (documents), and `.kol-sheet` (kol-framework `MarkdownPage`, Public Sans). Folio's reader uses `kol-reader-prose`; its rich-text view uses a pile of inline `[&_h1]` arbitrary values instead.
- **Writer (P10).** kol-fxr `src/writer/` holds the same files as folio's editor (`CodeEditor`, `EditorChrome`, `Fence`, `Media`, `parts`, `Rich`, `settings`) plus `toMd.js` and its check: a fork of folio's editor that fxr kept tuning.

## The rules every part follows (decided, no ruling needed)

- A DS part draws it the same → folio uses the DS part, its local copy goes to `_local/retired/`.
- Anything else is flagged, not forced: one line in `_local/retired/412-figma-work/159-folio/w1-flags.md` (where, what, the closest KOL part or none), and he rules on it. No new part, variant or prop without his word (his ruling 2026-12-06: "if it doesnt exist it should be flagged, and then we talk about it").
- No DS part, and only folio has it (jacket, wordmark, language flags) → stays in folio, on DS tokens and spacing only. A flag line does not stand in for this: a hex, a raw width or a full-ink rule in such a part is a defect to fix, not to list (P12: the hero shipped on Figma's hex and widths with one flag line).
- Where fxr already does the same job with a KOL part, that part is the first one tried (P11). fxr is a reference, not a law: when folio's job differs, folio's job wins and the difference is said in one line.
- One lit row in every rail, the DS list look (law 16: `fg-12`, no stroke). One text measure; wide blocks (tables, code, figures) step out by one rule.
- The reading style is the `folio` markdown set, its values taken from Figma's `markdown-sets/folio` (W3).

## W1 — Folio on the DS (P2, P3, P4, P5, P7, P9) — ✅ built 2026-12-06

### 1.1 — Parts — ✅ built 2026-12-06
- Every local part in `apps/folio/src/folio` goes through the rules above. `New document+` is a Button with its plus icon. The Settings popover is the DS Popover with its rows as LabeledControls; nothing moves on open.
- Acceptance: a script count of local parts that a DS part covers is 0; `ContinueCard` exists once; opening Settings moves no box by more than 0px (Playwright reads boxes before and after).

### 1.2 — Spacing, widths, focus — ✅ built 2026-12-06
- Every arbitrary `[..px]` spacing becomes a DS step; the reader's head, text and table share one left edge; the three selected looks in the reader's left rail become one.
- Acceptance: 0 arbitrary spacing values in folio; at 1440 the head, body and table x are equal; one selected-row style in the rail (Playwright reads fill and radius); after a click only Tab draws a ring.

## W2 — The home (P1)

- `/` is built from his frames, ebook-float--exploration https://www.figma.com/design/zzzb4WqmCsDTPlP95Weo2M/ebook-float--exploration?node-id=264-829 and the version https://www.figma.com/design/zzzb4WqmCsDTPlP95Weo2M/ebook-float--exploration?node-id=264-735, measured from Figma. His reference: a public-library front page (masthead with centred nav, title over the book-stack illustration, a welcome line, a featured row with arrows, a sort toggle over the full table). Structure only, in folio's look and words.
- The WATERCOOLER 100vh landing stays as a variant, reachable by its own route.
- Read 2026-12-06 (`_local/retired/412-figma-work/159-folio/figma/home.md`): 264:829 is a section with four 1440 home screens and the bare page 264:735; drawn are the hero (title, illustration, welcome), the cover row and a grammar strip. The featured-row head with arrows, the sort toggle and the table are only in his reference, so they are built from DS parts (W1's book table, the TabsRow track as the sort toggle).
- Acceptance: `/` has, in order, masthead, title, illustration, welcome, featured row, sort toggle and table; the drawn blocks' paddings and widths equal the Figma frame's within 1px at 1440 (the hero centred, not his 8px offset); the rest are DS parts.

## W3 — The five markdown sets, grouped in code as in Figma (P8)

His words 2026-12-06: "I have made 5 markdown text style sets … article is stack on website, site is brand guide and all that, research is f.e. the kol-atlas layout, folio is this one, and workshop is on showcase. my question is if IN CODE this is grouped as markdown styles?" Today: no. Three are `MarkdownPage` variants in kol-framework (`markdownVariants.js`: `research` on `.kol-sheet`, `article` on `.kol-prose`, `site` on `.kol-prose` with PageHero and sections, so article and site share one element sheet); folio is apart (`kol-reader-*`, kol-type-reader-classes.css, values that never took his Figma `folio` set: the elements are em multiples of a 16 body: body 16/26.4 against 20/30, h3 20/26 against 24/32, h4 10 against 12/16, quote 20/29 against 24/34, table 14/21 against 18/27, figure 56 against 64, title, chapter and section line heights off by 2 to 3); workshop is apart (`kol-doc-*` in kol-type-roles.css, read by kol-workshop's DocumentationReader).

### 3.0 — The ramp as tokens
His ramp (48 steps: D1 to 6, H1 to 6, T, U and L each 1 to 12, each a size and a line height, Figma collection `kol-typography` as `ramp/size/<STEP>` and `ramp/line-height/<STEP>`, read 2026-12-06 into `_local/retired/412-figma-work/159-folio/figma/ramp.md`; docs `01-foundations/15-type-ramp.md`) is in Figma and the doc, not in code. Code has an older partial set (`--kol-text-display-01` to `04`, `heading-01` to `06`, `body-01` to `03`).
Why nothing flagged it: the checks run one way. `scripts/figma-tokens.mjs` carries code into Figma, and `pnpm validate`'s gates compare code with code; nothing reads Figma back. The ramp and the folio set were made in Figma first, so no check ever saw them missing.
- Read the ramp's Figma variables (the library's type collection, through the Figma tools) and write them into kol-theme, one new file `kol-type-ramp.css` imported by `kol-theme.css` and `kol-core.css`: `--kol-ramp-<step>` (size) and `--kol-ramp-<step>-lh`, named as the Figma steps, lowercase (`--kol-ramp-t2`, `--kol-ramp-t2-lh`). The older `--kol-text-*` set stays as it is (its values differ from the steps, so aliasing would move every page that reads it); it retires once nothing reads it.
- No gate (his call 2026-12-06: "what exactly does the gate give us?"): a snapshot of Figma only catches what someone remembers to re-export. The ramp is checked once, by hand, when it lands.
- Acceptance: every Figma ramp step in code with equal values (0 missing, 0 different), read once against Figma.

### 3.1 — One sheet, five modes
His word 2026-12-06: "obviously this could easily just be set like a theme would be set, like variable mode?"
- One set of markdown element rules (h1 to h6, body, lede, quote, list, table, code, figure, caption, footnote) reading `--kol-md-*` variables; each set is a mode on `data-markdown="article|site|research|folio|workshop"`, as `data-theme` and `data-font` are. `MarkdownPage variant` sets the attribute; `.kol-prose`, `.kol-sheet`, `kol-reader-*` and `kol-doc-*` alias onto it until their retirement date.
- Figma follows: one `markdown` variable collection with the five modes, the text styles bound to it, in place of five style folders.
- The `--kol-md-*` values point to ramp tokens (3.0), never em multiples; folio's text-size setting becomes one scale factor on them. His note: he may lower folio's body once he sees it built, so build to Figma first.
- Acceptance: one element sheet in code (a grep finds element rules for markdown in one file only); five modes, each equal to its Figma set (read once against Figma: 0 missing, 0 different); switching `data-markdown` on one sampler page changes it to each set with no other change.

### 3.2 — Folio reads with its set
- The folio reader renders with the `folio` set; the inline `[&_h1]` rules go; a long sampler shows every element.
- Acceptance: the sampler renders every element under the folio set; 0 inline `[&_…]` element rules in folio.

## W4 — The writer: folio's own, built from fxr's (P10)

His ruling 2026-12-06: "fxr wins, but not as is … its fitted to fxr, which is not the layout of record … it looks much better, much tighter. so we use it for sure, but we are gonna make our own version."
- Folio's editor takes `kol-fxr/src/writer/` as its base (parts, spacing, tightness) in folio's own page layout: no fxr rails, no fxr main menu.
- Acceptance: each editor part names its fxr source; 0 imports of fxr's app chrome; the editor sits in folio's page at 1440.

### 4.2 — Folio's editor draws as fxr's writer does (P10, reopened 2026-12-06) — ✅ built 2026-12-06
His words 2026-12-06, on folio's `/edit` beside fxr's `/#/write` (his screenshots `_local/trash/_media/159-folio/his/001` to `003`): "so the writer just looks the same? you didnt take anything from fxr version i specifically pointed to?" … "I cant find the design in figma, so I just have to say fxr version is more correct then what you built."
**Cause.** 4.1 carried fxr's logic (`Rich`, `CodeEditor`, `Fence`, `settings`, `toMd`) but redrew every part that draws: `EditorChrome` 128 of 152 lines changed, `FolioWrite` 393 of 1029, the inspector's fields became QuantityInput steppers, fxr's `RailHeader`, `RightRailTop`, `MenuZoom`, `PopoverSolid` and its sheet's sizes (`bg-panel`, `text-help`, `text-muted`) were swapped for folio's old ones, and folio's 1.1 parts. So the screen is folio's old editor with fxr's insides.
**The reference is fxr's running writer**, not Figma (none exists) and not a reading of its files: fxr at 1440×900 dark, one rich text document and one markdown document, every box read by Playwright.
- What is drawn below folio's masthead equals fxr's writer screen box for box: the file head (name, chevron, saved line, fold), the document list, the toolbar (Body, font, weight, size, B I U S, ink, the four aligns, List, Spacing, more, undo, redo), the ruler, the page, the foot (counts, Wrap), the inspector head (play with its chevron, Export), the Text, Code and zoom row, Document, Page with its plain fields. Sizes, paddings, gaps, type, fills and strokes are fxr's.
- Where fxr draws with its own part, folio uses the KOL part that draws the same; where KOL's draws otherwise, KOL's part gains fxr's look (a variant or prop, published), never a copy in folio and never an import from fxr.
- Departures, stated: fxr's icon strip and its account button are fxr's app, not the writer, so folio has neither; fxr's menus live in its wave-mark menu, which folio lacks, so folio keeps its menu bar row; the document list lists folio's shelves where fxr lists Drafts.
- The 4.1 files go to `_local/retired/` before the rebuild.
- Acceptance: a Playwright read of both apps, same document, same window, gives 0 differing boxes outside the stated departures (x shifted by the masthead and menu-bar heights, nothing else), written to `_local/tmp/159-folio/w4-2/compare.md`; the pair side by side in `_local/screenshots/` for his eye, rich text and markdown; 0 fxr imports; 0 console errors; saves through folio's client as in 4.1.

## W7 — Folio's review: KOL parts it skipped, and its own parts on tokens (P11 to P16)

### 7.1 — The masthead is ShellHeader (P13) — ✅ built 2026-12-06
- `ShellHeader` (kol-framework) gains `variant="folio"`: one row, the brand at the start, the `nav` tabs centred, `actions` at the end, its rule on the ink role. Folio's inline `Masthead` (Chrome.jsx) moves onto it and its copy goes to `_local/retired/`.
- Acceptance: 0 `<header>` elements authored in `apps/folio/src`; at 1440 the wordmark, tabs and actions sit where the old masthead put them within 1px; the shelf tab of the open shelf carries `aria-current="page"`.

### 7.2 — The hero is SectionHero, on tokens (P12, P13) — ✅ built 2026-12-06
- `SectionHero` gains `variant="folio"`: headline, then the picture (`media`), then `body`, centred on a block, with `theme="light"` painting the paper and ink from tokens. Folio's home and the WATERCOOLER landing use it; the `#faf9f5`, `#121215` and `w-294`, `w-237.5`, `w-254.25` go.
- The Figma library already holds the website sections (n48kE2bJtrFjl7wxst30xH, 1104:144308); the new variant is drawn beside them in W6.
- Acceptance: 0 hex colours and 0 arbitrary widths in the hero's code; light and dark theme both show the paper block.
- Built: `theme="light"` paints it (kolbox's light surface, rgb 247 246 240, and its ink); the home's block now spans the page column (48 to 1392 at 1440, was Figma's 1176 centred) and the picture caps at `--kol-content-panel` (960, was 1017), since no DS width is 1176. The landing bleeds to the window as before.

### 7.3 — Borders on the ink roles (P14) — ✅ built 2026-12-06
- Every `border-folio-ink` (18) and `border-fg-88` (2) in folio became `border-folio-rule`.
- Acceptance: 0 `border-folio-ink` and 0 `border-fg-88` in `apps/folio/src` (fixture text aside).

### 7.4 — The book table is Table list, sortable (P15) — ✅ built 2026-12-06
- `Table variant="list"` takes `sortKey` columns with `sort`, `dir` and `onSort` (the sorted header in ink with its 12 arrow, a click turns it round) and `rowHref` with `linkComponent`; its empty lead column went, cells sit on the page gutter with the hover fill 12 past, and the head has its rule. `catalog` is retired into it (ledger 2026-12-06).
- Acceptance: at 1440 the "Featured stories" rule, the column heads and the first cell share x = 48; clicking Title sorts A first, again Z first; 0 console errors.

### 7.5 — The folio card (P16) — ✅ built 2026-12-06
- `ContentCard variant="folio"`: the cover, then one row with the title at the start and the meta over the label and flags, right-aligned; the cover brightens and the muted lines go to ink on hover. The hover-over-artwork trial was refused and removed.
- Acceptance: the meta and label lines' right edge equals the cover's right edge within 1px; one hover change on the cover and one on the text.

### 7.6 — Folio's parts against fxr's KOL parts (P11) — ✅ built 2026-12-06 (verdicts: `_local/retired/412-figma-work/159-folio/7.6-verdicts.md`, six for his ruling)
- For each part folio keeps where fxr uses a KOL part for the same job (`SearchOverlay` against `ShellSearchOverlay` and `SearchInput`; `SettingsMenu` against `SettingsRow`, `ToggleSwitch` and the `MenuDropdown*` items; inline chips and rows against `Tag`, `Breadcrumb`, `ContentRow`, `DividerLabel`), try the KOL part first. Where it does folio's job, swap and retire the copy; where it doesn't, one line saying what differs, and he rules.
- The type flags (`_local/retired/412-figma-work/159-folio/type-flags.md`: wordmark, the 72 title, figure, chapter, section, book) and the mono `kol-ui-meta` on the chapters chip and dates come to him in the same list.
- Acceptance: a list where every part has a verdict (swapped, or one line of difference); after the swaps, 0 local copies of a part fxr's KOL part covers.

### 7.7 — Folio off the old theme words — ✅ built 2026-12-08
- His word: "ok do it" (folio still read the one-set fold's aliases, which stop 2026-12-29).
- 78 `variant="kolbox"`/`"folio"` props became the plain prop each part resolved them to (Dropdown `fused={false}`, QuantityInput `controls="field"`, TabsRow `track`, ShortcutsOverlay `search`, ButtonGroup `icons`, ColorInputRow `joined`, CodeBlock `header`, Input `size="sm"` where none was set; dropped where they drew nothing). `--kol-kolbox-*` became `--kol-ui-*` (22), `kol-dd-caret--kolbox` became `kol-dd-field-caret`. kol-component: CommandOverlay takes `active` beside `results` as the host keeping the row, which the search modal relied on the theme word for.
- Kept: `data-theme-variant="kolbox"` (the theme itself), folio's own `--kol-folio-*` and `kol-tree-row--folio` (the app's names, not the theme's).
- Measured: every visible element's box, type and colour on six routes, dark and light, before and after: 0 differences of 18,866. Search opened, typed and arrowed: 30 rows, the lit row moves.

### 7.8 — The search window is fxr's size and opens on recent documents — ✅ built 2026-12-08
- His screenshot: folio's ⌘K drew the large window and "Nothing to show" with nothing typed. 13.3 had moved only media's call to `size="md"`.
- Built: kol-component CommandOverlay defaults to `md` (every caller; `lg` is asked for). Folio's search with nothing typed lists Recent: the documents last opened here, then the newest, eight at most.
- Looked at once: panel 586 wide, field 32 at 13px, 8 Recent rows at 32; typed "the", 30 hits.

## W5 — Fixture from record's real data (P6)

His word: "I think we should use a fixture from record, grabbing a real sample data to use."
- 5.1 — ticket filed: kol-website `FolioFixtureFromRecord` (2026-12-06), a sample covering every kind folio renders, nothing private.
- 5.2 — DONE 2026-12-06 (closed 2026-12-09). on its return the sample replaces `apps/folio/src/fixture/data/`; the old files go to `_local/retired/`.
- Acceptance: one fixture file per kind (book with chapters, document, twin, code, image, audio, video, PDF, originals), each opens with 0 console errors.

## W6 — Figma follows the code (struck 2026-12-28: the screens were drawn in the library on 2026-12-23)

- Waits on his review of the built code (his word 2026-12-06: "figma shouldnt start only code for this until I review").
- After W1 to W4: folio's screens (home, library, reader, editor) drawn in the float file from the built code, by the Figma agent, in a new section.
- Acceptance: four screens, each measured from the code; audit 0.

## Order

W1 → W3 → W2 → W4 in one run; then W7 (7.1, 7.2, 7.6); DS parts published as they land; W5.2 when kol-website returns; W6 only after his review of the code.

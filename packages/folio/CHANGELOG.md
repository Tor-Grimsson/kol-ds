# @kolkrabbi/kol-folio

## 0.26.1: 2026-12-31

- `kol-folio.css` carries its own Tailwind `@source`. An app that imports it drops its own kol-folio line.

## 0.26.0: 2026-12-31

- New: `media`, the host's media client, or `{ client, ...props }`. It adds a Media place at `/media`, and `'media'` in `pages` moves it into the list. While it is on screen Settings holds a Media section, the main menu a Media menu (Columns, Rows, Grid), and Command K stays Folio's search.
- Needs kol-component 0.486.0.

## 0.25.0: 2026-12-31

- `useShell` is exported: `{ menus, openKeys, openSettings, openSearch }` for a host's page in `pages`.
- `kol:show-search` on the window asks before the search opens (`openSearch`, the main menu's Search and Command K). `preventDefault()` keeps it shut.
- The reader's classes are no longer set twice: `kol-folio.css` does not import them again, and two elements of the document moved their reader class to an inner span.
- Needs kol-component 0.485.0, kol-shell 0.195.0 and kol-theme 0.319.0.

## 0.24.2: 2026-12-29

- A wikilink in a table, `[[page\|label]]`, opens its page in the reader.
- A new document saved with ⌘S just before the autosave is one file, not two.
- Needs kol-framework 0.98.0.

## 0.24.1: 2026-12-29

- Zoom has no open state.

## 0.24.0: 2026-12-29

- CHANGE OF LOOK: on mobile it stands on the page's own colour. Library, Dashboard and Resume are in the nav, Docs and Print under More.
- Needs kol-shell 0.191.0, kol-component 0.475.0, kol-dashboards 0.33.0, kol-framework 0.97.0, kol-icons 0.88.0 and kol-theme 0.315.0.

## 0.23.0: 2026-12-29

- BREAKING: Home is The Library, and the hero is off it. `hero` on `<Folio>` turns it on as a page at `/landing`; without it `/landing` opens Home. A host with `shelfPictures` shows them only with `hero`.
- BREAKING: `KitPreview`, `ResumeMarginalia`, `ResumeRail` and `ResumeGrid` draw their pages only. Lay them in kol-component's `A4Canvas`.
- BREAKING: `ResumeTreatment` fills the screen's height and has no bar on top.
- Any text opens in the ebook or the article reader, by a switch in the top bar (More on mobile), kept for each book.
- Resume's Library shows each layout as a card with its page. Applications has a Layout column. An open resume or application has its controls in the right rail.
- Print stands beside the switcher, and the writer has a Print button that opens the text there.
- `FolioDashboard` draws one bar on every tab, the wall too.
- The reader's left rail is built like the one in Docs. Every page starts at the path's left.
- `ResumeFrame` and `KitOptionsFields` are exported from `/resume`.
- A resume PDF made in dark has a white ground.
- Needs kol-component 0.474.0, kol-dashboards 0.32.0, kol-icons 0.87.0, kol-print 0.3.0, kol-shell 0.190.0 and kol-theme 0.314.0.

## 0.22.0: 2026-12-29

- The writer on mobile has a screen of its own: one row of tools, and one button between Read and Edit.
- Drawings in Text and Markdown: draw, save, and draw on again. The ground is transparent and the ink follows the page.
- Preview on a desk opens the reader. A press on the document's name edits it.
- A tablet held upright gets the mobile layout, and the dashboard's wall keeps the page's margin there.
- Needs kol-component 0.473.0, kol-framework 0.96.0, kol-shell 0.189.0 and kol-theme 0.313.0.

## 0.21.0: 2026-12-29

- Under 768 Folio stands on `PhoneLayout`: Library, a shelf, search results, a document, Resume, Print, a host's page and Settings are phone pages. The library rail no longer stands over a page. From 768 nothing changes.
- `places` (new, on `Folio`): the bar at a phone's foot, `[{ icon, label, path }]`, a shelf as `/?shelf=<id>`. Without it, the library and the switcher's places.
- BREAKING: `shelfPictures` (new, on `Folio`): pictures for the front page's head. Folio no longer asks for `/samples/shelves/*`; without the prop there is no picture.
- A document on a phone has a title bar with the way back and its own name, and Contents in the rail.
- A document of one chapter takes the `docs` text style, as a book does.
- A host's page on a phone stands under its place's name, with the pages under that place as pills: it brings no title of its own there. A `frame: false` page has the whole screen.
- `FolioDashboard` on a phone: the tabs are pills over the board, the wall's too, and the lanes stand in one column.
- A resume sheet and Print's sheets are drawn on the screen's width; the kit's options open in the rail.
- `ResumeSource` takes `titled={false}`, for a page that has the title.
- Needs kol-shell 0.188.0, kol-component 0.472.0 and kol-theme 0.312.0.

## 0.20.0: 2026-12-28

- A page in `pages` takes `frame: false` when it draws its own rails and top bar, as kol-shell's `DocsArticle` does. It stands beside the switcher with nothing of Folio's round it; under 768 Folio's bar and library rail stay over it.

## 0.19.3: 2026-12-27

- `FolioDocument`'s top bar ends where the right rail begins, and the rail runs the window's height. Needs the kol-shell release with `ReaderPage`'s `top`.
- No em dash in any text it draws: a colon, a comma or two sentences stand in its place. The résumé's Marginalia and Rail lists are marked with a plus, as `Resume` is.

## 0.19.2: 2026-12-27

- The reader's Kolbox colours follow `data-theme-colors` when it is set. Nothing draws differently without it. Needs kol-theme 0.308.0.
- `Jacket` carries `data-jacket`; nothing draws differently.

## 0.19.1: 2026-12-26

- `FolioDocument` passes `ground={false}` to `ReaderPage`, so its paper stays. Needs kol-shell 0.182.0.

## 0.19.0: 2026-12-25

- BREAKING: `CommandPalette`, `Rich` and `ToolRow` are no longer exported; `Folio` draws them. The text helpers, `menuItems`, `barMenus` and `mainMenus` stay (`docs/operations/01-release/04-retirements.md`).
- FolioDashboard's bar is a RailHeader, a TabsRow and a Button, its project a Card and its footer a StatusBar. The props are the same.
- Needs kol-component 0.465.0, kol-shell 0.181.0, kol-framework 0.92.0 and kol-dashboards 0.28.0.

## 0.18.2: 2026-12-25

- The browser is drawn in kol-shell's `CatalogFrame`; nothing draws differently. Needs kol-shell 0.180.0.

## 0.18.1: 2026-12-21

- The resume parts carry no narration comments; nothing draws differently.

## 0.18.0: 2026-12-21

- **The resume builder ships here** (FolioResumeToggleCheckbox). kol-resume 0.3.0 moved in from kol-branding as `@kolkrabbi/kol-folio/resume`, with `/resume/vite` (`kitExportPlugin`), `/resume.css` and the `kol-resume-pdf` bin; the API is unchanged. kol-folio no longer depends on `@kolkrabbi/kol-resume`, whose `ToggleCheckbox` import broke every clean install against kol-component 0.460.0.
- The builder asks for kol-component's current names: `Checkbox`, `ToggleGroup` for the language and letter pickers, and `aria-expanded` on the Options button. No old-name warnings.
- Optional peer `puppeteer-core` >=22.0.0, for the PDF bin only.

## 0.17.0: 2026-12-21

- The front and the two readers, built to his pictures (docs/documentation/09-apps/01-folio/10-design-reference.md): `/` opens on the Watercooler head, then The Library with Pick up where you left off, Fresh on the shelf, All documents and the Reference desk (`FolioLibrary.jsx`); a book of chapters opens in the ebook reader (Contents, Through the book, highlights and reading notes, the cover, Originals, the tick rail), a document of one chapter in the article reader (lede, byline, lead image, In this article, The idea in brief). Both end on Stay a little longer: the books it links to, the books linking to it, then shared tags (`related.js`). The reading position comes back after a reload. Every part carries a `data-part`; `src/parts.check.mjs` fails, naming the part, when one goes missing (gate `folio-parts` in `pnpm validate`).
- Its search fields are `<Input type="search">`.
- The paragraph fields and the image width are kol-component's Stepper with minus and plus.
- Writer's play button is kol-component's `ToolSplit`; its icon is `preview`, at 22. Needs the kol-component released with it.

## 0.16.2: 2026-12-19

- Its buttons ask for Button's new names. Export in the writer takes the size's space at the sides.
- The writer's marks, alignment and languages are Toggles; its buttons that open something use `aria-expanded`.
- Needs kol-component >=0.459.0 and kol-theme >=0.300.0.

## 0.16.1: 2026-12-19

- Resume's PDF, Create and New application buttons take the grey fill, not the ink one (the variants gate). Peer `@kolkrabbi/kol-theme` >=0.299.0.

## 0.16.0: 2026-12-19

- Resume gets the PDF button on every treatment and Applications (`/resume/applications`): the list, a new one started from a letter, and one open as the kit that goes out, its fields saved through the client. A host that cannot write sees the kit and the PDF button only. Copied from kol-website's record (FolioResumeApplications parts 1 and 2).
- The check before a PDF: brackets left, a kennitala, the birth date, the home address, missing Icelandic, a picture that did not load, dead links (with the client's `links`). A fault stops the PDF and is named under the toolbar.
- `/sheet/t/<treatment>` and `/sheet/a/<application>`: the bare sheet both ways to a PDF read, the client's optional `pdf` or the print window.
- Peer `@kolkrabbi/kol-component` >=0.458.0; `@kolkrabbi/kol-resume` ^0.3.0.

## 0.15.0: 2026-12-19

- Peers: `@kolkrabbi/kol-component` >=0.457.0, `@kolkrabbi/kol-theme` >=0.298.0, `@kolkrabbi/kol-dashboards` >=0.26.0, `@kolkrabbi/kol-shell` >=0.174.0, `@kolkrabbi/kol-icons` >=0.83.0; kol-resume ^0.2.3 (the resume's sheets break on KOL's A4Pages).
- `FolioDashboard` takes `wall`: the board is kol-dashboards' `DashboardWall`, the tabs with an `element` its pages; with it the callbacks take `(kind, next, prev)` (DashboardWall). Needs kol-dashboards unreleased.
- One of Folio's own places can carry the host's pages: `{ id: 'resume', children: [...] }` in `pages`, no `path`, puts them under Resume after Source and Library (FolioResumeApplications part 4).
- Under 768 the browser frame shows the page first with the menu in a Rail; the home screen keeps the menu in the column (BrowserMenuOnPhone). Needs kol-shell unreleased.

## 0.14.0: 2026-12-17

- Its chrome sets `classic` where it removed the variant, as no variant now draws kolbox.
- Its controls pass the new size names, 24 high as before. Needs kol-component 0.456.0 and kol-theme 0.297.0.
- The dashboard draws the calendar with `Schedule`; `week` and `onWeek` work as before.

## 0.13.0: 2026-12-15

- The library's list row is kol-shell's `BrowseBar`: the sub-shelf, the sort and the view switch are filled Dropdowns and the track, as in fxr (plan-2026-12-15-browse-alignment 1.3). The top bar is kol-shell's `BrowserTopBar`; the breadcrumb is its `size="lg"` (1.4).
- **The theme is kol-framework's `useTheme`** (2.1): the rail's toggle is kol-shell's `useThemeAction()`, and the rail, the Settings Mode row and a reload agree. Folio's own `theme` setting is gone; a reader's saved choice is carried over once into `kol-theme`, and with none Folio opens dark as before. Reset goes back to dark.
- **Shelves and types in the filter slot** (3.1): on All books "All shelves" and "All types", in a shelf its sub-shelves and "All types". A type is a book's `type` and `typeLabel`, drawn only when the library gives them and only the types present in the place on screen. The shelf and the type are in the address (`?shelf=`, `?kind=`; `?type=` is search's).
- Needs kol-shell 0.170.0 or later.

## 0.10.0: 2026-12-15

- **BREAKING in look: the switcher** (plan-2026-12-15-folio-switcher). Every screen but Home has kol-component's `RailSwitcher` at the far left: the main menu's mark, Home, the host's `pages` in their order, Folio's own places, Settings. No prop changes; a page's `icon` is its tile. `\` hides and shows it.
- A page's left rail holds that page's children only; a page without children has none. The library's list is on Home only, and under 768.
- The reader and the writer lose the Folio title from their rails; its menu and light and dark are in the main menu, with Search.
- The writer's File, Edit, Insert, Format, View, Tools and Help are in the main menu, as in fxr, so they stay reachable with both rails hidden. The file name's menu holds File only; under 768 it holds them all.
- The library's sort is TabsRow's track. Needs kol-component 0.450.0 and kol-theme 0.288.0.
- **Search** (plan-2026-12-15-one-search): the field on Home opens a panel with filters, kept searches and the best matches, and Enter opens the results: Books and Chapters, filtered by shelf, tag and date. A shelf has its own field. ⌘K finds the same, and its last row opens the results. Old `?q=` addresses still open. Needs kol-shell 0.168.0 and kol-search 0.5.0.

## 0.9.0: 2026-12-15

- **`pages`** (FolioHostPages): the host's own pages inside Folio, a list under Shelves in the order given. A page is `{ id, icon, label, path, element, children }`, two levels of children; its element is drawn in Folio's frame at `${path}/*` and keeps its own nested `<Routes>`. A string moves one of Folio's own places into the list (`'resume'`, `'print'`, `'workbox'`) or a shelf, by id. A document's address wins over a page's.
- The sidebar is kol-component's `HomeRail`, as fxr's and chess's Home. Light and dark keep their button in the head; Settings and Shortcuts are in the title's menu, and Settings is a row. Needs kol-component 0.449.0.
- **`account`** `{ name, initial, picture }`: the chip at the rail's foot; without it the rail has no foot.
- `/dashboard` goes to `/workbox` only when no page of the host's is at `/dashboard`.
- A place's page scrolls in its own box and opens at its top. A document under `/resume` or `/print` opens as a document.

## 0.8.2: 2026-12-13

- The Rich and Writer dropdowns name `tone="primary"` where they wrote its alias `grey`; the same paint (plan-2026-12-13-checks-that-see W3). Needs kol-component 0.446.0 for the field dropdowns to stay filled.

## 0.8.1: 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.8.0: 2026-12-13

- The View menu's Light and Dark canvas pairs follow Kolbox's new grounds (plan-2026-12-13-kolbox-light-is-figma-light): light paper `#FFFFFF` with ink `#000000`, dark paper `#212121`. Documents saved with the old pairs keep their colours.

## 0.7.0: 2026-12-13

- **The Workbox** (plan-2026-12-13-component-families 5.3): `<Folio workbox>` puts the to-do and planning place in the rail as Workbox at `/workbox`. `dashboard` still mounts it (an alias on the ledger) and `/dashboard` redirects to `/workbox`.
- The writer's sections use `ControlSection` (needs kol-component 0.439.0).

## 0.6.0: 2026-12-13

- **Look:** New document, Done, Apply, Export and the document's open button: the one action of its surface asks for the colour with `tone="accent"`, as `tone="primary"` is the grey fill again (kol-theme 0.277.0, plan-2026-12-13-tones-mean-one-thing W2.1).

## 0.5.0: 2026-12-09

- **Features** (plan-2026-12-09-folio-tickets-and-leftovers W1): a place in the library's rail and a route under `base` each.
- **`dashboard`**: the host's board as a Dashboard place, Folio's frame around it (kol-website's FolioDashboardSlot).
- **Resume**: when the host's library has a `resume` shelf, its documents (bio, timeline, letters, projects) become kol-resume's Source, Library and treatments under `/resume`, Source and Library rows under it (FolioResumeFeature). New dependencies: kol-resume, yaml; peer kol-styleguide >=0.35.0.
- **Print**: kol-print's PrintStudio as Folio's own Print place; every document has a Print action; `print` takes the studio's details. Peer kol-print >=0.2.0.
- **Brand-book reader**: a document with `type: brand` or the `type/brand-book` tag draws ramp tables as swatches, embeds as an asset grid and the type tables as specimens (FolioBrandBookMode); `docs/03-embeds.md` ships with the package.
## 0.3.2: 2026-12-09

- Fix, found by kol-fxr: Size and Style set nothing on a selected word, from the tool row or the Format menu (Chrome drops the marked span `insertHTML` put in). The browser wraps the selection itself now and the spans it made take the style: one undo step, the selection kept, a selection across paragraphs wrapped per paragraph. Checked in Chromium on a bare page.

## 0.3.1: 2026-12-09

- The writer's preview draws the `docs` text style, as the reader does (plan-2026-12-08-ds-owns-the-ui 3.5); it drew the retired `folio` style.

## 0.3.0: 2026-12-09

- plan-2026-12-09-writer-phone-tools W1: `Rich`'s Format menu lists the tool row's **Size**, **Style** and **Text colour**, so a narrow tool row's More menu reaches them (kol-fxr's phone walk found all three lost at 390). Size and Style are rows that open a list, a new row shape `{ label, items }` beside `[label, run, keys, checked]`, `'-'` and `{ heading }`; `menuItems` and `CommandPalette` read it. A host with its own converter of these rows must read it too. Text colour opens the tool row's picker, hung from the tool row when its button has wrapped out of sight.
- W2: new exports `ToolRow`, `menuItems`, `barMenus`, `CommandPalette`, from a new `ToolRow.jsx` that reads no library (EditorChrome.jsx re-exports them), for a host that takes only the writer.

## 0.2.3: 2026-12-09

- Fix, found by kol-fxr: `Rich` no longer imports Media.jsx or shelf.js, which read the host's library as they load (`Cannot destructure property 'BOOKS' of 'library(...)'`), so a host that takes only `Rich` loads. `urlOf` and `ImagePicker` are handed in (FolioWrite hands in folio's); without an `ImagePicker` the image button opens nothing, and `urlOf` defaults to a file's own `url`. Checked: the index now loads only Folio, Rich, client and settings; the rest stays behind the routes' lazy import.

## 0.2.2: 2026-12-09

- Fix, found by kol-fxr: importing the package died with no client set (`Cannot read properties of null (reading 'read')`). Media.jsx and FolioDocument.jsx read the client when the module loaded; they read it at first use now, and no client reads as no images, no buckets and no timeline. A host that takes only `Rich` needs no client.

## 0.2.1: 2026-12-09

- Fix: `bg-ui-line`, a utility KOL does not define, is `bg-(--kol-ui-line)` (Rich, FolioWrite, Browser), so their rules draw outside an app that defined it.

## 0.2.0: 2026-12-09

- `Rich` is exported, merged with kol-fxr's writer (plan-2026-12-08-ds-owns-the-ui 3.2), with `withFonts`, `withoutFonts`, `lorem`, `LOREM_SENTENCE`, `LOREM_PARAGRAPH`, `LOREM_WRAP`, `CANVASES`, `groundOf`, `paperTheme`. New optional props: `urlOf`, `ImagePicker`, `hideRuler`, `keptView`, `onKeepView`, `scrollerRef`. A document's paper and ink read variables that exist now (`--color-ground` and `--color-text` were never defined, so the paper never showed).

## 0.1.0: 2026-12-09

- New package: Folio's library, reader and writer, lifted out of `apps/folio` as they were (plan-2026-12-09-kol-folio-package). `Folio` takes `client`, `library` and `base`; the library modules (which texts make a book, on which shelf) stay with the host; `kol-folio.css` carries its rules.

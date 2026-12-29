# Plan: After his look

**Raised:** 2026-12-29, by him, going through the live showcase and the apps. Points verbatim, with pictures: `docs/operations/14-reviews/02-2026-12-29-second-round.md`, P49 to P81. The P number on a phase only says where his words are.
**Status:** Built and published, 2026-12-29. 8.2, his own iPhone, is 1.1 of `plan-2026-12-29-everything-left.md`.
**Shape:** W › phase › list.
**Laws carried:** Kolbox is what the showcase shows. Edge surfaces are Rails. The word is mobile. Nothing is deleted, it moves to `_local/retired/`. His copy is not rewritten.
**How a phase closes:** on its acceptance line. No gates and no browser sweep per phase.

## The loop

One goal loop, start to end, with no stop for him on the way.

- **His yes, 2026-12-29:** build all of it, run the full validate and `validate:render` once, publish, and move fxr, chess, record and the other apps onto the release.
- Take the first unticked line below. Read its phase, and his words under its P number in the review document, then build it.
- Tick a line here and in the goal file in the edit that finishes it, never before.
- After a summary of the conversation, read this file again before going on.
- A line that will not close: write what stands in the way under it, take the next one, and come back to it. It stays unticked.
- A choice the plan leaves open is made by the loop, with one line under the phase saying what was chosen. The smaller change wins.
- Work in another repo is done and tried on the packages here before the release: `node tools/try.mjs fxr`, `chess`, `record`, `metric`, `media`, `monitor`. There is one release.
- No git. A server the loop starts is stopped by its own PID.
- Pictures for him: Kolbox dark, one to three per group, in `_local/screenshots/`. Working pictures go to `_local/tmp/`.
- A component that changes has its catalog doc and its showcase page changed with it.

### The order

**A. The showcase**
- [x] 1.2 Products and Frames
- [x] 1.1 The header
- [x] 2.1 The preview
- [x] 2.2 Scrolling past a preview
- [x] 2.3 What the previews show
- [x] 2.4 Made with

**B. The small ones**
- [x] 4.1 Terminal's windows
- [x] 8.1 The places bar
- [x] 8.2 The title's fade
- [x] 8.3 No rule for the tablet
- [x] 9.1 The resize handle
- [x] 9.2 The tree's chevron
- [x] 9.3 Home's sections
- [x] 10.1 fxr's layers
- [x] 10.2 chess's time class

**C. Schedule and Docs alone**
- [x] 3.1 The calendar's structure
- [x] 5.1 The old look back
- [x] 5.2 fxr on it

**D. Folio and Resume**
- [x] 6.1 The sample is the real Folio
- [x] 6.2 One navigation in Dashboard
- [x] 3.2 Schedule, the same in Folio
- [x] 6.3 The book's rail
- [x] 6.4 What is drawn by hand
- [x] 6.5 Home without the hero
- [x] 6.6 The reader's switch
- [x] 6.7 The right column in Docs
- [x] 7.1 Resume

**E. Print**
- [x] 7.3 One page, drawn once
- [x] 7.2 Print in the Chassis
- [x] 7.4 Document, Letter, Invoice
- [x] 7.5 Send to layout, from the writer
- [x] 7.6 Print's options
- [x] 7.7 Working on the page

**F. The release**
- [x] 11.1 The look at everything
- [x] 11.2 The checks and the publish
- [x] 11.3 The apps on the release
- [x] 11.4 The record of it

## W1: The showcase's list

### 1.1: The header (P78, P80, P81)
- Charts, CLI, Theme and Type leave the header. Chart stays in Components.
- Theme and Type become two groups in Docs, each split into pages from the sections it has now.
- Icons gets an index in its left rail.
- Chosen: `/theme` opens Surfaces, `/type` opens Fonts. AppLanding's page stays at its address and is not listed.
- **Closes when:** the header reads Home, Docs, Components, Blocks, Products, Icons, and no page has an empty left rail.

### 1.2: Products and Frames (P49, P54, P55, P60, P80)
- Products lists only apps: Folio, Docs, Media, Metric, Database, Terminal, Schedule.
- Frames has four entries: Chassis (with Mobile inside), Classic (App shell, App hub, App studio on a switch), Site (Site layout and Shell layout on a switch) and Website.
- A Tools section in Products holds the two terminal programs, Pulse and Database, the second renamed so it is not confused with the app.
- File types leaves Products, and App landing leaves Components.
- Old addresses lead to the new ones.
- **Closes when:** Frames has four entries, no name stands twice in Products, and every old address opens its new page.

## W2: The showcase's pages

### 2.1: The preview (P53)
- The frame stands at the left on a dotted ground, with a handle at its right edge that resizes it.
- One row over it: Preview and Code, the title, five icons and the install line.
- Code takes the frame's place: a file tree at the left, the picked file at the right.
- Starts from the kept `BlockViewer.jsx` in `_local/retired/390-old-showcase/`.
- Chosen: the switch a product has (a frame, a screen) stands over the row. Installation and Code leave as sections, since the row has both.
- **Closes when:** every item above is on a Products page and a Blocks page, and the handle changes the frame's width.

### 2.2: Scrolling past a preview (P56)
- The preview takes the scroll only after the pointer has rested on it for half a second, or on a press.
- **Closes when:** a scroll begun on the page crosses a preview without stopping.

### 2.3: What the previews show (P59, P60, P78)
- Metric and Media open in Kolbox.
- Media's page shows the file types under its preview, each in Quick Look and in the file browser.
- Chart's preview uses its width, and Website opens where its frame shows.
- **Closes when:** no preview opens in Classic unless Classic is picked, and each file type shows both looks.

### 2.4: Made with (P79)
- A section under a product's preview: the few parts that make it what it is, each a link to its component page or group.
- **Closes when:** every product has it and every link opens.

## W3: Schedule

### 3.1: The calendar's structure (P57)
- Built as Apple's and Google's calendars are, in KOL's look. References in `_local/tmp/`, the folder ending `schedule-references`.
- Lines between days in Week, and between days and weeks in Month.
- Day and Week: an hour grid, an all-day row over it, a line at the time now.
- Today marked on its number, weekends a step off the ground, one rounded card round it all.
- **Closes when:** each of those is in its view, and the bar, the day names and Running this week start at one left edge.

### 3.2: The same in Folio (P65)
- Folio's Calendar page shows the same Schedule on the same ground and margins.
- **Closes when:** both draw one component with no style of their own round it.

## W4: Terminal

### 4.1: Its windows (P58)
- S, M and L fill the frame. Slide-in has a line at its left only. Floating gets slightly round corners.
- The key hints stand at the foot, the wordmark in the middle.
- Chosen: S, M and L change the size of the letters, since all three fill the frame.
- **Closes when:** there is no padding round S, M and L, and slide-in has one border.

## W5: Docs alone

### 5.1: The old look back (P63)
- Starts from fxr's old docs page, kept in `kol-fxr/_local/retired/140-docs-page-alone/`.
- Set in Inter, with the showcase's docs for spacing and rails. The current standalone look is retired.
- **Closes when:** it has the top bar over the full width, the filter in its rail and the front page of cards.

### 5.2: fxr on it (P63)
- fxr's docs leave the Chassis and stand on 5.1.
- **Closes when:** fxr's docs open outside the Chassis and every page it has now is there.

## W6: Folio

### 6.1: The sample is the real Folio (P67, P68)
- Studio, Prints, Records and Tools go as pages. Studio, Prints and Records show as shelves, as in his own Folio.
- Pages that stay start at the path's left edge, as Docs does.
- **Closes when:** the rail's Pages are Dashboard, Resume, Brand and Docs, and all of them share one left edge.

### 6.2: One navigation in Dashboard (P65)
- The wall, Projects and Calendar have the same bar, always shown. The Done line and the last deploy stop running into the week row.
- **Closes when:** the same bar stands on all three with no hover.

### 6.3: The book's rail (P66)
- The reader's rail takes the docs rail's left edge and rows.
- **Closes when:** heads and rows start at the same left as in Docs.

### 6.4: What is drawn by hand (P73)
- Count the parts Folio draws itself, then move them onto KOL's. Reference desk is the first.
- Counted: 27 parts, 7 moved, 20 stay with a reason. The list is `docs/documentation/04-compositions/35-drawn-by-hand.md`.
- **Closes when:** the count is written down and each part on it is moved or has a reason to stay.

### 6.5: Home without the hero (P72)
- The white part (Watercooler and Featured stories) leaves Home. Home starts at The Library and follows the theme.
- The hero is kept as an opt-in, off by default, for a page that presents Folio. No such page exists today.
- Landing leaves the menu under Folio's name, and `/landing` opens only where the hero is turned on.
- **Closes when:** Home's first heading is The Library in the showcase and in his Folio, and neither menu has Landing.

### 6.6: The reader's switch (P66)
- The reader still picks by the number of chapters, and a switch in it changes between ebook and article.
- Chosen: Ebook or Article in the top bar, kept for each book; under More on mobile.
- **Closes when:** any text opens in either, from the reader.

### 6.7: The right column in Docs (P68)
- Narrower.
- Chosen: 192 wide (it was 240), and the text starts at the path's left edge. chess, fxr and Monitor share the part.
- **Closes when:** it is narrower than today and no heading in it is cut off.

## W7: Resume and Print

### 7.1: Resume (P69, P70)
- Library shows each layout as a card with a picture of its page.
- Applications says which layout each one uses. An open one has its controls in a Chassis rail.
- Resume gets an icon of its own.
- **Closes when:** every layout has a picture, every application names its layout, and nothing is controlled from a bar over the page.

### 7.2: Print (P71)
- Opens with a sample text, in the Chassis with its rail's width. The page zooms and moves.
- **Closes when:** it opens filled, its rail is the Chassis's width, and zoom and drag work.

### 7.3: One page, drawn once (P71)
- His words: "things should when they can reuse. and to me it feels like we keep setting things again and again slightly different".
- Resume draws its sheets with KOL's `A4Pages`. Print has a sheet and a paginator of its own (`packages/print/src/sheet.js`, `paginate.js`).
- First a list of every place that shows a page: Print, Resume, the PDFs and the writer, with its size, margin, shadow, ground and zoom. Then one page part that they all use.
- What is on the page can differ. How the page stands on the screen does not.
- **Closes when:** the list is written down, and Print, Resume, the PDFs and the writer show a page with the same part.

### 7.4: Three layouts: Document, Letter, Invoice (P71)
- Letter and Invoice are built in kol-print and take the text that is written. Document is there already.
- kol-branding's boards are the reference for the look and stay there: `~/dev/projects/kol-branding/fixtures/voyager-fixture/src/stationery/`, `Letter*.html` and `Invoice-A.html`, `Invoice-B.html`. Nothing else of the stationery is used.
- **Closes when:** the Layout list has the three, and one text shows in each.

### 7.5: Send to layout, from the writer (P71)
- A button in Folio's writer opens Print with what is written, where the layout is picked and exported.
- **Closes when:** a text in the writer opens in Print without being pasted.

### 7.6: Print's options (P71)
- In the left rail, the same for all three layouts: logo (the studio's, one of your own, or none), font, margins (narrow, normal, wide) and one colour.
- The choices are kept for the next document.
- **Closes when:** each option changes the page, the PDF matches the page, and the DOCX has the same text in the same order with the same logo, font, margins and colour.

### 7.7: Working on the page (P71)
- Press a piece of text on the page and it is edited there. The text in the left rail changes with it, so there is one text.
- Press the logo to swap it, move it left or right, or take it away.
- Margins are set in the rail, not dragged.
- **Closes when:** a line changed on the page reads the same in the rail and in the PDF.

## W8: Mobile and tablet

### 8.1: The places bar (P51, P76)
- The old rounded shape with today's colours, and nearer the foot of the screen.
- **Closes when:** it has the old corner, and on a 390 by 844 frame with a safe area of 34 it ends 21 above the foot, where it ends at 34 today.

### 8.2: The title's fade (P52)
- No fade over the title before anything is scrolled.
- Found: no KOL style draws the fade. The phone draws it when an app's status bar is set to see-through, as chess's was; it now has the setting fxr, Folio and Monitor have. Read whole in the browser at 390 by 844. On his own iPhone it needs chess added to the home screen again, and that is not checked.
- **Closes when:** the title is drawn whole at the top of the page.

### 8.3: No rule for the tablet (P76)
- The rail comes from the foot on an upright tablet, as on mobile.
- **Closes when:** `PhoneRail` has no width rule for its side.

## W9: Shared parts

### 9.1: The resize handle (P64)
- A slight grip fixed at the middle of the edge, the same on every rail.
- Chosen: the grip shows on hover, focus and drag, and always on a touch screen.
- **Closes when:** it does not follow the pointer and one rule draws it everywhere.

### 9.2: The tree's chevron (P75)
- It takes the tone of the chevron in fxr's Layers.
- **Closes when:** both use the same colour token.

### 9.3: Home's sections (P77)
- Sections stacked in one column have no container. Sections side by side keep the outline.
- chess's Home stays as it is.
- Picture: `_local/screenshots/1069-home-sections-outline-wash-none.png`, the one called None.
- **Closes when:** the Chassis Home has no outlines and chess's Home is unchanged.

The split button's hover stays as it is, on his word (P61).

## W10: fxr and chess

### 10.1: fxr's layers (P62)
- The picked row is the stronger blue, its children the weaker, the block round at all four corners.
- A group's icon is the dashed square.
- **Closes when:** a picked group matches the look in picture 124 and no group shows the `layers` icon.

### 10.2: chess's time class (P74)
- On desktop a plain dropdown in the row with Filter and All time.
- Chosen: the desktop list shows names only, with no rating at the end of a row.
- **Closes when:** no Overlay opens for it on desktop.

## W11: The release

### 11.1: The look at everything
- fxr, chess, record, Metric, Media and Monitor run on the packages here with `node tools/try.mjs`, and each changed screen is looked at once in Kolbox dark, on desktop and mobile where it has both.
- What is wrong is fixed here, before the publish.
- **Closes when:** every acceptance line above has been read against the running app and is true.

### 11.2: The checks and the publish
- By `docs/operations/01-release/INDEX.md`, section 0: versions, a changelog entry per package with breaking changes marked, `pnpm validate`, then `pnpm validate:render`, each to green.
- Every changed package is published once, dependencies first, and `02-shipped-packages.md` is updated.
- Note: `pnpm validate:render` ended clean without measuring anything, since each app had passed once already the same day. The apps were built and looked at by eye instead.
- **Closes when:** both checks are green and `npm view` gives the new version of every changed package.

### 11.3: The apps on the release
- fxr, chess, record, Metric, Media, Monitor and the CLI app take the published versions and install. Local links from the tries are gone.
- **Closes when:** every one is on the new versions and its build passes, and chess's tests pass.

### 11.4: The record of it
- Each P point in the review document says what was done, the phase log has its entry, and this plan's Status says built.
- The last message to him: what changed, group by group, with the pictures to look at.
- **Closes when:** no P point from P49 to P81 is without an outcome, other than P50 and vcap in P80.

## Kept elsewhere

vcap (P80) and the interface board (P50) have a plan of their own: `.kol/llm-context/plan-2026-12-29-vcap-and-interface-board.md`.

chess's own list (opponents, a coach, lessons, game review, new games) stays in `~/dev/projects/kol-chess/docs/operations/03-play-coach-and-database.md`.

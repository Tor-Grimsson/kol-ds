# Plan — Chess as one app, Docs as a product, and one search

**Raised:** 2026-12-27, the user, over one conversation, with eleven pictures (Images 96 to 106). Points verbatim:
- P1: "ok lets remove b and make a root?"
- P2: "insight and bot have 2 slots in rail but they both are kind of writtten documentation."
- P3: "I also notice that docs has header that goes over right rail … I just wonder if we shouldnt stay more true to chassis and not allow broken right rail? more like the f..e right rail in fxr? I mean is it even the same padding?"
- P4: "can we use another icon for games? didnt we make a few new ones?"
- P5: "where on showcase can I view the iconset?"
- P6: "is it tagged as chess? such that I dont have to have this fucking pointless conversation again? are chess icons tagged as such? if not add it to the plan and use the checker icon instead of whatever is in 'Games'"
- P7: "I dont think we should take it as it is in the old showcase, it would be better to have a specific query, maybe even a modal window that you set the groups you wanna search and keyword?"
- P16: "why do the codeblocks not fade below the fold like showcase? is it not the same component?"
- P8: "you'll aim for something we already ship? not reinvent a fucking thing that has been solved before? you'd look at f.e. chassis?"
- P9: "what about the database filter could it not use a similar setup?"
- P10: "what about these 2 search inputs in 'Games' could they not just have the same or similar as the siderail?"
- P11: "can we stop this from following the pointer, its annoying, and this doesnt look like the reference ive sent 10 times. which hasa light container and a chip pointer"
- P12: "should database how-tos not live with the other docs? insight and bot? seems like its primed for markdown parsing? where you can use wikilinks and all that jazz?"
- P13: a general page on the scraping and the dataset, noted for the chess repo (his words in 8.3).
- P14: "does documentation on chassis or docs [are both listed in products?] talk about the embed wikilings etc. ?"
- P15: "when i say products im talking about things that we ship that have a consolidated look with parts. like docs, database, terminal, chassis, etc? things that we use and need to have a shared truth on how its used."

**Status:** BUILT, 2026-12-27: W1 to W10 and 11.1, 11.2 are built and read true (named gates 15 of 15 clean; `validate:render chess showcase folio` clean, 240 page views; the three phone tools 0). The release (11.3) went out with the publishes of 2026-12-28 and 2026-12-29. Kept out of the build: `DatabaseLesson` was retired (8.2); a row for it left `figma/sync-verdicts.json`.
**Shape:** W › phase › list.
**Laws carried:** the Chassis (`docs/documentation/04-compositions/29-chassis.md`): a region is KOL's part, and a rail runs the window's height. It is RAIL. Nothing is deleted: what leaves goes to `_local/retired/NNN-<what>/`. User-facing text is moved, never reworded, except the one new word this plan names. Checks run as `00-overview/09-what-checks-see.md` § Running them says: named gates after the last edit, the full set once.
**Order:** W1, then W2 and W3 (the Docs routes stand on the root); W4.2 before W5 (the icon page's search reads the tags); W5 before W6 (one shared part, fixed once); W7 after W1; W8 after W2 and W6 (W6 and W8 both change kol-database); W9 after W3 and W8 (it writes down what they built); W10 beside W5; W11 last.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## Running it as a goal

The goal's boxes, in the order they can close. A box is ticked when its acceptance lines are read and true, never before. One that cannot close does not stop the rest: the next box is taken and it is come back to.

| Box | W | Built by | Runs beside |
|---|---|---|---|
| T1 | W1, the root | one build agent, in `apps/chess`, `scripts`, `tools` | T2, T3 |
| T2 | W4.2, the chess tag | one build agent, in `packages/icons` | T1, T3 |
| T3 | W3, the reader's right rail | one build agent, in `packages/shell` | T1, T2 |
| T4 | W2, W4.1 and W7: the Docs slot, the Games icon, Games' search and the hover board | one build agent, one after the other (they share `Frame.jsx` and `Games.jsx`) | T5 |
| T5 | W5, the icon page, then W10, the code block's fade | one build agent, in `apps/showcase` and `packages/component` (and the shared search part, if it needs a fix) | T4 |
| T6 | W6, the database's Filter; starts when T5 is ticked | one build agent, in `packages/search` and `packages/database` | T4 |
| T7 | W8, Docs in markdown; starts when T4 and T6 are ticked | one build agent, in `packages/framework`, `packages/database`, `apps/chess` and the showcase's Database page | none |
| T8 | W9, the Docs product | the docs agent | none |
| T9 | W11.1 and W11.2, the docs and the one closing check | the session | none |

- No two boxes that run together touch one file. T3's agent reads its lines on `/bot`, the page as it stands when it runs; the session reads them again on `/docs/bot` at T9.
- Every agent's brief names the gates its files touch and never the full set. `pnpm validate:render` runs once, at T9, for `chess` and `showcase` and any app T3 touched; unchanged apps are skipped by the check itself.
- Servers: an agent starts its own on a free port and stops it by its PID. The phone gates read their address from an argument (1.2), so nothing waits on his server.
- What was decided so the loop does not stop to ask: where a shared part does not fit, the part is fixed (5.1, 8.1); the hover board stands over the Date and gear columns, as the reference does (7.2); the how-tos are three pages, not 22 (8.1); an unused part is retired only if the estate does not use it (8.2).
- What can truly stop it: a denied permission, or npm. Nothing else is a blocker.
- The goal is done at T9. Publishing (11.3) is not a box: it is his word.

## Measured before planning

`/a/bot` at 1440 by 900, dark, 2026-12-27 (`_local/trash/545-chess-docs-plan/measure.js`):

| What | Measure |
|---|---|
| Switcher | x 0 to 49, y 0 to 900 |
| Left rail | x 49 to 289, y 0 to 900; its header 64 high |
| Top bar | x 289 to 1440, y 0 to 49; padding 32 left and right |
| Right rail (On this page) | x 1200 to 1440, **y 49 to 900**; text 16 in from each edge |
| Play the bot | in the top bar, its right edge 32 from the window |

So the top bar runs 240 over the right rail, the rail starts 49 down, and the two use different insets (32 against 16). An editor's right rail in KOL (`EditorRightRail`, from kol-fxr's `ui/RightRail.jsx`) starts at y 0 with a head row 48 high, 16 in, the actions at its right.

The cause is in kol-shell, not chess: `DocsArticle` puts `BrowserTopBar` over the whole `ReaderPage`, and the rail is inside `ReaderPage`.

## W1 — One app at the root (P1)

### 1.1 — The old shell leaves

- `apps/chess/src/b/` and its routes in `main.jsx` go to `_local/retired/377-chess-old-shell/`, with a row in the retired index.
- Every file only the old shell reached goes with it. Known so far: `play/NewGameDialog.jsx`. The rest is found by walking imports from `main.jsx` after the routes are cut; `play/BotPage.jsx`, `play/PlayPage.jsx`, `stats/StatsPage.jsx`, `insights/InsightsPage.jsx` and `engine/ReviewPanel.jsx` are used by the new screens and stay.
- `@uiw/react-codemirror` leaves `apps/chess/package.json`; nothing imports it.

**Acceptance:** `apps/chess/src/b` does not exist; a walk of imports from `main.jsx` reaches every file under `apps/chess/src` (0 unreached, tests aside); `/b` and `/b/play` answer with the app's Home, not an error.

### 1.2 — The screens stand at the root

- `Frame base=""`: Home at `/`, then `/games`, `/analysis`, `/play`, `/database`, `/stats`, `/settings`. `/a` and `/a/<anything>` redirect to the same path without `/a`, keeping the query and state.
- `tools/phone-check.js` and `tools/phone-compare.js` take the app's address as an argument (today 5219 is written into them), so a check runs against whichever server is up.
- Everything that names `/a`: `scripts/validate-render.mjs` ROUTES, `tools/phone-check.js`, `tools/phone-compare.js`, `tools/phone-inline.mjs`, `scripts/validate-app-pages.mjs`, the docs under `09-apps/02-chess/` and `10-products/05-chess/` (8 files name it).
- The app's own description in `apps/chess/package.json` says what it is now.

**Acceptance:** `grep -rn "'/a\b\|/a/" apps/chess/src scripts tools` returns only the redirect; each of the seven paths above returns its screen at 1440 and at 390 with 0 page errors; `/a/play` lands on `/play`.

## W2 — One Docs slot (P2)

### 2.1 — The switcher holds Docs, not two pages

- `SCREENS` loses The bot and Insights as slots and gains one: Docs, icon `book-open`, the word and the icon `DocsArticle` already uses for its rail's root. It is lit on both pages.
- The pages move under it: `/docs/bot` and `/docs/insights`; `/docs` opens The bot, the first in the rail. `/bot` and `/insights` redirect. Their text, titles and the left rail's list do not change.
- Home's rail, the search list and the phone's menu list Docs once, with the two pages inside it where that list has depth and as two results in search.
- The chess page in `09-apps` for The bot and for Insights each say they are pages of Docs; the app-pages gate's list of switcher places follows.

**Acceptance:** the switcher at 1440 has 7 slots where it had 8 (Home, Games, Board, Play, Database, Statistics, Docs); Docs has `aria-current="page"` on `/docs/bot` and on `/docs/insights`; `/bot` lands on `/docs/bot`.

## W3 — The right rail is whole (P3)

### 3.1 — The top bar ends where the rail begins

- In kol-shell: `ReaderPage` takes a `top` drawn over the text column only, and a header for its right rail. `DocsArticle` hands it the `BrowserTopBar` and the rail's head, so the rail is a sibling of the top bar, not under it.
- The rail's head is the one an editor's right rail has (`EditorRightRail`'s editor head: 48 high, 16 in, the title at the left, the actions at the right). Its title is "On this page", which leaves the list; the page's action (Play the bot) moves from the top bar to the head's right.
- With no right rail (a page with no chapters, or under 1024 wide where the rail is hidden) the action stays in the top bar, as now.
- `ReaderPage`'s other user is Folio's reader (`packages/folio/src/FolioDocument.jsx`): it is measured for the same break and gets the same fix if it has it; no second fix is written. The new showcase does not use `ReaderPage`.

**Acceptance, at 1440 on the bot's page:** the right rail's top is y 0 and its height 900; the top bar's right edge is 1200, the rail's left edge; Play the bot's right edge is 16 from the window, and the rail's first text is 16 from the rail's left edge (one inset, 16, for everything in the rail); the head row is 48 high. **At 1000 wide:** no right rail, and Play the bot is in the top bar.

## W4 — The Games icon and the chess tag (P4, P6)

### 4.1 — Games is the checkerboard

- His ruling, 2026-12-27: "use the checker icon instead of whatever is in 'Games'". Games draws `board-solid` (the checkerboard; an alias of `dither-checker`, one drawing) in place of `list-bullet`, on the switcher, Home's rail, search and the phone.
- The phone's Moves tab on Board and Play draws the same icon today. One icon for two things in one app is not allowed to stand: Moves takes `list-bullet`, which Games gives up.

**Acceptance:** no `list-bullet` is left on a Games entry and no `board-solid` on a Moves entry in `apps/chess/src` or `packages/chess/src`; the switcher's Games tile draws `board-solid`.

### 4.2 — Every chess icon is found by the word chess

- His point, 2026-12-27: "is it tagged as chess? such that I dont have to have this fucking pointless conversation again?"
- As read in `packages/icons/src/tags.json`: the six pieces carry `chess`, and so does `dither-checker`; `board-solid` is not among the checkerboard's tags, and the six solids drawn for chess on 2026-12-26 (`bolt-solid`, `clock-solid`, `hourglass-solid`, `compass-solid`, `info-solid`, `plus-circle-solid`) do not carry `chess`.
- `board-solid` joins the checkerboard's tags. Every icon drawn for chess, and every icon a chess screen uses for a chess meaning (a time control, the engine, explore), carries `chess`.
- The rule goes in the icon docs (`02-icons`): an icon drawn for an app carries that app's name as a tag, the day it is drawn.

**Acceptance:** searching `chess` in the icon set returns the six pieces, the checkerboard and the six solids (13 at least); `tags.json`'s line for `dither-checker` holds `board-solid`; `pnpm validate icon-tags` is clean.

## W5 — The icon set has a page in the new showcase (P5, P7, P8)

Nowhere in the new one: `apps/showcase` has only the `IconLoader` page. The gallery is in the old showcase (`pnpm showcase:all`, `/icons`, `showcase/src/pages/IconsGallery.jsx`).

### 5.1 — Icons, a section of the new showcase, on the search KOL ships

- His points, 2026-12-27, with two pictures of the Chassis Home search (Images 100 and 101): "I dont think we should take it as it is in the old showcase, it would be better to have a specific query … you set the groups you wanna search and keyword", and "you'll aim for something we already ship? not reinvent a fucking thing that has been solved before? you'd look at f.e. chassis?"
- Nothing new is invented. The search is the Chassis one (`29-chassis.md`, the Search row): the field with its panel (`CatalogSearch` in kol-shell; `useSearch` and `SearchPopover` in kol-component), on kol-search (`createSearch`, `parseQuery`, `readAddress` and `writeAddress`).
- The panel's filter rows are the icon set's own, in the shape of his picture (Type:, By:, In:, Kind:, Date:): `Group:` (the set's groups, several at once), `Cut:` (stroke or solid) and `Tag:`. Under them, Recent: the icons last copied.
- Where the field stands: the showcase is a docs site (`ShellLayout bar="site"`), with no Home rail and no top bar of the Chassis kind, and its ⌘K finds pages. So the icon page has its own field at its head, with the panel under it (`useSearch`'s field and `SearchPopover`), and the results below it in the page's own scroll (`CatalogSearch flow`, the icons as its `listing`). ⌘K stays the search for pages and lists Icons as one.
- The keyword matches names, tags and alias names (`board-solid` finds the checkerboard). The results are the grid in the page, live as he types, and the address holds the query through `writeAddress`, so a search can be linked.
- A press on an icon opens a window (`ModalShell`): the icon large, its name, group, cut, tags and aliases, and buttons that copy the name, the import line and the SVG (`copyText`).
- If the showcase's page frame cannot hold `CatalogSearch` as it is, the gap is a KOL fix in that part, not a second search written in the showcase. The old gallery is the reference for what is listed only.

**Acceptance:** `/icons` in `apps/showcase` reads, in its results line, the number of names in kol-icons' `KOL_ICON_META` (all four sets; the listing draws 60 at a time, so the line is read, not the tiles), and scrolling to the foot draws them all; the page holds one search field; `Group: objects` with the keyword `chess` leaves only icons in that group whose name, tag or alias holds `chess`, and the address reads that query back after a reload; `board-solid` returns the checkerboard; the page imports no search code of its own (`grep` finds no filter function in `apps/showcase/src` for it, only kol-search and the KOL parts); a press opens the window and Copy name puts the name on the clipboard.

## W6 — The database's Filter is the same search (P9)

### 6.1 — The Filter field opens the panel, with the result's columns as its rows

- His point, 2026-12-27, with a picture of the field (Image 102): "what about the database filter could it not use a similar setup?"
- Today (`packages/database/src/DatabaseCanvas.jsx`, `core/grid.js`): a plain `Input` 200 wide, key `/`, whose words keep the rows that hold them in any cell. It cannot say which column.
- The field becomes the one the icon page and the Chassis Home use: the same field with its panel (kol-component's `SearchPopover`, which takes its rows as props, and kol-search's `parseQuery`). `useSearch` is not used here: it wants a model built over every item, and the rows are filtered in `core/grid.js`. The panel's rows are the result's own columns; a press on one writes `column:` into the field. They are (`eco:`, `opponent_rating:`, and the rest), each with its type as the quiet text at the right, and Recent holds the last filters of that tab.
- `parseQuery` (`packages/search/src/query.js`), read on 2026-12-27, cannot read this yet: its prefix takes letters and hyphens only, so `opponent_rating:` is read as a plain word, and it has no comparison. kol-search learns both, once, for every user: a prefix may hold an underscore or a digit after its first letter, and a value may be `>1800`, `>=1800`, `<1800`, `<=1800` or `1800..2000`, handed back as a comparison beside the filters. `packages/search/src/selftest.mjs` gains a case for each form, and the cases it has stay green.
- `core/grid.js` keeps the plain words as they work now and learns the column form: the result's column names are handed to `parseQuery` as its `fields`, a text column keeps the rows that hold the value, a number or date column takes the comparisons. The core stays free of React; kol-database gains kol-search as a dependency.
- `/` still focuses it, Escape still clears it, and the tab still remembers its filter.
- 5.1 is built first: whatever the showcase needed fixed in the shared part is in before this phase uses it.

**Acceptance:** with the sample games open, `eco:Kings-Gambit` leaves only rows whose `eco` cell holds `Kings-Gambit` (the column holds an opening's address, not a code; the row count is above 0 and equals a SQL `ILIKE` count of the same); `opponent_rating:>1800` leaves only rows above 1800 (above 0 rows, equal to the SQL count); plain `sicilian` returns the same rows as before this plan (count unchanged); the panel lists as many rows as the result has columns; `packages/database/src` holds no query parser of its own; `node src/core/core.check.mjs` passes with new cases for the column form.

## W7 — Games: one search, and a board that stays put (P10, P11)

### 7.1 — The two fields leave; the rail's search is the search

- His point, 2026-12-27, with pictures of the two fields and of the rail's search open (Images 103 and 104): "what about these 2 search inputs in 'Games' could they not just have the same or similar as the siderail? … just putting a question mark to how many search inputs one page should hold in view?"
- The answer is one. The rail's search already has `Opening:` and `By:` among its rows (his picture); "Opening name" and "Opponent name" on Games repeat them. Both fields leave Games; the result bar takes the row's width.
- `Opening:` picks one opening by its whole name; part of a name is typed as a plain word, which the search already looks for in every opening and opponent. So the two filters behind the fields (`NAME_FILTERS` in `lib/search.js`) leave with them.
- A filter chosen in the search shows where the list row's menus already show a choice (All openings, All players), so what is narrowing the list is read in one place and cleared there.
- The phone's Games already has one search field and stays as it is.

**Acceptance:** `/games` at 1440 holds one search field in view (the rail's) and 0 inside the page; typing `petrov` and `dutch` in the search each leaves every game the Opening name field left before (the ids are listed before it goes; 0 are missing; a plain word also looks at names, so more may be found); choosing one opening in the search changes the row count and the openings menu reads that choice; clearing it there restores the full count.

### 7.2 — The hover board is a card with a point, fixed to its row

- His point, 2026-12-27, with a picture (Image 105): "can we stop this from following the pointer, its annoying, and this doesnt look like the reference ive sent 10 times. which hasa light container and a chip pointer … is there a reason you have ignored it? I would find a better place to have it appear?"
- Why it was missed, so it is not missed again: the reference was filed wrongly. `10-products/05-chess/_assets/references/chesscom-hover-board.png` is a screenshot of our own app, and its line in `02-references.md` reads "beside the pointer". The real reference is in `chesscom-player-games.png`, measured here: a light container 134 wide around a board 123 (about 5 of padding), a point about 10 wide on its left edge at the row's centre, standing at the row's end and not moving with the pointer.
- `ChessHoverBoard` (kol-chess) stops taking `pointer`. It takes the row (`anchor`, an element or its box) and stands still while that row is pointed at: one place for the whole list, so moving down the rows moves it only up and down.
- Its shape is KOL's tooltip with its point (`.kol-tooltip` and `data-side`, kol-theme). As read on 2026-12-27 the tooltip's own ground is dark (`--kol-ui-tooltip`, `#1e1e1e`) and its point is off in every style (`--kol-tooltip-point: none`), so as it stands it would miss his reference on both counts. The card sets the tooltip's own tokens on itself: `--kol-tooltip-bg` to `--kol-color-ab-white`, `--kol-tooltip-point` to `block`, the paddings to 6. White in light and in dark, with the tooltip's shadow; every other tooltip is untouched.
- Where it stands: at the row's end, over the Date and gear columns, its right edge on the row's right edge, its point on its left edge at the row's centre, pointing at the game it shows. That is the reference's place. The row has no empty middle: `GameRow` puts words at both ends of both lines, and the first moves may run to the centre. The two columns are 96 and 48, 144 together, and the card is 140 (the board 128, 6 each side), so it never touches the Game column's words at any width. It shows only while the Game cell is pointed at, so the gear is never under it when the pointer reaches the gear.
- It keeps 8 clear of the window's top and foot; when that moves the card, the point stays level with the row. (24 was planned; built, the point could not reach the lowest full row, 8 off its centre, so the clearance is 8. The tooltip's side points now read `--kol-tip-point`, as its top and bottom points did.)
- The reference files are put right: the wrong picture leaves (to `_local/retired/`), a crop of the real one takes its name, and the line reads what the reference shows.

**Acceptance:** moving the pointer 300 along one row changes the card's x and y by 0; moving to the next row changes y by one row's height and x by 0; the card's left edge is at or right of the Game column's right edge, and its right edge on the row's right edge, at 1440 and at 1100; with the pointer on a row's gear no card is drawn; the card's computed ground is `rgb(255, 255, 255)` in light and in dark, and its point is drawn in the same white (`data-side` set, the `::before` box 7 by 14, its display not `none`); an ordinary tooltip's ground and point are as before; the board is inset 6 on every side. Motion: one recording of the pointer crossing five rows, watched.

## W8 — Docs is markdown, and the database how-tos live there (P12)

### 8.1 — Every page of Docs is a markdown file

- His points, 2026-12-27: "should database how-tos not live with the other docs? insight and bot? seems like its primed for markdown parsing? where you can use wikilinks and all that jazz?", and to the suggestion that all of Docs become one kind of page: "ok add it to the plan".
- Today: The bot is 283 lines of JSX (`play/BotPage.jsx`), Insights 69 (`insights/InsightsPage.jsx`), and the how-tos are objects in `apps/chess/src/database/lessons.js` (three groups: Lessons, Find games, Openings; each entry a title, a body and a query), shown in the Database screen's left rail and drawn there by `DatabaseLesson`.
- The bot and Insights each become a `.md` file under `apps/chess/src/docs/`, drawn by KOL's `MarkdownBody` inside `DocsArticle`. The how-tos are 22 entries of a title, a few sentences and a query (the file's other 4 are the ready queries, with no text; they stay under Saved queries); 22 pages of that size would bury the rail. They become three pages, one for each group as it is named today (Lessons, Find games, Openings), each how-to a chapter with its text, its query and Run it, so the right rail lists them. All words are copied as they stand; nothing is reworded.
- Wikilinks and picture embeds, as read in `packages/framework/src/MarkdownBody.jsx` on 2026-12-27: the part draws a plain markdown picture (`![alt](src)`) as a `Figure` and hands plain links to `renderLink`. It reads neither `[[page|label]]` nor `![[picture.png]]`; nothing in KOL does. His point: "I meant markdown wikilinks or whatever its called when you use images ? did you account for images?" It was not accounted for; this line is the account.
- So `MarkdownBody` (kol-framework) learns both forms, once, for every app: `[[page|label]]` and `[[page#heading|label]]` become links, and `![[picture.png]]` and `![[picture.png|caption]]` become the same `Figure` a plain picture draws. The host gives one `resolve` (a name in, a route or a file's address out); a name that resolves to nothing draws as marked text and fails the check below.
- The pictures stand beside the pages, in `apps/chess/src/docs/_assets/`, and are found by name, as in the vault. The bot's and Insights' present pictures and diagrams, if any are drawn as images, move there.
- What is live stays live: Insights' findings, autopsy, suggestions and engine sample, the bot's scoreboard, badges and repertoire, and a lesson's query with its Run it button. Today's hook (`featureOf`) draws only an icon, a label and an address, so it cannot hold them. `MarkdownBody` gains `blocks`, a map the host hands in (`{ scoreboard: Scoreboard }`): a fenced block named `block scoreboard` draws that part in its place, and the lines inside the fence are handed to it. A name the map lacks draws as marked text and fails the check below. `featureOf` stays as it is.
- A finding's title is made from the games, so it is not written in the markdown. `DocsArticle` reads chapters from the `h2[id]` on the page; a live block that has chapters draws them that way, and both rails list them as now.
- The bot's code samples are read from the training files at build (`?raw` and `excerpt`), and the page says so. They stay so, as a live block that names its file and its function (`block code`, `train/model.py`, the name); no code is copied into the markdown.
- Run opens the query in the Database screen, in a new tab there (built, the button reads Run, the word the Database screen already has, not Run it). `runInDatabase(sql)` reaches only `DatabaseWindow`, which chess does not mount, and `DatabaseScreen` has no way in. So `DatabaseScreen` gains `run` (`{ sql, at }`): when `at` changes it calls the viewer's own `openQuery`, once. Chess goes to `/database` with that in the route's state, the way Play and Board already take theirs.
- Home reads the lessons file too (`screens/Home.jsx`, the Next lesson tile, which opens Database). The tile takes its title from the first how-to in Docs and opens the Lessons page at that chapter.
- Docs' left rail (2.1) lists: The bot, Insights, and Database with its three pages under it. The list is read from the folder (a page's place is its file's place), so a page added later needs no code.

**Acceptance:** `apps/chess/src/docs/` holds five `.md` files (The bot, Insights, and the three how-to pages, whose chapters number 22 together); `play/BotPage.jsx`, `insights/InsightsPage.jsx` and `database/lessons.js` hold no prose (they are retired, or hold only the live blocks); the word count of each page as drawn equals its count before the move, and so do its chapters in the right rail; every `block` name resolves; no line of `train/*.py` stands in a `.md` file; every `[[…]]` and `![[…]]` in those files resolves (a script counts 0 unresolved), and a page with one `![[picture.png]]` draws one `Figure` whose image has loaded (`naturalWidth` above 0); kol-framework has no check of its own today, so the reading of `[[…]]`, `![[…]]` and `block` is a plain function with a node check beside it (`packages/framework/src/markdown.check.mjs`), with a case for each form; the count of unresolved names is not a one-off script: the `app-pages` gate reads every app's `src/docs/*.md` and fails on one; pressing Run it on `/docs/database/…` lands on `/database` with that query in one new tab and its rows drawn, and a reload or a step back opens no second tab; Home's Next lesson tile lands on that how-to's chapter.

### 8.2 — The Database rail holds the database

- With the how-tos gone, the Database screen's left rail holds three sections: Schemas, Saved queries (the ready queries and his own), History. The three host groups (Lessons, Find games, Openings) leave it.
- How a person gets from Database to its how-tos is what the Chassis already gives: Docs in the switcher, and the search, which lists the how-tos by title. No row is added to the rail for it (a Docs row at the rail's foot was in this plan's first draft; it is no Chassis rule and is struck, his word: "is that a chassis rule? doubt it, sounds like you are making things up?").
- `DatabaseLesson` in kol-database: if no host in the estate uses it after this, it is retired with a BREAKING line, and its example and line on the showcase's Database page go with it (a demo is not a user).

**Acceptance:** the Database screen's left rail at 1440 has exactly the sections Schemas, Saved queries and History; `groups` is not passed to `DatabaseScreen` in `apps/chess`.

### 8.3 — A general page on the scraping and the dataset — PARKED: it is the chess repo's to write

- His note, 2026-12-27: "we should also include a general field? I guess chess repo has documentation about the scraping and the dataset, maybe we'd say something about that? anyway that would be set in chess repo probably? just making a note of it."
- Nothing is written here: the scraping and the dataset are documented in kol-chess (`~/dev/projects/kol-chess/docs/`), and this repo's chess runs on fixtures. When chess moves there, a General group in Docs takes those pages as markdown files; 8.1's folder rule is what makes that a file drop.

## W9 — Docs is a product, and a product is the shared truth on how a thing is used (P15)

### 9.1 — Docs gets its folder in Products

- His ruling, 2026-12-27: "this is the consolidation i was talking about, when i say products im talking about things that we ship that have a consolidated look with parts. like docs, database, terminal, chassis, etc? things that we use and need to have a shared truth on how its used."
- `10-products/INDEX.md` takes that as its definition, in his words: a product is a thing we ship that has one look and its own parts, and its folder is the one truth on how it is used. Today it reads "a thing with its own look that ships on its own", which says nothing about use.
- Docs becomes `10-products/08-docs/`, in the shape the other seven have (`INDEX`, `01-overview`, `02-references`, `03-look`, `_assets/`): what Docs is (an app's written pages), its parts (`DocsArticle`, `ReaderPage`, `DocsRail`, `DocsToc`, `MarkdownBody`, `Figure`, `BrowserTopBar`), its look (the measures of W3, the whole right rail, the one inset of 16) and its references (Folio's document, his pictures 96 to 98).
- How it is used is in the overview, lookup first: the folder of `.md` files with `_assets`, the forms the part reads (kept whole in `04-compositions/20-markdown-page.md`, linked from here), live blocks, where the slot stands in the switcher, and a build step list for an app adding Docs.
- Chess's Docs (W2, W3, W8) is its first user and is named there; Folio's reader is listed with what it uses of it.

**Acceptance:** `10-products/08-docs/` holds the same five entries each other product folder holds; `10-products/INDEX.md` lists eight products and its definition holds his sentence; the `homes`, `vault-links`, `frontmatter` and `headings` gates are clean.

The seven product folders that exist are brought to the same definition in their own plan, `plan-2026-12-27-product-folders.md`, after this one.

## W10 — A folded code block fades (P16)

### 10.1 — The fade is the part's, not the showcase's

- His point, 2026-12-27, with a picture of the bot's page (Image 106): "why do the codeblocks not fade below the fold like showcase? is it not the same component?" To the fix proposed: "yes".
- It is the same part. `CodeBlock` (kol-component) folds at 12 lines by cutting the text and drawing Show more in a footer, with no fade. The fade he sees in the showcase is written by hand in `apps/showcase/src/ComponentPage.jsx` (a mask over a `CodeBlock` with `fold={false}`, its own height, its own button and its own slide).
- `CodeBlock`'s fold becomes that look: the folded code fades out toward its foot, the button stands over the fade, and opening slides the height (no slide under reduced motion). The mask is the showcase's, moved into the part as it is. The words Show more and Show less do not change.
- So the showcase can use it and drop its own: `fold` also takes a number of lines, and `foldLabel` names the button (the showcase's reads View Code, and keeps reading that). The showcase's example then holds no mask, no height state and no button of its own for the code.
- Every folded `CodeBlock` in the estate gets the fade with no change of its own: the bot's page, the markdown part's fences, Folio.

**Acceptance:** on the bot's page a folded block's last drawn line has a computed mask (`mask-image` not `none`) and its Show more button's box overlaps the code's box; pressed, the block's height grows over more than one frame and the mask is gone at the foot; `apps/showcase/src/ComponentPage.jsx` holds no `mask-image`; a showcase example folded and open measures the same heights as before this phase (within 1); `pnpm validate props syntax` is clean.

## W11 — Docs and the one check

### 11.1 — The docs say what the app is

- Where the markdown forms are written down. As read on 2026-12-27, no KOL doc describes wikilinks or embeds as something the markdown part does; the vault only uses them. There is no Docs product in `10-products` yet (W9 adds it); the forms themselves live in `04-compositions/20-markdown-page.md`, and `04-compositions/27-docs-set.md` keeps one line and a link to the product.
- `20-markdown-page.md` gains a table of the forms the part reads: a link, `[[page|label]]`, `[[page#heading|label]]`, a picture, `![[picture.png]]` and its caption, a live `block` and the `blocks` map, a `feature` block, and what `resolve` is handed. `27-docs-set.md` says an app's written pages are markdown files in one folder with `_assets` beside them.
- The Chassis doc (`29-chassis.md`) gains Docs in its map and its apps table: an app with written pages has one Docs slot in the switcher, the pages in `DocsArticle`, the right rail whole (W3). It names `20-markdown-page.md` for the forms and does not repeat them.
- The new showcase's page in `09-apps/07-showcase/` gains the Icons section, and names the search it uses as KOL's.
- The icon docs (`02-icons`): the tag rule of 4.2, and where the set is viewed.
- kol-search's changelog and README (underscores in a prefix, the comparisons); kol-framework's (`resolve`, `blocks`).
- kol-database's changelog and README (the Filter, `run`), and the Database page in `10-products/01-database/`; the Chassis doc's Search row names the three users of the one search.
- kol-component's changelog and the `CodeBlock` page of the showcase (the fold's fade, `fold` as a number, `foldLabel`).
- kol-icons' changelog (the tags), kol-shell's (the reader's `top` and rail head; anything 5.1 fixed in `CatalogSearch`).
- `04-compositions/08-chess-system.md` § Hover board and `10-products/05-chess/02-references.md` (the corrected reference); `09-apps/02-chess/02-games.md`.
- `09-apps/02-chess/` (INDEX and the pages), `10-products/05-chess/01-overview.md`, the Chassis doc's apps table (chess: one Docs slot; the reader's right rail whole), `04-phone.md` where it names a path.
- kol-shell's README for `ReaderPage` and `DocsArticle`; the retired index.
- `AGENT-CONTEXT`'s line that chess has `/a` and `/b`, if it has one.

**Acceptance:** `grep -rn "/a/\|/b/\|src/b" docs/documentation` returns 0 outside history and phase logs.

### 11.2 — Closing

- Named gates after the last edit: `syntax`, `imports`, `relative-imports`, `app-pages`, `metadata`, `comments`, `no-middots`, `headings`, `vault-links`, `icon-tags`, `homes`, `roster`, `props`.
- One look: `/`, `/docs/bot` and `/docs/insights` at 1440 and 390, and the showcase's `/icons` at 1440, light and dark, against his six pictures: Images 96 and 97 for the rail, 98 for an editor's right rail, 99 for the Games slot, 100 and 101 for the search, 102 for the database's Filter (one look at `/database` with the panel open), 103 to 105 for Games (the row with no fields, the card on a row), 106 for a folded code block on the bot's page.
- Then `pnpm validate:render chess showcase` (and `folio` if 3.1 touched it) and the three phone gates. The full `pnpm validate` waits for the release.

### 11.3 — The release — on his word, outside the goal

- kol-shell, kol-icons, kol-search, kol-database, kol-framework and kol-chess carry package changes (the reader, the tags, the query's grammar, the Filter and `run`, wikilinks, embeds and live blocks in `MarkdownBody`, the hover board; `pointer` leaving `ChessHoverBoard` is BREAKING), and kol-component (the code block's fold, and the shared search part if it was fixed); chess and the showcase are apps and publish nothing. They go out in one wave on his word, with the full `pnpm validate` once.

**Acceptance:** each version on npm equals the one in its changelog.

## TALK

None. PARKED: 8.3, with its reason on the heading.

## After this plan

The product folders: `plan-2026-12-27-product-folders.md`.

Chess is one app. Moving it to the kol-chess repo is the next plan, on his word; the two tickets taken out on 2026-12-27 are in `_local/retired/376-chess-repo-tickets/`.

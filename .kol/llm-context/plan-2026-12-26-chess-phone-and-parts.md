# Plan — chess on a phone, and the app's own parts into KOL

**Raised:** 2026-12-26, after the fifth pass. His words are at the foot, S1 to S7.
**Status:** BUILT 2026-12-26. Followed by `plan-2026-12-26-chess-phone-second-pass.md`.
**Shape:** W › phase › list.
**Follows:** `plan-2026-12-26-chess-fifth-pass.md` (built). Its laws carry: one component set, theme is values only, nothing deleted (to `_local/retired/`), gates last and on his yes, nothing published until he has looked.
**How a phase closes:** on its measurable acceptance line, on his server. Phone is 390 by 844, desktop 1440 by 900, dark. One look when the plan closes.
**Pictures of the fault:** `_local/trash/_media/523-chess-panel-references/m-analysis.png`, `m-play.png`.
**His phone references:** `~/Downloads/25desmobile/chess-mobile/IMG_3309.PNG` to `IMG_3316.PNG` (8 pictures, 2026-12-25), read 2026-12-26. First named in `plan-2026-12-25-chess-board-rail.md:437`, never built.
**The Chassis's phone:** `29-chassis.md` row Phone (under 768: a bottom bar in place of the switcher, never two rails side by side) and its parts in kol-shell: `PhoneNav`, `MobileScreen` with `MobileNavBar`, `PhoneRail`, `PhoneCatalog`, `PhoneButton`. Chess uses none of them today.

## Where a doubt is settled (S5)

His rule: when a point is not settled by his pictures, fxr and Folio are read before anything is decided, since both stand on the Chassis and may have solved it. The order is: his picture, then fxr, then Folio, then the Chassis doc. A choice of mine comes only after all four are silent, and is named as mine in the closing look.

| Question | Read first |
|---|---|
| What the phone shows in place of the switcher, and which places it holds | `kol-fxr/src/editor/app/PhoneNav.jsx`, `nav/spaces.js` (`PHONE_SPACES`) |
| A screen the phone does not carry | `kol-fxr/src/editor/app/GatePhone.jsx` (the desk-only card) |
| A phone screen's frame, title bar and safe areas | `kol-fxr/src/editor/mobile/screens/ScreenFile.jsx`, `HomePhone.jsx`, `ScreenSettings.jsx` |
| The work on a phone: the canvas with one rail over it, its rests, its head row | `kol-fxr/src/editor/phone/PhoneRail.jsx`, `PhoneParts.jsx`, `phone.css`, `touch.js` |
| A list or a long choice on a phone | `kol-fxr/src/editor/phone/RailDropdown.jsx`; `PhoneCatalog` |
| A written page and its rails on a phone | `packages/folio/src/Shell.jsx`, `Browser.jsx`, `FolioLibrary.jsx`; `09-apps/01-folio/03-reader.md` § Phone |
| A page of cards on a phone | `packages/folio/src/FolioLibrary.jsx`, `FolioShelf.jsx`; `09-apps/01-folio/01-library.md` § Phone |

## What his phone pictures show

| Picture | Screen | What is where |
|---|---|---|
| 3311 | A game | Title bar (back, name). The moves as one strip that scrolls sideways, the open move lit. Player row: avatar, name, rating, taken pieces, clock at the right. Board edge to edge. Player row. A bar at the foot, icon over word: Options, Chat, Analysis, Back, Forward |
| 3312 | Options | A menu from the foot bar: Next game, Draw, Resign, Explorer, Settings, Flip board |
| 3313 | Analysis | Close and a title. The moves strip. Player rows, no clocks. Board edge to edge. Foot bar of icons |
| 3314 | Explorer | Title bar. Board edge to edge at the top. Under it a list: move, count, one bar in three greys. Foot bar: Reset, Flip board, Back, Forward |
| 3315 | Play | A time field, Start game, then the ways to play as full-width rows. The app's five places in the foot bar |
| 3316 | Choose time | A full window: Bullet, Blitz, Rapid, Daily, each three tiles across, the picked one outlined |
| 3309 | Home | Sections of cards that scroll sideways, a wide Play button, the five places in the foot bar |
| 3310 | More | The rest of the places as a list |

## The causes

1. Chess has no phone layout. Under 768 `Frame.jsx:187` only drops the switcher, so there is no way between screens but the main menu, and Board and Play draw the desktop set squeezed. The Chassis's phone parts were never wired in.
2. `.chess-set` centres its grid in a box of fixed height (`packages/theme/kol-components-chess.css:38`). On a narrow screen the grid is taller than the box and spills above it, where it cannot be scrolled to. That is the cut top bar and board.
3. The cells and the move table are desktop forms. His pictures put the moves in one strip over the board and the rest behind a foot bar.
4. The opponents list caps at six desktop rows (`NewGame.jsx:54`), which cuts a touch row in half.
5. Five pieces every chess screen needs were written in the app and never moved: `screens/BoardSet.jsx`, `lib/clocks.js`, `screens/ResultBar.jsx`, `screens/DocsFrame.jsx`, `screens/RailArticle.jsx`. Each reads app files (`prefs.js`, `Frame.jsx`, `games.js`, `search.js`), which is what kept them there.
6. The hover board in `Games.jsx:117` is a hand-made fixed box with its own pointer maths.
7. 60 places in 15 of the app's 31 files draw a look on a plain element (counted 2026-12-26, list in W4). Nearly all are a line of text given a KOL type class and a grey by hand; 2 are plain buttons; 15 are in `Home.jsx`.
8. The Chassis doc says what goes on the rails, bar and dock, and how the frame goes to a phone. It says nothing about what the middle may hold, on a desk or a phone. So each chess pass guessed: first the board was squeezed into rail rules, then it broke loose with app-made markup.
9. There is no one doc for the Chassis on a phone. What exists is in pieces: one table row in `29-chassis.md` (Phone), the touch policy and `PhoneNav` in `11-shell-system.md` (§ The phone) and `16-app-anatomy.md` (the phone bar), the outside reading in `06-research/04-tools-on-a-phone.md`, a "Phone" paragraph on each app page, and fxr's own `kol-fxr/docs/documentation/17-phone/` (the phone kit; the rest of the app on a phone), which KOL's docs do not point to. So every app meets the phone last and starts from nothing, as chess just did.

## Order of work

W0 first: the reading, then the phone doc. Then W1 (the visible fault), built from that doc; its 1.3 Explore list waits on 2.3's bar. W2 and W3 are independent of each other and come after it, since W2 moves a file W1 touches. W4 counts what is left after them. W5 writes the rule down from what W1 to W4 built. The look is last.

## W0 — read fxr and Folio, then write the phone rule (S5, S6, S7)

### 0.1 — fxr and Folio are read
- Every file in the table above is read whole, with fxr's phone screens opened at 390 wide if its server is up (his, never started by me).
- What each one settles is written into this plan under the phase it bears on: the part used, its props, the sizes, and what fxr or Folio does that his chess pictures do not show.
- Open today, to be settled here and not guessed: whether `PhoneNav` serves as a screen's own action bar or fxr uses another part for that; how Engine opens on the board screen; how Bot and Insights (written pages) and Games, Statistics and Database go to a phone; which chess screens, if any, get fxr's desk-only card.
- **Closes when:** each of those four has an answer in the plan naming the fxr or Folio file and line it came from, or says both are silent.

#### What the reading settled, 2026-12-26

Read: fxr's `docs/documentation/17-phone/01` to `03`, `src/editor/app/PhoneNav.jsx`, `phone/phone.js`, `pages/Labs.jsx:275-298`, `app/GatePhone.jsx`; KOL's `PhoneNav`, `PhoneRail`, `PhoneTopBar`, `MobileScreen`; Folio's reader and library pages.

| Question | Answer | From |
|---|---|---|
| Is `PhoneNav` also a screen's action bar | Yes. An item with `onPress` runs in place of going anywhere (fxr's Main menu row). Five items stand in the bar. So the board's foot bar is `PhoneNav` with pressed items | `kol-fxr/src/editor/app/PhoneNav.jsx:39`, `packages/shell/src/PhoneNav.jsx` |
| Which screens drop the places bar | The ones that own the phone's bottom edge (fxr: the Editor, the output). In chess: Board with a game open, Play in a game, Explore | `PhoneNav.jsx:18` (`NO_BAR`) |
| How an editing screen is laid out | The stage is the screen. `PhoneTopBar` names what is open, steps either way and holds More. One `PhoneRail` holds the rest, with its tabs, at three rests; the bar shows only while the rail is at min | `pages/Labs.jsx:275-298`, `phone/phone.js` |
| How Engine opens | In the board screen's one `PhoneRail`, half rest, the rail's tabs being Engine and Review. His pictures settle the rest of that screen (strip, player rows, foot bar), so the rail holds only what they do not show | as above |
| The title bar | `PhoneTopBar`: the game's name, More holding Options' rows. Its step arrows are not used, since his picture steps from the foot bar | `packages/shell/src/PhoneTopBar.jsx` |
| Screens with no phone layout | fxr has three answers: a phone screen of its own, the desk screen at touch size where it fits 390 (Write), or a desk-only card naming the screen and the ways on (`GatePhone`). Games, Statistics, Bot and Insights fit 390 today, so they draw with the bar. Database is measured in 1.1 and gets the card if it does not fit | `17-phone/02`, `app/GatePhone.jsx` |
| A written page and a page of cards | Folio: the left rail stands over the page in place of the switcher. Bot and Insights already do this (the menu button at the top left) | `09-apps/01-folio/03-reader.md`, `01-library.md` |
| Touch sizes | Controls 44 high under 768 or on a coarse pointer; a file row 64; the bar 62 high, 21 off the foot, 91 clear | `17-phone/03` |

### 0.2 — the Chassis on a phone, as one doc in its product folder
- A new doc in the Chassis's product folder, `docs/documentation/10-products/02-chassis/04-phone.md`, beside its `01-overview.md`, `02-references.md` and `03-look.md` and in their shape, written from 0.1's reading and before any phone screen is built, so chess is built from it and not beside it.
- Lookup first. One table, a row per region of the Chassis: what it becomes under 768, what goes on it, what never does, the KOL part, fxr's file, Folio's file. Rows: the places (foot bar, More), a screen's frame and title bar, the work with its one rail over it and the rail's rests, a screen's own actions, a long choice (full window), a list or cards, a written page, menus, a screen the phone does not carry (the desk-only card), touch sizes and safe areas.
- Then, short: the order to build an app's phone screens in, the wrong builds (two rails side by side, the desktop layout squeezed, a nav made in the app), and a "Building one" list as `29-chassis.md` has.
- Pictures go in that folder's `_assets/` (fxr's phone screens, Folio's narrow pages), and `02-references.md` there embeds them; chess's are added when the plan closes.
- The folder's `INDEX.md` and `10-products/INDEX.md` list it.
- It gathers and does not repeat: the pieces named in cause 9 each keep their detail and link to it; `29-chassis.md`'s Phone row, the `11-shell-system.md` and `16-app-anatomy.md` phone sections, `08-breakpoints` and every app page's Phone paragraph point to it, and it points back. fxr's `17-phone` docs are linked as the source.
- The vault index gets its row ("an app on a phone" names this doc), and `ARCHITECTURE.md` one line: a new app screen is planned at phone width in the same plan as its desk width.
- **Closes when:** the doc exists with the table filled for every row (a cell that neither fxr nor Folio answers says so); the links run both ways from the 5 places above; the folder's index, the products index and the vault index each have its row.

## W1 — chess on a phone, from his pictures and the Chassis's parts (S2, S4)

Under 768 only. Nothing at 768 and over changes.

### 1.0 — the references into the docs
- The 8 pictures are copied to `docs/documentation/10-products/05-chess/_assets/references/` as `phone-home.png`, `phone-more.png`, `phone-game.png`, `phone-options.png`, `phone-analysis.png`, `phone-explorer.png`, `phone-play.png`, `phone-choose-time.png`, and `02-references.md` embeds them.
- **Closes when:** 8 files there, 8 embeds.

### 1.1 — the app's places in a foot bar
- Read from: `phone-home.png`, `phone-more.png`; `PhoneNav`.
- `Frame.jsx` under 768 draws `PhoneNav`: Home, Games, Board, Play, and More holding Database, Statistics, Insights, The bot, Settings.
- **Closes when,** at 390 by 844: 1 `PhoneNav` on Home, Games, Statistics, Bot and Insights with 5 places; a press on each goes there; More lists the other 5; 0 switcher.

### 1.2 — the board screen
- Read from: `phone-game.png`, `phone-analysis.png`.
- `MobileScreen` with `MobileNavBar` (back, the game's name). Under it, top to bottom: the moves strip, the top player row, the board edge to edge, the bottom player row, the foot bar.
- The moves strip is a new part in kol-chess (`ChessMoveStrip`): one line, numbers and moves, scrolls sideways, the open move lit and kept in view. It replaces the move table and the cells under 768.
- The player row is `ChessPlayerBar` as it is; the board's side is the screen's width, less when the height is short so the foot bar stays on screen.
- The foot bar stands in the place of the places bar on this screen, as his picture has it: Options, Engine, Explore, Back, Forward, icon over word (`PhoneNav` with pressed items).
- **Closes when,** at 390 by 844 on Board with a game open: board's left edge 0 and width 390; all 8 ranks, both player rows, the strip and the foot bar inside the screen; the page does not scroll; Back and Forward step the board and the lit move in the strip follows; 0 cells, 0 move table.

### 1.3 — Options, Engine, Explore
- Read from: `phone-options.png`, `phone-explorer.png`; `PhoneRail`.
- Options opens a menu: Flip board, Board settings (piece set, board theme), Copy PGN, Open game, Find a game, Setup position, Review.
- Explore is its own screen, as his picture: title bar with back, the board edge to edge at the top, under it the list (move, count, one three-grey bar, the win, draw and loss bar of 2.3), and a foot bar of Reset, Flip board, Back, Forward.
- Engine has no picture of his. It opens as fxr opens a tool's settings on its phone file screen, read in 0.1 (`PhoneRail` at half height unless fxr does otherwise).
- **Closes when:** each Options row does what its desktop button does; Explore shows the board 390 wide at the top with the list under it and its four foot actions work; the Engine rail opens at half, drags to full and to shut, and with it shut the board is whole.

### 1.4 — Play
- Read from: `phone-play.png`, `phone-choose-time.png`.
- Before a game: one screen with the opponent list (whole rows, no half row), You play, the time field and Start game full width. The time field opens Choose time as a full window: the four groups, three tiles across, the picked one lit.
- In a game: the board screen of 1.2 with Resign and Takeback in the foot bar in place of Engine and Explore.
- **Closes when,** at 390 by 844: Start game is inside the screen without scrolling past the time tiles (they are in the window); Choose time shows 4 groups of tiles three across and a press picks and closes; in a game the board is 390 wide with both clocks on screen.

### 1.5 — the set no longer spills
- `kol-components-chess.css`: the narrow rule starts the grid at the top and gives the panel the height left, scrolling inside itself. This is what a narrow canvas at desk widths gets (a split window), not the phone screens above.
- **Closes when:** in a 600 wide canvas at 1440 the top bar's top edge is ≥ 0 and nothing of the board is above the box; at full width board 147,72,756 and panel 934,24,408×852 as before.

## W2 — the chess parts into kol-chess (S1)

### 2.1 — the board set
- `BoardSet` moves to `packages/chess/src/apparatus/` beside `ChessBoardSet`. It takes the gear's menu groups as a prop (`settings`), so it reads no app prefs. Board and Play pass the piece sets and board themes.
- **Closes when:** 0 `BoardSet.jsx` in `apps/chess/src`; Board and Play import it from `@kolkrabbi/kol-chess`; the 1440 measurements of 1.1 hold; the gear menu still lists both groups and changes the board.

### 2.2 — the clock maths
- `lib/clocks.js` (`baseMs`, `clockTimes`, `clocksAt`) moves beside `ChessClock`, exported from kol-chess.
- **Closes when:** 0 `clocks.js` in `apps/chess/src`; both clocks on Board show the same times as before for the same game and move.

### 2.3 — the win, draw and loss bar
- `ResultBar` moves to kol-chess. It takes the three counts and its labels as props, so it reads no app file. kol-chess takes kol-dashboards as a dependency for `ProportionBar`.
- **Closes when:** 0 `ResultBar.jsx` in `apps/chess/src`; Games, a player's page and Statistics draw the same three colours and the same percentages as before.

### 2.4 — the hover board
- The pointer-following preview becomes one part in kol-chess (`ChessHoverBoard`: a position, a size, the pointer, the box it must stay inside). Games uses it.
- **Closes when:** 0 `data-hover-board` markup in `apps/chess/src`; in Games the board is still 128 and 12 right of the pointer at three positions.

## W3 — the written page into kol-shell (S1)

### 3.1 — the frame and its rail
- `DocsFrame` and `RailArticle` move to `packages/shell/src/` beside `DocsRail`, as one part: it takes the pages (`[{ at, label, icon, href }]`), the open page, the breadcrumb and the page's action as props, and reads the chapters itself. No app file is read.
- Bot and Insights pass their two pages.
- **Closes when:** 0 `DocsFrame.jsx` and 0 `RailArticle.jsx` in `apps/chess/src`; Bot and Insights each show 9 chapters in the rail and 9 at the right; the other page's branch goes to it; no page error.

## W4 — nothing hand-made left in the chess app (S3)

### 4.1 — the count, taken 2026-12-26
- 60 hits in 15 of 31 files (the old `/b` routes not counted). A hit is a plain element that carries a colour, type, border, radius or shadow class, a plain `button`, `input`, `select` or `table`, or a `style` with a look in it.

| File | Hits | What they are | Becomes |
|---|---|---|---|
| `screens/Home.jsx` | 15 | a hand-made card (`section` with border, radius, ground), titles and rows of text | the KOL card and its rows |
| `screens/Analysis.jsx` | 8 | the engine row with its own bottom line, value and label text | a row part with the line; `LabeledControl` text |
| `screens/Explore.jsx` | 7 | help lines and list text | the list rows of 1.3; a KOL help line |
| `screens/Play.jsx` | 7 | help lines, a small caps label | KOL help line and section label |
| `screens/Stats.jsx` | 5 | the page's ground, its `h1`, an error line | the page part that carries ground and title |
| `screens/Games.jsx` | 3 | a plain `button` round each row, a status line, the hover board | a pressable row; help line; 2.4 |
| `screens/DocsFrame.jsx` | 3 | the byline, "On this page" | goes with W3 |
| `play/NewGameDialog.jsx` | 3 | a plain `button` as a radio tile, two help lines | `Button` as in `NewGame.jsx`; help line |
| `engine/ReviewPanel.jsx` | 2 | two status lines | help line |
| `play/NewGame.jsx` | 2 | a note, a group label | help line; section label |
| `insights/InsightsPage.jsx`, `insights/OpeningAutopsy.jsx`, `play/PlayPage.jsx`, `screens/GameRow.jsx`, `stats/StatsPage.jsx` | 1 each | one line of grey text or one top line | help line; `Divider` |

- `index.css` draws one look: `[data-stats-wall] { --kol-ui-card: … }`. It moves to the theme.
- The same count is run over the phone screens W1 adds.
- **Closes when:** this table is in the plan (it is).

### 4.2 — each hit goes onto KOL
- Each hit becomes the KOL part or token named beside it. Where no part does the job, the part is made in the package it belongs to (chess things in kol-chess, the rest in kol-component), never in the app.
- `apps/chess/src/index.css` keeps layout only.
- **Closes when:** the count of 4.1, run again, is 0; the old `/b` routes are not counted.

## W5 — the rule, written into the Chassis's product folder (S3, S7)

### 5.1 — what the middle may hold
- A new doc in the same product folder, `docs/documentation/10-products/02-chassis/05-the-middle.md`, with chess as its worked case and pictures of Board, Games and the written page in that folder's `_assets/`. `29-chassis.md`'s Canvas row points to it.
- It says, as a lookup table first: the Chassis owns the frame (rails, bar, dock, their sizes and rows); the middle is the app's, and may hold parts bigger than any rail (the board set, a card grid, a written page); a big part is a KOL part in its own package, built from KOL tokens and smaller KOL parts; a rail's limits (380 wide, rail rows) hold on rails only; an app file lays parts out and draws nothing itself.
- The phone side of this is 0.2's doc, linked from here; chess's phone screens are added to it as a worked case.
- The test of 4.1 is written there as the check any app can run.
- `ARCHITECTURE.md` gets one line pointing to it. The chess product docs link to it, and it links back.
- **Closes when:** the doc is in the folder with its table, the three pictures and the check; the folder's index lists it; the links run both ways.

## Every phase

- The old app file goes to `_local/retired/NNN-<what>/` with its INDEX row.
- The part's catalog doc, showcase page and CHANGELOG Unreleased line are in the same change.

## When the plan closes

One look, dark: every screen at 390 by 844, each phone screen beside the picture of his it was read from; Board, Play, Games, Statistics, Bot and Insights at 1440 by 900. Differences listed against S1 to S4 before he is shown anything.

## Not in this plan

- `play/NewGame.jsx` and `screens/GameFields.jsx` stay in the app: they are this app's own forms.
- Light mode, any gate, a build, a publish.

## His words, verbatim

- S1 "is anything in chess inline? or is it all on ds components FULLY?"
- S2 "what about mobile is it good or no? what are you suggestign to do about it?"
- Then, to the proposal: "fine /p plan it"
- S3 "its a really good oppertunity or use case on how chassis works with website elements, where we want the stucture, but we also want to allow for bigger components. but we still want to remain true to ds. so has your plan taken that into consideration? and does the plan make sure that things are not inline, they are as they can reference the DS?"
- S4 "I have sent you phone refereences, you fucking dumbass. and fxr and by proxy chassis has mobile screens? are you oblivious to that facts?" and "The count of hand-made markup is unknown until I read the files,... you mean to tell me you havent read the files your editing?"
- S5 "sure, and when in doubt reference fxr and folio since both are on chassis. so they might have solved things that are uncertain?"
- S6 "do we not have any mobile documentation for chassis? if we dont we definitely should, its always something we think about way after the fact and it feels like we keep reinveinting the wheel"
- S7 "but now you remember what we did earlier.. new folder for products.. remember?" then "so you will update plan to include this"

## Closed 2026-12-26

Every phase built and measured on his server, dark, no page errors at 390 by 844 and 1440 by 900. Pictures: `_local/screenshots/954` to `961` (each phone screen beside his picture), `962` to `966` and `975`, `976` (phone screens with no picture of his), `967` to `974` (the desk screens).

| Phase | Result |
|---|---|
| W0 | fxr and Folio read; `10-products/02-chassis/04-phone.md` written |
| W1 | Places bar, Board, Options, Engine, Explore, Play, Choose time on a phone; board 390 wide, 0 cells, page does not scroll; desk Board and Play unchanged (board 147,72,756; panel 934,24,408 by 852) |
| W2 | `ChessDeskSet`, clocks, `ChessResultBar`, `ChessHoverBoard` in kol-chess; app files in `_local/retired/369` and `370` |
| W3 | `DocsArticle` in kol-shell; app files in `_local/retired/368` |
| W4 | Count 59 before, 0 after; new `Text`, `CardSection`, `ChessPanelRow`, `ChessExploreRow`, `PageDocked` |
| W5 | `10-products/02-chassis/05-the-middle.md` written, linked both ways |

Differences from his pictures, all mine:

1. Explore's bar is score against the rest, two parts. The book holds a score per move and no win, draw and loss counts, so three greys would be invented.
2. The top bar is the Chassis `PhoneTopBar`: More lists the places, no back arrow. Explore, Choose time and New game close with Done at the right.
3. Engine and Review open in a `PhoneRail`; Review, Paste game and Setup position sit in Options.
4. Play's foot bar has Flip board as its fourth item. The phone form shows the game's settings before the opponent list.
5. Database on a phone is the desk screen stacked. It fits 390 and works; it has no phone layout of its own and KOL has no desk-only card part.

Not run: any gate, build or `pnpm validate`; `pnpm extract:icons`; the generated family pages; light mode beyond Home, Board and Statistics. `pnpm install --offline` was run once to link kol-dashboards into kol-chess. Nothing is published.

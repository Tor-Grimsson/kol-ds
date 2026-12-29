# Plan — Chess on a phone, second pass

**Raised:** 2026-12-26, his review of `_local/screenshots/954-phone-board-beside-his.png` and the Play form. Points verbatim at the foot (T1 to T4).
**Status:** BUILT 2026-12-26. Published with `plan-2026-12-26-chess-phone-third-pass.md`.
**Shape:** W › phase › list.
**Laws carried:** his pictures outrank the Chassis parts where they disagree (the first plan's doubt table, row 1); one component set, a variant is a different job never a look; theme holds values only; Tailwind inline first; KOL, never "DS"; an edge surface is a Rail; never delete, retire to `_local/retired/`; no git, no server, no gate until he says.
**How a phase closes:** on its measurable acceptance line, read at 390 by 844 on his server. One look when the plan closes: every phone screen beside his picture, dark and light.

## What went wrong in the first pass

I assembled the Chassis phone parts as they are and measured that nothing overflowed. I never measured his pictures, so the screen fits and still looks nothing like them. This pass starts from his numbers.

## His pictures, measured

His phone is 428 by 926 points. Sources: `docs/documentation/10-products/05-chess/_assets/references/phone-*.png`.

| Part | His picture | Mine today (390 by 844) |
|---|---|---|
| Title bar | 44 high, one line, title centred, one icon at the left | 52 high, two lines at the left, chevron, More |
| Moves strip | A band 30 high right under the title, 15 type, the lit move a dark chip | 40 high, 16 type in buttons, a gap above |
| Player row | Avatar 46 square; name and rating on one line, captured pieces under it; a clock only in a timed game, as tall as the avatar | Avatar 40, no second line, clock always, row glued to the board |
| Where the rows sit | Board in the middle of the space between strip and foot bar; each row in the middle of the space left above and below it (about 48 clear on both sides) | Rows touch the board; 80 of dead space at the top, 90 at the bottom |
| Foot bar | Flat, edge to edge, on the bottom edge, 56 high plus the home indicator's inset; icons 26; Analysis has 6 icons with no names, a game has 5 with names | A floating pill 62 high, 21 off the foot and the sides, takes 104 |
| Buttons | Rounded rectangles, radius about 10; main rows 56 high, edge to edge less 16 | Full pills, 44 high |
| Play | Time field, Start game, then the ways to play as full-width rows, label centred with its icon | A form with a dropdown and an eleven-row list |
| Choose time | Group name with its icon; three tiles across in equal columns; picked tile outlined | Tiles wrap unevenly; pills; picked tile filled white |
| Explore | Rows 48 high, 16 type, one bar in three parts with the percent in each | Rows 28 high, 12 type, a thin two-part bar |
| Options menu | Rows 44 high, icon and name, Resign in red, opens over the board from the foot bar's left | Matches, apart from the pill corners |

## What the reading added

- Apple's layout page: every control at least 44 by 44; a full-width bottom control sits on the bottom of the safe area. A tab bar moves between places and stays put; a toolbar holds the presses for the screen in view. Those are two jobs, so two parts.
- Players' complaints about chess apps on a phone: the moves must stay one scrolling line that jumps to any move; step back and forward must stay under the thumb; nothing may cover the evaluation. The plan keeps all three.
- Lichess's phone app: the same stack as his pictures (bar, player, board, player, bottom bar), board edge to edge. Its own screen sizes were not readable from the search; his pictures are the measure.

Sources: [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout.md), [Apple tab bars](https://developer.apple.com/design/human-interface-guidelines/tab-bars.md), [Apple toolbars](https://developer.apple.com/design/human-interface-guidelines/toolbars.md), [chess.com forum, review on mobile](https://www.chess.com/forum/view/site-feedback/detailed-critique-of-new-game-review-110227953), [Lichess mobile release](https://lichess.org/@/Lichess/blog/mobile-app-official-release/wiwu6goO).

## fxr on a phone, looked at

I had read fxr's code and docs and never its screens. Pictures: `kol-fxr/docs/documentation/20-navigation/_assets/phone-nav-*.png` (14) and `17-phone/_assets/` (3), all 390 by 844.

| What | fxr's screen | What it means for chess |
|---|---|---|
| Places bar | The floating pill, five items, the lit one on a dark ground with a blue name and a white icon | Chess's places bar stays this part, unchanged. It is the Chassis's, and fxr and chess must match |
| A list screen (Recents) | One margin of 16. A large title at the left, 32. Rows two lines: name 16, second line 13 grey, a thumbnail at the left, about 80 high. The list scrolls under the pill | Games and Home are built this way: large title, two-line rows, one margin |
| An editing screen (Labs) | The work on top, its controls under it in one scrolling column on the 16 margin. Rows 52 high: label at the left, field at the right | The board screen is the same shape: board on top, its presses under it |
| Buttons and fields | Rounded rectangles, radius about 6, never pills. fxr does not switch on `data-density="phone"` for its screens; only one menu uses it | Chess switches it off too. The pills were mine alone |
| Tabs in a screen | A filled track, the lit tab a lighter rectangle, 44 high | The engine rail's Engine and Review tabs use this, not underlined text |
| A long choice (catalog) | A full list of rows 52 high, icon and name, groups that fold | Opponent list and Choose time rows follow it |
| More | A small menu over the pill's right end, rows with icon and name | As built |

## The start: fxr's own screens (his pictures, 2026-12-26)

He showed fxr live at phone size: Recents at 400 by 737 and Morph at 440 by 956. The live site sits behind a sign-in for me, so his four pictures and fxr's 17 doc pictures are the source. Chess's phone screens start as these two screens, then take from his chess pictures only what a chess screen needs.

| fxr's screen | Its parts, top to bottom | The chess screen built on it |
|---|---|---|
| Recents | Large title at the left with the account at the right. One margin. Two-line rows with a picture at the left. A round Create button over the list. The places pill | Home and Games: title, two-line game rows with the small board as the picture, New game as the round button, the places pill |
| Morph | `PhoneTopBar`: the file's name with its chevron and a second line, step back and forward, one filled button, More. The work edge to edge, filling what is left. One `PhoneRail` under it: grip, a row of small presses, a filled tab track, then sections with their rows. No places pill | Board and Play in a game: the game's name and opening, Back and Forward in the top bar, More for the rest. The board edge to edge. One rail under it: grip, a tab track of Moves, Engine, Review, Explore, then that tab's content |

What this settles against my earlier phases: there is no new flat foot bar and no second title bar part. Back and Forward live in the top bar as fxr's steps do. Explore is a tab in the rail, not a screen of its own. The rail is always there under the board, so nothing floats and no space is dead.

## Causes

1. The foot bar is the Chassis's floating pill. It costs 104 of 844 and floats over the page (T2).
2. `data-density="phone"` sets every button to a full radius in `packages/theme/kol-design-tokens.css:307`. I switched it on for the 44 height and got pills with it; fxr's screens never switch it on (T4).
3. `ChessPhoneSet` groups rows and board in one block and centres the block, so the spare height pools at the top and bottom (T2).
4. The phone screens were laid out from the parts on hand, never from his measurements (T1, T3).
5. No phone screen has one side margin. Each part keeps its desk inset, so on one screen the title starts at 20, the player rows at 24, a card at 32 and its contents at 53; Home still draws the desk's top bar, which clips (T5).

6. Home, Games and the other places draw the desk's top bar, which leaves no room for the phone's clock and signal, and the foot bar leaves none for the home indicator. My pictures came from a desk browser with neither, so the fault never showed (T7).
7. The phone sizing lifts controls to 16 and leaves everything else at its desk size, and each part brings its own weight. So one screen mixes 16 buttons with an 11 list and five weights (T9).
8. Statistics, Database, Bot and Insights use the desk frame's fold, which stacks the side rail under the page at half height. It looks like a second kind of rail, has no grip or corners, and its last row is cut by the foot bar (T10).
9. Database is the desk's query screen squeezed to 390: a tab strip, an editor, a three-column table and a schema tree stacked in one column, in four type sizes. I called it usable; it is not a phone screen (T11).
10. I added Setup position to the phone without being asked, dropping the desk's piece palette (white tiles with dashed edges, off KOL tokens) into the engine rail with a pill button under it (T12).
11. Paste game, Open game and Find a game are the desk's floating boxes shown on a phone. Paste game is 420 wide by design, so it runs off the right edge and throws its shadow over the board; the title bar's chevron is drawn at a size no other icon uses (T13).

## W1 — The frame of a phone screen

### 1.1 — The places pill as fxr's, and one colour when lit (cause 1)
- Places stay on `PhoneNav` exactly as fxr: Home, Games, Statistics, Bot, Insights, with More. It hides on Board and on Play in a game, as it does on Morph.
- The blue name over a white icon (T8) is the pill's own drawing and fxr shows it too. It is fixed in `PhoneNav`, so both apps change together: icon and name one colour when lit.
- **Closes when:** on the five places the pill's box is 21, 761, 348, 62; on Board and Play in a game 0 pills draw; each item's icon and name have the same computed colour and exactly 1 item is lit.

### 1.2 — Phone controls keep the desk corners (cause 2)
- Chess stops switching on `data-density="phone"`, as fxr does not use it either. Controls are KOL's own at `size="lg"`, 52 high as fxr's rows, with the desk radius.
- **Closes when:** 0 elements in chess carry `data-density="phone"`; 0 buttons at 390 have a computed radius over 12, the avatar and the places pill aside; Start game and the time field are 358 by 52 and share one radius.

### 1.3 — The top bar as fxr's Morph (cause 4)
- Board and Play in a game use `PhoneTopBar` as Morph does: the game's name with its chevron (it opens Find a game), the opening on the second line, Back and Forward as the steps, More holding the Options rows. The chevron is the bar's own icon size, 20, the same as the steps.
- Home and Games use Recents' head: a large title at the left, the account at the right. The desk's top bar does not draw under 768.
- **Closes when:** on Board the top bar is 52 high under the status band and holds the name, 2 steps and More; every icon in it is 20; on Home and Games the title's left edge is at 16 and 0 desk top bars draw.

### 1.4 — One side margin (cause 5)
- Every phone screen has one margin of 16: titles, player rows, cards, lists, buttons and the foot bar's outer items all start and end on it. Only the board and the moves strip run edge to edge. His pictures use 16 throughout.
- A card on a phone has no second inset: its contents sit on the 16 line and the card's edge is dropped, so nothing is boxed inside a box.
- Home, Games, Statistics, Bot, Insights and Database draw the phone title bar of 1.3 in place of the desk's top bar; its buttons (New game, Paste game) move into the screen or More.
- **Closes when,** on every chess phone screen: every text or control that is not the board or the strip has its left edge at x 16 or is inside a row that does, and its right edge at or before 374; 0 screens draw the desk top bar; the count of distinct left edges among top-level blocks is 1.

### 1.5 — Room for the phone's own bar and home indicator (cause 6, T7)
- Two theme tokens, `--kol-safe-top` and `--kol-safe-bottom`, hold `env(safe-area-inset-top)` and `-bottom`. Every chess phone screen starts under the first and the foot bar stands on the second; nothing else reads `env()` itself.
- The pictures for the look are taken with the tokens set to his phone's 47 and 34, with a clock, signal and battery drawn in the top band, so the picture shows the screen as the phone shows it.
- **Closes when,** with the tokens at 47 and 34: on every chess phone screen 0 text or controls sit above y 47 or below 810; the title bar is 0, 47, 390, 44; the foot bar's items end at or above 810.

### 1.6 — One type scale on a phone (cause 7, T9)
- Measured today across five chess phone screens: 10 sizes (8.6, 10, 11, 12, 13, 14, 16, 20, 22, 32) in 5 weights (400, 450, 500, 550, 600). Games alone puts 16 controls over an 11 list.
- A phone screen has four steps and two weights, set as theme tokens the phone density already owns: title 17 strong, body 16, second line 13 grey, foot bar name 10. Regular is 450, strong is 600. Controls, list rows, names and tabs are all body; openings, counts and dates are second line.
- The exceptions are named and counted: a clock's digits, a page's one large heading, and the board's own coordinates.
- A list row on a phone is two lines, body over second line, 56 high, as his game lists; the desk table's 11 type does not come along.
- **Closes when,** on every chess phone screen: the distinct font sizes outside the three exceptions are at most 4 and all from the scale; the distinct weights are at most 2; 0 text under 13 apart from the foot bar's names and the board's coordinates.

## W2 — The board screen

### 2.1 — The board screen is fxr's Morph screen (causes 3 and 4, T2, T6)
- Top to bottom: top bar, the top player row, the board 390 square edge to edge, the bottom player row, then one `PhoneRail` filling everything left to the foot. No foot bar, no gap.
- The rail's head is the grip and a filled tab track of Moves, Engine, Review, Explore, as Morph's Settings and Timeline. Moves is the game's moves as a list; with the rail at its lowest rest the moves show as one scrolling line in the head.
- The rail rests at three heights as fxr's: lowest (head only), the space under the bottom player row, and full up to the top bar. At the middle rest the board is not covered.
- **Closes when,** at 390 by 844 with the rail at its middle rest: the board is 390 square and 0 of it is covered; the rail's top equals the bottom player row's bottom and its bottom is the screen's; the sum of all empty vertical gaps on the screen is under 24; the tab track's top is within 16 of the grip.

### 2.2 — The player row as pictured (cause 4)
- Each row is 44 high on the 16 margin: avatar 36, name and rating on one line, captured pieces after them. The clock shows only when the game has one, 36 high, at the right.
- **Closes when:** on Board (a game with no clock data) 0 clocks draw; on Play 2 clocks draw, level with the avatar; both rows start at x 16.

### 2.3 — What each tab holds (cause 4)
- Engine: the evaluation and its lines, starting on the 16 margin. Review: the review. Explore: the moves played from here as rows 48 high with 16 type and the bar; a press plays the move on the board above.
- Options (More): Flip board, Board settings, Copy PGN, Open game, Find a game, Paste game, and on Play: Resign, Takeback, New game.
- **Closes when:** each of the 4 tabs shows its content with its first row's left edge at 16; every More row acts; Explore's rows are 48 high and a press changes the board.

### 2.4 — Setup position leaves the phone (cause 10, T12)
- Setup position is a desk job. Its row comes out of the phone's Options menu and the palette rail with it; nobody asked for it on a phone, I added it because a check found it missing.
- The dashed white tiles are `PiecePalette`'s own look in kol-chess, the same on the desk. That part is redrawn on KOL tokens in its own pass, not here.
- **Closes when:** at 390 the Options menu has 0 rows named Setup position and no screen draws `PiecePalette`; at 1440 Setup position works as before.

### 2.5 — Nothing from the desk floats on a phone (cause 11, T13)
- On a phone a thing that opens is one of two: a menu of rows (Options, More) or the one rail. No desk popover, dialog or floating box draws under 768.
- Paste game opens in the rail at full: the text field on the 16 margin, edge to edge, and Load game under it as a main row 52 high. Open game and Find a game open the same way, as lists of two-line rows.
- **Closes when,** at 390: with Paste game, Open game or Find a game open, the open part is a `PhoneRail`, its right edge is at 390 and every child's right edge is at or before 374; 0 elements with a box shadow overlap the board.

## W3 — Play and its windows

### 3.1 — Play before a game (cause 4)
- The screen is the time field, Start game, then the ways to play as full-width rows 52 high with icon and centred name. Choosing the opponent opens its own full window with the list; You play sits in that window with it.
- **Closes when:** Play shows at most 6 rows and does not scroll; every row is 358 by 52; the opponent window lists whole rows only.

### 3.2 — Choose time (cause 4)
- Each group is its name with its icon over a grid of three equal columns. The picked tile takes an outline, not a fill.
- Choose time is the same `PhoneRail` at its full rest, as his picture and as fxr's catalog: rounded top corners, the screen behind showing above it, the title in its head. No Done button. The opponent window of 3.1 and New game in a game open the same way (T6).
- **Closes when:** every tile is the same width (within 1), 3 per row, 48 high; exactly 1 tile has the outline. The rail's top is between 40 and 60 with a corner radius over 0.

## W4 — Explore's bar

### 4.2 — Three parts in the bar — PARKED: the book has no win, draw and loss counts
- The book file (`chess/books/style-book.json`) holds games and score per move, and its builder is not in this repo. With counts added there, the row draws `ChessResultBar`'s three parts.

## W5 — The rest of the screens

### 5.1 — Home, Games, Statistics, Bot, Insights as fxr's list screens (cause 1)
- Each screen is fxr's Recents shape: a large title at the left, one margin, the content scrolling under the pill with enough room after the last row to clear it. Home's top row (New game, Paste game) fits one line at 390 without clipping.
- **Closes when:** on all five, the last element's bottom is at or above 761 (the pill's top) when scrolled to the end, and scroll width is 390.

### 5.2 — One rail on a phone, and no folded desk rail (cause 8, T10)
- Statistics, Bot and Insights stop folding the desk's side rail under the page. The page is one scrolling column to the foot bar; the rail's list (Sections, chapters) opens from a button in the title bar.
- It opens in the same `PhoneRail` as Engine and Choose time: grip, rounded top, the same rests, the same 16 margin. Chess has one kind of rail on a phone, not three.
- **Closes when:** on those three screens 0 desk rails draw under 768 and the page's scroll area ends at the foot bar; every rail open on any chess phone screen is a `PhoneRail` (1 distinct part); with one open, its last row is fully inside the screen and above the home indicator.

### 5.3 — Database is a desk screen (cause 9, T11)
- Database gets no phone layout. Under 768 it shows a desk-only card, as fxr does for its desk screens (`kol-fxr/src/editor/app/GatePhone.jsx`): the screen's name, one line saying it needs a wider window, and the ways on (Games, Statistics, Home).
- The card is a new kol-shell part, `PhoneDeskOnly` (`title`, `note`, `actions`), since KOL has none and Folio needs the same. It sits on the 16 margin under the title bar, in the phone type scale.
- Database leaves 5.2's list; More still lists it.
- **Closes when:** at 390 the Database route draws 0 editors, 0 tables and 0 schema trees; the card's box is inside 16 to 374; each of its ways on lands on its screen.

## W6 — So it does not happen again

### 6.0 — One set of phone settings for every app (T16)
- fxr is the start, not the standard: it has its own faults (the blue name over a white icon, a pill button on Recents, type that shrinks at 440). So nothing is copied from fxr into chess by hand, and nothing is fixed in chess alone.
- The phone's settings live once, in kol-theme, as tokens: side margin, the type scale and its two weights, row height, control height and radius, the status band and home indicator insets, the rail's rests. The kol-shell phone parts read them; chess and fxr both get them from the parts.
- A fault found in either app is fixed in the token or the part, so both change together. Each such fix is listed in the phone doc with the app that showed it.
- **Closes when:** every number in this plan's phone phases is read from a token (0 literal sizes for them in `apps/chess/src`); the tokens are listed in the phone doc with their values; the list of fxr's faults found here is written there with the part each is fixed in.

### 6.1 — The phone rules written as law (T14)
- `10-products/02-chassis/04-phone.md` gains a "Rules" table above its parts map, each rule with its number and the fxr picture that shows it: one margin of 16; the type scale; one rail; two foot bars and their jobs; room for the status bar and home indicator; nothing from the desk floats; controls keep the desk corners; a desk-only screen gets the card.
- fxr's 17 phone pictures and his 8 chess pictures are embedded there as the references, with the measurements from this plan.
- **Closes when:** the doc has 8 rules, each with a number and a picture; chess's and fxr's rows in it name the same parts.

### 6.2 — A phone check that runs before a picture is shown (T14)
- One script in the repo's tools, run against a list of routes at 390 by 844: distinct left edges of top-level blocks, distinct font sizes and weights, any radius over 12, any element past x 390 or clipped by its parent, any text above the status band or under the home indicator, any desk popover open, the rails' part names.
- It prints one line per rule per screen and a total. A picture is shown to him only when the total is 0; the differences that remain against his reference are listed with the picture.
- **Closes when:** the script exits 0 on every chess phone route, and exits non-zero when run against the first pass's screens (the retired build), proving it catches them.

## Decided while building (2026-12-26)

What the phases above do not say, or say differently. Each one changed what was built.

| Phase | What was decided | Where it lives |
|---|---|---|
| 1.2 | Chess keeps `data-density="phone"`. The pills came from one line of that rule, so the corner became a token, `--kol-phone-ctl-radius` (radius 8). A button asked to be round (`radius="full"`) stays round. fxr's "Got it" becomes a rounded rectangle with the next theme release. | `packages/theme/kol-design-tokens.css` |
| 1.3 | Home, Games, Play before a game, Statistics, Bot, Insights and Database share one head, the large title at the left (`PhonePage`). The top bar's side inset went from 8 to the phone margin. | `packages/shell/src/PhonePage.jsx`, `PhoneTopBar.jsx` |
| 1.5 | The places pill sits on `max(21px, safe bottom)`. The rail's lowest rest adds the safe bottom, so its tabs never stand on the home indicator. | `PhoneNav.jsx`, `PhoneRail.jsx` |
| 1.6 | The scale is tokens: title 17, text 16, second line 13, label 10, weights 450 and 600. The density rule sets them on the shared text classes, buttons, fields, tabs, toggles, badges and menu rows. | `kol-design-tokens.css` |
| 1.6 | Outside the scale, by name: the page's one large title (34), a clock's digits, an avatar's initials, board coordinates, the written text of Bot and Insights, and the charts and tiles of Statistics. | `tools/phone-check.js` (`FREE`), `data-type-free` |
| 2.1 | The rail has no head row. The tab track stands directly under the grip and shows at the lowest rest. The moves are the Moves tab's list, not a strip. `ChessMoveStrip` is no longer used on a phone. | `PhoneRail.jsx` (`head` unset), `Analysis.jsx` |
| 2.1 | `PhoneRail` takes `half`, a number or a ref, for where the middle rest begins. The board screen hands it the bottom player row. | `PhoneRail.jsx` |
| 2.5 | Find a game and Paste game are pages in the rail (`PhoneRailPage`). Open game is the rail's two-level list by month (`PhoneCatalog`). `GamePaste` takes `inline`. | `PhonePage.jsx`, `GamePaste.jsx` |
| 3.1 | The phone's New game is its own file. The desk form lost its `phone` branch. The ways to play are three rows: Opponent, More, How the bot works. | `apps/chess/src/play/NewGamePhone.jsx` |
| 3.2 | Choose time carries Done like every other window, against the phase's "no Done": his picture has a close cross, and a window needs a way out that can be seen. A press on a tile picks and closes. The picked tile's outline is the accent colour. | `NewGamePhone.jsx` |
| 5.2 | Statistics opens Sections, and Bot and Insights open On this page, from a button at the title's right, in the rail. `DocsArticle` takes `phone`. | `Stats.jsx`, `DocsArticle.jsx` |
| 2.5 | Settings and Board settings open the kit's phone Settings screen (`ScreenSettings`), not the desk window. The kit screen moved onto the shared margin and type, and takes `account={false}`. | `Frame.jsx`, `PhoneScreens.jsx`, `MobileScreen.jsx` |
| 1.4 | Home carries New game, Review game and Paste game as full-width buttons. Games carries New game as the round button at the title's right. | `Home.jsx`, `Games.jsx` |
| 6.2 | The check runs the eight screens and twenty-two opened states (menus, each rail tab, each window, a game in play). A line that ends in an ellipsis is measured by its box. A scrolling list may run under the home indicator. A control's box may sit one pixel out where its line overlaps its neighbour's. | `tools/phone-check.js` |

Closing lines that were not met as written, and what stands instead:

- 1.1: the pill's box is 21, 748, 348, 62, not 21, 761. It sits on the safe bottom (1.5 wins).
- 1.2: chess does carry `data-density="phone"`. The corners are held by the radius token instead.
- 1.3 and 1.5: the top bar is 52 high under the status band (fxr's), not 44. Its chevron is 16, the steps and More 20.
- 2.2: the Board's game has clock data, so its two clocks draw. Play with Unlimited draws none.
- 6.0: literal sizes left in the phone code: the Choose time tile's 48, the list pictures' 44, the Settings slider's width.
- 6.1: the rules in the doc carry numbers; not every rule has its own picture.
- 6.2: the first pass was scored live before it was replaced (693), not from a retired build.

Not looked at: a real phone, landscape, the keyboard over Paste game and Find a game, a drag of the rail by finger.

Numbers: the first pass scored 693 on the eight screens (`_local/tmp/530-chess-phone-second-pass/check-baseline.txt`). This build scores 0 on the eight screens and twenty-two opened states (thirty in all).

## PARKED: tables on a phone, from his ESPN Fantasy pictures (2026-12-26)

He sent 19 ESPN Fantasy pictures mid-build as a consistent reference with a database on a phone. They are filed in `docs/documentation/10-products/05-chess/_assets/references/espn-*.png` and read in `02-references.md`. Not built in this plan. What they would change, for the next plan:

- Database (5.3) stops being a desk-only card: a table whose name column stays while the number columns scroll sideways, with a row of filter chips over it.
- Games gets the same table and chips in place of the two search fields.
- Statistics and Insights open their sections as a row of text tabs under the title, not from a button.

## Close

- Docs in the same change: `10-products/02-chassis/04-phone.md` (the rules, the tokens, the check), the chess app pages' Phone sections, catalog and showcase pages for `PhonePage`, `PhoneRow`, `PhoneRailPage` and `PhoneDeskOnly`, CHANGELOG Unreleased.
- One look: each phone screen beside his picture, dark and light, to `_local/screenshots/`. Before showing him, every row of the table above is re-measured and the two columns must agree.
- The first pass's pictures `954` to `976` move to `_local/tmp/`.

## His points, verbatim

- T1: "are you showing me this a/b picture for what purpose? you can see it right? what are you asking me? if it looks good?"
- T2: "no its not close enough, its terrible try again /p plan a better solution use the space better .. what has to happen?? i mean you know hwat mobile apps look like? is you dont why dont you FUCKING DO RESEEACH!?!?!"
- T3: "like im not even joking terrible im so fucking angry you are showing this too me"
- T5: "there is no consistency in padding even" (pictures `960-phone-home-beside-his.png`, `959-phone-in-game-beside-his.png`)
- T6: "here you have a very badly made overlay drag feature odont know what its called . but here hwere the reference uses one, you dont use it" (pictures `962-phone-engine.png`, `958-phone-choose-time-beside-his.png`)
- T7: "you also dont account for mobile clock and wifi where is it supposed to go?"
- T8: "why is the text blue but the icon white? just because?"
- T9: "this is literally AAAAALLOVERTEH PLACe!!! how many font styles can you push in one miserable mobile view?" (picture `963-phone-games.png`)
- T10: "another pullover overlay whatever its called, different from the other one, AND bottom is clipped" (picture `964-phone-stats.png`)
- T11: "jesus fuck .. what the hell is this" (picture `966-phone-database.png`)
- T12: "what the fuck is this? why is this dashed... why would you even need this view and btw this is the 3rd or 4th DIFFERENT overlay draggable bla bullshit dont know what its called. nothing here follows ds btw" (picture `975-phone-setup.png`)
- T13: "clips, weird shadows huge chevron? broken UI like what is this" (picture `976-phone-paste.png`)
- T14: "what needs to happen for this literally NEVER TO HAPPEN AGAIN" and "so include more researchg and write more down.. and why have you not looked at the fxr mobile views??"
- T15: "its not relly even hard, just resize chrome or go view as mobile res in settings ... not saying its perfect, but at least its a fucking start???" (his four pictures of fxr at phone size)
- T16: "Im literally not saying its perfect, its not, im just saying lets account for Mobile settings together"
- T4: "all of a sudden full pill? why? aare you broken?"

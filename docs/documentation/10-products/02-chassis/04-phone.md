---
title: Chassis on a phone
type: reference
status: active
created: 2026-12-26
updated: 2026-12-28
description: The Chassis under 768 wide
aliases:
  - chassis on a phone
  - app on a phone
  - phone screens
sources:
  - packages/shell/src/PhoneNav.jsx
  - packages/shell/src/PhoneRail.jsx
  - packages/shell/src/PhoneTopBar.jsx
  - packages/shell/src/PhoneCatalog.jsx
  - packages/shell/src/PhonePage.jsx
  - packages/shell/src/DocsArticle.jsx
  - packages/shell/src/MobileScreen.jsx
  - packages/shell/src/PhoneScreens.jsx
  - packages/theme/kol-design-tokens.css
  - tools/phone-check.js
  - tools/phone-showcase.json
  - packages/component/src/utilities/EditorShell.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/breakpoints
related:
  - "[[INDEX|Chassis]]"
  - "[[05-the-middle|What the middle may hold]]"
  - "[[02-references|References]]"
  - "[[../INDEX|Products]]"
  - "[[../../INDEX|KOL documentation]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/11-shell-system|Shell system]]"
  - "[[../../04-compositions/16-app-anatomy|App anatomy]]"
  - "[[../../06-research/04-tools-on-a-phone|Tools on a phone]]"
  - "[[../../08-breakpoints/INDEX|Breakpoints]]"
  - "[[../../09-apps/01-folio/INDEX|Folio]]"
  - "[[../05-chess/INDEX|Chess]]"
  - "[[../08-docs/INDEX|Docs, the product]]"
---

# Chassis on a phone

Under 768 the [[../../04-compositions/29-chassis|Chassis]] has one column and at most one rail over the work. Plan an app's phone screens here before building them.

## The map

fxr's files are under `kol-fxr/src/editor/`, Folio's under `packages/folio/src/`. KOL parts are in kol-shell unless named otherwise. "Not solved yet" means neither app answers it.

| Region | Under 768 | What goes on it | What never does | KOL part | fxr's file | Folio's file |
|---|---|---|---|---|---|---|
| Places | A bar at the foot in place of the switcher. Up to five places; with more, four and More. One item lit, its icon and name one colour | The app's places, icon over name, Settings among them | The switcher, a second nav made in the app, a screen's own presses | `PhoneNav` | `app/PhoneNav.jsx`, `nav/spaces.js` | `Browser.jsx`: no foot bar, the library's rail stands over the page |
| A list screen | A large title at the left, what stands beside it at the right, one column under the places bar | Files, games, results, settings of the screen | The desk's top bar, a desk rail | `PhonePage`, `PhoneRow` | `mobile/screens/HomePhone.jsx` | Not solved yet |
| An editing screen's top | What is open, a step either way, More, on the margin under the status band | The name of the thing, its second line, the steps | A band that hides the work | `PhoneTopBar`; `MobileScreen` with `MobileNavBar` on fxr's full screens | `mobile/screens/ScreenFile.jsx`, `phone/PhoneParts.jsx` | Not solved yet |
| Work and its rail | The work is the screen, one rail under it. Rests: min (the handle and the tabs or head row), half (45% or under a named part), full (up to the top bar) | Tabs and their content, the settings of the work | A second rail, a rail beside the work, a foot bar | `PhoneRail` | `pages/Labs.jsx`, `phone/PhoneRail.jsx` | Not solved yet |
| A screen's own actions | More in the top bar or a button at the title's right | The few presses the screen is used with | A dock floating over the work, a row of buttons made in the app | `PhoneTopBar` (`more`), `PhonePage` (`end`) | `pages/Labs.jsx` | The writer's file name menu holds every menu |
| A window that opens | A page or a two-level list standing in the rail at full. It covers the places bar | A form, a list to pick from, a screen's chapters | A desk popover, dialog or floating box | `PhoneRailPage`, `PhoneCatalog` in `PhoneRail`'s `catalog` | `pages/Labs.jsx`, `phone/PhoneParts.jsx` | Not solved yet |
| A written page | The page in one column, its chapters in the rail | The text | Chapters or contents beside the text | `DocsArticle` with `phone`; `EditorShell` (kol-component) folds | `pages/Write.jsx`: the desk screen at touch size | `Shell.jsx`: the library's rail stands over the page |
| Menus | Rows 44 high | A screen's rarer commands | A hover to open, a keys-only command | `Menu` (kol-component), `PhoneTopBar`'s `more` | `ui/MenuMain.jsx` | The writer's file name menu |
| A screen the phone does not carry | A desk-only card in the screen's place | The screen's name, why, the ways on | The desk screen squeezed, a card with no way out | `PhoneDeskOnly` | `app/GatePhone.jsx` | Not solved yet |
| Sizes and safe areas | One margin, one type scale, nothing under the status band or on the home indicator | `data-density="phone"` and the phone tokens | Desk heights, a control against the screen's edge, `env()` read in an app | kol-theme | `kolbox.css` | Not solved yet |

## Rules

Eight rules. [`tools/phone-check.js`](../../../../tools/phone-check.js) counts rules 1 to 7 on live screens at 390 by 844. The check's own name for each is given at the end.

1. One side margin of 16. Only the board and declared bleeds (`data-bleed`, the places bar, menus) run to the edge. Proof: text stays between 16 and 374, a control may sit 1 px out. Counted by `margin`, and `clipped` for anything off the side or cut by its box.
2. One type scale of 17, 16, 13 and 10 and two weights, 450 and 600. The exceptions are named below. Proof: 4 sizes, at most 2 weights per screen. Counted by `type` and `weight`.
3. Nothing sits under the status band or on the home indicator; both come from `--kol-safe-top` and `--kol-safe-bottom`. Proof: with 47 and 34 set, no text above y 47 and no fixed text below y 810. Counted by `safe`.
4. Controls keep the desk corners (`--kol-phone-ctl-radius`, 8). A control is round only when asked (`radius="full"`, or a square icon button). Proof: no radius over 12 on a control that is not square, outside the places bar and the top bar. Counted by `radius`.
5. The places bar lights one item, and its icon and name are one colour. Proof: at most 1 lit, 0 items with two colours. Counted by `lit`.
6. One rail per screen. Windows open in it, and nothing from the desk floats. Proof: at most 1 `PhoneRail` on screen and 0 desk dialogs or popovers outside it. Counted by `rail` and `desk`.
7. No desk rail and no desk top bar under 768. Proof: 0 matches for the desk rail and top bar. Counted by `desk`.
8. A screen the phone does not carry shows `PhoneDeskOnly`. Proof: chess's Database draws the card with 3 ways on. The check has no rule of its own for this; it opens the screen and holds the card to rules 1 to 7.

Type exceptions, by name:

| Exception | Size | How the check knows it |
|---|---|---|
| A page's one large title | 34, weight 700 (`MobileLargeTitle`) | `data-mobile-large-title` |
| A clock's digits | its own | `data-clock` |
| An avatar's initials | its own | `.kol-avatar` |
| The board's coordinates | its own | inside `data-bleed` |
| The written text of a page of Docs | the article's own | `data-type-free` |
| Statistics' charts and tiles | the dashboard's own | `data-type-free` |

In the pictures:

![[_assets/fxr-phone-recents.png|260]]
*Rule 1, fxr's Recents: a large title and rows on one margin, the list running under the places bar.*

![[_assets/fxr-phone-labs-flow.png|260]]
*Rules 4 and 6, fxr's Labs: controls with a small corner, in one column under the work.*

![[_assets/reference-phone-game.png|260]]
*His reference for a game: the board edge to edge, the player rows and the top on one margin. The build keeps the stack and takes the foot bar's presses into the top bar and the rail.*

![[_assets/reference-phone-play.png|260]] ![[_assets/reference-phone-choose-time.png|260]]
*His references for Play and Choose time: rows edge to edge less the margin, three tiles across with the picked one outlined.*

## Tokens

All in `packages/theme/kol-design-tokens.css`. A part reads them; an app does not restate them.

| Token | Value | What reads it |
|---|---|---|
| `--kol-safe-top` | `env(safe-area-inset-top, 0px)` | `PhonePage`, `PhoneTopBar`, `ChessPhoneSet`, `MobileScreen` |
| `--kol-safe-bottom` | `env(safe-area-inset-bottom, 0px)` | `PhonePage`, `PhoneNav`, `PhoneRail` |
| `--kol-phone-margin` | 16 | `PhonePage`, `PhoneRailPage`, `PhoneTopBar`, `PhoneRail` (tabs), `PhoneCatalog`, `ChessPhoneSet`, `.kol-section--rail` |
| `--kol-phone-row` | 52 | `PhoneRow`, `PhoneCatalog`, an Explore row |
| `--kol-phone-top` | 52 | `PhonePage`'s head, `PhoneTopBar`, `ChessPhoneSet` |
| `--kol-phone-title`, `-lh` | 17 on 21 | `PhoneRailPage`, `PhoneCatalog`, `DocsArticle`'s lede |
| `--kol-phone-text-1`, `-lh` | 16 on 20 | rows, names, tabs, toggles, the shared body classes |
| `--kol-phone-text-2`, `-lh` | 13 on 16 | second lines, help and meta classes, `PhoneTopBar`'s second line |
| `--kol-phone-label`, `-lh` | 10 on 12 | the names in `PhoneNav` |
| `--kol-phone-weight` | 450 | every phone line, button, field, tab, badge |
| `--kol-phone-weight-strong` | 600 | titles and the picked row |
| `--kol-phone-ctl-radius` | `--kol-radius-8` | `.kol-btn` under `data-density="phone"` |

The `[data-density="phone"]` rules put the scale on the shared text classes, buttons, fields, dropdowns, tabs, toggles, badges and menu rows. A button asked to be round (`radius="full"`) stays round.

## Running checks

1. Start the app's dev server. For the showcase that is `pnpm dev`.
2. Hand the check the address and a JSON file of screens; it has no default for either. The showcase's phone pages are in `tools/phone-showcase.json`:

   ```sh
   node _local/tmp/530-chess-phone-second-pass/run.mjs tools/phone-check.js http://localhost:5321 tools/phone-showcase.json
   ```

   `tools/phone-compare.js` takes the same two arguments and works at 428 by 926: it measures the parts a screen lists against the numbers read off its reference picture, 4 points of give.
3. It opens each screen at 390 by 844 with the safe tokens set to 47 and 34, and returns a `total` and one entry per screen: 0 with its sizes and weights, or the count by rule with the first hits.
4. A phone picture is shown only at total 0.

| To | Do |
|---|---|
| Add a screen | an entry in the JSON file: `{ "name", "at" }`, `at` the path after the address; `"wait"` the ms it needs to load, 600 without it |
| Add an opened state | the same with `"open": [steps]`. A step is `css:<selector>`, `label:<aria-label>`, `tab:<name>`, `item:<menu row>` or `text:<button name>` |
| Check another app | its address and its own JSON file |
| Compare with a picture | `"parts"` on the entry: `{ "sel", "left", "top", "width", "height", "pitch", "count" }`, the numbers the picture gives |
| Let a part run edge to edge | `data-bleed` on it |
| Put text outside the scale | `data-type-free` on it, and name it in the table above |

Chess's list, 37 states, went with the app to its own repo (`kol-chess/tools/phone-check.js`). Five allowances are built in: words in a strip that scrolls sideways may pass the margin, a bar's presses run to the edge, a line that ends in an ellipsis is measured by its box, a scrolling list may run under the home indicator, and a control's box may sit one pixel out. The first pass scored 693 on the eight screens; the second scored 0 on all 26.

The showcase draws its phone examples inside a page of its own, so its total counts that page's text too: 33 on 2026-12-28. The 0 rule is for an app's screens.

## Fxr faults

fxr is where the phone screens start, not the standard. A fault is fixed in the token or the part, so both apps change together.

| Fault | Shown by | Fixed in |
|---|---|---|
| Every button a full pill under `data-density="phone"` | fxr's "Got it" (it changes with the next theme release), chess's first pass | `--kol-phone-ctl-radius` (kol-theme) |
| The lit place drew a blue name under a white icon | fxr's places bar | `PhoneNav`: one colour, one item lit |
| The top bar's items stood 8 from the edge | fxr's editing screens | `PhoneTopBar`: the phone margin |

![[_assets/fxr-phone-more-menu.png|260]]
*fxr before the fix: Home and More both lit, each a blue name under a white icon.*

## Sizes

| What | Value |
|---|---|
| The phone is | `(max-width: 767px)`, width alone, no device test |
| 768 and over | The desk screens; a touch device there gets the 44 control height only |
| fxr's Editor needs | 1024; from 768 to 1023 it draws a card |
| Controls | 44 high; a main row 52 |
| Places bar | 62 high, 21 off the sides, `max(21, safe bottom)` off the foot, 91 to clear it (`--kol-phone-nav-clear`) |
| A place in the bar | 52 high, at most 91 wide |
| A list screen | head at least 52; the body ends 104 plus the safe bottom under the last row |
| Top bar | `PhoneTopBar` 52 plus the safe top; `MobileNavBar` 44 |
| Rail at min | handle 20, then the tabs or head row 52, then `bottomClear` (91) and the safe bottom |
| Rail body | ends at the safe bottom, at least 16 |
| File row | 64 (`MobileFileRow`) |
| Switch | 51 by 31 on a 44 band |
| Safe areas | `MobileScreen`'s top is `--kol-safe-top`, at least 8 |

## Pictures

![[_assets/chassis-phone-home.png|300]]
*KOL's `HomePhone`, Recents.*

![[_assets/chassis-phone-file-view.png|300]]
*fxr, a design on a phone: view only, under the back button, the title and the actions.*

![[_assets/chassis-phone-nav-bar.png]]
*KOL's `MobileNavBar`.*

## Building one

1. Plan the phone screens in the same plan as the desk screens. Open fxr's file for each region first, then Folio's.
2. List the places for the places bar. Past five, put the four most used first; More lists the rest.
3. Mark each screen: a phone screen of its own, the desk screen at touch size because it fits 390, or the desk-only card.
4. Mount `PhoneNav` once in the app's frame and hide the switcher under 768.
5. Mark the screens that own the foot (an editor, a board) and drop the places bar on them.

   ```jsx
   import { PhoneNav } from '@kolkrabbi/kol-shell'

   <PhoneNav items={places} currentPath={path} onNavigate={go} />
   ```

6. Draw each editing screen: `PhoneTopBar`, the work, one `PhoneRail`. Hand the rail the top bar's ref as `top`, and as `half` the part it rests under.
7. Draw each list screen with `PhonePage` and `PhoneRow`, each data screen with `PhoneTabs`, `PhoneChips` and `PhoneCard`, and each screen that owns the phone with `PhoneScreen`. The parts are on the showcase's PhoneScreen page.
8. Open every window in the rail (`PhoneRailPage`, `PhoneCatalog`), give a screen the phone does not carry `PhoneDeskOnly`, and give every gesture a button that does the same.
9. List the screens and their opened states in a JSON file for `tools/phone-check.js` and get total 0.
10. Walk it at 390 by 844: every place from the bar and back, a way out of every screen.
11. Write the app page's Phone paragraph in [[../../09-apps/INDEX|Apps]].

A part this page names and KOL lacks is a ticket here, never a copy in the app.

## Wrong builds

| Build | Do this |
|---|---|
| Two rails side by side | One `PhoneRail` under the work, its contents as tabs |
| A second bar at the foot for a screen's presses | The steps and More in `PhoneTopBar`, the tabs in the rail |
| A desk popover or dialog on a phone | A page in the rail (`PhoneRailPage`) or a menu |
| The desktop layout squeezed | A phone screen of its own, or the desk-only card |
| A nav made in the app | `PhoneNav` |
| A screen with no way out | A back button, the places bar, or the card's ways on and Home |

## Apps

| App | On a phone |
|---|---|
| fxr | On it |
| Folio | Partly: Home's rail stacks over the page, no switcher, no bottom bar |
| chess | On it: the places bar with More, list screens, the board screen with its rail, Database behind a desk-only card. See the worked case below |
| record | Comes with Folio |

## Chess

The app and its `Chess*` parts are in the chess repo.

| Region | Chess's screen | Parts |
|---|---|---|
| Places | Home, Games, Board, Play and More. More is a full list from the foot: Database, Statistics, Docs, Settings | `PhoneNav more="list"` |
| Screens with their own foot bar | Board, Explore, and Play in a game | `PhoneScreen` with `foot`; `useOwnFoot` in `kol-chess/src/screens/Frame.jsx` |
| Home | Your games as cards with their boards, Ratings as tiles, Next, and Play held above the places bar | `PhonePage action`, `PhoneSection`, `PhoneStrip`, `ChessGameCard`, `ChessRatingTile` |
| Games | Search, the tabs, the result pills, the result bar, the count with the order and the card or list switch, then the games as cards or a table | `PhonePage`, `PhoneTabs`, `PhoneChips`, `BrowseBar`, `ChessGameCard full`, `PhoneTable` with `gameColumns` |
| Board | title bar (close, the game's name, More), the moves strip, a player row either side of the board edge to edge, a foot of six icons: Explore, Paste game, Flip board, Engine, Back, Forward | `PhoneScreen`, `ChessMoveStrip`, `ChessPhoneSet`, `ChessPlayerBar` |
| Its windows | Engine (tabs Moves, Engine, Review), Find a game, Paste game | `PhoneWindowRail`, `PhoneTabs`, `PhoneTable`, `GamePaste inline` |
| Explore | its own screen: the board, the moves played here with their bars, a foot of Reset, Flip board, Back, Forward | `PhoneScreen`, `ChessPhoneBoard`, `ChessExploreRow` |
| Play, before a game | the piece, the time field, Start game, then Opponent, More and How the bot works | `PhoneScreen nav`, `PhoneHero`, `PhoneStack`, `PhonePress` |
| Choose time, Opponent, More | windows from the foot. In Choose time a press on a tile picks and closes; More time controls sets minutes and seconds | `PhoneWindowRail`, `ChessTimeGrid` |
| Play, in a game | the Board's layout with a foot of five: Options (New game, Takeback, Flip board, Board settings, Resign), Bot, Analysis, Back, Forward. No window is open until a press opens one | `PhoneScreen`, `ChessMoveStrip`, `ChessPhoneSet` |
| Statistics | the time class as one row button, then tabs Overview, Results, Activity, Openings, Opponents; the ranges as pills with the years behind the round button; each section a card, the lists as dense tables | `PhonePress field`, `PhoneListRow variant="tile"`, `PhoneTabs`, `PhoneChips`, `PhoneCard`, `PhoneFigures`, `PhoneRow`, `PhoneTable`, `PhoneValueRow`, `PhoneStepper` |
| Database | reads only: one row picks the table or a ready query, its rows in a dense table whose first column holds its place | `PhoneValueRow`, `PhoneTable`, `PhoneWindowRail` |
| Settings and Board settings | captions in capitals, rows 45 high, a switch or slider at the right, a choice as its value with a chevron that opens the list | `ScreenSettings` with `choice` rows |
| Docs | the written page in one column; the round button opens every page of Docs, the open one lit, over the page's chapters; Insights' filter is a pill per time class | `DocsArticle phone`, `PhoneChips` |
| A menu opened anywhere on a phone | rows 44 high in phone type, set once in the theme | `:root:has([data-density="phone"]) .kol-menu-panel` |

An app's phone screen wires data to these parts and holds no layout. `node tools/phone-inline.mjs <src folder> <files.json>` counts what breaks that: a utility forced with `!`, a selector that reaches into a part, a class that draws. It must be 0.

Setup position is not on a phone. The big parts are on [[05-the-middle|What the middle may hold]]; each screen's own paragraph is under `kol-chess/docs/documentation/05-app/INDEX.md`.

## Sources

| What | Where |
|---|---|
| fxr's screens and bar | `kol-fxr/docs/documentation/17-phone/01-screens-and-tabs.md` |
| fxr's other screens at 390 | `kol-fxr/docs/documentation/17-phone/02-the-rest-of-the-app-on-a-phone.md` |
| fxr's parts and touch sizes | `kol-fxr/docs/documentation/17-phone/03-the-phone-kit.md` |
| The AppShell touch policy | [[../../04-compositions/11-shell-system\|Shell system]] |
| The Hub's phone bar | [[../../04-compositions/16-app-anatomy\|App anatomy]] |
| Outside reading | [[../../06-research/04-tools-on-a-phone\|Tools on a phone]] |
| Widths | [[../../08-breakpoints/INDEX\|Breakpoints]] |
| Folio | [[../../09-apps/01-folio/01-library\|Library]], [[../../09-apps/01-folio/03-reader\|Reader]] |

fxr's bar doc names `AppFloatNav`, which KOL has retired; the part is `PhoneNav`.

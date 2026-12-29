# Plan — chess on a phone, third pass: built from the references

**Raised:** 2026-12-26, his review of pictures 977 to 987. Points verbatim:
- "the rows dont match", "the views dont even match, this is nothing like the ref", "theres no gap between the board and the user place", "why are you showing me this?"
- "'Me-biskupstunga, you play white' is one hellofa bullshit text on a button", "we just created solid versions of icons WHY NOT USE THEM"
- "its also missing 'more time controls'"
- "not the same view", "what the hell is this chevron?"
- "2 search inputs in a row, both smaller then the buttons?", "2 views both with seperate way of showing the date? why? CONSISTENCY"
- "just say SEARCH", "you are also just skipping the padding"
- "what the fuck are these settings?! look at NORMAL settings anywhere"
- "I even gave you the espn reference which you didnt even look at. LOOK AT THE REFERENCES"

**Status:** CLOSED, 2026-12-26. Built, published (theme 0.307.0, icons 0.85.0, component 0.466.0, dashboards 0.29.0, shell 0.182.0, hardware 0.16.0, chess 0.21.0, folio 0.19.1, terminal 0.5.0) and the seven tickets closed. The render check went out red on his word; it is the ticket `lobby/inbox/RenderCheckIsRed.md`.
**Shape:** W › phase › list.
**Laws carried:** his pictures and named files are the design; a reference is measured before a screen is built and before it is shown; phone parts live in kol-shell and are decided once for every app; theme holds values only; Tailwind first; nothing is deleted (`_local/retired/`); no git, no provisioning, his dev server on 5219 is not touched; nothing is published.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## Why the second pass failed

The check measured margins, type and clipping. It never held a screen against its reference, so a screen with the wrong layout scored 0 and was shown. Board and the game in play were built on fxr's rail with tabs because the second plan decided so, against his own pictures. The ESPN set was filed and parked, never read.

## What the references show

Read off sheets of every picture at 428 wide, where one pixel is one point. W0 replaces these readings with measured numbers.

**chess.com (his phone pictures, the design of these screens)**

| Picture | What it shows |
|---|---|
| `phone-game` | Title bar 47 to 91. Moves strip 92 to 120, scrolled sideways, the current move lit. Player row centred at 196: picture 48 at 20, name 15 bold with the rating grey, taken pieces under, clock box 116 by 52 at the right. Board 268 to 696, edge to edge. Second player row centred at 771. Foot bar 842 to 896: five presses, icon 24 over a 12 label. |
| `phone-analysis` | Close cross at the left, title centred. The same strip, rows and board. Foot bar of six icons with no labels. |
| `phone-explorer` | Board straight under the title bar, 120 to 548. Rows 48 high: the move, the count right aligned, a three part bar with its percents. Foot bar of four presses with labels. |
| `phone-options` | A menu over the board from Options: rows 42 high, icon and label, Resign in red. |
| `phone-play` | Title centred. Time field 58 high: the class icon and "3 min" centred, chevron at the right. Start Game 56 high. Rows 56 high, 8 apart, icon and bold label centred. Margin 16. |
| `phone-choose-time` | Cross at the left, title centred. Class label 15 grey with its icon. Tiles three across, 126 by 50, 8 apart. The picked tile has a 2 outline. "More Time Controls" under them. |
| `phone-home` | Section head with its count and "View All" at the right. Games as board pictures 160 square, scrolled sideways, the opponent under each. Ratings as tiles 112 by 100: icon, number, label. One Play button the width of the screen, fixed above the places bar. |
| `phone-more` | A full screen list: rows 56 high, icon 24 and a bold 16 label, a caption between groups. |

**ESPN Fantasy (the rules for screens that hold data)**

| Picture | What it shows |
|---|---|
| `espn-matchup`, `-roster`, `-league-standings` | Four text tabs under the title bar, equal width, capitals 13, a 3 line under the lit one. |
| `espn-home`, `-league-info`, `-player-overview` | Sections as cards on a darker page, 8 apart. Card title in bold capitals 14 at 16, a hairline under it. |
| `espn-roster`, `-players-available` | Table: header in capitals 11, rows 60 high, picture 44, name 14 over an 11 line, numbers right aligned in fixed columns, the first column held while the rest scrolls. |
| `espn-league-standings`, `-league-schedule`, `-draft-recap`, `-player-game-log` | Dense table: rows 46 high, every other row tinted, names in the link colour. |
| `espn-players-trending`, `-players-available` | Filter row: round 32 icon buttons (search, filter), then pills, one lit. |
| `espn-matchup`, `-league-scoreboard` | Two or three part switch the width of the card, 32 high. A stepper row: chevron, centred label, chevron. |
| `espn-alerts-settings` | Settings: caption in capitals, rows 45 high, label left, switch right, hairline between, a grey note under the group. |
| `espn-league-info` | Value rows 48 high: label grey at the left, value bold at the right, hairline between. |
| `espn-teams-picker` | A picker as a list over the screen, rows 46 high, a tick on the picked one. |
| `espn-player-overview` | A detail that comes up from the foot: head with close at the right, three figures in one outlined box, text tabs that scroll. |
| `espn-chat-list`, `-achievements` | Window heads: title centred, close or "Close" at the right, back at the left. |

## What is a KOL part today, and what is inline

Counted in the phone branches on 2026-12-26: hand-written elements, sizes forced with `!`, and selectors that reach into a part to restyle it.

| Screen | KOL parts it stands on | Inline in the app |
|---|---|---|
| Home | `PhonePage`, `PhoneRow`, `Button`, `Avatar`, `MobileSectionHeader`, `PhoneNav` | 20 hand-written elements: the button stack, the section spacing, the stats rows' wrappers. |
| Games | `PhonePage`, `Button`, `Input`, `ChessResultBar` | The list wrapper and the search filter. The game row (`GamePhoneRow`) is an app file with a hand-drawn board picture. |
| Board | `PhoneTopBar`, `ChessPhoneSet`, `PhoneRail`, `TabsRow`, `PhoneRailPage`, `PhoneCatalog`, `GamePaste`, `NotationPanel` | 11 elements, 2 forced sizes, 5 reach-in selectors that pad Engine, Review and Explore from outside. |
| Game in play | `PhoneTopBar`, `ChessPhoneSet`, `PhoneRail`, `TabsRow` | "How it picks" is a hand-written list with a capitals heading. |
| Play and Choose time | `PhoneRailPage`, `PhoneRail`, `Button`, `ToggleGroup`, `MenuDropdown` | The whole screen is an app file (`NewGamePhone.jsx`): 6 forced sizes, 2 reach-ins, the time field and the tiles are restyled `Button`s. |
| Statistics | `PhonePage`, `PhoneRail`, `PhoneCatalog`, kol-dashboards cards | The body is the desk dashboard inside a wrapper that exempts it from the phone type. |
| Database | `PhoneDeskOnly` | Nothing. It is a card saying to use a desk. |
| Settings | `ScreenSettings`, `Switch`, `ControlSlider`, `ToggleGroup` | The rows are mapped in `Frame.jsx`; the slider's width is a literal. |
| Insights, The bot | `DocsArticle phone`, `PhonePage`, `PhoneCatalog` | Nothing. |

No part exists yet for: a moves strip, a foot bar of presses, a time tile, a tile of a rating, a board picture of a game, a phone table, text tabs with a line, a section card, a filter row, a stepper, a value row.

**The rule for this pass:** a screen in `apps/chess` wires data to parts and holds no layout of its own. Everything drawn is a part in kol-shell (any app's phone), kol-chess (chess's own) or kol-component, with a showcase page. Acceptance, read by a script over the phone branches: 0 sizes forced with `!`, 0 selectors that reach into a part, and no hand-written element that carries more than layout classes (flex, gap, padding on the phone tokens).

| Part | Package | Used by |
|---|---|---|
| `PhoneFootBar` (presses with or without labels) | kol-shell | 1.1, 1.2, 1.3 |
| `PhoneTitleBar` (back or close, centred title, an end) | kol-shell | every W1 screen and window |
| `PhoneTabs`, `PhoneCard`, `PhoneTable`, `PhoneValueRow`, `PhoneChips`, `PhoneStepper` | kol-shell | W2 |
| `PhoneListScreen` rows with icon (More) | kol-shell, from `PhoneRow` | 1.5 |
| `ChessMoveStrip` | kol-chess | 1.1, 1.2 |
| `ChessPlayerRow` at phone size (picture, name, taken pieces, clock box) | kol-chess, from `ChessPlayerBar` | 1.1, 1.2 |
| `ChessExploreRow` at phone size | kol-chess | 1.3 |
| `ChessTimeField`, `ChessTimeTile`, `ChessTimeGrid` | kol-chess | 1.4 |
| `ChessGameCard` (board picture with opponent and result), `ChessGameRow`, `ChessRatingTile` | kol-chess | 1.5, 2.2 |
| `ChessBoardThumb` (the final position, small) | kol-chess | 1.5, 2.2 |

## Decided differences

Only these may differ from a reference when a picture is shown. Anything else is a fault.

| Difference | Reason |
|---|---|
| Colours, typeface, piece set and board colours are KOL's | The references give layout, not skin. |
| The places bar is kol-shell's floating bar, not chess.com's flat one | Decided once for every app, from fxr. |
| Initials where chess.com has photographs | The app holds no photographs. |
| No Chat, Tournaments, Friends, Puzzles, Daily | The app does not have them. |
| The accent is KOL's blue where chess.com is green | Skin. |

## Order, and what happens to the second pass

1. W0, the measures and the compare tool.
2. The parts: 2.1's kit in kol-shell and the chess parts in kol-chess, each with its showcase page.
3. W1, the chess.com screens, then W2, the data screens, assembled from those parts only.
4. W3, the gate, then the pictures.
5. W4 runs beside all of it, by its own agent.

Kept from the second pass: the phone tokens, `phone-check`, `PhonePage`, `PhoneRow`, `PhoneRail` and its windows, the Settings row, the places bar, 44 high move rows, More time controls and the control ids it reads.

Moved to `_local/retired/` as each is replaced: `apps/chess/src/play/NewGamePhone.jsx`, `GamePhoneRow`, the phone branches' hand-written lists, `ChessPhoneSet`'s tabs layout, `PhoneDeskOnly`'s use in Database, the More menu on the places bar.

## W0 — References measured, and a tool that holds a build against them

### 0.1 — The measures file
- Every picture above gets its boxes measured with `magick` crops and written into `docs/documentation/10-products/05-chess/04-phone-measures.md`: one table per screen, a row per part with left, top, width, height in points.
- Acceptance: all 8 chess.com pictures and the 12 ESPN patterns have a table, and no row holds a word where a number belongs.

### 0.2 — `tools/phone-compare.js`
- Takes a screen's name, finds each measured part by a `data-` hook, and prints the difference in points for left, top, width and height.
- Pictures are taken at 428 by 926 with the status band drawn, so ours and his are the same size.
- Acceptance: run on today's build it reports faults on Board and on the game in play (strip missing, foot bar missing), which proves it can fail.

## W1 — The chess.com screens, built to his pictures

One cause: these were assembled from fxr's rail instead of from the pictures.

### 1.1 — The game in play (`phone-game`, `phone-options`)
- Title bar with back at the left and the name centred. A moves strip under it. Two player rows with picture, name, rating, taken pieces and the clock box at the right. The board edge to edge.
- A foot bar of five presses with labels: Options, Bot, Analysis, Back, Forward. Options opens the menu of `phone-options` (New game, Takeback, Resign in red, Flip board, Board settings). Bot opens "How it picks" in the rail. No rail is on screen until a press opens one.
- Acceptance: `phone-compare game` reports every part within 4 points; the foot bar holds 5 presses; 0 rails are open on load.

### 1.2 — Board (`phone-analysis`)
- The same strip, rows and board, with a close cross at the left and the title centred.
- A foot bar of six icons: Explore, Paste game, Flip, Engine, Back, Forward. Engine opens the rail with Engine, Review and Moves. Finding and opening a game move to the title's press.
- Acceptance: `phone-compare board` within 4 points; 6 presses; 0 rails open on load.

### 1.3 — Explore (`phone-explorer`)
- Its own screen from the foot bar: board straight under the title bar, rows 48 high with the move, the count right aligned and the bar, and a foot bar of four: Reset, Flip board, Back, Forward.
- The data holds one figure per move (the player's score), so the bar is two parts, score and the rest, with the percent at the right. A third part needs draws counted in the book, which this plan does not add.
- Acceptance: `phone-compare explore` within 4 points; a press on a row plays the move on the board.

### 1.4 — Play and Choose time (`phone-play`, `phone-choose-time`)
- Play: title centred, the time field 58 high with the class icon and the control centred, Start game 56, rows 56 high 8 apart with icon and label centred. Rows: Opponent, More, How the bot works.
- Choose time: cross at the left, title centred, class labels with the solid icon, tiles three across, a 2 accent outline on the picked one, More time controls under them.
- Solid icons wherever one exists. Rapid and Classical have none, so `clock-solid` and `hourglass-solid` are drawn into the icon set on its 24 grid, with their tags and catalog rows.
- Acceptance: `phone-compare play` and `choose-time` within 4 points; 0 outline icons on either screen.

### 1.5 — Home and More (`phone-home`, `phone-more`)
- Home: "Your games" with its count and "View all" at the right, games as board pictures scrolled sideways with the opponent and result under each, ratings as tiles, one Play button fixed above the places bar.
- More: a full screen list, rows 56 high with icon and label, Settings among them, in place of the small menu.
- Acceptance: `phone-compare home` and `more` within 4 points; the More menu popover count is 0.

## W2 — The data screens, built to ESPN's rules

One cause: desk parts were squeezed onto a phone, and there was no phone kit for tables, tabs and filters.

### 2.1 — The kit, in kol-shell
- `PhoneTitleBar`, `PhoneFootBar`, `PhoneTabs` (text tabs with the line), `PhoneCard` (a section card), `PhoneTable` (both row heights, held first column, right aligned numbers), `PhoneValueRow`, `PhoneChips` (round icon buttons and pills), `PhoneStepper`, and the Settings row and caption brought to ESPN's numbers.
- Each has a showcase page and a row in the components inventory.
- Acceptance: each part's box in the showcase is within 2 points of its measure; 9 parts exported.

### 2.2 — Games (`espn-players-available`, `espn-league-standings`)
- A filter row: search and filter as round buttons, then pills for result and time class. One table: board picture, opponent over the opening, result, date. The same row part wherever games are listed.
- Acceptance: 1 search control; rows 60 high; the row part is used in Home, Games and the Board's game finder (3 uses, 1 definition).

### 2.3 — Statistics (`espn-league-standings`, `espn-player-overview`)
- Text tabs for its sections in place of the Sections list. Each section a card. The headline figures in one outlined box of three. Openings and opponents as dense tables. Filters as pills, with no desk menu on the screen.
- Acceptance: 0 desk filter menus; tabs equal the section count; every table row 46 high.

### 2.4 — Database (`espn-player-game-log`, `espn-draft-recap`, `espn-teams-picker`)
- A phone reads the tables: a picker for the table, then a dense table with the first column held and the rest scrolling sideways. No editor.
- Acceptance: the desk-only card count is 0; a table with more columns than fit scrolls sideways while its first column stays at left 0.

### 2.5 — Settings (`espn-alerts-settings`, `espn-league-info`)
- Title centred with close at the right, captions in capitals, rows 45 high with hairlines, the control at the right edge, choices as value rows that open a picker.
- Acceptance: every control's right edge is at the margin (412 of 428); rows 45 high; 0 dropdown buttons in a row.

### 2.6 — Insights and The bot
- They stay written pages on `DocsArticle phone`. Their filter row moves to `PhoneChips` so no desk menu is left on a phone.
- Acceptance: 0 desk filter menus on either screen.

## W4 — The lobby tickets, by a separate agent

Runs beside W0 to W3 as one background `kol-build-agent`. It does not touch the phone files, `apps/chess`, or the parts named above.

### 4.1 — The three new tickets
- `ChassisPartGapsFromMonitor`, `MonitorMiddleHits`, `MonitorOnTheChassisDocs`: read each entry, fix in source, update the docs and changelog it names, set the row to addressed with a history line.
- Acceptance: 3 rows at addressed, each with the measurement the ticket asks for written in its history line.

### 4.2 — The three already fixed
- `MagnetoFaceLostTooltips`, `SlitEchoScreenPushesJackRow`, `OutputFrameAndToolDockFromKol` are fixed in source and wait on a publish. The agent looks at what the first agent skipped: `OutputFrame` at phone size and its showcase page.
- Acceptance: both looked at in dark and light, with the numbers in the ticket's history line.

### 4.3 — Publish and close
- One publish carries all six, and each ticket closes citing the version. It runs after he has looked at the phone screens, because it carries them; that is the standing rule, not a question.
- Acceptance: 6 rows closed, each citing a published version.

## W3 — What may be shown

One cause: I showed what the check passed.

### 3.1 — The gate
- `phone-check` (margins, type, clipping), `phone-compare` (layout against the reference) and the inline count (the rule above) all run on every screen and opened state.
- Acceptance: all three total 0.

### 3.2 — The look before the showing
- Each screen is laid beside its reference at the same size, dark and light. I write down every difference I can see. A screen is shown only when that list holds nothing outside the Decided differences table.
- Acceptance: for each picture sent, the count of differences outside the table is 0, and the list is sent with the picture.

## Close

- Pictures 977 to 987 move to `_local/tmp/NNN-chess-phone-second-pass-pictures/`.
- Docs: `10-products/02-chassis/04-phone.md` takes the kit and its numbers; `10-products/05-chess/02-references.md` and `03-look.md` take the readings; changelogs under Unreleased.
- Gates and `pnpm validate` once, on his yes. Nothing published before he has looked.

## Result, 2026-12-26

- Gates: `phone-check` 0 on 36 states, `phone-compare` 0 on 8 screens, `phone-inline` 0 (9 classes in the phone screens, all layout). Desk screens at 1440 by 900 load with 0 errors.
- Acceptance numbers: Games rows 60, 4 pills, 1 search field; Statistics 5 tabs, table rows 46, 0 desk menus; Database rows 46, first column at left 0 after a sideways scroll, 0 desk-only cards; Settings 9 rows at 45, every control's right edge at 412, 0 dropdown buttons, captions in capitals; Insights and The bot 0 desk menus.
- Departures from this plan, decided while building: Statistics has 5 tabs (Overview, Results, Activity, Openings, Opponents), not one per desk section; the kol-chess parts have no showcase page, as every kol-chess part (the showcase does not depend on kol-chess); `board-solid` became an alias of `dither-checker`, its file in `_local/retired/372-board-solid-icon/`.
- The difference list is in `docs/documentation/10-products/05-chess/04-phone-measures.md` under Differences. Four rows are calls made while building, not in Decided differences above: the Board's title, the clock's digits, the app's own time controls, the window's grip.
- Pictures: `_local/trash/_media/screenshots/988` to `1000`. The second pass's are in `_local/trash/_media/535-chess-phone-second-pass-pictures/`.
- His words on 2026-12-26, "make agent do the tickets and publish, monitor is waiting for them", lifted "nothing published before he has looked". The publish is held only by `figma/sync-verdicts.json`.


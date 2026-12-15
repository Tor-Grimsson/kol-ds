# Plan — Chess: A is Kolbox, B is the live site, Home is a dashboard

**Status:** built 2026-12-14 (goal loop, no checks run). W2.3 stays TALK.

**Raised:** 2026-12-14 (his words and pictures: `docs/operations/07-apps-tier/13-chess-review.md`), his words on the W7 Overview (`/a`, a list of games): *"this is home? I dont agree with this. this should be 'games' or something. I would rather have home like chess.com is … so some sort of dashboard"*, with chess.com's `/home` scrolled top to bottom (Play Online, the three tiles, Your Games, Game History, Stats). And before it: *"you would just change the theme in settings, default would be fxr, and /a would be the chess repo right?"*
**Status:** DRAFT — 2026-12-14.
**Reference (his walk of chess.kolkrabbi.io, 2026-12-14):** the live site is B, and the spec for what every screen holds. Overview is a landing (27,200 games, one database; the four stages; links). Board (Game Analysis) has tabs Controls, Engine and Review, a Games button that opens the archive browser (month scope, load, filters, Load here), and beside the board his record block: Setup position (piece set, board theme, the piece palette), the game picker with its star, Material, Notation, Move n/N and the playback row. Play is New game plus an opponent grid (Me, the GMs, Engine only). Database has tabs Query, Browse and Learn. Statistics and Insights are dashboards; The bot is the essay. Playback stalls after one move on the live site too.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §12 (fxr is the origin; reference pictures are for logic, never the look). KOL parts only (§10). RAIL, KOL. Tailwind first. No comments. Never delete: `_local/retired/`. User-facing copy moves verbatim.
**How a phase closes:** the acceptance line, read by him. No checks and no pictures unless he asks (his ruling 2026-12-14: *"no checks"*).

## W1 — A is Kolbox, B is the live site, the Style is a setting
His word, 2026-12-14: *"I think kolbox is /a and old site is /b because we are migratiing from it, but only when kolbox can actually respect the setup."* B is what A migrates from: B retires only when every A screen holds what its B screen holds.

### 1.1 — B back to the live site
- `/b` draws chess.kolkrabbi.io exactly as it is live, screen for screen (the reference above); the source is the chess repo's screens as they were before W7 (`_local/retired/218-chess-pages-before-rails/`: `Shell.jsx` on AppShell, `App.jsx`, `LandingPage.jsx`, `SettingsPage.jsx`, `PlayLobby.jsx` and Play's page parts), restored into `apps/chess/src/b/`.
- `/a` keeps the W7 frame and screens: Kolbox, fxr's two rails.
- **Acceptance:** `/b` renders AppShell's nav rail and no `RailSwitcher`; `/a/*` renders the switcher on every screen but Home.

### 1.2 — Style chosen in Settings, Kolbox by default
- Neither frame pins a Style: both read the saved one through `useStyle('kolbox')`, and the Settings window shows the Style row.
- **Acceptance:** with nothing saved, both `/a` and `/b` carry `data-theme-variant="kolbox"`; picking Default in Settings changes it on both.

## W2 — Home is a dashboard (A)

### 2.1 — The list leaves Home for a place called Games
- Today's Overview list (filters, list and grid, the Game rail) moves to `/a/games` unchanged; `HomeRail` gets a Games place after Home, and Overview is renamed Home.
- **Acceptance:** `/a/games` draws the list with its four filters; `/a` no longer draws a table of games.

### 2.2 — The dashboard, from chess.com's home, in KOL parts
Inside `CatalogHome`'s browser, beside `HomeRail`, top to bottom:
- **Head row:** the player's name and avatar; at the right the archive's span (games, months), where chess.com shows the streak.
- **Play card:** time class picks (3 min, 10 min, 3 days and Unlimited, from `timeControls.js`), Start game (Play with that control), then Play the bot (Me) and Play an engine; beside it three tiles, each a board and one button: the latest game's final position with Review game (Board), the next lesson from the Database with Next lesson, and the top Insights finding's position with See insight.
- **Your games:** the six latest games as boards with the opponent and the time class, View more games to Games.
- **Game history:** five rows (both players with ratings, result, moves, date, Review, star), View all games to Games.
- **Stats column** at the right: Games, then the latest rating per time class (Blitz, Rapid, Bullet, Daily) with the row opening Statistics.
- Left out, nothing in the archive feeds them: ads, Friends, Activity feed, the streak, Daily puzzle.
- **Acceptance:** every number on the page equals the same number on Statistics or Games for the same games; each button lands on the screen it names; 0 parts drawn outside KOL.

### 2.3 — Daily position — TALK
- chess.com's Daily puzzle has no source here. A stand-in would be a position of the day from the archive's own blunders (the Review marks). His call whether it belongs.

## W4 — Board's right rail fits without scrolling (A)
Raised 2026-12-14 on the Board rail (Engine tab: Engine, then Opening with every repertoire open): *"this is quite busy also … you have to scroll down? I mean you could tab it or fold it somehow so its less busy?"*

### 4.1 — Three tabs, one subject each
- The row tabs become his: Controls, Engine and Review (`screens/Analysis.jsx` `TABS`). Controls holds the record block (W6.2); Opening leaves the Engine tab for a fold under it.
- **Acceptance:** each tab holds one section; the Engine tab is no taller than the rail.

### 4.2 — Each repertoire folds, closed unless it is in play
- In the Opening tab, every opening in `OpeningAutopsy rail` is a foldable `LabeledControlSection variant="editor"` titled with its name and colour; only the one the board's game is in starts open (none on the start position).
- Its move table shows the top 5 rows, then a More row opens the rest.
- **Acceptance:** on the start position the Opening tab draws the opening line and closed folds only; on a King's Gambit game the King's Gambit fold alone is open and draws at most 5 move rows until More.

## W5 — Board screen, thought through (A)
Raised 2026-12-14 on `/a/analysis`: *"it seems not throught out"*; *"incorrect focus, both why is it yellow? and focus ring should NEVER come unless you press tab"*; *"text highlighted on the board and blue foucs, so there are competeling themse? also never highlight text like this"*; *"same icon two times setup position and then small button ? paste game? … that looks buggy"*; *"overscroll sholud be disabled"*; *"these are no radius on corner?"*; *"I dont get the yellow vs blue bug"*.

### 5.1 — Left rail says each thing once
- Variations repeats the main line that Moves already shows: Variations draws only side lines, and is hidden when the game has none.
- Games shows the title row only, and the title row (`Biskupstunga vs DAR…`) is not repeated as the selected row.
- **Acceptance:** on a game with no side lines the left rail has two sections, Moves and Games; no move appears twice in the rail.

### 5.2a — Kolbox is blue on the chess page
- His word, 2026-12-14: *"yellow is not kolbox, kolbox has blue, been blue for a while. since fxr which is kolbox and uses blue"*. The yellow is the Kolkrabbi brand accent, `--kol-accent-primary: var(--kol-color-yellow-300)` in `packages/framework/kol-brand-color.css:4`, which the chess app imports (`apps/chess/src/index.css:9`) and which beats Kolbox's `#0c8ce9` there. fxr imports the same file and stays blue: the cause is how the chess page stacks it, found by comparing the two before any edit.
- **Acceptance:** under Kolbox dark, computed `--kol-accent-primary` on the chess page's html is `#0c8ce9`, the same as fxr's; no yellow fill or ring anywhere (Export, the dock).

### 5.2 — One focus language, keyboard only
- Every ring in the chess app comes from `:focus-visible` with the KOL focus token; a mouse click draws none (the yellow ring on Pause, the blue ring on a board square).
- The pressed state of a dock toggle is the KOL pressed fill, not an accent ring.
- **Acceptance:** after a mouse click on any dock button or board square, `getComputedStyle(el).outlineStyle` is `none` and `box-shadow` carries no ring; after Tab it carries the KOL focus ring in the theme's one focus colour.

### 5.3 — The board selects no text
- Rank and file letters, pieces and the dock are `select-none`; drag-selecting across the board highlights nothing.
- **Acceptance:** after a drag across the board, `getSelection().toString()` is empty.

### 5.4 — The dock says each verb once
- Setup position and Paste game share one pencil icon, and Paste game is a stray labelled button: Paste game moves to the File menu (it is already there), Setup keeps the pencil alone.
- **Acceptance:** the dock has no label text and no icon twice.

### 5.5 — The page does not overscroll
- `overscroll-behavior: none` on the chess app's html, body and every rail scroller.
- **Acceptance:** computed `overscroll-behavior` is `none` on html, body and each rail body.

### 5.6 — The switcher's items carry the KOL radius
- The active and hover fills in the switcher (the left icon rail) are square; they take the KOL item radius as fxr's do.
- **Acceptance:** computed `border-radius` of an active switcher item equals fxr's.

## W6 — Playback, and his record block (A and B)
Raised 2026-12-14: *"play doest work, it plays one move then freezes"*, then on the live site *"press play … ahh it stalls here too"*, and *"this block holds the chess info … its not perfect, but I designed it to hold notation"*.

### 6.1 — Playback runs to the end
- Play on the playback row advances one move and stops, on the live site (B) and in A: the cause is in the shared playback code, found before any patch.
- **Acceptance:** Play from move 0 of a 26-move game reaches 26/26 with no further input, one move per tick, in A and B.

### 6.2 — His record block is A's Controls tab
- The block beside the board (Setup position, piece set and board theme, the palette, the game picker and star, Material, Notation, Move n/N, the playback row) moves whole into A's right rail as the Controls tab; Moves leaves A's left rail.
- **Acceptance:** A's Controls tab holds those seven parts in that order; no move list appears in A's left rail.

## W7 — No mono switch anywhere (ticket MonoToggleNotWanted)
Raised 2026-12-14: *"why is mono a choice? thats very stupid."* Then the kol-website ticket `lobby/inbox/MonoToggleNotWanted.md`, quoting him: *"toggling mono font is not only stupid but a waste of fucking energy"*.

### 7.1 — TG Rot Mono is the mono, the switch is gone
- kol-theme: `--kol-font-family-mono: 'TG Rot Mono', 'JetBrains Mono', monospace` is the one default; the `data-mono` rule retires.
- kol-shell: the Mono row, `kol-mono`, `MONO_OPTIONS`, `useMono`, `applyMono` and `resetMono` retire with their exports. Bump both, close the ticket, receipt to kol-website.
- **Acceptance:** with no attribute and no saved word, a `kol-mono-*` and a `font-mono` element compute `"TG Rot Mono"` first; the Settings window has no Mono row; `grep -rn "data-mono\|kol-mono\|useMono" packages/` finds nothing live.

## W3 — Docs
### 3.1 — The sitemap and the plan record it
- `docs/operations/07-apps-tier/12-chess-sitemap.md`: A as Kolbox (Home the dashboard, Games the list), B as the live site, and the rule that B retires when A holds all of it.
- **Acceptance:** the sitemap's Lookup has a Games row and its Home row names the dashboard.

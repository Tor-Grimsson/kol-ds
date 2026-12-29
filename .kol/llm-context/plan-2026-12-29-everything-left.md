# Plan: Everything left

**Raised:** 2026-12-29, by him: "wrap everything remaining to a NEW /p". Points verbatim: P50, P55 and P80 in `docs/operations/14-reviews/02-2026-12-29-second-round.md`; the four tickets in `lobby/inbox/`.
**Status:** Built and published, 2026-12-29, all 15 lines: kol-framework 0.98.0, kol-shell 0.192.0, kol-folio 0.24.2, installed in nine apps. No check ran and nothing was looked at, on his word. Open: everything under His. Record: `docs/operations/09-phase-log/2026-12-29-everything-left.md`.
**Shape:** W › phase › list.
**Laws carried:** Only KOL's own parts, fixed in KOL and never in an app. A change is set one time and every app gets it by the update. An old name works until the apps that use it have moved. Nothing is deleted, it moves to `_local/retired/`. The word is mobile, never phone. An edge surface is a Rail. His copy is not rewritten. A check is sized to the change.
**How a phase closes:** on its acceptance line. One look when the plan closes, motion on a recording.
**Takes over:** "Not in the loop" of `plan-2026-12-29-vcap-and-interface-board.md`.

## The loop

One goal loop, start to end, with no stop for him on the way.

- **His yes** is the message that starts the loop: build the lines below, publish once, and move the apps onto it.
- Take the first open line under The order. Read its phase, then build. Tick a line here and in the goal file in the edit that finishes it, never before.
- After a summary of the conversation, read this file again before going on.
- A line that will not close: write what stands in the way under it, take the next one, and come back to it. It stays unticked.
- A choice the plan leaves open is made by the loop, with one line under the phase saying what was chosen. The smaller change wins.
- **No checks and no pictures, his word.** A line closes when its work is built and the changed files are read against its Closes when line. No `pnpm validate`, no suite, no browser run, no screenshot. The publish skips the packages' own check, as on 2026-12-28.
- Work in another repo is tried on the packages here before the release: `node tools/try.mjs <app>`.
- No git, no installs of tools, no new code comments. A server the loop starts is stopped by its own PID. No app or file is opened on his screen.
- A component that changes has its catalog doc and showcase page changed with it, and its package a version and a changelog line. Figma that is now owed goes in `.kol/llm-context/figma-owed.md` and is not told to him.
- The loop builds nothing under His.
- vcap's look, chosen: the landing page is KOL's `AppLanding` with vcap's own words, the options page is the settings rows every app has.
- The board's look, chosen: pixels, as the old screens. Fine lines are a later switch.

### The order

- [x] 2.1 A wikilink reads the same everywhere
- [x] 2.2 A long path stays in its card
- [x] 2.3 Keys in a table are drawn as keys
- [x] 2.4 One new document is one file
- [x] 3.1 One frame, one name
- [x] 7.1 The ledger and the old plans say what is true
- [x] 4.2 vcap's two pages
- [x] 4.3 vcap in the showcase's Tools
- [x] 5.2 The widgets
- [x] 5.3 The board
- [x] 5.4 The board leaves Labs
- [x] 8.1 The publish
- [x] 3.2 The apps on the name
- [x] 8.2 The apps on the release
- [x] 8.3 The record of it

## His

Outside the loop. Nothing here is built or run before his word.

- 1.1 The nav on his iPhone
- 1.2 The checks that never ran, 2.5's click among them
- 6.1 His wishes for chess

## W1: His iPhone

### 1.1: The nav stands right in the installed app (P51)
- The fix is published in kol-framework 0.97.1 and no installed app has been seen with it. He opens chess once it is online.
- If it is still high, the icon is removed and added again. If it is high after that, the fix in `headApp` is wrong and is done again.
- In the same look: the see-through top, and Monitor's rack.
- **Closes when:** in his screenshot of chess the nav ends 21 from the foot of the screen.

### 1.2: The checks that never ran
- Not run on what is published now: `pnpm validate:render` (it skipped every app as clean), fxr's full suite, Monitor's docs site and Slit-Echo checks, a build of the seven apps other than chess, Media against its live server, and a click on the desktop `...` buttons that open at the pointer.
- Not tried: a real iPad or Pencil.
- Each is a full run, so each waits for him to ask.
- **Closes when:** each line has a result or his word that it is not needed.

## W2: Four small faults in Docs and Folio

### 2.1: A wikilink reads the same everywhere (DocsSiteWikilinksAndLongPaths 1, FolioTableWikilinks)
- One cause: three places take a wikilink apart, each in its own way. `headingsIn` in kol-shell misses `[[page|label]]`, and Folio's `shelf.js` keeps the backslash of `[[page\|label]]`.
- Both use kol-framework's reading in `markdownForms.js`.
- **Closes when:** the On this page entry for `## 2. tmux → [[10-tmux-help|help]]` shows "help" and jumps to its heading, and `[[01-sleeves\|Sleeves]]` in a Folio table opens the page.

### 2.2: A long path stays in its card (DocsSiteWikilinksAndLongPaths 2)
- `DocsCards` breaks a long word.
- **Closes when:** a card with one 80-character path leaves the page no wider than 390 at 390.

### 2.3: Keys in a table are drawn as keys (DocsKbdInTables)
- In a table whose first column is headed `keys`, each key in that column is a `Kbd`, and a typed command stays text. The markdown is not changed and no app passes a prop.
- He took either look, `Kbd` or a token. `Kbd` is chosen, since it is what the rest of KOL shows a key with.
- **Closes when:** `~/.dotfiles/ref/tmux.md` in `DocsSite` shows its keys as `Kbd`, and a table with no `keys` column has the same HTML as before.

### 2.4: One new document is one file (FolioWriterCreatesTwice)
- The autosave timer is cleared by a save, and a late one uses the file that was just made.
- **Closes when:** typing and then ⌘S at once calls `client.create` one time, and typing on after it still saves by itself.

### 2.5: The desktop `...` closes on a second click
- Published in kol-component 0.475.1 and never clicked on the desk, where the menu opens at the pointer.
- One look in fxr at 1440: Home's card `...`, a folder's title menu, and Library.
- **Closes when:** on each of the three the first click opens the menu, the second closes it and the third opens it. A fault found is fixed in KOL's `Menu`.

## W3: Classic (P55)

### 3.1: One frame, one name
- App shell, App hub and App studio become Classic. One component, `AppClassic`, with a switch for what each step adds: Frame, With pages, With studio. The words are agreed; the component's name follows `AppLanding`'s form.
- `AppShell`, `AppHub` and `AppStudio` stay as old names of it, each with a row in `docs/operations/01-release/04-retirements.md`.
- The showcase page, the docs and the names page say Classic.
- **Closes when:** the showcase has one entry named Classic with the three steps on its switch, and no showcase page or docs page outside the records says App shell, App hub or App studio.

### 3.2: The apps on the name
- Who uses them: kol-branding (`apps/brand`, five apps, and `apps/workspace`), kol-mirror, and `apps/layouts` and three showcase blocks here. fxr, chess, Monitor and the website use none.
- Done after 8.1, on the published packages.
- **Closes when:** no app imports an old name from kol-shell.

## W4: vcap in KOL (P80)

### 4.1: A picture of its two pages (not made, his word 2026-12-29)
- He has not seen them. One picture each of the landing page and the options page, now and in KOL, side by side.
- The landing page is `~/dev/projects/kol-chrome-vcap/web` (Astro), the options page `options/` (plain HTML). Neither uses a KOL package today.
- The proposal: the landing page is KOL's `AppLanding` with vcap's own words, and the options page is the settings rows every app has.
- The KOL side is a draft in `_local/tmp/`, built on the real parts. vcap's own files are not changed.
- **Closes when:** two pictures are in `_local/screenshots/`, each with the page as it is and as it would be. His yes to them is 4.2's start, outside the loop.

### 4.2: The two pages
- Built as agreed, on the published packages, with the text copied word for word. The zip is still made by the landing page's build, and the extension loads no script from outside.
- The old pages move to vcap's own `_local/retired/`.
- **Closes when:** both pages draw only KOL parts, the build makes the zip, and every setting on the old options page is on the new one and is kept after a reload.

### 4.3: vcap in the showcase's Tools
- An entry beside Pulse and Database CLI: what it does, `vcap.start()`, and the way to vcap.kolkrabbi.io.
- **Closes when:** Tools lists three.

## W5: The interface board in fxr's Labs (P50)

A type in Labs, working name Interface: a grid, and in each slot an animated widget from `~/dev/projects/kol-lofi-ani/src/synth`. He agreed with Labs as its place.

### 5.1: A picture of the board (not made, his word 2026-12-29)
- Two pictures of one board in Labs, with its grid, one slot picked and the rail: in pixels as the old screens, and in fine lines as his picture 93.
- It also shows how a slot is picked, swapped and resized, since Labs has no press and drag for slots today.
- A draft in `_local/tmp/` beside fxr's real Labs chrome, with three of the old widgets running in it. fxr's own files are not changed.
- **Closes when:** the two pictures are in `_local/screenshots/`. His pick is 5.2's start, outside the loop.

### 5.2: The widgets
- The old widgets are p5 sketches and pieces of HTML. Each is drawn again on fxr's canvas from a time and a size, so it can be exported and loops clean.
- The first set: radar, spectrum, gauge, waveform, level stack, map, tape reel, sequencer. Each has its own knobs in the rail.
- **Closes when:** each widget's first and last frame of a loop are the same picture, and the same time and size give the same picture twice.

### 5.3: The board
- Choose a grid. Press a slot to choose its widget, drag to swap or resize, and shuffle the slots that are not locked. A new ratio lays the board out again.
- On mobile it is KOL's `MobileWork`: the board over the Rail, a slot picked by a tap.
- **Closes when:** at 1:1, 4:5, 9:16 and 16:9 no slot overlaps another or leaves the board, and a saved board opens the same.

### 5.4: The board leaves Labs
- It opens in the Editor as one layer and exports as a picture and as video. Its page is in fxr's docs.
- **Closes when:** the layer in the Editor is the same picture as in Labs at the same time, and an exported loop is watched through on a recording.

## W6: Chess, his next wishes

### 6.1: Play, a coach and the database (TALK)
- Six points, logged in his words and not started: the opponent's name and rating, is it the bot and how strong, a coach, lessons, game review, new games in the database.
- They are in `~/dev/projects/kol-chess/docs/operations/03-play-coach-and-database.md`. The work is the chess repo's, with a plan of its own there.
- **Closes when:** he says go, and the chess repo has its plan.

## W7: The records

### 7.1: The ledger and the old plans say what is true
- Receipts in `lobby/INDEX.md` that show work owed here and are done: `KolRelease1217-atlas` (Atlas is off the consumer list since 2026-12-25), and three that waited for packages published on 2026-12-25 (`CatalogPageBrowserToCatalogFrame-fxr`, `AppFloatNavToPhoneNav-fxr`, `TabsRowStackedLeaves-monitor`).
- Seven plans still read DRAFT or READY and were built: `chess-board-rail`, `chess-board-panel`, `chess-fourth-pass`, `chess-fifth-pass`, `chess-phone-and-parts`, `chess-phone-second-pass`, and `blocks-toolbar`, which P53 of the second round built.
- `plan-2026-12-27-chess-one-app.md` reads "Open: the release". It went out with the later publishes.
- **Closes when:** no receipt shows work owed here, and no plan from 2026-12-25 on reads DRAFT, READY or Open, other than this one.
- Done 2026-12-29: four receipts moved to the history, nine status lines corrected. Two plans keep an open line that is Figma's, kept in `figma-owed.md`.

## Waits on something outside

- **Pulse's goals and funnels** (`plan-2026-12-28-pulse-screens.md` W5): no events are recorded yet, so every box would be empty.
- **TG Rot Mono's `@`**: kol-foundry has the ticket `RotMonoAtTiny`. When it comes back, the two woff2 files are copied into `public/fonts/tg-typefaces/`.
- **Tickets filed to other repos** come back by themselves: `TypeLabOnKolParts`, `AppRailNewLook` (mirror, branding), `ResumeBuilderInFolio`, `ButtonSevenLooks` (branding, fxr), `OldColourNames` (fxr, website, mirror, monitor), `MinimizedUI`, `SignInProtocol-fxr`.

## W8: The release

### 8.1: The publish
- W2, 3.1 and whatever 2.5 fixed go out together: versions, changelogs, the packages in order, the shipped list.
- **Closes when:** every changed package shows its new version on npm.

### 8.2: The apps on the release
- fxr, chess, Monitor, web, media, metric, cli and record take the new versions.
- **Closes when:** each has them installed.

### 8.3: The record of it
- The four tickets are closed in the lobby with their receipts, the phase log has its entry, and this plan's Status says what is built and what is his.
- The last message to him: what changed, in a few lines.
- **Closes when:** `lobby/inbox/` is empty and every line under The order is ticked.

## PARKED

None.

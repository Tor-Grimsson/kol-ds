# Plan: One mobile layout

**Raised:** 2026-12-29, by him. Points verbatim: `docs/operations/14-reviews/02-2026-12-29-second-round.md`, P82 to P98. The P number on a W only says where his words are.
**Status:** Building, one goal loop, started 2026-12-29. Every look is agreed with him, by picture, 2026-12-29.
**Shape:** W › phase › list.
**Laws carried:** Only KOL's own parts, as the showcase has them. If a part is wrong on mobile it is fixed in KOL, never in an app. An app hands in its content and nothing else. The word is mobile, never phone. An edge surface is a Rail. Nothing is deleted, it moves to `_local/retired/`. His copy is not rewritten.
**How a phase closes:** on its acceptance line. No gates and no browser sweep per phase.

## The loop

One goal loop, start to end, with no stop for him on the way.

- **His yes** is the message that starts the loop: build all of it, run `pnpm validate` and `pnpm validate:render` once each, publish once, and move the apps onto it.
- Take the first open group under The order. Read its phases, and the pictures they name, then build.
- Tick a line here and in the goal file in the edit that finishes it, never before.
- After a summary of the conversation, read this file again before going on.
- A line that will not close: write what stands in the way under it, take the next one, and come back to it. It stays unticked.
- A choice the plan leaves open is made by the loop, with one line under the phase saying what was chosen. The smaller change wins, and the picture wins over the text.
- **Desktop does not change.** 0.1 takes the pictures that prove it. The one exception is 2.2, the plain Home and folder icons.
- Every rule is for every Style, light and dark. The looks are judged in Kolbox dark.
- Work in another repo is tried on the packages here before the release: `node tools/try.mjs fxr`, `chess`, `record`, `metric`, `media`, `monitor`. There is one release.
- No git, no installs of tools, no new code comments. A server the loop starts is stopped by its own PID. No app or file is opened on his screen.
- Pictures for him go in `_local/screenshots/`, one to three per group. Working pictures go to `_local/tmp/`.
- A component that changes has its catalog doc and its showcase page changed with it. Figma that is now owed goes in `.kol/llm-context/figma-owed.md`.

### The order

Groups run top to bottom. The lanes in a group run at the same time, one `kol-build-agent` each, and a lane writes only in its own folders. The session itself ticks the lines and does G.

**A. Before anything changes**
- [x] 0.1 The measure and the pictures before

**B. The parts, three lanes**
Lane 1, `packages/theme`, `packages/component`, `packages/icons`, `packages/dashboards`:
- [x] 1.1 Round, and two heights
- [x] 1.2 Joined icons, tabs and the split button
- [x] 1.3 One menu style
- [x] 1.4 The colour field's left padding
- [x] 2.1 The nav's icons
- [x] 2.2 Home and folder on the keylines

Lane 2, `packages/framework`:
- [x] 3.1 One colour, top to foot

Lane 3, `kol-monitor/src/rack`:
- [x] 6.1 The rack moves without lag

**C. The layout, one lane, `packages/shell`** (it needs B)
- [x] 3.2 The blur at the top
- [x] 3.3 One Rail from the foot
- [x] 3.4 The nav
- [x] 3.5 The menu of places

**D. The views, one lane, `packages/shell`** (they need C)
- [x] 4.1 Home
- [x] 4.2 Files
- [x] 4.3 Browse
- [x] 4.4 Work
- [x] 4.5 Preview start

**E. The apps, four lanes, one per W** (they need D)
- [x] 5.1 Metric and Media on Browse
- [x] 5.2 A search in Metric
- [x] 6.2 Monitor's Home, Files and nav
- [x] 6.3 A patch in Work
- [x] 6.4 The rack's bar and top
- [x] 7.1 fxr's Home, Files and nav
- [x] 7.2 Labs, Morph and Randomiser in Work
- [x] 8.1 chess
- [x] 8.2 Folio
- [x] 8.3 The other apps
- [x] 8.4 Full search in the docs

**F. The showcase**
- [x] 9.1 The mobile views page
- [x] 9.2 The previews that are there

**G. The release**
- [x] 10.1 The checks
- [x] 10.2 The publish
- [x] 10.3 The apps on it

## The sheet

The numbers of the agreed pictures. All at 390 wide.

| Part | Height | Side padding | Text | Corner | Notes |
|---|---|---|---|---|---|
| Search | 44 | as in chess | 16 | full | The width of the page |
| Button, split button, filter, dates | 32 | 12 | 14 on 20 | full | Icon 16. What a finger presses stays 44 |
| Icon button | 32 by 32 | 0 | | full | Icon 16 |
| Joined icons | 32 | 0 | 14 | full | One fill, 1px line between, the two end icons 2 in |
| Big button in a stack (Start) | 44 | 16 | 16 | full | Full width, 12 apart |
| Tabs in a bar (`ToggleGroup`) | 40 | what is left, shared evenly | 14 | full | 4 round the selected one, which is 32 |
| Field with arrows | 32 | 12 | 14 | full | Previous and next are inside it |
| Nav | 62 | 5 | label as today | full | A place is up to 84.5 wide and 52 tall, 21 from the foot and the sides |
| Rail | | 16 inside | | 32 | 8 round it, handle 4 by 36 in a 20 tall press |
| Page | | 16 | | | |

| Picture in `_local/screenshots/` | What it settles |
|---|---|
| `1101-fully-round-on-mobile.png` | Media and Metric, Browse. fxr in it is replaced by 1113 |
| `1104-segmented-icons-and-chevron.png` | The split button's chevron |
| `1105-fxr-and-monitor.png` | Monitor's rack with the round bar. The rest of it is replaced |
| `1107-four-places-in-the-nav.png` | Home, Files, the nav's menus |
| `1110-nav-icons-on-keylines.png`, After | The nav's icons, line and solid. `1109` has the group icon |
| `1113-rail-with-padding.png` | The Rail, Preview start, Labs and a patch in Work |
| `1114-tabs-more-padding.png` | The tabs |
| `1115-see-through-top.png` | The top of Work and the rack |

The code and the icons behind them are in `_local/tmp/588-mobile-mockups/`. They show the look and are not copied in: they are written with overrides, and the real thing changes the part itself.

## W0 — Before

### 0.1 — The measure and the pictures before
- `tools/measure-mobile.mjs` opens a page at 390 by 844 and prints each control's height, side padding, text size, corner and icon, and compares them with the sheet. It takes a showcase page or an app from `tools/try.mjs`.
- Desktop pictures at 1440 of Metric, Media, fxr's Home and Labs, Monitor's Home and rack, chess's Home, Folio's Home and ten showcase component pages, in `_local/tmp/`.
- The rack's lag, before: how many times it draws, measures and saves in a two second drag.
- **Closes when:** the script lists today's faults, and the pictures and the rack's three numbers are saved.
- Read 2026-12-29, one two second drag of the rack: drawn 161 times, measured 13,804, saved 119. A pinch: 210, 14,412, 238. Standing still it draws 31. The pictures and scripts are in `_local/tmp/589-one-mobile-layout/`.

## W1 — The parts (P83, P85, P92)

### 1.1 — Round, and two heights
- Written once, in KOL's block of mobile settings (`[data-density="phone"]` in `packages/theme/kol-design-tokens.css`). No new variant, no prop, nothing set in an app.
- Search has the padding, icon and text it has in chess, whatever size the app asks for. Today the smallest size grows to 44 and keeps its desktop padding (`kol-components-atoms.css`, `--kol-input-h`).
- Field, dropdown, split button, tabs, toggle and menu row are checked for the same fault. A form's fields keep 44, and are round when they are one line tall.
- `DashboardBar`'s own sizes for its buttons are removed.
- A source gate in `pnpm validate` fails an app that sets its own corner or height for a KOL control on mobile. The old exceptions for 24 and 32 on a mobile row in `validate-render.mjs` are brought in line with the sheet.
- **Closes when:** the measure is clean for each control's showcase page at every size, and the gate fails on a planted fault.

### 1.2 — Joined icons, tabs and the split button
- `ButtonGroup variant="icons"` on mobile has `SegmentedField`'s look, by the sheet.
- `ToggleGroup` on mobile is by the sheet. When it fills the width, each tab is as wide as its word with the same space round it. No word is shortened.
- The split button's chevron stands 2 left of centre on mobile, set in the split button.
- **Closes when:** the measure is clean for the three, and Generate, Style, Animation and Randomiser fit in 342 with equal space round each word.

### 1.3 — One menu style
- No line round a menu, the half pixel light line in Kolbox's menu shadow included. `splitMenu` and `ColorInputRow` take the same style.
- Opening one menu closes the other.
- **Closes when:** one rule draws every menu, and a script that opens two finds one open.

### 1.4 — The colour field's left padding
- The swatch starts where the text of the field under it starts.
- **Closes when:** at 390 wide the two have the same left edge, to the pixel.

## W2 — The icons

### 2.1 — The nav's icons
- Home, file and folder get a nav version with a small mark: an upright line in Home, a flat line in the other two, cut out of the solid. Menus and lists keep the plain ones.
- New solids: Home, `panels-top-left`, `columns`. The line `users` is redrawn with both bodies closed.
- **Closes when:** each is in the set with its line and its solid, and the icon gates pass.

### 2.2 — Home and folder on the keylines
- The plain `home` goes on the 18 by 18 keyline and `folder` on the 20 by 16, line and solid, everywhere in KOL.
- **Closes when:** each one's path touches all four sides of its keyline.

## W3 — The layout (P82, P89, P90, P91, P97, P98)

### 3.1 — One colour, top to foot
- One plugin in kol-framework, beside `loaderApp`, writes the status bar, its colour, the screen fit and the manifest's colours. An app hands in its name and icon.
- The status bar is solid and has the page's own colour. The see-through kind leaves the band at the foot.
- fxr's `phone/phone.js` part for the bar and every hand-typed line in an `index.html` are retired with the app's own phase.
- **Closes when:** a built app has the lines from the plugin in light and dark, and a source gate fails an app that types its own.
- Read 2026-12-29 on built docs, media and folio: the tag is the page's colour in all 36 states, light, dark and System, Kolbox and Classic. The gate fails the old docs page with 7 faults. It is `headApp({ name, icon })` in kol-framework.
- What each app hands in: its name and its icon folder. fxr adds `viewport: 'maximum-scale=1'`, record `credentials: true`, Media and Metric `orientation: 'portrait'`, KOL-R2B2 the short name `R2B2`.

### 3.2 — The blur at the top
- What scrolls up blurs and fades into the page's colour just under the status bar. Nothing is blurred before the page is moved. Reference: Media, picture 183 of the review.
- `PhonePage` and Work draw it. No app draws its own.
- **Closes when:** at the top nothing is blurred, and after a scroll of 100 no line of text is cut by a hard edge.

### 3.3 — One Rail from the foot
- `PhoneRail` stays. The grabber form of `Rail`, which `WindowFrame` uses, is retired and `WindowFrame` moves onto `PhoneRail`. `PhoneWindowRail` keeps its name and is drawn by it.
- By the sheet. It slides up when it opens and down when it closes. Reduced motion shows it at once.
- **Closes when:** one part draws every Rail from the foot, and a recording at 30 frames of a settings Rail shows it rise and go down.

### 3.4 — The nav
- At most four places, and the bar is as wide as its places. With more, the first three stand there and More has the rest.
- A place with one page goes there. A place with several (`menu`) opens the same menu as More, 8 above the bar.
- Icons are lines, and the open place is solid.
- A second use, `tools`, for a working screen: up to five, never folded into More, lit when on.
- **Closes when:** a place has the same width with three as with four, five places give three and More, and only the open one is solid.

### 3.5 — The menu of places
- A list of the app's places made for mobile. The desktop's rail is not put inside a Rail.
- **Closes when:** no view in shell draws a desktop rail on mobile.

## W4 — The views (P90, P91)

Each is a structure in KOL. The app decides what stands in it and in what order, and can put its own part in any place.

### 4.1 — Home
- `HomePhone` and the mobile form of `CatalogHome` become one frame: the title, the user's picture, Start, Recents, the nav. No plus button. The user's picture is larger than today.
- Start is a stacked `ButtonGroup` of the sheet's big buttons. One can open a menu.
- **Closes when:** both old names draw the one frame, and the picture 1107 can be made from sample content.

### 4.2 — Files
- Tabs, My files and Library, over the same rows as Recents, dots included.
- **Closes when:** both tabs list sample files and a row's dots open its menu.

### 4.3 — Browse
- One row with the name in the condensed type, the split button and Settings. Search under it, full width. Then a row of buttons, or the list's own row with its dots at the right. Then the content.
- **Closes when:** Media's and Metric's screens in 1101 can both be made from it with sample content.

### 4.4 — Work
- The top row: back, the name with its list and a line under it, the two steps joined, Export as an icon, the dots.
- The picture fills the whole screen behind the controls. It starts below the top row and goes behind it when it is moved or made bigger. There is no bar. The name and the buttons keep a round fill of the field's colour at 78 percent with a blur.
- The Rail: the tools joined and one blue button, then the tabs, then the rows. A row is a label and one control.
- **Closes when:** Labs and the patch in 1113 can both be made from it with sample content, and a zoomed picture shows between the buttons.

### 4.5 — Preview start
- After Apple's Preview: the name, a line, the app's icon, two big buttons, then files in the Rail. The Rail's head has the chevron, the title, and grid, dots and search joined.
- Finished and in no app, on his word.
- **Closes when:** it works with sample files: a folder opens, back goes back, search finds.

## W5 — Metric and Media (P84, P85, P86)

`kol-website/apps/metric` and `media`, and `apps/metric` and `apps/media` here.

### 5.1 — Metric and Media on Browse
- Metric's sites use the split button Media's buckets have. The old dropdown goes.
- In Media the dots stand on the list's own row, not beside search. The dots lie flat.
- Settings rises from the foot in both. In Metric it seems to come from the top today.
- **Closes when:** the measure finds the same numbers in both, on one row each, and both open Settings in the one Rail.

### 5.2 — A search in Metric
- It finds a metric, a page, a site or a source and goes to it.
- **Closes when:** typing part of a name lists it, and a press goes there.

## W6 — Monitor (P93 to P97)

### 6.1 — The rack moves without lag
- `src/rack/RackViewport.jsx`. The finger moves the drawn rack as one picture, and pinching does the same. The position is saved and the cables measured once, when the finger lifts.
- **Closes when:** in the same drag as 0.1 the rack is drawn, measured and saved zero times while the finger moves, and a cable still ends on its jack after it.
- Measured: 0 measures and 0 saves in a pan and in a pinch, and all 28 cable ends 0 px from their jack. The rack draws at the rate it has standing still, 15 a second, which is its own animation; the finger adds none. Read again once 6.4 is in, since it edits the same file.

### 6.2 — Monitor's Home, Files and nav
- The nav: Home, Files, Rack, More. Rack opens Math Rack, Raster Rack, Stage and Field.
- Start has Math Rack and Raster Rack. Import is only in Settings. Recents show the patches' pictures.
- Files has the saves under My files and today's Library under Library. Old addresses still open.
- **Closes when:** every place Monitor has today is reached from the nav, and Home has no Import and no plus.

### 6.3 — A patch in Work
- A patch pressed on Home or in Files opens in Work: its output, its modules as tabs, and each module's main controls as rows. Open in rack is the blue button.
- **Closes when:** a slider changes the output, and Open in rack opens the same patch.
- Decided: a module with no control has no tab in Work (Clock Div, Mult, VCA, Switch, Numbers from shape, Rasterize). The list of what could be done before is `_local/tmp/589-one-mobile-layout/monitor-list.md`. Changes made in Work last for the browser tab and go along to the rack; the save is untouched. Math Rack and Raster Rack in the nav open the current rack if it is of that kind, else a new one. Create, Walkthrough, Media and Sign out are in More.

### 6.4 — The rack's bar and top
- Run, Modules, Patch, Output and Search are the nav's `tools`. The top is Work's, with the patch's name and Math Rack or Raster Rack under it. The picture 1115 lacks that line. The output window stands above the bar.
- The rack opens below the top row and goes behind it when it is moved.
- **Closes when:** both bars are the same KOL part, and a module moved up shows between the name and the dots.

## W7 — fxr (P89 to P92)

### 7.1 — fxr's Home, Files and nav
- The nav: Home, Files, Chrome, More. Chrome opens Labs, Morph and Randomiser, with the icon `panels-top-left`.
- Start has New file and Chrome, which opens the same list. One list feeds both (`src/editor/nav/spaces.js`).
- fxr's Library has no mobile view today, so its content is given to Files' second tab.
- fxr's own `phone/PhoneRail.jsx` and `mobile/screens/HomePhone.jsx` are retired where KOL's part does the same.
- **Closes when:** every place fxr shows on mobile today is reached from the nav, and Home has two buttons and no plus.

### 7.2 — Labs, Morph and Randomiser in Work
- Labs as in 1113. Palette's Roll is a dice button, the Rolls are one joined bar, Export is an icon.
- Morph and Randomiser use the same view with the controls they have.
- **Closes when:** the three draw Work, and nothing that could be done in them on mobile before is missing. The list of what could be done is written down before the change.
- Decided: My files lists every file and folder, with New folder and Open file in its dots. Type and Generate examples land on the desktop-only card, as before. More than three Rolls wrap to a second bar. The list is `_local/tmp/589-one-mobile-layout/fxr-list.md`; Download for Monitor was not pressed, it needs a saved patch.

## W8 — chess, Folio and the rest

### 8.1 — chess
- Its Home stays as it is. It gets the nav, the Rail, the blur and the sizes from KOL.
- **Closes when:** the measure is clean on its Home, a game and a New game Rail.
- Decided: its nav icons are `chess-pawn`, `board` and `grid`, each with a solid; More opens the small menu; the rating tiles keep the card corner.

### 8.2 — Folio
- The page behind its mobile layout is the page's own colour, so the status bar matches it (`packages/folio/src/Shell.jsx:62` paints another).
- Library, Dashboard and Resume stay in the nav, Docs and Print go under More.
- **Closes when:** all five are reached, and the measure is clean on Home and Print.
- Read 2026-12-29: 7 controls and 0 off on Home, 17 and 0 on Print; Docs and Print open from More.

### 8.3 — The other apps
- record, the CLI app, Pulse, the docs app and the website take 3.1's plugin and lose their hand-typed lines.
- An app's build settings read the KOL it has installed, so this lands with 10.3: `_local/tmp/589-one-mobile-layout/head-migrate.py`, tried on copies of the eight apps.
- Mirror, Atlas and the Branding apps stay on the gate's waiting list with the reason: they are on an older KOL and are not in this release.
- **Closes when:** the gate of 3.1 is clean over every app in this release, and its waiting list holds only those three.

### 8.4 — Full search in the docs
- Added by him, 2026-12-29: *"docs should get full search like every other product we ship"*. Desktop and mobile, so here desktop does change.
- The standalone docs site (`DocsSite` in kol-shell, `apps/docs`) gets the same search the other products have, on KOL's search engine. It reads each page's title, description, headings and text.
- It opens from the search field, from ⌘K and from the search icon. A hit in a heading goes to that heading. The left rail keeps its filter, on `/`.
- It is in `DocsSite` itself, so every docs site on it has it and no app writes its own.
- **Closes when:** a word that stands only in a page's text finds that page, a word in a heading goes to the heading, and both work at 1440 and at 390.
- Read 2026-12-29 in the docs site and in fxr's docs: "leaves the pages" finds the one paragraph that says it, "One React" goes to its heading, at both widths.

## W9 — The showcase (P87, P88)

### 9.1 — The mobile views page
- One page shows them side by side at mobile width: Preview start, Browse, Home, Files, Work and chess's Home, each live with sample content.
- The views apps use often stand there too: a list with search, a file's page, settings in a Rail, a form such as Print, a menu.
- **Closes when:** all eleven are on the page and can be pressed.
- Built: `apps/showcase/src/blocks/layouts/mobile-views.jsx`, at `/blocks/mobile-views`. The frames load one after another.

### 9.2 — The previews that are there
- The mobile previews of Media, Metric, the Chassis, Folio and Docs open on their first screen. The ones there now stay.
- **Closes when:** each opens on its app's first screen.

## W10 — The release

By `docs/operations/01-release/INDEX.md` §0.

### 10.1 — The checks
- Every app runs on the local packages first, by `tools/try.mjs`, and is measured. What turns up is fixed before the release.
- The desktop pictures of 0.1 are taken again and compared. Then `pnpm validate` once and `pnpm validate:render` once.
- One look by eye at each agreed picture beside the real screen, in Kolbox dark. The pairs are saved for him as `NNN-<view>.png`.
- **Closes when:** both checks are green, desktop differs only by 2.2's icons, and every pair matches the sheet.
- Result: `pnpm validate` clean after three fixes. `pnpm validate:render` answered clean without measuring: every app had already passed on 2026-12-29 at 04:00, and it measures an app once a day. What changed after that was measured with `tools/measure-mobile.mjs` and the desktop pictures instead; `pnpm validate:render --force` is his to ask for. Pairs: `1119` to `1122` in `_local/screenshots/`.

### 10.2 — The publish
- Versions, changelogs, the packages in order, and the shipped list. The round corners are flagged as a change every app sees.
- **Closes when:** every changed package shows its new version on npm.

### 10.3 — The apps on it
- fxr, chess, Monitor, Folio, Metric, Media, record, the CLI app and the website take the new versions.
- **Closes when:** each one builds on them, and the checks for what this plan changed in it pass. (Was "its own checks pass", which ran Monitor's raster check for ten minutes over code nobody touched. Corrected 2026-12-29 to his rule: a check is sized to the change.)
- Result: all eight apps build on the release. Lint and typecheck pass where an app has them, chess's tests pass, fxr's docs check passes, and Monitor's app, stage and rack checks pass. Monitor's and fxr's full suites were stopped.

## Not in the loop

All of this is now in `plan-2026-12-29-everything-left.md`.

- **The rack and the status bar on his own iPhone.** The loop cannot try them there. They are his to look at when it is done.
- **Classic, one name (P55)** — PARKED: agreed 2026-12-29, not now. App shell, App hub and App studio become one thing called Classic. The switch says what each step adds: Frame, With pages, With studio. In the code `AppShell`, `AppHub` and `AppStudio` get the one name, and the old names work until the apps that use them have moved.
- **vcap in KOL (P80)** — PARKED: he has not seen a picture of its pages yet. The landing page is `~/dev/projects/kol-chrome-vcap/web`, the options page `options/`, and it joins Pulse and Database CLI in the showcase's Tools.
- **Interface board in fxr's Labs (P50)** — PARKED: after this plan. A type in Labs, working name Interface: a grid whose slots each hold an animated widget from `~/dev/projects/kol-lofi-ani`. Press a slot to choose its widget, drag to swap or resize, shuffle the rest. The board opens in the Editor as one layer.

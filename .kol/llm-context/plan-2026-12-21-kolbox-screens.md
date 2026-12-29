# Plan — The kolbox apps' screens in Figma

**Raised:** 2026-12-21, his word: "when the plan is done then you can build media folio and metric and others? maybe chess? just make a big plan of kolbox only?". Follows FigmaLibraryForFxrScreens (kol-fxr plan 117), whose method it copies.
**Status:** CLOSED 2026-12-23. All of W1 to W4 built; library published by him 2026-12-23. W1: 54 screens, 157 parts (`_local/retired/412-figma-work/342-kolbox-read/`).
**Found in review:** only chess runs in kolbox by default. Media has kolbox as a setting; folio, layouts and tools pin `classic` in their index.html, and metric falls back to `classic`. "Kolbox only" here means every screen is read and drawn with the kolbox skin switched on, whatever the app pins today (ruling in 1.2).
**Calls made while he was out (2026-12-21), for his review:** the code wins on both open Figma questions: the selected list row keeps the code's field fill (TreeRow, StepList), and FileTable's rows sit with no gap, exempt as Table is. Chess is in; layouts pages kol-fxr's 18 already cover are not drawn twice. TypeInfoSelection's X and Y keys stay text before the Input, the same exception law 5 already gives SelectionBox.
**Shape:** W › phase › list.
**Laws carried:** the KOL Figma law whole (code is the truth; library instances only; app screens 1440×900, fixed, clipped; slots not frames; instance keeps its name; new work in its own section); kolbox skin only; the library is published on his click.
**How a phase closes:** on its measurable acceptance line. The look and the audit happen once, when the plan closes; pictures he is pointed to go in `_local/screenshots/`.

## W1 — Read the apps (what the screens use)

### 1.1 — The screen list — ✅ built 2026-12-21
- Every kolbox screen of media, folio, metric and chess, plus the kolbox chrome pages in layouts (editor, labs, morph, randomiser, rack, notes, studio) and tools (catalog, search, markdown, outline). One row per route, with its app and the state shown (empty, filled, a menu open).
- **Acceptance:** a list in `_local/tmp/` where every route of the six apps is either listed or ruled out with a reason: 0 routes unaccounted for.

### 1.2 — Which screens, in which skin — ✅ ruled by the agent 2026-12-21 (he was out: "you make choices"); both proposals taken
- Proposed: all six apps drawn in kolbox, with the skin forced on for the read (`data-theme-variant="kolbox"`), chess included.
- Proposed: layouts' chrome pages that kol-fxr's 18 screens already cover are not drawn twice; kol-fxr's frames stand for them.
- His ruling decides both before 1.3 runs.

### 1.3 — The parts each screen draws — ✅ built 2026-12-21
- Run each listed screen in the browser and record every KOL part React draws with the props it is given, as kol-fxr did for its 18 (`_local/tmp/074-plan-117/have-and-need.md` in kol-fxr).
- Match each part against the library as it stands after FigmaLibraryForFxrScreens: have, have but missing a variant the code uses, don't have. Nothing that ticket built is listed again.
- A screen that breaks in kolbox (a part with no kolbox look) is a row of its own: fixed in code first, then drawn.
- **Acceptance:** a have-and-need table covering 100% of the listed screens; every part in exactly one of the three columns; a count of screens that break in kolbox (0, or each one named).

## W2 — Close the library's gaps

### 2.1 — Missing variants — ✅ built 2026-12-21
- Each "missing a variant" row gets its values on the one master, from the code; size and spacing as variable modes.
- **Acceptance:** every missing value exists on one set per name; audit clean on the pages touched.

### 2.2 — Missing parts — ✅ built 2026-12-21
- Each "don't have" part built as a component from the code, from library instances, on its tier's page.
- **Acceptance:** every don't-have part is a component; audit clean on it; sizes equal the code.

## W3 — The screens

**Ruling 2026-12-21 (agent, he was out), screen part counts:** the count compares parts that draw something on the screen. A closed Tooltip, or a Menu with nothing open, is not counted. When a library master nests a different part than the code does (SettingsMulti holds Dropdown where the code has MenuDropdown, icons drawn as glyphs where the code uses IconLoader), that is not a screen failure. It goes on the follow-up list `_local/retired/412-figma-work/344-kolbox-screens/master-nesting.md` for a later library pass.

### 3.1 — Media — ✅ built 2026-12-21
- Its screens assembled from library instances at 1440×900, fixed and clipped, kolbox, in a new section per app.
- Each screen frame pins `kol-typography-breakpoint` to Desktop: display type is 48 from 1280 up, and the library's parts default to smaller modes.
- **Acceptance:** one frame per listed media screen; 0 detached instances, 0 local components, 0 loose layers outside slots; the frame's count of each part equals the count 1.3 read for that screen; audit 0 errors.

### 3.2 — Folio — ✅ built 2026-12-21
- As 3.1, for folio's listed screens.
- **Acceptance:** as 3.1.

### 3.3 — Metric — ✅ built 2026-12-21
- As 3.1, for metric's listed screens.
- **Acceptance:** as 3.1.

### 3.4 — Chess — ✅ built 2026-12-21
- As 3.1, for chess's listed screens. The board is the ChessBoard part with ChessPiece instances placed per position (ruled 2026-12-21 by the agent: the library has both parts now, so a picture is no longer needed). Engine drawings stay pictures in slots.
- **Acceptance:** as 3.1.

### 3.5 — Layouts' chrome pages and tools — ✅ built 2026-12-21
- As 3.1, for the layouts and tools routes 1.2 keeps.
- **Acceptance:** as 3.1.

## W4 — Close

### 4.1 — Publish and hand over — ✅ built 2026-12-22, published 2026-12-23
- One look at every new frame beside its browser picture at the same size; he publishes the library; each app's frames are linked from the app's docs; the phase log gets its rows.
- **Acceptance:** the audit over every new section has 0 errors; every listed screen has a frame; the library is published on his click.

## PARKED


- Phone screens of these apps: not asked; after W3.
- Prototype links between screens: not asked.

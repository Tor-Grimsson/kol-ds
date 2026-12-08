# Plan — Media is one build: Default and Kolbox from the same components, in code and in Figma

**Raised:** 2026-12-06, his "but are default and kolbox MEDIA built the same? same components MediaViewer MediaPlayer slot components etc?" and "fold all to /p". Folds the open items of plan-2026-12-06-media-window-fold (2.1 Slot, 5.2 left), plan-2026-12-06-library-organisms 5.2 (one MediaViewer) and plan-2026-12-06-media-kolbox W11 (11.1 to 11.3).
**Status:** REOPENED 2026-12-06. Closed the same day on false evidence: W3 and W4's Figma acceptance was taken from the agent's report and one sampled colour, never from the screens beside the live page. His review found sample content, no ink roles, a menu not linked to its split, a window screen unlike the code and two phone screens. W3 and W4 continue in plan-2026-12-06-media-page; W1, W2 (code) stand.
**Shape:** W › phase › list.
**Laws carried:** KOL Figma laws 2, 3, 7, 14, 17, 18, 20, 21, 22; Tailwind first; never touch copy; a picture to him before any window-bar edit.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright against his own words; motion on a recording.

## What is there today (read 2026-12-06)
- Code: Default and Kolbox render the same JSX; Kolbox is CSS under `[data-theme-variant="kolbox"]`, 0 branches in the media code.
- Figma, library Media page `3221:24459`: Default screens hold 761 instances (`ColumnBrowser/row` 122, `MediaTile`, `PageShell`); the three Kolbox screens hold 117 and 0 `ColumnBrowser/row`, assembled from `NavRow`, `OptionRow`, `Dropdown` and loose layers. 0 `MediaViewer`, `MediaPlayer` or `Slot` masters. Every screen predates today's fold.

## W1 — Slot (code)

### 1.1 — The bars and the loose strings are one atom (window-fold 2.1, his idea) — ✅ built 2026-12-06
- `Slot` atom: a named spot that holds a node with the spot's type role and ink. `Slot.Bar` is the window's bar: 40 high, 16 in at the left, 8 at the right, the line to the next bar.
- The Media window's header, breadcrumb row and foot render through it; the count lines (window and explorer) are a `Slot`. The `BAR` string in `MediaPicker.jsx` retires.
- Acceptance: 0 `BAR` strings left (grep); the three bars 40 each, one left edge and one right edge, as measured today (header 0 to 40, crumb 576, foot 616 in a 656 window); Default and Kolbox measured; a picture to him first.

## W2 — One MediaViewer everywhere (library-organisms 5.2)

### 2.1 — The explorer's preview column is the inline variant — ✅ built 2026-12-06
- `ColumnBrowser`'s preview column draws its media through `MediaViewer variant="inline"`; `renderPreview` and the dims capture stay as its props.
- Acceptance: 0 `<img>` or `KindPreview` drawn directly in `ColumnBrowser.jsx`'s preview; video plays through `MediaPlayer` there (0 `video[controls]`); its Kind, Size, Dimensions, Length rows unchanged in both skins.

### 2.2 — The explorer's Quick Look is the window variant — ✅ built 2026-12-06
- `MediaLibraryPages`' Quick Look (its own `QuickLookFrame` path) opens `MediaViewer variant="window"`.
- Acceptance: 1 Quick Look implementation (grep for `QuickLookFrame` users outside `MediaViewer.jsx` is 0); Space on a file and on an open folder both open it; an SVG sits on the window's ground with no plate.

## W3 — Figma masters

### 3.1 — Slot, MediaViewer and MediaPlayer masters — ❌ reopened 2026-12-06 (plan-2026-12-06-media-page)
- `Slot` (text default, `Bar` true/false), `MediaViewer` (variant gallery, window, inline), `MediaPlayer` (video, audio), each built from the code's tree, Default and Kolbox as variable modes.
- Acceptance: each master's tree equals the code's (0 loose frames, 0 renamed instances); the KOL Figma audit 0 errors.

## W4 — Kolbox screens from the same masters (media-kolbox 11.1 to 11.3)

### 4.1 — One set of screens, two modes — ❌ reopened 2026-12-06 (plan-2026-12-06-media-page)
- The Kolbox screens are the Default screens' masters with the Kolbox mode set: the explorer, the bucket menu open, the window open, 1440×900, drawn from today's live app.
- Acceptance: the Kolbox section's instance names match the Default screens' for the same view (`ColumnBrowser/row` present, 0 loose layers); each screen equals its live page box for box; audit 0 errors.

### 4.2 — The media file retires — ✅ built 2026-12-06
- After his publish, ◇ kol-ds-ui--media (`GqMIvP0T7WKfH8QjFCl98c`) is his to archive; references repoint to the library's Media page.
- Acceptance: 0 references to `GqMIvP0T7WKfH8QjFCl98c` in docs and plans.

### 4.3 — The Kolbox screens read the media page's variables, not a guess (his review 2026-12-06) — ❌ reopened 2026-12-06 (plan-2026-12-06-media-page)
- His words: "why? Kolbox's background is #1d2021 in Figma but #282828 which app? whats the logic" and "star is missing, doubt it" (his picture: `star` in the icon set, Triangle).
- Cause: the screens were drawn by picking parts instead of copying the code's bindings. The page ground is bound to `surface/primary` (#1d2021), but the media page paints `--kol-media-page-ground`, which Kolbox sets to `surface-secondary` (#282828, `kol-components-organisms.css` 693). The preview's star was left out as "missing", but the library has `star` (`3144:79793`).
- Bind the three screens' page to `surface/secondary` and the window's listing well to `surface/primary` (6.1); put the library's `star` in the explorer preview where the code draws it (MediaLibraryPages' preview details).
- Acceptance: each screen's ground resolves to #282828 in the Kolbox mode; 1 `star` instance from the library in the explorer screen; 0 open items left in this plan's Status that came from a lookup the agent skipped.

## W6 — One name for each surface (his questions 2026-12-06)

Read 2026-12-06: fxr names its own roles in Tailwind's `@theme` (`kol-fxr/src/editor/kolbox.css`): `--color-ground` is `var(--kol-surface-primary)` (#1d2021), `--color-panel` is `var(--kol-surface-secondary)` (#282828), `--color-canvas` is `var(--kol-kolbox-canvas)`. Its doc (`kol-fxr/docs/documentation/01-frame/07-themes-and-roles.md` 59) says the page is Ground, but fxr's Home paints its page #282828 (Panel). KOL's Default reads `--kol-surface-primary` directly (#ffffff light, #000000 dark) through `.bg-surface-primary`; it has no second layer of names. Media copied fxr's Home picture, so kolbox's `--kol-media-page-ground` is `surface-secondary` (`kol-components-organisms.css` 693).

### 6.1 — Which grey is an app's page in Kolbox — decided 2026-12-06
- His words: "what bg coolor is in fxr? it should be i docs logged right?", "Ground? do you mean surface primary?", "I dont rule, you figure it out!"
- Read in kol-fxr's code: `bg-ground` (#1d2021) paints the editor's shell under the canvas (`EditorShell.jsx` 25), the timeline, and the wells inside windows (`WindowMediaPicker.jsx` 184, `GeneratorWindow.jsx` 264); its pages (Home, Recents) paint `bg-panel` (#282828). Figma does the same: its file browser is the panel grey, the dark is under the canvas.
- Decided: an app's page (a file browser, a list, Home) is `surface-secondary`; `surface-primary` is the ground under a canvas and the well inside a window. Media's code already follows this (`--kol-media-page-ground` is `surface-secondary`; the Media window's listing well is `surface-primary`, as fxr's). fxr's doc row 59 ("the page under everything") is the wrong line; 6.2's ticket corrects it.
- Acceptance: fxr's Home, Media's explorer and the Figma Kolbox screens compute #282828 for their page; the Media window's listing computes #1d2021 in all three.

### 6.2 — fxr's second set of names goes (a ticket to kol-fxr) — 🔵 filed to kol-fxr 2026-12-06 (SurfaceNamesFromKol)
- Cause: `--color-ground`, `--color-panel` and the rest are a second name for each KOL variable, so a screen picked by its fxr name (`bg-panel`) is drawn from a different KOL surface than its doc says.
- fxr reads KOL's names (`bg-surface-primary` and the rest); its `@theme` role layer retires to its `_local/retired/` and the doc's table names KOL's variables only.
- Acceptance: 0 `--color-ground`, `--color-panel`, `--color-canvas` declarations in kol-fxr (grep); fxr's Home before and after pictures 0 pixels apart; the doc's table names a page `surface-secondary` and the shell and wells `surface-primary`.

## W5 — Close

### 5.1 — Gates, pictures, log — ✅ built 2026-12-06
- Gates green; one picture per view per skin to `_local/screenshots/`; phase log entry; window-fold, library-organisms 5.2 and media-kolbox W11 marked folded here.
- Acceptance: `node scripts/validate-all.mjs` exit 0; the three source plans point to this one.

# Plan — Browse alignment: Folio and fxr from one KOL browse row

**Raised:** 2026-12-15, the user, comparing record.kolkrabbi.io (Folio) with fxr.kolkrabbi.io. Points verbatim: *"folio uses theme toggle where fxr uses a placeholder bell"*, *"fxr has wrong row/grid switcher"*, *"both use outline for dropdown, where we set filled as default? right?"*, *"fxr also has 'all types' folio doesnt. fxr has recent folio doesnt."*, *"why are there so many differences? dont they share components? its all coming from here? so the problem must be here?"*. Plus two fxr tickets: `lobby/inbox/FileStarAtRest.md`, `lobby/inbox/SettingsAccountTabInset.md`. A third ticket added the same day, `lobby/inbox/SignedOutLanding.md`. His answers to the review: *"its just a slot, different use for folio and fxr. folio has a bunch of markdown pages, why not use the slot to help sort through it?"*, *"your saying its not this repo that sets it?"*, *"all shelves sure. but what about resumes? is that also a shelve type?"*
**Status:** CLOSED 2026-12-15: W1 to W6 built and published; kol-fxr and kol-website both closed their tickets with every box ticked.
**Order:** W1, W2 and W3 in that order, since all three edit Folio's `Browser.jsx` or `FolioShelf.jsx`. W4 and W5 touch other files and can run beside them. W6 last.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 (one component set, a Style is values), §10 (the DS owns all UI, apps own data), §11 (gates once, on his yes); Tailwind first; copy the user's text verbatim.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## The cause

KOL ships the page (`CatalogHome`) but takes its controls as a loose node (`filters`), so every caller draws the dropdowns and the grid/list switch itself. KOL does not agree with itself either:

| Where | Dropdowns | Switch |
|---|---|---|
| fxr `src/editor/pages/Home.jsx:492` (through `CatalogHome filters`) | `fused={false} size="xs"`, outline | `tone="sunken"` (the track) |
| Folio `packages/folio/src/FolioShelf.jsx:105` (a copy of `CatalogHome`'s row) | `fused={false} size="sm"`, outline | cells |
| `packages/shell/src/CatalogSearch.jsx:47, 143, 153` | `fused={false} size="sm"`, outline | cells |
| `packages/shell/src/CatalogLibrary.jsx:54` | none | `tone="sunken"` |

- The filled default is his ruling (plan-2026-12-12-dropdown-filled-in-both-styles). It reached the plain Dropdown only: `fused={false}` is a second build, outlined unless `tone="primary"` is passed.
- The plain Dropdown cannot replace it here: only the second build takes `menu`, which the sort's "Sort by" and "Order" groups need. The filled form in this row is `fused={false} tone="primary" size="sm"`.

## W1 — One set of browse controls in KOL

### 1.1 — `BrowseControls` and `BrowseBar` in kol-shell — ✅ built 2026-12-15
Result: both in `packages/shell/src/BrowseControls.jsx`, exported, data only (no size, tone, variant or fused prop); inventory rows and showcase previews in.
- `BrowseControls`: filter Dropdowns, the sort Dropdown, the switch. `BrowseBar`: the 24 row, a `lead` or `count` at the left and `BrowseControls` at the right.
- They live beside `CatalogHome` in kol-shell, which Folio and fxr both already import.
- Data only: `filters` `[{ id, label, value, options, onChange }]`, `sort` `{ value, options, onChange, dir, orders, onDir }`, `view`, `onView`. An absent `filters`, `sort` or `onView` draws nothing (fxr's folders and Trash).
- Every Dropdown is the filled form above. The switch is the track, `ButtonGroup variant="icons" tone="sunken"`.
- Acceptance: both exported; neither takes a size, tone, variant or `fused` prop; inventory row and showcase entry exist.

### 1.2 — KOL's own pages use them — ✅ built 2026-12-15
Result: CatalogHome takes `controls`, CatalogSearch and CatalogLibrary draw theirs through BrowseControls; "Grid view" is written once in `packages/shell/src`; chess's search page reads 6 of 6 Dropdowns filled.
- `CatalogHome` takes `controls` (the data) and draws `BrowseBar` in the list row, `BrowseControls` in the title row. `filters` stays until fxr has moved.
- `CatalogSearch` takes the filled Dropdowns and the track, keeping its filter fold and tabs. `CatalogLibrary` takes the switch from the same part.
- Acceptance: in `packages/shell/src`, the grid/list switch is written in one file; on the search page the filter and sort Dropdowns compute the filled ground.

### 1.3 — Folio uses them — ✅ built 2026-12-15
Result: `FolioShelf.jsx` imports no Dropdown or ButtonGroup; list view and sort read back after a reload.
- `FolioShelf.jsx` renders `BrowseBar` with its count, its sub-shelf filter and its sort with orders.
- Acceptance: `FolioShelf.jsx` imports no `Dropdown` and no `ButtonGroup`; sort, order and view still change the list and survive a reload.

### 1.4 — One top bar — ✅ built 2026-12-15
Result: kol-shell `BrowserTopBar`; `data-browser-top-bar` in one file; bar 49 and breadcrumb 13px in Folio, chess and layouts; copies in `_local/retired/225-browser-top-bar-copies/`.
- The same cause: the 49 high bar over the page is written four times (Folio `Browser.jsx`, fxr `BrowserTopBar.jsx`, `apps/chess`, `apps/layouts`).
- fxr's and chess's are the same file, line for line. That one moves to kol-shell as `BrowserTopBar` with its props: `crumbs`, `lead`, `nav`, `actions`. Ruled 2026-12-15.
- Folio and layouts draw a smaller breadcrumb; they take fxr's `size="lg"`.
- Folio, chess and layouts move here; fxr moves by the ticket in 6.2. The local copies go to `_local/retired/`.
- Acceptance: in kol-ds-ui `data-browser-top-bar` is written in one file; the bar is 49 high in all three apps, and the breadcrumb computes one font size in all three.

## W2 — One theme toggle

### 2.1 — The toggle comes from KOL — ✅ built 2026-12-15
Result: `useThemeAction()` in kol-shell; kol-folio reads `useTheme` only; rail, Settings Mode row and reload all read light after a toggle; an old Folio `theme: 'light'` carries over once, nothing saved opens dark; no `headAction` passes `bell` in code (the mined fxr usage in `showcase/src/usage/` still shows it).
- KOL already owns the theme: kol-framework `useTheme` (`data-theme` on `<html>`, saved as `kol-theme`). Two apps go round it: Folio keeps its own `theme` in its settings and stamps `data-theme` from that, and fxr's `WindowSettings.jsx:37` writes the same attribute and key by hand.
- kol-shell gets `useThemeAction()`: the icon, the label and the press, from `useTheme`. An app hands it to `HomeRail headAction`.
- `HomeRail` itself does not draw it: kol-component sits below kol-framework, and chess puts Search in that place.
- Folio's own `theme` setting goes and everything in kol-folio reads `useTheme`. A reader's saved choice is carried over once.
- The showcase's `HomeRail` preview and `FxrParts` show the toggle in place of the bell.
- Acceptance: in kol-folio nothing but `useTheme` writes `data-theme`; the rail toggle, the Settings row and a reload agree on light and dark; no `headAction` in kol-ds-ui passes `bell`.

## W3 — What fills the filter slot

### 3.1 — Folio's filters: shelves and types — ✅ built 2026-12-15
Result: type CV on All books lists 32, exactly the 32 books coded CV or RES; Self plus CV lists 9; the choice is `?kind=` (search owns `?type=`) and survives a reload; no types, no filter.
- The slot is KOL's, the options are the app's: fxr fills it with file types, Folio with shelves and document types.
- All books: "All shelves" and "All types". Inside a shelf: its sub-shelves where it has them, and "All types".
- The types are there already: record's `library.js` gives every document a kind (pitch, bio, cover letter, resume, testimonial, application, thesis, poster, article). The call number's middle code is that kind. The second pass called it a per-book code, which is true of the vault books only (VID, AUD, LNK, PPL).
- Resumes are both. Resume is a shelf (the 23 source texts), and the old CVs and resumes are a type inside the Self shelf. "CV" covers both codes, CV and RES, as his catalogue rules.
- kol-folio reads `type` and `typeLabel` from a book and draws the filter only when the library gives them. The list offers only the types present in the place on screen.
- Acceptance: Type "CV" on All books lists exactly the books whose code is CV or RES; shelf and type together narrow to both; the choice is in the address and survives a reload; a library with no types draws no type filter.

### 3.2 — No Recents in Folio — ✅ built 2026-12-15
Result: ruled, nothing built.
- Ruled 2026-12-15: "Continue reading" is what was opened, and All books already sorts by most recent. Nothing is built.

## W4 — The two fxr tickets

### 4.1 — FileStarAtRest — ✅ built 2026-12-15
- Result: one starred file, pointer away, one star in list, grid and folders, computed equal to `--kol-accent-secondary` in light and dark; hovering another shows one outline; under `(hover: none)` every outline shows (4 of 4 in each).
- `FileTable` and `ContentCard` take `FolderCard`'s rule: nothing at rest, the outline on hover and on keyboard focus, `star-solid` when starred. All three draw the starred one in `--kol-accent-secondary`; `FolderCard` does not today.
- That token is yellow only on Kolbox dark. Kolbox light is brown (#9c4a1e) and Default is the app's accent: right for fxr's dark Home, his call elsewhere.
- `ContentCard` is Folio's card too, so a touch screen loses the star on an unstarred book. Folio needs another way to star there before this ships.
- Acceptance: one file starred, pointer away: one star visible in the list, the grid and the folders, its computed colour equal to `--kol-accent-secondary`. Hovering another row shows one outline star. On a touch screen a Folio book can still be starred.

### 4.2 — SettingsAccountTabInset — ✅ built 2026-12-15
- Result: at 480, edges 0 and 0 and labels at x 16 on Account and Settings, for `account.content` and `account.sections` (the latter needed kol-theme's window inset rule extended to Account).
- `HubSettingsRail.jsx:146` drops `px-4` on Account as it does on Settings. Shortcuts, About and Docs keep it.
- Acceptance: signed in, at 480 wide, section edges read 0 and 0 and a section label sits at x 16 on both tabs, for `account.content` and for `account.sections`.

## W5 — SignedOutLanding

### 5.1 — The landing's parts — ruled 2026-12-15
- `AppLanding` grows into it, so fxr's import stays. Every part in it is KOL's already:

| Place | Part | What the app hands in |
|---|---|---|
| Header | the mark, the name, one `Button` | mark, name, Sign in |
| Hero | `SectionSplit`: `SectionText` left, one large picture right, stacked on a phone | title, lede, note, `picture` (new), one action |
| The action | `Button variant="accent"`, on a desk as on a phone today | label, press |
| Screens | `Carousel`, one screen large with the next one showing, arrows and drag | `stills`: picture, label, line |
| Footer | one line | footer |
| After "Try the demo" | `DemoBar`, unchanged | its words |

```
 [mark] fxr                                   [Sign in]

 Images, motion and         +------------------------+
 type, made in the          |                        |
 browser.                   |     large picture      |
 lede                       |                        |
 [ Try the demo ]           +------------------------+
 note

 +----------------------------------+  +------------
 |            Home                  |  |   Labs
 |                                  |  |
 +----------------------------------+  +------------
 HOME  Every file you make, in one library.   [<] [>]

 footer
```

- The page scrolls. Today it is locked to one screen, which is what squeezes the pictures into six across.

### 5.2 — Build it — ✅ built 2026-12-15
- Result: at 1440 and 390, one picture beside (under) the words, one accent button in the hero, "Sign in" once, a screen 900 wide on the desk and 350 (390 less 40) on a phone; drag and arrows step it.
- `AppLanding` as 5.1 rules, its showcase preview and its inventory row.
- Acceptance, at 1440 and at 390: one picture beside (or under) the words, one accent button in the hero, "Sign in" once on the page, and a screen at least 880 wide on the desk and full width less its margins on a phone.

## W6 — Ship

### 6.1 — Publish — ✅ built 2026-12-15
Result: full validate green, then kol-theme 0.289.0, kol-component 0.451.0, kol-shell 0.170.0, kol-folio 0.13.0 on npm; FileStarAtRest, SettingsAccountTabInset and SignedOutLanding closed with them.
- On his yes: one full validate, then kol-component (4.1), kol-shell (W1, 2.1, 4.2, 5.2) and kol-folio (1.3, 1.4, 2.1, 3.1), in that order, with kol-folio's kol-shell floor raised to the new version.
- kol-theme is now part of this: 4.1 retired ContentCard's two star opacity rules and 4.2 extended the Settings tab's inset rule to Account (`kol-components-shell.css:238`). It goes first, together with the metric plan's waiting theme changes, and kol-component and kol-shell raise their kol-theme floor to it.
- Acceptance: the three versions are on npm and the three tickets are closed with them.

### 6.2 — Ticket the two apps — ✅ built 2026-12-15
Result: BrowseAlignment-fxr and BrowseAlignment-website filed, both under Filed elsewhere; the last acceptance line reads when both close.
- kol-fxr: bump, hand `CatalogHome` `controls` in place of `filters`, take kol-shell's `BrowserTopBar`, swap the bell for `useThemeAction()`, set the theme through `useTheme` in `WindowSettings.jsx`, and hand the landing its picture, its own mark and one action. Once it closes, `CatalogHome filters` is retired.
- kol-website: bump `apps/record`, which pins kol-folio 0.12.0 and kol-component 0.450.0 exactly, and give each book its `type` and `typeLabel` in `library.js`, as kol-ds-ui's `apps/folio/src/lib/library.js` now does (CV and RES both "CV"; the filter is `?kind=` in the address). record.kolkrabbi.io does not change until it does.
- Acceptance: both filed and listed under Filed elsewhere; when both close, the Dropdown and the switch compute the same height, ground and radius on the two live sites.

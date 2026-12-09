# Plan — fxr's leftover forks come home, and the sweep for the misses

**Raised:** 2026-12-09, him: "fxr has its own write screen? why? whats the benefit?" … "how many times have you heard this DS OWNS UI FXR OWNS ENGINE?" … "plan it and scout for other classic YOU fuckups" … "how is folio not the same as fxr writer? why do you treat folio like its not part of this repo?"
**Status:** DRAFT — 2026-12-09. Nothing built.
**Shape:** W › phase › list.
**Laws carried:** the DS owns every part an app draws, an app keeps its engines, stores and data (plan-2026-12-08-ds-owns-the-ui W1); a fork is found by what a file draws, never by its name; nothing deleted, out goes to `_local/retired/` in the repo it leaves; kol-fxr swaps on its side by ticket and reports with pictures; publish per package touched.
**How a phase closes:** measurable acceptance line first, gates green, then Playwright on both apps against his words; a picture before and after in `_local/screenshots/`.

## W1 — One writer, kol-folio's

Folio's writer (`packages/folio/src/FolioWrite.jsx`) is KOL's writer. `kol-fxr/src/writer/Writer.jsx` is a copy of it, taken 2026-11-28 ("COPIED FROM kol-ds-ui apps/folio") before kol-folio existed, and it stayed because kol-folio exports only `Folio`, `Rich`, the tool row and the palette: the writer screen itself cannot be mounted by another app.

### 1.1 — What the copy has that folio's writer lacks
- Read both files side by side and list every difference in what they draw and do: fxr's addresses (`route.jsx`), its library (`fxrClient.js`), its settings, the view and scroll kept per tab, the right rail top, the media picker, the hidden ruler.
- Each difference is marked: data or engine (stays in fxr, passed in) or UI (moves into kol-folio).
- Acceptance: the list exists in this plan; every line marked one of the two.

### 1.2 — kol-folio exports the writer
- The writer screen is exported (`FolioWrite`); the host passes its client, library, addresses and frame slots, as `Folio` already takes `client` and `library`.
- The UI lines from 1.1 move into it. Folio's own app mounts the export too.
- Acceptance: kol-folio's barrel exports the writer; folio's writer at 1440 draws the same as before (pixel compare on the captured `f3-writer` pair, `_local/tmp/199-img-pages/folio/`).

### 1.3 — fxr mounts it
- Ticket to kol-fxr: `#/write` mounts kol-folio's writer with fxr's client; `Writer.jsx` and the pieces only it used go to fxr's `_local/retired/`.
- Acceptance: 0 lines of writer screen in kol-fxr `src/writer/` beyond client, routes and settings; fxr's Write at 1440 and 390 matches its captured pair (`x10-write`) or the difference is named.

## W2 — The other forks the scout found

Found 2026-12-09 by counting what each kol-fxr file draws (raw markup, KOL imports) and reading its KOL counterpart.

### 2.1 — The media picker window
- KOL's `MediaPicker` was lifted "from kol-fxr's editor Media window", but fxr still draws its own `editor/shell/windows/WindowMediaPicker.jsx` (243 lines), used in 5 places.
- Acceptance: fxr's 5 users mount KOL's `MediaPicker`; `WindowMediaPicker.jsx` in fxr's `_local/retired/`.

### 2.2 — The paint popover
- `editor/ui/PopoverPaint.jsx` draws its whole popover from scratch (only `IconLoader` from KOL), used in 5 places; its siblings `PopoverStroke` and `PopoverEffect` went to KOL in the 48, it did not.
- Acceptance: `PopoverPaint` in kol-component beside its siblings; fxr's 5 users mount it; fxr's copy retired.

### 2.3 — The params timeline — TALK
- `editor/params/Timeline.jsx` (669 lines, 33 own-drawn nodes, read by the motion pack and the morph screen) beside KOL's `TimelineDock`, which Editor and Morph already mount.
- Read both first: the same part drawn twice, or two different parts. He rules before anything moves.
- Acceptance: his ruling written here.

### 2.4 — The right rail top
- `editor/ui/RightRail.jsx` (`RightRailTop`: account, play, export, tabs) sits on every fxr screen; it is built from KOL parts but the composition is fxr's and KOL has no part for it.
- Acceptance: `RightRailTop` in kol-shell; fxr imports it; fxr's copy retired.

### 2.5 — The desktop landing
- `landing/Landing.jsx` draws its own screen (14 own-drawn nodes); KOL has only the phone's `ScreenLanding`.
- Acceptance: the landing is a kol-shell screen fxr mounts, or he rules it fxr's own page.

### 2.6 — Monitor's module faces — TALK
- `src/monitor/modules/` holds 76 `.jsx` module faces drawn in fxr (MagnetoModule alone 30 own-drawn nodes, 1022 lines); two say "ported from kol-mirrors". KOL has `kol-hardware` (Knob, Fader) for exactly these.
- Read first: which parts of a module face are KOL's controls already and which are fxr's own drawing. He rules whether module faces are KOL parts or Monitor's own.
- Acceptance: his ruling written here, with the count of own-drawn nodes per module.

### 2.7 — Record's own folio, in kol-website
- kol-website's record app still runs its own copy of folio; 14 of kol-theme's `kol-reader-*` classes are read only by it (ds-owns-the-ui 3.5). Its ticket `FolioFromPackage` is open there.
- Acceptance: the ticket's state read and written here; nothing built from this repo.

## W3 — The misses, swept

### 3.1 — Forks counted by what a file draws
- The 2026-12-09 count matched names (552 KOL export names), which is how a screen named `Writer` against `FolioWrite` passed. Recount every kol-fxr `.jsx`: own-drawn nodes, KOL imports, and the closest KOL file by content, not name.
- Acceptance: a list in `_local/tmp/` of every fxr file over 10 own-drawn nodes with its KOL counterpart or "none"; each "counterpart" row becomes a phase here.

### 3.2 — Published without opening
- kol-folio 0.3.2 reached npm with a writer that threw on open ("Button is not defined"). Every package that ships a screen opens each screen in a browser before its publish: 0 page errors.
- Open folio, media, the showcase and fxr on today's published kol-theme 0.272.1, kol-component 0.429.0, kol-shell 0.150.0, kol-framework 0.82.0, kol-folio 0.3.3, every route the img pages hold.
- Acceptance: 0 page errors on every route; a gate script that does this before a publish.

### 3.3 — "Built, not seen in a browser"
- Phases closed with that note: 20 in plan-2026-12-09-folio-review-2, 7 in plan-2026-12-08-ds-owns-the-ui, 3 in plan-2026-12-09-ds-owns-the-ui-leftovers.
- Each opened, pictured against its acceptance line, and the note replaced by what the picture shows.
- Acceptance: 0 "not seen in a browser" left in those three plans.

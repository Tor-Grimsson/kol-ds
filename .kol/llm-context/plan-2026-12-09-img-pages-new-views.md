# Plan — img pages: the views added since the last picture round

**Raised:** 2026-12-09, him: "can you add screenshots, to what was addded? like dashboard and folio resume etc? since last time we screenshoted?"
**Status:** BUILT — 2026-12-09. Open: his look at the renders.
**Shape:** W › phase › list.
**Laws carried:** the img-pages plan's layout as ruled (`plan-2026-12-09-figma-img-pages.md` 3.1): one row per view, Default desktop, Kolbox desktop, Default phone, Kolbox phone. KOL Figma LAW and PAGE-SETUP read before the first write; nothing deleted; one Figma worker at a time; no server started for him; existing rows not touched.
**How a phase closes:** measurable acceptance line first, then a render of each changed page in `_local/screenshots/` that he looks at.

## W1 — Picks and capture

### 1.1 — The new views
- Folio (img-folio): Dashboard `/dashboard`; Resume Source `/resume`; Resume Library `/resume/library`; one treatment `/resume/t/<slug>`; Print `/print?doc=vault/<doc>`; the brand-book entry open as a book.
- Workshop (img-workshop): Modules `/components/modules`, the first group tab.
- Each in Default and Kolbox at 1440×900, phone 390×844 in both; a view the phone cannot reach is left out and named.
- Acceptance: 7 rows, each with its route written here once captured.
- **✅ 2026-12-09:** `/dashboard` (f5, the fixture's stand-in board), `/resume` (f6), `/resume/library` (f7), `/resume/t/kit-a4` (f8), `/print?doc=vault/projects/03-kol-kitchen` (f9), `/vault/brand/05-colour` (f10); showcase `/components/modules` (w5). No phone gaps.

### 1.2 — Capture
- Same headless Chrome at 2x as last round, against the folio and showcase dev servers he runs.
- PNGs to `_local/tmp/<next>-img-pages-new-views/<app>/<view>--<skin>--<width>.png`.
- Acceptance: file count equals rows × 4 less the named phone gaps; every PNG is 2880 or 780 px wide.
- **✅ 2026-12-09:** 28 PNGs in `_local/retired/412-figma-work/232-img-pages-new-views/` (folio 24, workshop 4), 0 page errors.

## W2 — Figma

### 2.1 — Append the rows
- kol-figma-agent adds the new rows under the existing ones on img-folio and img-workshop in `❖ library--kol-ds-ui`.
- Acceptance: img-folio gains 6 rows and img-workshop 1, 0 overlaps, one render per page in `_local/screenshots/`.
- **✅ 2026-12-09:** img-folio sections f5 to f10 (`3414:10` to `3414:35`, 24 frames), img-workshop w5 modules (`3414:40`, 4 frames), rows 1300 apart so 0 overlaps. Renders `_local/trash/_media/screenshots/001-before-888/110-img-folio-new-rows.png`, `111-img-workshop-modules.png`.

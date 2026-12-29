# Plan — metric on Kolbox

**Raised:** 2026-12-15, the user: *"ok and we never treated metric for kolbox? its still on default?"*, then *"ok lets open a plan to treat metrics for kolbox in apps/metric so I can check, we'd put a toggle in settings."*
**Status:** W1 and W2 built — 2026-12-15. Their kol-theme part is published (0.289.0, with the browse plan); kol-dashboards is not. Open: W3 (his look), W4.
**Shape:** W › phase › list.
**Laws carried:** a Style is values only, and a component never asks which Style it is in (ARCHITECTURE §8, `docs/documentation/00-overview/06-one-system.md`); the DS owns every part metric draws, metric owns its data (§10); fxr is the first reference for a Kolbox look (§12); the Style row is the one `HubSettingsRail frame="window"` already draws, never a second one; metric stays Default unless the saved choice says Kolbox; never touch copy; nothing deleted, out goes to `_local/retired/`; another repo changes only by ticket; gates and publish only on his word (§11).
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

## W1 — The switch

### 1.1 — Metric's Settings becomes the window the other apps have — ✅ built 2026-12-15
- Metric runs its `eleven` build, whose Settings is `RailTen` (`apps/metric/src/demo7/DemoSeven.jsx`) on kol-shell's `HubSettingsRail`. Pass it `frame="window"`, as fxr, Folio, chess and media do; that frame draws Mode and Style by itself.
- Settings therefore opens as the window in Default too, no longer as a rail. `SettingsDialog` in the same file is the older builds' and is not touched.
- **Acceptance:** picking Kolbox sets `data-theme-variant="kolbox"` on `<html>`, picking Default removes it, a reload keeps the pick, and metric with nothing saved opens in Default.

### 1.2 — The saved Style before the first paint — ✅ built 2026-12-15
- `apps/metric/index.html` stamps only the saved light or dark. Add the saved `kol-style`, as `showcase/index.html` does.
- **Acceptance:** with Kolbox saved, `<html>` carries the attribute before the app's script runs.

### 1.3 — The stylesheet order — ✅ built 2026-12-15
- `apps/metric/src/index.css` imports `kol-framework.css` with no layer and leaves out `kol-brand-color.css`. Import both as Folio does, the framework `layer(components)` (ARCHITECTURE §5).
- **Acceptance:** the two framework import lines equal Folio's.

## W2 — What does not follow Kolbox

### 2.1 — The list, measured in the page — ✅ built 2026-12-15
- Open metric on its fixtures in Default and in Kolbox, light and dark, with the four sections, Settings, search and one open menu. For each visible part read font, size, colour, fill, corner and height in both Styles.
- List what is the same in both and should not be, in `_local/tmp/NNN-metric-kolbox/list.md`: the part, its file, the value, what fxr has for the same job, and whether the fix is metric's or the DS's. The before pictures go to `_local/screenshots/`.
- The system tracker already has all 52 dashboard components on the system, so a source read will not find these. Known suspects: the fixed 8 to 32px sizes in `kol-components-dashboards.css`, the uppercase `kol-helper-*` labels in the cards, the 20px figures in `TopStats`, `MetricTiles` and `StatTiles`.
- `MetricsDashboard.jsx` in `apps/metric/src` is rendered by nothing and is left out of the list.
- **Acceptance:** every part on those screens has a row, marked follows or does not follow.
- Result: `_local/retired/413-notes-and-plan-drafts/266-metric-kolbox/list.md`, 85 rows, 44 do not follow (16 metric-side, 28 DS-side). Ten metric rows share one cause: `kol-color-handback.css` is not imported after the brand sheet (fxr and chess import it; Folio has the same gap). The face already follows everywhere; what stays Default is size (12 and 10 against Kolbox's 11), weight 500, capitals and the fg ink. Settings, search and the date menu follow fully. For W3: the capitals in "KOLKRABBI.IO" and "CURRENT VISITORS" are in the strings (copy), and Kolbox's tab has no underline where Card's tab has one.

### 2.2 — Metric's own values — ✅ built 2026-12-15
- Each metric-side row takes the theme variable or the DS class it should have used.
- **Acceptance:** a rerun of 2.1 has 0 metric-side rows marked does not follow.

### 2.3 — The DS parts — ✅ built 2026-12-15
- Each DS-side row reads a role or a variable the Style already sets, with today's Default value as the fallback. A new Kolbox value is added only where no role covers it, and never a per-component Kolbox rule that changes fill, outline or markup.
- **Acceptance:** a rerun of 2.1 has 0 DS-side rows marked does not follow, and every Default value in it is unchanged.

- Result: `_local/retired/413-notes-and-plan-drafts/266-metric-kolbox/list-after.md`. Default unchanged (0 of 1091 elements moved, light and dark); Kolbox 83 of 85 rows follow. New rule `.kol-dash-text` (`--sm`, `--lg`, `--caps`, `--tab`) and `.kol-dash-figure` in kol-theme; Kolbox now sets `--kol-ui-label-text`, `--kol-ui-label-text-lh`, `--kol-label-case` and the new `--kol-ui-row-ink`. The table cell change reaches every Kolbox `Table`. W4 bumps kol-theme and kol-dashboards, its kol-theme peer floor raised.

## W3 — His look — TALK
- Open for his word: the "METRICS" title and section headings (T1, C1) stay TG Rot Tight 48 and 40 under Kolbox; fxr's title is Inter 24. My proposal: a display role the Style sets, Default's value as the fallback, so Default does not move. The capitals in "KOLKRABBI.IO" and "CURRENT VISITORS" are copy. Kolbox's tab has no underline where Card's has one.
- `pnpm metric`, then Settings, Style. His points go here verbatim, and each cause becomes a phase.

## W4 — Ship
- Publish the DS packages W2 and W3 changed, on his word.
- File the ticket to kol-website: bump; its own `TopStats` (427 lines), `Behaviours` (230) and `WorldMap` in `apps/metric/src/dashboard/` go over to the kol-dashboards parts; its Settings takes `frame="window"`, the boot line and the stylesheet order of W1. Its data and fetches stay its own.
- **Acceptance:** the versions are on npm and the ticket is in kol-website's lobby with them named.

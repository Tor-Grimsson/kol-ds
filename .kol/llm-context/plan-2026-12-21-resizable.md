# Plan — Resizable, and the Rail grip

**Raised:** 2026-12-21, the user. Points verbatim: *"https://ui.shadcn.com/docs/components/base/resizable we need this in code, just take it all as one component or?"*; on the proposal (three parts, our own code, ResizeHandle moves in): *"fer sure"*. Then kol-website's ask for its cli Rail (2026-12-21, via its session): *"a grip on its inner edge that drags its width, a snap that closes it when dragged past a minimum, keyboard on the grip (arrows resize, Enter collapses), and the width stored per browser"*; his word: *"take this and the other and plan together"*.
**Status:** done 2026-12-21. Published kol-theme 0.302.0, kol-component 0.462.0, kol-terminal 0.3.0; W1 to W5 built and read (pictures 478 to 483); full validate clean.
**Shape:** W › phase › list.
**Laws carried:** the code is the truth for Figma; Tailwind first, new CSS only where Tailwind cannot (the handle's hit area and grip); no comments outside the allowed kinds; no new dependency (no react-resizable-panels); never delete: a retired file goes to `_local/retired/`; a catalog doc changes with its file; publish on his word.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks; motion on a recording.

**Reference:** shadcn's Resizable (base): `ResizablePanelGroup` (direction), `ResizablePanel` (defaultSize, minSize, maxSize), `ResizableHandle` (withHandle draws a grip). Today KOL has `ResizeHandle` inside `packages/component/src/organisms/ColumnBrowser.jsx` (pixel drags, no panels, no keys), with a showcase page `resize-handle`.

---

## W1 — The parts

### 1.1 — `molecules/Resizable.jsx`: group, panel, handle — ✅ built 2026-12-21
- `ResizableGroup({ direction: 'horizontal'|'vertical', onLayout, children })`: lays its panels out with flex, keeps each panel's size in percent, and hands the handles their neighbours through context.
- `ResizablePanel({ defaultSize, minSize = 0, maxSize = 100, id })`: one flex child sized by percent; groups nest inside panels.
- `ResizableHandle({ withHandle })`: `role="separator"`, `aria-valuenow/min/max`, `aria-orientation`, focusable; drag moves space between the two panels beside it, clamped by both panels' min and max; arrows step 1 %, Shift steps 10 %, Home and End go to the limits.
- **Acceptance:** in node (a size check like the other `*.check.mjs`), dragging 30 % on a 50/50 pair with minSize 30 gives 80/20 → clamped to 70/30; sizes in a group always sum to 100 within 0.01; the handle has the five aria attributes.

### 1.2 — ColumnBrowser drags with the same handle — ✅ built 2026-12-21
- `ResizeHandle` leaves ColumnBrowser and becomes the pixel mode of the new handle (`ResizableHandle` with `onDrag`, used outside a group), so one line, one hover and one grab edge serve both.
- `ResizeHandle` stays exported as the old name for one release and warns once, as Dropdown did.
- **Acceptance:** ColumnBrowser has 0 local handle code; its three resize points still resize (column, preview, height) with the same numbers as before, read in the browser.

### 1.3 — The look — ✅ built 2026-12-21
- The line and its hover come from the existing `kol-column-browser-resize-*` rules, renamed `kol-resizable-handle` with the old classes kept as aliases; the grip (`withHandle`) is a small pill on the line in `--kol-ui-line`.
- **Acceptance:** `pnpm extract:styles` clean; no `.kol-column-browser-resize-*` rule left that is not an alias.

## W2 — Showcase, docs and Figma

### 2.1 — Demo section and showcase page — ✅ built 2026-12-21
- The `resize-handle` showcase page becomes `resizable` with shadcn's three examples (horizontal, vertical, nested) plus the grip; a demo section on `/demo/molecules`.
- **Acceptance:** the roster gate is clean; the page shows the four examples and each drags.

### 2.2 — Figma set — ✅ built 2026-12-21
- `Resizable` in the library from library instances: the handle (with and without grip, both directions) and a group of two and of three panels, measured from the live demo.
- **Acceptance:** the audit is clean on the set; the handle's width and grip size equal the code's.

### 2.3 — Docs and changelog — ✅ built 2026-12-21
- The component catalog doc names Resizable and the retired name; CHANGELOG for kol-component and kol-theme.
- **Acceptance:** the docs gates are clean.

## W3 — The Rail grip (kol-website's cli Rail)

After W1: Rail's `resizable` line becomes the Resizable handle in pixel mode, so the keys and aria come from 1.1.

### 3.1 — The grip is the handle — ✅ built 2026-12-21
- `Rail`'s inner-edge line is `ResizableHandle` in pixel mode; drag, `minSize` and `maxSize` work as today.
- Keys on the grip: arrows resize by 16 px, Shift by 64, Enter closes the Rail (and opens it again from the closed edge when the host keeps the edge).
- **Acceptance:** a resizable Rail's grip is focusable with `role="separator"` and the five aria attributes; ArrowLeft on a right Rail at 360 gives 376; Enter calls the Rail's close.

### 3.2 — Snap closed — ✅ built 2026-12-21
- `snapClose` (number, px): dragging below `minSize` by more than it closes the Rail on release; dragged back above before release, it stays open at `minSize`.
- **Acceptance:** with minSize 240 and snapClose 80, releasing at 150 closes; releasing at 200 leaves it at 240.

### 3.3 — The width kept per browser — ✅ built 2026-12-21
- `storageKey`: the last width is kept in localStorage under it and read back on mount, clamped to min and max; no key, nothing kept.
- **Acceptance:** with a key, a drag to 420 then a remount opens at 420; a stored 9000 opens at `maxSize`.

### 3.4 — Docs, demo and the receipt
- Rail's catalog doc and showcase page show the grip with keys, snap and storage; CHANGELOG lines.
- kol-website is told the version to move its cli Rail onto (no ticket filed by it: folded here on his word).
- **Acceptance:** the docs gates are clean; kol-website has the version in a message.

## W4 — TerminalRail gets the grip and the live push (kol-website, on his word: keep the name TerminalRail, no Sheet)

### 4.1 — The grip on TerminalRail — ✅ built 2026-12-21
- kol-terminal's `TerminalRail` takes the Rail grip from W3 (drag, `snapClose`, arrows 16/64, Enter closes, `storageKey`); Escape stays the shell's, never a close key; no grip on a phone.
- **Acceptance:** in the side view, ArrowLeft on the grip at 576 gives 592; Escape inside the rail does not close it.

### 4.2 — The live push — ✅ built 2026-12-21
- While open from md up, the rail writes its width to a root variable the page and its right-anchored parts read, and the variable follows a drag live.
- **Acceptance:** dragging the grip by 100 px moves the variable by 100 px within the same frame; closed, the variable is 0.

## W5 — A Rails showcase, like shadcn's Sheet page (kol-website, on his word)

### 5.1 — Every side, backdrop and mode, live — ✅ built 2026-12-21
- One page where each Rail opens: sides left, right, top and bottom; backdrops blurred, dark scrim and none; modes over, push and docked; TerminalRail beside KOL's Rail.
- **Acceptance:** 4 sides, 3 backdrops, 3 modes and TerminalRail each open from a button on the page; 0 console errors.

## PARKED
- Publishing kol-component and kol-theme (Resizable and the Rail grip together): at this plan's close, on his word.
- Saving layouts between visits (shadcn's `autoSaveId`): not asked for.

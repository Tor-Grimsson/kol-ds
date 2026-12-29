# Plan — The minimized UI: every docked part has its floating form

**Raised:** 2026-12-16, the user, on fxr.kolkrabbi.io/#/editor after Minimize UI. Points verbatim: *"fxr shoudl, but it doesnt … or its not built yet, but there should be an undocked version of the ui"*, *"as you can see in the image its not correct, or at leastt it requires work still"*, *"its not just left rail, its the entire undocked ui"*, *"sure"*, *"the corner radius is too big IMO and the location should take rulers into account … you see how figma does that?"* (his two Figma pictures of 2026-12-16: the floating pills sit one small inset inside the rulers when rulers show, and the same inset from the window's edge when they are hidden).
**Status:** AGREED 2026-12-16 (*"sure"*). W1 is read only; W2 waits on his look at its table.
**Order:** W1 (done), W2 on his go, W3, W4, W5.
**Shape:** W › phase › list.
**Laws carried:** ARCHITECTURE §8 (one component set), §10 (KOL owns all UI), §11 (gates once, on his yes), §12 (fxr is the reference for Kolbox); the code is the truth; Tailwind first; never touch user-facing text; nothing deleted.
**How a phase closes:** on its measurable acceptance line. The browser look and the gates happen once, when the plan closes, by the size in CLAUDE.md § Checks.

## The cause

KOL ships the minimized UI as three loose pieces: `LeftRail`'s `float` form with `RailPill` (kol-component), `RailPillRight` (kol-shell `RightRail.jsx`), and the dock (`ToolRail`). Each was lifted from fxr on its own, so nothing says what the minimized UI must hold, and each piece holds less than its docked form. `RailFloat`, the old floating-rail shell, is still exported and used by nothing.

What his picture shows (2026-12-16):
- Left: the pill has the mark, the name and the expand button, but no file menu chevron and no place ("Drafts"). Pages never floats. The Layers card has its label only: no fold, no collapse-layers button, nothing when the canvas is empty.
- Right: a pill with the avatar, zoom and Preview. The right rail's sections (Account, Preview and Export on top, the selection's settings) have no floating form.
- Bottom: the tool dock, the one part that already floats.

## W1 — What the minimized UI holds — read only

### 1.1 — Docked beside floating, piece by piece
- A table: every part of the docked editor (left rail header, Pages, Layers, find, inserts; right rail top, each section; the dock; the top bar), what its floating form holds today in KOL and in fxr, and what Figma's own minimized UI holds in that place.
- Read from the code (`packages/component/src/organisms/LeftRail.jsx`, `packages/shell/src/RightRail.jsx`, `ToolRail.jsx`, kol-fxr `src/editor/pages/Editor.jsx`, `ui/LeftRail.jsx`, `ui/RightRail.jsx`, `KolboxView.jsx`) and measured in fxr's editor at 1440×900.

- Two rows of their own: the floating surface's corner radius (KOL draws 12; Figma's is smaller) and the stacks' inset, with rulers shown and hidden, each measured in Figma's minimized UI and in fxr.

Acceptance: every docked part has a row with its floating form named or marked missing; the radius and the inset have Figma's number and fxr's number side by side; the table is in `_local/tmp/` and linked here. He looks at it before W2.

✅ built 2026-12-16: [`_local/retired/413-notes-and-plan-drafts/274-minimized-ui/table.md`](../../_local/tmp/274-minimized-ui/table.md). 25 rows, 12 docked parts with no floating form in KOL; Figma's radius reads 12 (11.3 to 12.3), the same as KOL's, on a 48-high pill against KOL's 32; Figma's inset is 12 from the rulers' inner edge or the window's edge, fxr's is 12 from the window and sits 6 over its 18 rulers; fxr's gap is 8, Figma's is not in the pictures.

## W2 — Build the minimized UI in KOL, as Figma draws it

His pictures of 2026-12-16 (Figma minimized, a frame selected, and its main menu open) settle what W1 could not: *"I dont think figma shows layers in minimized UI … but we do"*.
- Left: the pill, 48 high (mark, the file's name, the panel icon), the mark opening the main menu below it. Layers stays in view under it: *"I meant we dont follow figma, we have the layers in view."* (2026-12-16)
- Right: the whole right rail as ONE floating card, top aligned with the pill (the account, play and Share; Design and Prototype tabs with the zoom; then the selection's header and its sections). It is as tall as its content, up to the window's foot less the inset.
- Corner radius 12 (W1 measured Figma at 12, the same as KOL); inset 12 from the rulers' inner edge with rulers on, from the window's edge with them off.

### 2.1 — Left: the pill, Layers under it
- `RailPill` is 48 high at the same 12 radius; `LeftRail`'s floating Pages and Layers pieces stay under it.

✅ built 2026-12-16: the pill measures 48 high, radius 12, mark 32; the Layers piece is back under the pill (dropped by misreading him, restored the same day).

### 2.2 — Right: the right rail floats whole
- The right rail's docked content (`EditorRightRail`'s top, tabs and sections) draws inside one floating card in place of `RailPillRight`'s small pill; the same parts, not a second copy. fxr's one-card-per-section trick is not carried over.

✅ built 2026-12-16: inside `RailPillRight` the same `EditorRightRail` draws as one card (a context, nothing to pass): 240 wide, radius 12, the rail's top, the Frame header and 7 sections; top 30 with rulers, equal to the pill's; at 1440x360 it caps at 336 (12 top and foot) and its body scrolls. Given `account`, `zoom` or `onPreview` the old pill still draws, so fxr is unchanged.

### 2.3 — The inset follows the rulers
- Both stacks and the dock sit 12 inside the canvas's rulers when they show and 12 from the window's edge when they are hidden; the rulers' state is read, not assumed.

✅ built 2026-12-16: `EditorShell docked rulers` sets `--kol-canvas-ruler` (Canvas's `RULER`, 18) on the canvas; both stacks read it. Rulers on: pill left 30, both tops 30 (12 inside the 18 rulers), card right 12, dock foot 12. Rulers off: pill 12 and 12, card top 12 and right 12, dock foot 12. The dock needed no change: there is no bottom ruler. Showcase `EditorShell` variants `minimized` and `minimized-rulers-off`; pictures in `_local/trash/_media/275-minimized-ui-w2/`.

Acceptance: minimized at 1440×900 with a frame selected, the left pill is 48 high at radius 12 with the Layers piece under it; the right shows one card holding the same sections as the docked rail, its top equal to the pill's top; with rulers on, the left pill's left edge and both tops are 12 from the rulers' inner edges; with rulers off, 12 from the window's edges.

### 2.4 — The rulers carry their own ground
- `CanvasRuler`'s graduated bars take `--kol-ui-ruler-ground` themselves (falling back to the secondary surface), not only inside fxr's `.kol-design-editor` scope.

✅ built 2026-12-16: one class on the bars in `Canvas.jsx`; kol-theme unchanged.

## W3 — Retire RailFloat

### 3.1 — RailFloat out (his ruling 2026-12-16: retire it without kol-foundry; the typelab stays pinned to kol-component 0.378.0)
- `RailFloat` leaves kol-component's exports (retirement R3: no import in the estate), its file to `_local/retired/`, a ledger row in `04-retirements.md`.

✅ built 2026-12-16: `RailFloat` out of kol-component's exports and kol-shell's re-exports, its file, preview, usage page and pictures in `_local/retired/229-railfloat/`, a History line in `04-retirements.md` naming the R2 override; `grep RailFloat packages/*/src` finds nothing.

Acceptance: `grep -rn RailFloat packages/*/src` finds nothing but the ledger; the estate builds.

## W4 — Figma

### 4.1 — Masters follow the code
- The floating forms from W2 as masters beside LeftRail and RailPill (section Side rail), the RailFloat master to `_trash`. ✅ 2026-12-16 02:30: nothing to move. The RailFloat set 1877:9436 (and NavRailFloat 2085:16101) has been on no page since before 2026-12-02; its only instances (4 RailFloat, 2 NavRailFloat) sit inside `_FloatLayout` 1365:9772 and 711:28146, both already on `_trash`. No live master or screen holds one. "kept (parked)" below was wrong.

Acceptance: each new floating form has a master measured from the code; the audit shows 0 errors.

✅ built 2026-12-16: RailPill at 48/r12/mark 32 without the floating pieces (LeftRail float=true to `_trash`), RightRailTop, EditorRightRail (floating=true is the card), RailPillRight, ToolRail dock and CanvasRuler masters, and section Minimized editor with rulers on and off at 1440 by 900; RailFloat master kept (parked); 0 audit errors in the touched sections, 16 older errors elsewhere on Organisms.

## W5 — Ship

### 5.1 — Publish and ticket
- One validate, then kol-component and kol-shell, on his yes. A ticket to kol-fxr: bump, then draw the minimized UI from the KOL parts.

Acceptance: the versions are on npm; the ticket is in kol-fxr's inbox.

✅ W5 shipped 2026-12-16: kol-theme 0.291.0, kol-component 0.452.0, kol-shell 0.172.0; ticket MinimizedUI-fxr filed to kol-fxr. Plan CLOSED.

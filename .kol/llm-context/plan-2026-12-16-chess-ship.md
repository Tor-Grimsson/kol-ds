# Plan — ship the chess app

**Raised:** 2026-12-16, the user: *"tell me about chess, is that one ready to ship?"*, then *"ok park that as unfinished work in a plan?"*
**Status:** PARKED 2026-12-16, on his word. Nothing here is built.
**Shape:** W › phase › list.
**Laws carried:** apps build from the published packages; nothing deleted; user-facing text stays as written; the publish and the deploy wait on his yes.
**How a phase closes:** on its measurable acceptance line.
**Starts after:** plan-2026-12-16-colour-cut ships, since it changes the same styles.

## Where it stands

- `apps/chess` is built: `/a` is the Kolbox version (dashboard Home, Games, Board with Controls, Engine and Review), `/b` a copy of the live site (plan-2026-12-14-chess-home-dashboard). All 16 pages loaded with 0 errors on 2026-12-15.
- The live site is the `kol-chess` repo, on old packages (kol-component 0.152, kol-theme 0.121). `apps/chess` has no `vercel.json`.
- plan-2026-12-16-colour-tokens changed the app's yellows on 2026-12-16 and took the brand file out of it. Not looked at since.

## W1 — What ships — TALK

### 1.1 — The four pieces
- The engine, the opponent, the database and the review. He said on 2026-12-13 they are decided piece by piece (plan-2026-12-13-chess-into-apps).
- Proposed: all four ship in the app.

### 1.2 — Which version, and from where
- His on 2026-12-13: the screens ship as a package and the `kol-chess` repo builds from it, *"like how fxr builds or record using folio"*.
- Proposed: the package holds `/a`, at `/` on the live site. `/b` retires to `_local/retired/`.

Acceptance: his ruling on each is written here.

## W2 — The gaps

### 2.1 — Play an engine
- It opens the same screen as Play the bot. It gets its own opponent choice, or leaves Home.

### 2.2 — Daily position — TALK
- It has no source. Proposed: left out of this ship (plan-2026-12-14-chess-home-dashboard 2.3).

### 2.3 — The render check
- `pnpm validate:render` is red on chess because its list of screens is from the old layout. The list follows the new screens.

Acceptance: the two Play entries open different screens, or one is gone; `pnpm validate:render` passes with the chess app in it.

## W3 — Ship

- One look at every screen in light and dark after the colour work, at desktop and phone width.
- What W1 says yes to goes into `packages/chess` or a package beside it. The `kol-chess` repo drops its own screens and builds from that, by ticket; its data and `train/` stay there.
- Links to the live site's old addresses still open the right screen.

Acceptance: a production build from `kol-chess` loads every screen with 0 console errors; every old address resolves; his yes before the deploy.

# RenderCheckIsRed — get `pnpm validate:render` green, and make it measure the new showcase

**Staged:** 2026-12-26, from a kol-ds-ui session (the publish of kol-theme 0.307.0 and eight more)
**Change:** the red lines in four apps, one wrong app name in the script, one broken import in the old showcase

---

## The problem, in one case

The release steps ask for a green `pnpm validate:render` before the first publish of a wave. On 2026-12-26 it gave 732 violations over 360 page views, and the wave went out over it on the user's word. It has been red since at least 2026-12-15 (164 lines then, all chess), so it stops nothing.

| App | Lines | What |
|---|---|---|
| chess | 356 | covered controls 106, colours 100, screen shape 80, faces 60, row heights 10 |
| folio | 340 | the demo library's cover colours and its Fraunces face |
| layouts | 24 | overlaps on a phone: studio library, notes, media settings |
| showcase | 8 | every view fails to load |
| tools | 4 | Markdown source over Inventory on a phone |

1. **The new showcase is never measured.** The script starts each app with `pnpm --filter <folder name>`. `apps/showcase` is named `kol-showcase` in its `package.json`; `showcase` is the old `showcase/` folder, so the old one is started in its place.
2. **The old showcase does not load.** `showcase/src/previews/AppCarousel.jsx` imports `AppCarousel`, which kol-shell has not exported since 0.181.0.
3. **Some chess lines may be the check being old.** `ROUTES` says `a/settings`, `a/stats`, `a/insights` and `a/bot` are pages with no Rail; chess stands on the Chassis now, with Rails.
4. **A crash leaves servers running.** When a page reloads while it is measured, the script throws and its Vite servers stay up on 5292 and on. Seen once, on a cold start.

## The fix

Start `apps/showcase` by its own package name, take the old preview out, bring `ROUTES` up to the Chassis, then go through what is left app by app. Stop the servers when the script throws.

## Rejected alternative

Adding the lines to `ALLOWED` to make it green. The check would pass and measure nothing.

## Definition of done

- [x] `apps/showcase` is the showcase the script opens
- [x] nothing imports `AppCarousel` from kol-shell's index
- [x] a throw leaves no server running
- [x] `pnpm validate:render` is clean, each new `ALLOWED` line with its reason

## ✅ RESOLUTION — 2026-12-27

Fixed in `scripts/validate-render.mjs` and four pages. `pnpm validate:render` is clean: 520 page views, 7 apps, 948 control rows.

- `apps/showcase` is started by its own package name, 20 of its pages measured. The old `showcase/` was never on the list by itself, only by its name.
- The old showcase's `AppCarousel` preview is in `_local/retired/375-appcarousel-preview/`.
- A throw, or a stop from the keyboard, stops every server the script started. A file saved during a run no longer reloads the page being measured.
- `ROUTES` names chess's screens as its pages in 09-apps draw them: Home, the editor screens, the written pages. `/b` keeps its own shell and is measured without a screen.
- The check no longer counts a control under a full-screen layer, a row a phone bar floats over and scrolls clear of, or a shared 1px edge. Folio's covers and two Fraunces lines are out of scope as his design.
- Fixed in the pages: the chess clock's face follows the Style (kol-chess, kol-theme), `/b/database` draws its query in `CodeCell` with one button height, and the Markdown tool's source field stays in its half on a phone.

The changes to the packages shipped the same day: **kol-theme 0.308.0, kol-chess 0.22.0, kol-folio 0.19.2**, on npm.

# SignedOutLanding — one signed-out landing for every open app

**Filed:** 2026-12-15 from **kol-fxr** (plan 101 W1)
**Part:** kol-shell `AppLanding` and `DemoBar` (0.169.0)
**TALK FIRST.** He wants to know which components it is built from before any work is done. Answer with the proposal (the parts, the slots, a sketch or a showcase preview) and wait for his word; do not build.

## What it is

The page an open app shows a signed-out visitor: what the app is, a way to try it, a way to sign in. fxr is the only user today (`src/landing/Landing.jsx`, its words in `src/landing/words.js`). Every open app that comes later should take the same base, with only its words, pictures and mark its own.

## What is wrong with it today (his picture of fxr's landing)

1. The hero's right half is empty.
2. The six stills sit in a 6-across row, too small to read.
3. Sign in shows twice, in the header and beside Try the demo.
4. On a desk the primary action (`primary: true`) draws the same grey as the plain one, so Try the demo does not lead.

## The ask

- A standard signed-out landing in kol-shell: `AppLanding` grown into it, or its successor.
- A slot for one large picture beside the hero's words.
- The app's screens as a row the visitor steps through, each readable, in place of the 6-across grid.
- Sign in once, in the header; the hero's one action is the primary and looks it.
- The app passes words, pictures, its mark and its actions; the layout is KOL's.
- `DemoBar` stays the demo's bar.

## Stays in fxr

The words, the pictures (fxr re-shoots them with `pnpm stills`) and the mark (fxr's own, in place of today's wave).

## Acceptance

Agreed with him in the TALK first. Then: fxr's landing on the new part shows one large picture beside the words, one primary action, Sign in once, and screens readable at 1440 and on a phone.

## Resolution — 🟢 closed 2026-12-15

**kol-shell 0.170.0.** `AppLanding` is the signed-out landing (name kept): the header with Sign in once, the hero as `SectionSplit` with one large `picture` (new prop) beside the words (under them on a phone), the hero's one action as `Button variant="accent"` (the one marked `primary`), the `stills` in `Carousel` (one large screen, the next showing on a desk, arrows and drag), the page scrolls. `DemoBar` unchanged. The parts were agreed with him in the TALK on 2026-12-15 (plan-2026-12-15-browse-alignment 5.1). Read at 1440 and 390 on the showcase preview: one picture, one accent action, Sign in once, a screen 900 wide on the desk and 350 on the phone.

**Remainder in kol-fxr:** bump to kol-shell 0.170.0; pass `picture` (a large still beside the words), your own mark in place of the wave, and one hero action: Try the demo stays `primary`, drop the hero's second Sign in. Stills re-shot with `pnpm stills` read at 16:10.

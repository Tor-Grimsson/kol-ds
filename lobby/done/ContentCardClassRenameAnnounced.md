# ContentCardClassRenameAnnounced — Content card: the class was renamed and fxr's cards broke

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/092-ticket-7-content-card.png`
**Where the numbers come from:** "page" = read from Figma's own page in Chrome on 2026-12-04 (computed styles, 1680 wide). "picture" = measured from his screenshot. "his word" = he said it. Anything else is marked.

## What is asked
Nothing to change in the card. A process ask: a renamed class is a breaking change and should be announced.

## What happened
kol-theme renamed `.kol-content-card--kolbox` to `.kol-content-card--record`. fxr's `kol-fxr/src/editor/ui/FileCard.jsx` is fxr's own card and uses KOL's class names for the look. After a bump the old name matched nothing, so every file card lost its corners (13), its line and its type. Nothing failed: no build error, no check. It was found on 2026-12-04 only because a new card was measured against Figma and read "corners 0".

## The ask
- [ ] A class rename in kol-theme is listed in the release note as breaking, with the old and new names.
- [ ] Or the old name is kept as an alias for one release.

## What fxr did
Changed the name in `FileCard.jsx` and `FolderCard.jsx`. No patch remains.

## Build note 2026-12-04

Built in kol-ds-ui, code only, not published (kol-theme, minor). State 🟠 addressed.

- The rename: plan-2026-11-29-one-set-fold W5 took `.kol-content-card--kolbox` out of `kol-components-molecules.css` with a BREAKING changelog line and a ledger row the gate cannot read (the row names "class `…`"), and no alias.
- `.kol-content-card--kolbox` is an alias again: its own rule under `/* @deprecated 2026-12-04 → kol-content-card--record */`, and `/* alias */` beside the new selector on the other ten rules. Ledger row in `docs/operations/01-release/04-retirements.md` § CSS classes; `pnpm validate:retirements` lists it. Measured in kolbox dark and light: radius, line, ground, foot line and both type lines equal the record card's (13px, rgb(68, 68, 68) dark, 11/16/550 and 11/450).
- The cause: nothing checked that a theme class stayed. New gate rule R5 in `scripts/validate-retirements.mjs`: a `kol-*` class on `scripts/theme-classes-baseline.json` (920 classes) that leaves kol-theme fails unless it was an alias; `--write-classes` rewrites the baseline after a release or a drop.
- The release note for the next kol-theme (the alias drops by R3 30 days after nobody uses it): "`.kol-content-card--kolbox` is back as an alias of `.kol-content-card--record`. It was removed in the 2026-11-29 release without one, and a consumer that drew its own card with the old name lost the record look with no error. A kol-theme class is no longer removed without an alias for the window (`validate:retirements` R5)."

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0**, confirmed on the registry 2026-12-05. `.kol-content-card--kolbox` is an alias of `.kol-content-card--record` again, on the retirement ledger, and the kol-theme 0.252.0 changelog says so; gate rule R5 in `validate:retirements` now fails any kol-theme class that leaves without an alias.

**Remainder in kol-fxr:** none. fxr already renamed its cards; the alias is there if anything still reads the old name.

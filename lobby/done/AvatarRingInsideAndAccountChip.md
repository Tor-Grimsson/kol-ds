# AvatarRingInsideAndAccountChip — Avatar and account chip: the ring inside, and the chip as Figma draws it

**Staged:** 2026-12-04 · from a kol-fxr session (plan 94, the inline fixes fxr applies to KOL controls)
**Picture:** `~/dev/projects/kol-fxr/_local/screenshots/088-ticket-3-avatar-and-chip.png`
**Where the numbers come from:** "page" = read from Figma's own page in Chrome on 2026-12-04 (computed styles, 1680 wide). "picture" = measured from his screenshot. "his word" = he said it. Anything else is marked.

## What is asked
Two changes.

| Thing | KOL today | Figma | Source |
|---|---|---|---|
| The ring on an Avatar | drawn outside the circle, so a 24 avatar takes 26 | inside the 24 circle: a 1px inset line, white at 40% | page (`box-shadow: rgba(255,255,255,0.4) 0 0 0 1px inset`) |

## What fxr patches today
`kol-fxr/src/editor/ui/HomeRail.jsx`: `ring-inset` and the ring's colour on the two Home avatars.

## The account chip
Second change, same ticket. Pictures in `~/dev/projects/kol-fxr/_local/tmp/046-tickets-for-review/`: `chip-figma.png` (Figma's, from his screenshot) and `chip-fxr-patch-left-kol-shipped-right.png`.

| Thing | KOL today (measured with fxr's patch removed) | Figma | Source |
|---|---|---|---|
| The chip's size | 51 by 24, the arrow's disc 28 and standing 2 above and below the avatar | 47 by 24: the disc shows 24 high, level with the avatar | page (the chip's 47 by 24 pill clips the 28 disc) and picture |
| Which is on top | the disc, with a dark 2px ring that cuts into the avatar | the avatar, with a thin gap in the ground's colour round it; the disc runs under it | picture |

fxr's patch (`kol-fxr/src/editor/kolbox.css`, `.kol-account-chip`) gives exactly the Figma column: 47 by 24, disc 24, the avatar on top with a 2px ring in the panel's colour.

An earlier draft of this ticket said the patch disagreed with Figma. That was a misreading: Figma's page holds a 28 disc, but its 24 high pill clips it, so what is drawn is 24. His picture settles it.

## Done when
- [ ] An Avatar with a ring measures its nominal size, the ring inside.
- [ ] fxr's two ring patches are deleted.
- [ ] The compact account chip measures 47 by 24 with the avatar on top; fxr's `.kol-account-chip` block is deleted.

## Build note 2026-12-04
State 🟠 `addressed`: built in kol-ds-ui, code only, not published (kol-component, kol-theme). Measured on the showcase (dark and light):
- Avatar `ring`: an outline pulled in by its width, fg-40 (white at 40% in dark), so it draws over a photo too; a ringed 24 measures 24 by 24.
- AccountMenu `compact` under kolbox: 47 by 24; the caret's disc 24, flat (no ring), 1 under the picture's edge; the picture on top (z 1) in a 2 cut of the ground (`--kol-account-chip-avatar-cut`, `-cut-color`), its 1px ring inside (`--kol-account-chip-avatar-ring`, fg-40).
fxr can drop `ring-inset ring-(--kol-oq-48)!` on the two Home avatars and its `.kol-account-chip` block in `kolbox.css` on that bump. The chip's ring is fg-40 like the Avatar's, brighter than fxr's patch (the ui line): decided for review.

## Build note 2026-12-05
Ring colour re-ruled (plan-2026-12-05-closing-type-float-tickets W4.2, his "yes"): the 2026-12-04 build changed the ring for every theme. It is now `--kol-avatar-ring`: unset, the ui line it was before (`var(--kol-ui-line, var(--kol-oq-08))`, read from the published kol-component 0.404.0 `Avatar.jsx`); kolbox sets white at 40% (`--kol-color-ab-white` at 40%) in dark and light. The ring stays inside the disc. The compact AccountMenu's ring reads the same variable. Measured on the showcase (`_local/tmp/017-closing-theme/probe.mjs avatar`): default, minimal and reader, dark and light, equal to the old line colour (6 of 6); kolbox dark and light `color(srgb 1 1 1 / 0.4)`, the chip too; a ringed 24 measures 24 by 24. Later the same day: white barely showed on the light disc, so kolbox now sets the ink at 40% (`--kol-fg-40`): white at 40% in dark, dark at 40% in light.

## ✅ RESOLUTION — 2026-12-05

Shipped in **kol-theme 0.252.0 and kol-component 0.405.0**, confirmed on the registry 2026-12-05. Avatar `ring` inside the disc (a ringed 24 measures 24 by 24), its colour `--kol-avatar-ring` (the ui line unset; kolbox the ink at 40%, ruled 2026-12-05); the compact account chip under kolbox 47 by 24, the picture on top in a 2 cut of the ground. In the changelogs of both versions.

**Remainder in kol-fxr:** bump kol-theme 0.252.0 and kol-component 0.405.0; delete `ring-inset ring-(--kol-oq-48)!` on the two Home avatars in `HomeRail.jsx` and the `.kol-account-chip` block in `kolbox.css`. The ring is the ink at 40% in kolbox, brighter than fxr's patch.

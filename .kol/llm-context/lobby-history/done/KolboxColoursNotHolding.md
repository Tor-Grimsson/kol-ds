---
component: KolboxColoursNotHolding
source: kol-website/apps/foundry/src (FontsInUse CaseCard, TypefacePageNext Footer and TryIt)
staged: 2026-12-11
status: draft
deps: []
---

# Kolbox colours don't hold

**Staged:** 2026-12-11 by kol-website. Related: `ButtonToneNames` (the `SecondaryToneIsNotSecondarySurface` entry).

## 1. The inverse surface is left over from another palette

`--kol-surface-inverse` in kolbox (kol-theme) is `#ebdbb2` in dark and `#3c3836` in light: a gruvbox beige and brown. Nothing else in kolbox uses them. Kolbox's ink (`--kol-surface-on-primary`) is `#ffffff` in dark and `#3c3836` in light.

Measured on the foundry's case card caption (`bg-surface-inverse text-inverse`), fill / ink:

| look | fill | ink |
|---|---|---|
| kolbox dark | rgb(235,219,178) beige | rgb(29,32,33) |
| kolbox light | rgb(60,56,54) brown | rgb(249,245,215) cream |
| Default dark | rgb(252,251,248) | rgb(14,14,17) |
| Default light | rgb(14,14,17) | rgb(252,251,248) |

In practice: on a kolbox dark page with white ink, every "Case title, Málrómur" bar is a beige strip. The user's reaction: *"whats going on here?"*

## 2. A nested light or dark block falls back to Default

Kolbox's colours apply only when `data-theme-variant="kolbox"` and `data-theme` both sit on `<html>`. A block that sets its own `data-theme="dark"` inside the page gets the plain dark theme, not kolbox dark.

In practice, the foundry's footer is `data-theme="dark"` with `bg-surface-tertiary`. It measures `rgb(14,14,17)` in all four looks, Default's near-black, against kolbox dark's page at `rgb(29,32,33)`. The try-it panel's dark toggle sets `data-theme` on its section and goes the same way. A site can't have a dark block in kolbox.

## Asks

1. Kolbox's inverse surface is its own ink: white in dark, the dark ink in light (and `text-inverse` the matching ground).
2. Kolbox's colours follow a nested `data-theme` (rules keyed on the variant from any ancestor, not only `<html>`).

## What stays in kol-website

Nothing to change. Bump when it ships, then check the case caption, the footer and the try-it dark toggle in kolbox.

## More evidence 2026-12-12: the website in kolbox

The inverse fill turns up outside the foundry: on a kolkrabbi.io article (`/stack/design-system`, light) a `kol-helper-12` chip sits on #3c3836, and the typeface page's `kol-icon-frame` the same; in dark both are white on the kolbox ground.

## 🟢 CLOSED — 2026-12-13

Shipped in kol-theme 0.277.0 (published 2026-12-13).

1. Ruled no: Kolbox's beige and brown inverse is its own palette, not a leftover (his word, 2026-12-12; plan-2026-12-12-kolbox-holds-on-a-site set aside). `bg-surface-inverse` stays that pair.
2. A nested `data-theme` block takes the Style's colours since 2026-12-03 (`docs/documentation/00-overview/06-one-system.md` rule 12); a Kolbox block nested in a Default page and the reverse both draw their own mode.

**Remainder in kol-website:** bump to kol-theme 0.277.0; nothing to change for 1.

## Amended 2026-12-13

The beige answer above is out of date: kol-theme 0.278.0 makes Kolbox light neutral (white grounds, black ink, inverse `#2c2c2c`) and drops the green tint from Kolbox dark's page ground (plan-2026-12-13-kolbox-light-is-figma-light). Bump to 0.278.0.

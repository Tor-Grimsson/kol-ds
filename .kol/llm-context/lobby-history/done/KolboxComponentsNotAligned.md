---
component: KolboxComponentsNotAligned
source: kol-website/apps/foundry/src-c (kolkrabbi.io's foundry pages), shown in kolbox at /d
staged: 2026-12-12
status: draft
deps: [Accordion, Dropdown, Input, Button]
---

# Kolbox: KOL's own components don't agree with each other

**Staged:** 2026-12-12 by kol-website. Related: `TypeRolesWhichFollowTheStyle`, `PillAndTagNotKolbox`, `KolboxColoursNotHolding`, `SizeNamesAcrossComponents` (the rest of what the same check found).

## How it was found

kol-website copied kolkrabbi.io's foundry pages into the foundry app (`/c`, Default style) and mounted the same code a second time with `data-theme-variant="kolbox"` stamped on `<html>` (`/d`). Nothing differs between the two but the style, so every gap below is KOL's components in kolbox. Measured at 1440 in dark and light, `/c` against `/d`.

## 1. The Accordion title stays mono

`.kol-accordion-title` carries `kol-helper-12`, which stays JetBrains Mono 12px under kolbox. Kolbox has no mono. Button and Dropdown on the same page do switch (Inter 11px), so the Accordion is the odd one out.

In practice: SectionFaq on the foundry's Licensing and FAQs pages, every question in mono on an otherwise Inter page.

## 2. Dropdown and Input disagree on the field

| look | Input | Dropdown trigger |
|---|---|---|
| Default | no fill, radius 0 | 4% fill, radius 4px |
| kolbox | 6% fill (`color(srgb 1 1 1 / 0.06)` dark), radius 4px | **no fill**, radius 4px |

Both are 24 high. In kolbox the two field controls swap which one has the fill; side by side on a form (the foundry's Trial picker beside Contact's fields) they read as two different systems.

## 3. Radii split in kolbox

Button `5px`; Input and Dropdown `4px`. In Default all three are `4px`.

## Asks

1. The Accordion title takes the style's UI type (as Button and Dropdown already do), not `kol-helper-*`.
2. Dropdown's trigger and Input share one field treatment per style (fill and radius).
3. One control radius per style, the same on Button, Input and Dropdown.

## What stays in kol-website

Bump when it ships, then recheck `/d` against `/c` with `_local/tmp/031-foundry-kol/d-measure.mjs`.

## Widened 2026-12-12: the same pass on metrics and the website

kol-website ran the `/d` check on two more apps (metrics, and eleven pages of kolkrabbi.io), 80 runs in all, no errors. Two of the three points above came back larger.

**1. It is not only the Accordion.** These KOL components draw JetBrains Mono in kolbox with no mono class of the consumer's on them; Button, Dropdown and Tag on the same pages switch to Inter 11px.

| component | where | size |
|---|---|---|
| `kol-table` (thead, row, cell-title, cell-text, sort) | metrics, the pages table | 12–13px |
| `kol-menu-btn` | metrics, the "current visitors" header | 12px |
| `kol-eyebrow` | website home, stack, an article | 12px |
| `kol-section-text-eyebrow` | website workshop | 12px |
| `kol-doc-eyebrow` | website article, workshop | 10px |
| `kol-shell-header-tab` | website workshop | 14px |
| `kol-accordion-trigger` / `-title` | foundry licensing and FAQs, website licensing | 16px |

Ask 1 becomes: every component that sets its own type takes the style's UI type, not mono.

**3. The radius split is by size, not by component.** In kolbox `kol-control-lg` (Input lg) is 5px like every Button, while `kol-control-sm` and the Dropdown trigger are 4px. Default is 4px for all.

## 🟢 CLOSED — 2026-12-13

Shipped in kol-theme 0.277.0, kol-component 0.437.0 (published 2026-12-13).

1. The Accordion title's `kol-helper-12` now follows the Style: every mono class reads the Style's face (plan-2026-12-09-type-classes-follow-the-skin), so it is Inter in Kolbox and JetBrains Mono in Default.
2. Dropdown's trigger is filled in both Styles, the same fill as Input (plan-2026-12-12-dropdown-filled-in-both-styles).
3. One control radius: every `--kol-radius-5` use is 4, so Button, Input and Dropdown share 4 in Kolbox.

**Remainder in kol-website:** bump kol-theme and kol-component; the foundry `/d` check should come back clean.

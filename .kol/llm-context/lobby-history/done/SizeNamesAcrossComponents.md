---
component: SizeNamesAcrossComponents
source: kol-website/apps/foundry/src (TypefacePageNext Header and Footer)
staged: 2026-12-11
status: draft
deps: [Button, Input]
---

# One size name, different sizes across components

**Staged:** 2026-12-11 by kol-website.

## The issue

`size="lg"` draws a different height and type on `Button` and `Input`, so a field and its button don't line up. Measured in kolbox dark (foundry footer, `<Input size="lg">` and `<Button size="lg">` side by side):

| part | height | type |
|---|---|---|
| `Input size="lg"` | 40 | 16px (JetBrains Mono on the control, Inter on the value) |
| `Button size="lg"` | 32 | 11px Inter |

`Button`'s default `md` is 24 high in kolbox, the tool UI's dense size. A Button with no size on a site (the foundry's Cart) came out at 24 next to a 32 one.

## In practice

- The foundry footer's subscribe row: a 40-high field next to a 32-high button, the button sitting low, with the type at 16 against 11.
- The header's Cart (no size, 24) against See All (`lg`, 32). The user: *"that size, where does it come from? its different then see all"*.

## Asks

1. One size name, one height across every control (`Button`, `Input`, `Dropdown`, …), per style.
2. Say in the docs what each step measures in each style, and which step a site should use.

## What stays in kol-website

Nothing to change. Bump when it ships, then check the footer's subscribe row.

## 🟠 Part shipped — 2026-12-12

kol-theme 0.276.0: `Input size="lg"` reads the size step, 32, as `Button size="lg"` does, in both Styles (was 40). Still open: Input `md` is 32 where Button `md` is 24, the large Input's 16 type against the Button's 11, and which step a site uses.

## 🟢 CLOSED — 2026-12-13

Shipped in kol-theme 0.277.0, kol-component 0.437.0 (published 2026-12-13).

1. Every sized control is on one ladder in both Styles: xs, sm and md are 24, lg is 32, with the control text (plan-2026-12-13-one-size-one-height). Button, Input, Dropdown and the rest measure the same at each step.
2. `docs/documentation/01-foundations/09-sizes.md` and its lookup say what each step measures in each Style and which a site uses.

**Remainder in kol-website:** medium Inputs and Steppers shrink to 24; the Cart's `size="lg"` is 32.

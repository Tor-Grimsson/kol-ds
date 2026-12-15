---
component: PillAndTagNotKolbox
source: kol-website/apps/foundry/src/TypefacePageNext.jsx (Card, the More label)
staged: 2026-12-11
status: draft
deps: [Pill, Tag]
---

# Pill and Tag don't follow kolbox

**Staged:** 2026-12-11 by kol-website. Related: `TypeRolesWhichFollowTheStyle`, `SecondaryToneIsNotSecondarySurface`.

## The issue

`Pill` (kol-component `atoms/Pill.jsx`) draws the same in every style:

- **Type is hard-wired to `kol-helper-*`** (sm 10, md 12, lg 14), which is mono in every style. Kolbox has no mono.
- **The shape is fully round** (`pill-*` classes). Kolbox's chips and fields use small corners.
- **kol-theme has no kolbox rule** for `.pill-*`, so nothing restyles it.

`Tag` carries the same type ruling in its source ("Type from the helper ramp, same ruling as Tag, 2026-08-01"), so it likely has the same problem. Its `tertiary` variant is documented as "mono at fg-80".

## How it went wrong in practice (kol-website foundry, 2026-12-11)

- The foundry card's "More" label is decoration on a card that is itself the link. The user ruled that base parts come from KOL, so the right component is `Pill`, KOL's static label.
- `<Pill size="lg" className="bg-surface-primary">More</Pill>`, in kolbox dark, drew **mono, with fully round ends**. The name bar next to it, and the reference (CoType's chip), are sans with small corners.
- Before this it was `Button tone="secondary"` (a see-through tint, the other ticket), then a hand-made `<span>`, which the user rejected because base parts must be KOL components. So no KOL component can be used here in kolbox.
- The user: *"you put in a component that's fully rounded and mono. that's not kolbox compliant."*

## Asks

1. `Pill` and `Tag` take their type from a style-aware role (`kol-ui-*`, see `TypeRolesWhichFollowTheStyle`), not `kol-helper-*`.
2. Kolbox sets their shape: corners from kolbox's own radius, not fully round.
3. Check the other chips that read `kol-helper-*` (Badge, Tag `tertiary`) the same way.

## What stays in kol-website

Nothing to change. The foundry keeps `<Pill size="lg" className="bg-surface-primary">` on the card and takes the fix when it ships. Check the card in kolbox once it lands.

## More evidence 2026-12-12: the website in kolbox

`Tag` `tertiary` `sm` on kolkrabbi.io's work list does follow the style (Inter 11px, and `#IDENTITY` reads `#identity`), so it is Pill that is the odd one out, not every chip.

## 🟢 CLOSED — 2026-12-13

Shipped in kol-theme 0.277.0, kol-component 0.437.0 (published 2026-12-13).

1. Pill draws through Tag; `pill-*` CSS is retired (`_local/retired/202`). Their type follows the Style: Inter in Kolbox, mono in Default.
2. Their corners are the chip's 6 (one-system rule 9), not fully round, in both Styles.
3. Badge and Tag `tertiary` read the same classes and follow the Style the same way.

**Remainder in kol-website:** bump; check the foundry card's More in Kolbox.

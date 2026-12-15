---
component: SecondaryToneIsNotSecondarySurface
source: kol-website/apps/foundry/src/TypefacePageNext.jsx (Card, the More tag)
staged: 2026-12-11
status: draft
deps: [Button]
---

# Button tone names read as surfaces, and kolbox merges two

**Staged:** 2026-12-11 by kol-website. A naming issue, not a component.

## The issue

"Secondary" means two different things in KOL:

- **`Button tone="secondary"`** (`.kol-tone-secondary`) is filled with `--kol-btn-secondary-bg` → `--kol-ui-field`, the ink at 4–8% (`--kol-fg-04` / `-06` / `-08` by style). It is a see-through tint, in every style.
- **`--kol-surface-secondary`** (`bg-surface-secondary`) is a solid ground.

The names read as the same colour. The user's first read: *"shouldn't secondary tone use secondary-bg?"*

## The same with `primary`, and kolbox's `inverted` (added 2026-12-11)

- **`tone="primary"` is the accent** (`--kol-btn-primary-bg` → `--kol-accent-primary`, blue), not `--kol-surface-primary`. The user read it as the primary surface: *"primary is primary bg while inverted is blue?"*
- **Kolbox draws `inverted` as `primary`.** `kol-components-atoms.css` sets `--kol-btn-inverted-bg: var(--kol-btn-primary-bg)` (comment: "inverted draws what primary draws: the action"). In kolbox the two tones can't be told apart. In Default, `inverted` is the ink.
- The foundry's "See All" is `Button tone="inverted"`: near-black in Default, accent blue in kolbox. Nothing in the name says it changes colour by style.
- The footer's "Subscribe" is `Button tone="inverted"` too, and turns blue in kolbox the same way.

Measured live (foundry, 2026-12-11), fill / ink:

| tone | kolbox dark | Default light |
|---|---|---|
| primary | rgb(12,140,233) / white | rgb(13,153,255) / white |
| inverted | **rgb(12,140,233) / white** | rgb(18,18,21) / rgb(250,250,250) |
| secondary | white at 6% / white | rgb(250,250,250) / rgb(18,18,21) |
| outline | transparent / white | transparent / rgb(18,18,21) |
| ghost | transparent / rgb(178,178,178) | transparent / grey 54% |
| sunken | rgb(10,10,10) / white 96% | white / ink 96% |

Note: in Default light, `secondary` measured solid (250,250,250), so the "tint in every style" above holds for the field token, but what the tone draws differs by style too.

## How it went wrong in practice (kol-website foundry, 2026-12-11)

- The foundry's typeface card is `bg-surface-secondary`, with a hover picture behind it. Its "More" tag was `Button size="lg" tone="secondary"`, chosen to sit as a solid chip on the card, matching the card's name bar (`bg-surface-primary`).
- The tone drew as a tint, so over the hover picture the tag almost vanished. On the plain card it read as a slightly different grey from the name bar beside it.
- While explaining it, the agent first blamed kolbox ("kolbox's secondary is transparent"). That was wrong: the tint comes from `--kol-ui-field`, the same in Default. The name sent both the user and the agent the wrong way.
- Fixed locally: More is now a plain tag with the name bar's own ground, padding and type, and no Button.

## Asks

0. Tone names that can't be read as surface names: `primary` / `secondary` collide with `surface-primary` / `surface-secondary`. Name tones by what they draw (`accent`, `ink`, `tint`, …) or by emphasis, and rule which.
1. Rule what the button tones mean (emphasis or ground), and name them so a tone can't be read as a surface. Either the secondary tone fills with `surface-secondary`, or it gets a name that says it is a tint (`field`, `subtle`, `tint`).
2. Rule whether `inverted` is allowed to become `primary` in kolbox. If it is, say so in the doc; if not, kolbox needs its own inverted (the ink).
3. The Button doc says per tone what it fills with and whether that is solid or see-through.

## What stays in kol-website

Nothing. The foundry no longer uses the secondary tone on the card.

## 🟢 CLOSED — 2026-12-13

Shipped in kol-theme 0.277.0, kol-component 0.437.0 (published 2026-12-13).

Researched across eleven systems first (`docs/documentation/06-research/06-button-props.md`). Tones are named by emphasis, and the colour is its own word:

0. and 1. `primary` is the grey field fill, the plain button; `secondary` is the page surface; the accent colour is `tone="accent"` (danger `tone="danger"`). Rules 13 to 15 in `docs/documentation/00-overview/06-one-system.md`.
2. Kolbox's `inverted` is its own ink, no longer the same as `primary`.
3. The Button doc and `05-control-chrome.md` say per tone what it fills with, solid or see-through.

**Remainder in kol-website (breaking):** 42 `tone="primary"` buttons turn grey: the one action on a surface takes `tone="accent"`; 22 `inverted` now draw the ink in Kolbox; `variant="accent"` still works but is the old spelling.

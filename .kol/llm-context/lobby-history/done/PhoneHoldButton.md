---
component: PhoneHoldButton
source: kol-fxr/src/editor/phone/PhoneParts.jsx#L96-L138
staged: 2026-12-17
status: draft
deps: [Button, Menu, Icon]
---

# PhoneHoldButton

From a kol-fxr session, on the user's word 2026-12-17. Built as Labs' Roll button.

## Purpose
One button for a list of related actions: a tap runs the first, a hold opens them all. It replaced five separate buttons at the foot of the settings.

## Anatomy
A filled round button with an icon and a word, a fill behind them that grows with the hold, and a `Menu size="lg"` anchored to it.

## Variants
None.

## Props

| prop | type | default | controls |
|---|---|---|---|
| label | string | | The word, and the menu's name |
| icon | string | | |
| rows | `[{ label, run }]` | | `rows[0]` is the tap |
| hold | number | `450` | Milliseconds until the menu opens |

## Styling
44 high, fully round, `bg-accent-primary text-accent-on-primary`, type 16 medium, icon 20. The fill is `bg-(--kol-fg-24)`, scaled from the left across `hold`, linear.

**App-specific bits to DROP:** the shared store the rows come from (`getPhoneRoll`); they become `rows`.

## States & interactions
- Finger down: the fill starts. Lifted before `hold` and still on the button: `rows[0]` runs.
- Slid off the button, or cancelled by the system: nothing runs and the fill goes.
- Enter and Space run `rows[0]`. The browser's own long-press menu is stopped.

## Dependencies
KOL: `Button`, `Menu`, `Icon`.

## Recreation notes
There is no way to the full list from a keyboard in our build. KOL's should have one, for example the down arrow.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-shell Unreleased. `PhoneHoldButton` with `rows`, `hold` 450, the down arrow opens the list. Measured with touch: a tap runs `rows[0]`; at 300 ms no list, at 550 the list, the lift runs nothing; slid off, nothing runs and no list; ArrowDown opens it.

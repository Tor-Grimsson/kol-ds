---
component: PhoneTopBar
source: kol-fxr/src/editor/phone/PhoneParts.jsx#L19-L72
staged: 2026-12-17
status: draft
deps: [Icon, Menu, Button]
---

# PhoneTopBar

From a kol-fxr session, on the user's word 2026-12-17. Built and in use on Labs and Morph under 768.

## Purpose
The top of a phone's editing screen: what is open, a step either way, Export and More. It has no band, so the picture runs to the top of the screen and shows between the controls.

## Anatomy
1. **Header**: `fixed inset-x-0 top-0 z-30 flex items-end px-2 pb-1`, 52 high plus `env(safe-area-inset-top)`.
2. **Name button**: title over an optional second line, a chevron down at 16. It takes the free width and truncates.
3. **Previous and Next**: two round icon buttons, chevrons at 16.
4. **Primary**: a filled round button.
5. **More**: a round icon button that opens a `Menu size="lg"`.

## Variants
None. Steps, primary and the second line are each left out when their prop is absent.

## Props

| prop | type | default | controls |
|---|---|---|---|
| title | string | | The name |
| sub | string | | A second, quieter line |
| onName | `() => void` | | A tap on the name |
| nameLabel | string | | The name button's accessible name |
| onStep | `(-1 \| 1) => void` | | Draws the two arrows |
| primary | `{ label, onPress }` | | The filled button |
| more | Menu groups | `[]` | The More menu |

## Styling
- Every control is 44 high and fully round, on `color-mix(in srgb, var(--kol-surface-primary) 90%, transparent)`.
- Primary: `bg-accent-primary text-accent-on-primary`, type 16 medium, 12 at each side.
- Title 16 over 20 medium; second line 14 over 16 in `text-oq-64`.
- **App-specific bits to DROP:** the words "Choose a piece", "Previous preset", "Next preset" and "Export", which become props.

## States & interactions
- The bar takes no pointer, only its controls do, so a finger between them reaches the picture.
- Pressed: opacity 80 % on a ground.

## Dependencies
KOL: `Icon`, `Menu`, `Button`.

## Recreation notes
Likely kol-shell. `PhoneRail` needs this bar's foot for its full rest. The round 44 icon button is the one `PhoneRail`'s head row uses too, without the ground: one control, not two.

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-shell Unreleased. `PhoneTopBar` (and `PhoneButton`, the round 44 icon button it shares with the rail's head); the words are props (`nameLabel`, `prevLabel`, `nextLabel`, `primary`); its ref is PhoneRail's `top`. Measured: 52 high, every control 44 and round, chevrons 16.

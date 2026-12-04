---
component: Avatar
source: kol-fxr/src/editor/ui/HomeRail.jsx#L128-L141
staged: 2026-12-03
status: draft
deps: [Avatar, IconLoader]
---

# AvatarSize24RingRemove

Three asks on one atom: a 24 rung, a `ring` prop, and a remove-on-hover state. From kol-fxr plan 90 § 1.3 (gaps 1 and 19 of its controls review); the user's answer: *"the ring is a prop on Avatar"*.

## Purpose
fxr's Home rail head draws the workspace logo as Figma's file browser does: a round picture at 24 with a 1 px ring. Its Profile window draws the user's picture as a button that removes it, an x over the picture on hover. KOL's `Avatar` has neither the size, the ring nor the state, so fxr has no logo today and hand-draws the remove button.

## Why (fxr places)
- `src/editor/ui/HomeRail.jsx:128-141` (HomeHead): today "Home" and a chevron, no logo. Figma measured (plan 90 table, from his screenshots at 2x, halved): the header button 32 tall, a round logo of 24 with a 1 px ring, 4 in from the button's left.
- `src/editor/shell/windows/Profile.jsx:44-48`: a hand-rolled `<button aria-label="Remove picture" className="group relative rounded-full">` around `<Avatar size="sm">`, with an absolute span `inset-0 rounded-full bg-dim text-text opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100` holding your icons' `x`.
- The same avatar at 40 heads the header's menu (ticket `MenuTriggerLeadingAndMenuHead`); 40 is `md`, shipped.

## KOL today (0.395.0, read in kol-ds-ui `packages/component/src/atoms/Avatar.jsx`)
- Lines 3-10, `SIZE_MAP`: `xs` 20, `sm` 32, `md` 40, `lg` 56, `xl` 96. No 24.
- Lines 28-51: renders an `<img>` or a `<span>`; no ring, no button form, no hover state. kol-theme has one rule on `.kol-avatar`, the account chip's fill (`kol-components-molecules.css:3097`).

## Anatomy
- shell: the disc (`img` or initial `span`), unchanged
- ring: a 1 px line round the disc (outside it, so the 24 stays 24 inside)
- remove mark (only with `onRemove`): the disc becomes a `<button>`; a scrim disc over it with the `x` glyph, shown on hover and focus

## Variants
None new. Three additive props.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `size` | a new key on the ladder for 24 (see notes) | `'sm'` | the 24 rung |
| `ring` | boolean | false | the 1 px ring round the disc |
| `onRemove` | `() => void` | none | makes the avatar a button that removes; the x shows on hover and focus |
| `removeLabel` | string | `'Remove picture'` | the button's name (fxr's string) |

## Styling
- 24: `w-6 h-6`, initial at `kol-helper-10` (as `xs`), so the rung sits between `xs` 20 and `sm` 32.
- ring: 1 px, the line ink (kolbox `--kol-ui-line`, default theme the oq line the rails use), drawn as `box-shadow: 0 0 0 1px` or an outline so the disc's size does not change. Colour is decided for review: his screenshots show a ring, not its token.
- remove: scrim `bg-dim` in fxr (its dark wash token); KOL equivalent the overlay scrim. Glyph `x`, the rung's solo glyph size, the ink. Focus line the accent, 1 px (kolbox).
- Drop on recreation: fxr's `bg-dim`, `text-text` (fxr tokens).

## States & interactions
- rest: the disc (and ring).
- `onRemove` hover or `:focus-visible`: the scrim and x at full opacity; press fires `onRemove`.
- broken `src`: falls back to the initial, as today.

## Dependencies
`IconLoader` (your icons, `x`). Nothing consumer-side.

## Recreation notes
- Name for the 24 rung follows the ladder: `xs` is 20 and `sm` 32, so a new name sits between. Proposed `size="xs"` stays 20 and the 24 is a new key; the DS agent picks the key by the size law in `01-foundations/09-sizes.md` (`--kol-ctl-24` exists there) and says which.
- Atom stays an atom. Text casing at the call site.
- Acceptance: `<Avatar size=<24 key> ring>` measures 24 by 24 with a 1 px ring outside; `<Avatar onRemove>` is a `button` named "Remove picture" whose x is opacity 0 at rest and 1 on hover.

## Built

2026-12-03, kol-component 0.396.0 (prepared, not published).
- Files: `packages/component/src/atoms/Avatar.jsx`, `packages/component/package.json`, `packages/component/CHANGELOG.md`, `showcase/src/previews/Avatar.jsx`, `showcase/src/docs/components/Avatar.mdx`, `showcase/src/usage/api-tables.json` (regenerated), `docs/documentation/03-components/01-inventory.md`.
- Size key: `size="24"` (`w-6 h-6`, initial `kol-helper-10`). 09-sizes names an unnamed height by its px (`--kol-ctl-24` has no size name), and no name fits between `xs` 20 and `sm` 32.
- Ring token (decided for review): `ring-1` in `var(--kol-ui-line, var(--kol-oq-08))`, the kolbox line where the theme sets it, else the oq-08 line the default rails draw. A box-shadow, so the disc measures 24 by 24.
- Remove: `onRemove` makes a `<button aria-label={removeLabel}>` (default 'Remove picture'); the scrim is `.kol-overlay-scrim` with your icons' `x` in white (FieldRow's remove badge, scrim ink is theme-invariant), 12 at xs and 24, 16 above; opacity 0 at rest, 1 on hover and focus-visible. Focus line 1px `--kol-focus-ring`.
- Look-check (showcase preview, light and dark): 24 by 24 with a 1px ring outside; the button is named "Remove picture", x opacity 0 at rest, 1 on hover.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

Avatar takes size="24", ring (a 1px line outside the disc) and onRemove with removeLabel (a button, the x on hover and focus). Decided for review: the ring is the ui line, the x is white on the scrim. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


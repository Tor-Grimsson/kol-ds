---
component: CloseButton
source: kol-fxr/src/editor/OutputView.jsx#L133-L139
staged: 2026-12-03
status: draft
deps: [CloseButton, IconLoader]
---

# CloseButtonOverMedia

A `CloseButton` for over full-screen media: round, 44, a dark scrim under the glyph. From kol-fxr plan 90 § 1.3 (gap 20).

## Purpose
The output view fills the screen with the running piece; on a phone its way out is a round close floating over the picture, legible on any frame.

## Why (fxr places)
- `src/editor/OutputView.jsx:133-139`: `fixed top-[max(12px,env(safe-area-inset-top))] right-3 z-10 flex size-11 items-center justify-center rounded-full bg-black/60 text-white`, your icons' `close` at 20, `aria-label="Close preview"`. Its position is fxr's (layout); the button is the ask.

## KOL today (0.395.0, `packages/component/src/molecules/CloseButton.jsx`)
- Lines 3-61 (header): one idiom, `variant="nav"` bare glyph with the wash on hover; `size` a rung (xs to lg, 22 to 40), `hover`, `frame`, `states`.
- Lines 63-98: three renders (glyph only, IconFrame, Button nav); none round, none at 44, none with a scrim.

## Anatomy
A round button, the scrim as its ground, the `x` glyph centred.

## Variants
`variant="media"`.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `variant` | adds `'media'` | unset (`nav`) | round 44 on a scrim |

## Styling
- 44 square (`--kol-ctl-44`, the touch size in `01-foundations/09-sizes.md:74`), fully round (`Button radius="full"` is the sanctioned round control).
- Ground: the dark scrim (fxr's `bg-black/60`; the KOL overlay scrim token on recreation), glyph the light ink (white) at 20, in both themes, since it sits on a picture.
- Hover: the scrim one step darker, decided for review.
- Drop on recreation: `bg-black/60`, `text-white`, fxr's `close` name if KOL's `x` is the glyph.

## States & interactions
rest, hover, focus (a light focus line, legible on the picture), pressed.

## Dependencies
Button (radius full) or its own button; IconLoader.

## Recreation notes
- Acceptance: `<CloseButton variant="media" label="Close preview"/>` measures 44 by 44, `border-radius` 50 %, a dark translucent ground in light and dark themes.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0, extended (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch2-fxr-plan90/`.
- Files: `packages/component/src/molecules/CloseButton.jsx` (`variant="media"`: its own round button on `.kol-overlay-scrim`, `size-[var(--kol-ctl-44)]`, the white `x` at 20), `showcase/src/previews/CloseButton.jsx` (state `media` over a picture), the inventory.
- Measured: 44 by 44, fully round (`rounded-full`), the ground black at 48% in light and dark, the ink white.
- Decided for review: hover is black at 64% (the next ladder stop); the focus line white, 2px, 2 out; the glyph is your icons' `x` (fxr's `close` drops).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

CloseButton variant="media": round 44 on the overlay scrim, white x at 20, one step darker on hover. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


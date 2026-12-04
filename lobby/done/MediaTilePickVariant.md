---
component: MediaTile
source: kol-fxr/src/editor/shell/windows/WindowAssets.jsx#L36-L72
staged: 2026-12-03
status: draft
deps: [MediaTile]
---

# MediaTilePickVariant

A tile you press once to pick: a picture slot, a caption, hover and selected. Proposed as a variant of the shipped `MediaTile`. From kol-fxr plan 90 § 1.3 (gap 5).

## Purpose
fxr has twelve hand-made picture tiles: asset and logo pickers, the media picker's grid, the type library, preset grids, a deck's slides. Each is a `<button>` with a picture (fxr draws it) and a caption, a field hover and a picked look.

## Why (fxr places)
- `src/editor/shell/windows/WindowAssets.jsx:41-45` and `:68-72`: `flex flex-col gap-1 rounded-well p-1 text-left hover:bg-field`, the picture `aspect-square w-full rounded-control`, the caption `truncate px-1 text-help text-text` (11 / 15).
- `src/editor/shell/windows/WindowMediaPicker.jsx:124-127` (a folder) and `:131-135` (a file): the same, caption `text-label`; picked `bg-accent-tint` with the caption in the accent.
- `src/tune/LibraryPicker.jsx:29-34`, `src/editor/labs/LineSwellLabs.jsx:54-58` (picked `bg-accent-tint-soft`, caption `line-clamp-2`), `src/editor/shell/lineSwell/LineSwellSettings.jsx:111`, `src/editor/shell/lineSwell/WindowLineSwell.jsx:26`, `src/tune/TunePanel.jsx:112-116` (picture only, `aria-pressed`, `hover:opacity-80`), `src/typelab/TypeScreen.jsx:833`.
- `src/deck/DeckScreen.jsx:324-328` (the slide list) and `:420-423` (the slide grid): the current slide a 2 px accent outline 1 out; the caption the slide's number, mono, muted.
- Phone, frozen until fxr's plan 81: `src/editor/mobile/MobileFileCard.jsx:7`.

## KOL today (0.395.0)
- `packages/component/src/molecules/MediaTile.jsx:4-34`: `preview` slot, `name`, `selected`, `onClick`, `onDoubleClick`; a `div role="button"`; a second press opens (`onDoubleClick`), Enter opens, a more button (`RowMenuButton`) on touch, `data-marquee-key`. Finder's look.
- `packages/theme/kol-components-molecules.css:1737-1778`: centred column, thumb padding 10, the name centred on a pill when selected (the ink inverted), selected thumb oq-08, no hover fill.
- `Button variant="bare"` (`atoms/Button.jsx:95-97`) covers only the press.

## Anatomy
```
button
  picture slot   (the caller's node, fills the square or the caller's aspect)
  caption        (optional)
```

## Variants
`variant="pick"`: a real `<button>`, one press picks, no second-press open, no more button, no marquee; caption left, one line (or two with `lines`).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `variant` | adds `'pick'` | unset | the picker tile |
| `preview` | ReactNode | | the picture (as now) |
| `name` | ReactNode | | the caption (as now; optional in `pick`) |
| `selected` | boolean | false | the picked look, `aria-pressed` |

## Styling
- `pick`: column, gap 4, padding 4, radius 4; the picture radius 4; caption the UI text 11 / 15 or 16, in the ink, truncating, 4 in.
- Hover: the field (`--kol-ui-field` in kolbox).
- Selected, decided for review: the accent tint ground (`--kol-accent-tint`), caption the accent ink (fxr's media picker). The deck's outline is fxr's to drop.
- Drop on recreation: `rounded-well`, `text-help`, `text-label`, `bg-accent-tint-soft`, `hover:opacity-80`.

## States & interactions
rest, hover, selected, focus (the accent 1 px), disabled.

## Dependencies
None beyond MediaTile.

## Recreation notes
- If the DS judges a pick tile is not a MediaTile (no file behind it), a sibling part is fine; say which.
- Acceptance: `<MediaTile variant="pick" preview={<img/>} name="Logo" selected />` renders a `button` with `aria-pressed="true"`, the accent tint behind, no more button.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished). MediaTile `variant="pick"` and `disabled` (a real button, `aria-pressed`, no open, no more button, no marquee); kol-theme `.kol-media-tile-pick`. Checked: button, aria-pressed true, accent tint behind, no more button, caption 11. Decided for review: a variant, not a sibling part (it is the tile's preview-and-name job).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

MediaTile variant="pick" and disabled: a real button with aria-pressed, no second-press open, no more button. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


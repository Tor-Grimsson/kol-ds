---
component: Breadcrumb
source: kol-fxr/src/editor/shell/windows/WindowMediaPicker.jsx#L184-L196
staged: 2026-12-03
status: draft
deps: []
---

# BreadcrumbPart

A breadcrumb part: the steps down to the place on screen, each but the last pressable. From kol-fxr plan 90 § 1.3 (gap 13); his answer: the breadcrumb stands.

## Purpose
fxr's Library media page and its media picker window each hand-draw a path (Media, the bucket, the folders) where a press walks back.

## Why (fxr places)
- `src/editor/shell/windows/WindowMediaPicker.jsx:184-196`: a `nav`, 24 tall row, steps 4 apart with a muted `/` between; the first a muted label (not pressable); a step a `button`, muted with the ink on hover; the last in the ink; truncating; the accent focus line.
- `src/editor/pages/Library.jsx:294-301`: crumbs built as nodes, the last a span in the ink, the rest buttons in muted with the ink on hover; drawn by `src/editor/home/BrowserTopBar.jsx:10-16`: `nav aria-label="Breadcrumb"`, 16 apart, 13 / 22 at 450, muted, a `/` between (the bar itself, 49 tall, is fxr's layout).

## KOL today (0.395.0)
- `packages/component/src/organisms/MediaLibrary.jsx:553-570`: a private `Breadcrumb` (`root / seg / seg`, every crumb a button, mono 12), bound to `useMediaLibrary()`; not exported.
- `organisms/ColumnBrowser.jsx:620`: `onPick` exists so a caller can draw a breadcrumb; no part.
- kol-shell `CanvasReadouts.jsx:41` `SceneBreadcrumb` is the scene's name line, not a path.
- Nothing exported as `Breadcrumb` in `index.js`.

## Anatomy
```
nav (aria-label)
  step  (button, or text for the last and for a step with no press)
  separator "/"
  ...
  current (text, aria-current="page")
```

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `items` | `[{ label, onPress? }]` | | the steps; one with no `onPress` is text; the last is always text |
| `aria-label` | string | `'Breadcrumb'` | the nav's name |

## Styling
- Steps muted (oq-64), the ink on hover; the last in the ink. Separator `/` muted. Gap 4 (the picker's); the top bar's 16 is decided for review as a `gap` the caller sets with a utility.
- Type the UI text (kolbox 11 / 16); Library's 13 / 22 at 450 is the top bar's, decided for review.
- Truncates from the left steps first.
- Drop on recreation: `text-label`, `text-muted`, MediaLibrary's mono.

## States & interactions
step: rest, hover, focus (the accent 1 px). The last: static, `aria-current="page"`.

## Dependencies
None. MediaLibrary's private one can then use it.

## Recreation notes
- Acceptance: `<Breadcrumb items={[{ label: 'Media', onPress }, { label: 'brand' }]} />` renders a `nav` with one `button` and the last step as text with `aria-current="page"`.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished) / kol-shell 0.138.0. No new part: kol-shell already ships `Breadcrumb` (WorkspaceStrips.jsx) with the same `items` API, so it was extended instead of a twin in kol-component. Its type, gap and inks moved into kol-theme `.kol-breadcrumb` reading `--kol-breadcrumb-*` (unset draws as before); kolbox gives fxr's picker path (UI text 11/16, gap 4, crumbs oq-64, page and hover the ink); truncation, accent focus line, `aria-label` prop. kol-shell 0.138.0. Checked: nav, 2 buttons, last `aria-current="page"`. Decided for review: MediaLibrary's private Breadcrumb stays (kol-component cannot import kol-shell); the top bar's 16 gap and 13/22 type are the caller's.

## ✅ RESOLUTION — 2026-12-03 · kol-shell@0.138.0

No new part: kol-shell already ships Breadcrumb with the same items API, so it was extended. Its type, gap and inks read --kol-breadcrumb-* and kolbox draws the media picker path. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-shell 0.138.0 and kol-theme 0.241.0; import Breadcrumb from kol-shell.


## Follow-up 2026-12-03

His ruling: Breadcrumb belongs in kol-component (a control, not a frame; kol-fxr dropped kol-shell). It now lives at `packages/component/src/molecules/Breadcrumb.jsx` and is exported from kol-component 0.399.0, with the same API, markup and classes. kol-shell 0.139.0 re-exports it from kol-component, as it does NavRail and RailFloat, and its kol-component floor is now ≥ 0.399.0. Its look stays in kol-theme `.kol-breadcrumb`, so kol-theme is unchanged. The old WorkspaceStrips.jsx is kept at `_tmp/2026-12-03-breadcrumb-to-component/`. Checked: both imports resolve to the same function, and the preview measures as before in default and kolbox, light and dark.

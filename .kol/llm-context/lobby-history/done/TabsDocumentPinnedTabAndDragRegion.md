---
component: TabsDocument
source: kol-fxr/src/editor/tabs/TabsDocument.jsx#L112-L124
staged: 2026-12-03
status: draft
deps: [TabsDocument, Tooltip]
---

# TabsDocumentPinnedTabAndDragRegion

A pinned icon-only first tab and a window drag region on `TabsDocument`. From kol-fxr plan 90 § 1.3 (gap 11).

## Purpose
fxr's file tabs are Figma's desktop strip: a square Home tab first (a glyph, no name, no close), then the open files; in the Mac app the strip's empty space drags the window and the strip leaves room for the traffic lights.

## Why (fxr places)
- `src/editor/tabs/TabsDocument.jsx:117-124`: the strip `flex h-10 shrink-0 items-stretch bg-ground`, the UI text at 500; `pl-20` in the Mac app (Tauri) for the traffic lights; `{...drag}` = `data-tauri-drag-region` (line 22). The Home tab: 40 by 40, `home-01` at 16, tooltip "Home", lit `bg-panel`, else `hover:bg-hover`.
- `:38-52` (FileTab): 40 tall, up to 240 wide, glyph 16, padding left 12, gap 8; the close 20 square, radius 4, a 12 x, shown on the lit tab and on hover.
- `:43` and `:49`: middle-click closes.

## KOL today (0.395.0, `packages/component/src/molecules/TabsDocument.jsx`)
- Header and lines 41-107: tabs `{ value, label, icon, dirty }`, `onChange`, `onClose`, `onNew`, `paired`, `onOpenBeside`, drag of non-current tabs; a 40 strip. Every tab carries a label; no pinned tab; nothing marks a drag region or a leading inset.

## Anatomy
```
strip (drag region on its empty space)
  inset   (optional, the traffic lights)
  pinned tab   (icon only, square, no close)
  tabs
  plus
```

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| tab `pinned` | boolean | false | icon only, 40 square, no close, not draggable, its `label` the tooltip and name |
| `dragRegion` | object | none | attributes spread on the strip's empty space (fxr: `{ 'data-tauri-drag-region': '' }`), so KOL names no platform |
| `inset` | number or CSS length | 0 | leading space before the first tab |

## Styling
- Pinned: 40 by 40, glyph 16, centred; lit and hover as any tab.
- Drop on recreation: `pl-20`, `bg-ground`, `bg-panel`, `bg-hover`.

## States & interactions
Pinned: rest, hover, current, focus; in the arrow-key order as the first tab; no close, no middle-click close.

## Dependencies
Tooltip.

## Recreation notes
- Middle-click to close (fxr has it) is a small add the DS may take with this; not asked.
- Acceptance: `<TabsDocument tabs={[{ value: 'home', label: 'Home', icon: 'home-01', pinned: true }, ...]} dragRegion={{ 'data-tauri-drag-region': '' }} inset={80}>` draws the first tab 40 by 40 with no text and no close, the strip carries the attribute, the first tab starts 80 in.

## Built

2026-12-03. Versions: kol-component 0.396.0 and kol-theme 0.241.0, extended (prepared, not published). Look-check on the showcase previews, kolbox light and dark: screenshots in `_tmp/2026-12-03-batch2-fxr-plan90/`.
- Files: `packages/component/src/molecules/TabsDocument.jsx` (a tab's `pinned`, `dragRegion`, `inset`), `showcase/src/previews/TabsDocument.jsx` (a pinned Home tab, a drag region, 80 in), the inventory.
- Measured: the first tab 40 by 40, no text, no close, not draggable, named "Home" with its tooltip; the strip carries the drag attribute and so does a filler after the tabs; the first tab starts 80 in.
- Decided for review: `dragRegion` goes on the strip and on a filler span over the empty space after the tabs; middle-click close not built (not asked).

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

TabsDocument: a tab pinned (icon only, 40 square, no close, not draggable), dragRegion on the strip and its empty space, inset before the first tab. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


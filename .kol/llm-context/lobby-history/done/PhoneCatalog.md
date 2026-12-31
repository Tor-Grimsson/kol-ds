---
component: PhoneCatalog
source: kol-fxr/src/editor/phone/PhoneParts.jsx#L146-L178
staged: 2026-12-17
status: draft
deps: [Icon, PhoneRail]
---

# PhoneCatalog

From a kol-fxr session, on the user's word 2026-12-17. Built and in use in the Labs rail under 768.

## Purpose
A two-level list for a phone: the sections, then one section's items. It stands in a `PhoneRail`'s body. The desk shows the same rows as a tree in the left rail.

## Anatomy
1. **Head**, `sticky top-0`, on the rail's ground: the title at the left, Done at the right, 44 high. Inside a section an "All" row with a left arrow follows.
2. **Rows**, 48 high: icon 20, label, and a chevron right at 16 on a row that opens something.
3. **Page**: a section may draw its own content in the list's place.

## Variants
Two levels of one component: sections, or one section.

## Props

| prop | type | default | controls |
|---|---|---|---|
| rows | `[{ key, label, icon?, active?, run?, sub?, page? }]` | | Sections, with their items in `sub` |
| title | string | | The head at the first level |
| onPicked | `(row) => void` | | After an item has run |
| onClose | `() => void` | | Draws Done |
| backLabel | string | `'All'` | The row back |
| closeLabel | string | `'Done'` | |

`page` is `(done) => node`.

## Styling
- Rows `gap-3 rounded-[12px] px-3`, type 16; pressed `bg-(--kol-fg-08)`; the live one `bg-(--kol-fg-08) text-accent-primary`.
- Head `bg-surface-secondary`, title 16 medium.
- **App-specific bits to DROP:** the words "Choose a piece".

## States & interactions
- Opens on the section that holds the active item.
- The head is `touch-none`: a swipe down on it closes the catalog from any scroll. Without that a long list scrolled halfway could not be left.

## Dependencies
KOL: `Icon`. Filed beside it: `PhoneRail`.

## Recreation notes
The head has to mark itself for the rail's swipe (`data-catalog-head` in our build).

## Resolution
Closed 2026-12-17 (plan-2026-12-16-small-kol-code 6.1), kol-shell Unreleased. `PhoneCatalog` with `title`, `backLabel`, `closeLabel`; head marked `data-catalog-head` for the rail's swipe. Measured: rows 48, Done 44, the rail at 792 while it is open.

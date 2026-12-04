---
component: Tag
source: kol-fxr/src/editor/home/RailFile.jsx#L19-L24
staged: 2026-12-03
status: draft
deps: [Tag, IconLoader]
---

# TagDismissNamedAndReachable

`Tag`'s remove mark gets an accessible name and keyboard reach. From kol-fxr plan 90 § 2.1 (gap 22): the file rail's tag chips would swap to `Tag onRemove`, and the swap would lose fxr's "Remove <tag>" name and the keyboard.

## Purpose
The file rail lists a file's tags as chips, each with an x that removes it. A keyboard or screen reader user must be able to reach and name each x.

## Why (fxr places)
- `src/editor/home/RailFile.jsx:19-24` (Chip): a 24 chip, radius 4, the field, padding 8, gap 4, mono `text-meta` in the ink; the remove a real `<button>` named "Remove <tag>" with your icons' `x` at 12, muted, the ink on hover, the accent on focus; `:80` lists them.

## KOL today (0.395.0, `packages/component/src/atoms/Tag.jsx`)
- Lines 70-71: any `onRemove` makes the whole Tag a `<button>`, whose `onClick` is `onClick` (undefined with `onRemove` alone), so the tag is a button that does nothing.
- Lines 118-127: the dismiss is a `span role="button" tabIndex={-1}` with no name, inside that button: unreachable by Tab, unnamed, and an interactive element nested in another.

## Anatomy
```
span (the tag; a button only when onClick)
  label
  count
  button (the dismiss, named)
```

## Variants
None.

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `removeLabel` | string | `` `Remove ${text}` `` | the dismiss's name (fxr's string as the default) |

## Styling
Unchanged (`.kol-tag-dismiss`); add a focus line on the dismiss (the accent 1 px under kolbox).

## States & interactions
Dismiss: rest, hover, focus (Tab reaches it), press removes. The tag with `onRemove` alone is not a button.

## Dependencies
IconLoader.

## Recreation notes
- With both `onClick` and `onRemove`, the tag and its dismiss are two sibling buttons in a wrapper, never one inside the other.
- The same pattern sits in `molecules/TreeRow.jsx:116-126` and `:50-58`: the twisty is a `span role="button"` with no `tabIndex` inside the row's button (fxr's gap 24, struck as covered by `TreeRow onToggle`, which fxr's copy of TreeRow came from). Worth fixing in the same pass; not asked as a separate ticket.
- Acceptance: `<Tag text="poster" onRemove={fn}>` renders a `button` named "Remove poster" reachable by Tab, and no element with `role="button"` inside another button.

## Built

2026-12-03, kol-component 0.396.0 / kol-theme 0.241.0 (unpublished). Tag's dismiss is a real button named `removeLabel` (default "Remove <text>"); with `onRemove` alone the tag is a span; with `onClick` too, two sibling buttons. Focus line `--kol-tag-dismiss-focus` (kolbox the accent). Checked: button named "Remove removable", Tab reaches it, no nested button. Not done: TreeRow's twisty (named in the notes, not asked). Decided for review: kol-workshop SearchPage passes `aria-label` to Tag, which now lands on the span; its dismiss reads "Remove tag" until it passes `removeLabel`.

## ✅ RESOLUTION — 2026-12-03 · kol-component@0.396.0

Tag dismiss is a real button named removeLabel (default "Remove <text>") in the Tab order; with onRemove alone the tag is a span. TreeRow twisty not part of this ticket. Details in the Built block above.

**Remainder here:** none — kol-fxr bump kol-component 0.396.0 and kol-theme 0.241.0.


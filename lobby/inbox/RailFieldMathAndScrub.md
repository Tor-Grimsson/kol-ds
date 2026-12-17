---
component: RailField, Input
source: kol-component/src/organisms/RailSections.jsx (RailField), kol-component/src/atoms/Input.jsx (useFieldCommit)
staged: 2026-12-17
status: draft
deps: []
---

# RailFieldMathAndScrub

From a kol-fxr session, plan 106 6.1. Two behaviours for the rails' number fields (kol-component), as Figma has them.

## Purpose
A number field takes a sum, and its letter can be dragged to change the number.

## Anatomy
`RailField` reads what was typed with `num(text)`, which is `parseFloat`, so a sum never arrives. Its `lead` (X, Y, W, H) is a static prefix.

## Variants
None.

## Props
None needed: every `RailField` with a number gets both.

## Styling
The lead, or the leading icon, shows the `ew-resize` cursor.

## States & interactions
| Do | Get |
|---|---|
| Type `100*2`, `10+5`, `80/2`, `(4+4)*3`, then Enter or Tab | 200, 15, 40, 24. A minus at the front is still a negative number, and a unit after the sum is ignored |
| Type something that is no sum | The field goes back to its value, as today |
| Drag the lead sideways | 1 a pixel, 10 with Shift, held inside the field's own min and max |
| Escape while dragging | The value from before the drag |

A drag commits as it goes, so the consumer needs its start and its end to make it one undo step: `onScrubStart` and `onScrubEnd`, or `onCommit` with a second argument.

## Dependencies
None.

## Recreation notes
Read the sum with a small parser, never `eval`. Test: X at 58, drag its letter 40 to the right, X is 98.

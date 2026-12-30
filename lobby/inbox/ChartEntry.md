---
component: ChartEntry
source: kol-hq/apps/recap/src/parts.jsx#L27-L33
staged: 2026-12-29
status: draft
deps: [none]
---

# ChartEntry

## Purpose
kol-dashboards' charts have no entry of their own. kol-hq's recap wraps each one and uncovers it from the left with a `clip-path` transition of its own.

## Anatomy
- a wrapper `div` around a chart or list

## Variants
None (single form).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `play` | `boolean` | `false` | run the entry once |
| `hidden` | `boolean` | `false` | hold at nothing before it plays |

## Styling
- waiting: `[clip-path:inset(0_100%_0_0)]`; playing: `[clip-path:inset(0)] [transition:clip-path_var(--kol-motion-open)]`
- nothing under reduced motion

## States & interactions
None. It plays once and is gone.

## Dependencies
None.

## Recreation notes
Either a `play` prop on each chart that owns its own entry (TrendChart draws its line, RankedList grows its bars), or one shared wrapper in kol-dashboards with the keyframe in kol-theme.

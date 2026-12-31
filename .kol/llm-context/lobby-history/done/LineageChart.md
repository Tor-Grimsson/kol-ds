---
component: LineageChart
source: kol-hq/apps/recap/src/scenes/Lines.jsx#L1-L196
staged: 2026-12-29
status: draft
deps: [Legend]
---

# LineageChart

## Purpose
A chart kol-dashboards lacks: things on a time axis and the lines between them. kol-hq's recap draws its repos on it: a dot where a repo first appears, a line to each repo that grew out of it, and a repo that ended running out to its end date.

## Anatomy
- svg, a month axis on top with a rule under each month
- a row a node, depth first, a node above what grew out of it
  - a dot at the node's first date, its name to the right
  - a link from a parent's dot down and along to the child's dot, a rounded corner
  - an ended node: a rule from its name to its end date, then a bar, or a turn into the row of the node that took it, landing on a small dot

## Variants
None (single form).

## Props
| prop | type | default | controls |
|------|------|---------|----------|
| `chains` | `[{ chain: [{ id, date }], note }]` | `[]` | each chain is a line through nodes, oldest first |
| `ends` | `[{ id, date, into?, label }]` | `[]` | nodes that ended, and what took them |
| `colorOf` | `(id) => string` | neutral | a dot's colour; the recap colours by group |
| `from`, `to` | date | the data's span | the axis |
| `onPick` | `(id) => void` | none | a node's dot and name are one button |

## Styling
- dot radius 6, name `kol-helper-12 text-fg-80`, hover `text-fg-96`
- links and rules `stroke-[1.5] text-fg-32`, hover `text-fg-80`, with a 12 wide unseen stroke to catch the pointer
- month rules `text-fg-08`, month names `kol-helper-12 text-fg-64`
- rows 34 high, 26 past thirty nodes; corner radius up to 24
- DROP: names clipped by counting letters at 8px; measure the text

## States & interactions
A node: focus ring around its dot and name. A link: hover brightens it and shows its note. The label of a node reads its name, its first date and the notes of its chains.

## Dependencies
`Legend` above it for the groups.

## Recreation notes
A chart in `packages/dashboards/src/charts/`. The layout (`layOut` in the source) is the part worth keeping: one node an id at its earliest date, rows depth first so only a node with two parents can cross.

## ✅ RESOLUTION — 2026-12-31 · kol-dashboards@0.34.0

LineageChart is new: chains of ids over time, one row an id, the recap's own layOut, with chains, ends, colorOf, from, to, onPick, play and legend. A name is cut by its measured width. A link still runs through a name where a child is older than its parent, as in the recap.

**Remainder here:** none — kol-hq bump kol-dashboards to 0.34.0; drop the recap's own lineage drawing.


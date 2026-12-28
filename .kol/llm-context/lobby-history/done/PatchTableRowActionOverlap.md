# PatchTableRowActionOverlap — A patch table row's highlight and its remove button overlap

**Staged:** 2026-12-27, from a kol-monitor session (plan 22, the whole app on the Chassis)

---

## The problem, in one case

`organisms/PatchTable.jsx` (kol-component 0.466.0), mounted in `RailRack` on Monitor's Rack and Field, kolbox type. Each cable is a `RowAction` with `action={<Button size="xs" iconOnly="x" aria-label="Remove cable" />}`. Monitor adds no styling to it.

The user, 2026-12-27, with two pictures: "what is this row? it has a highlight container and x close button overlapping ? this cant be from DS?"

1. Hovering the row draws a highlight container around the label and the x, as if the row were pressable. It is not: only the x does anything.
2. Hovering the x draws the button's own tile, which sits outside the row's highlight at the right edge, so two containers overlap.
3. The "Remove cable" tooltip opens to the left, over the row's label, hiding which cable is being removed.

## The ask

A row that is not pressable shows no hover container; the x's tile sits inside the row's box; the tooltip does not cover the label (above, or none since the row says what it is).

## What Monitor does until then

Nothing local.

## Definition of done

Hover a cable row: no row highlight. Hover its x: one tile, inside the Rail's padding, label readable.

## Built (2026-12-27)

- [x] A hovered cable row draws no highlight.
- [x] The x's tile is inside the row's box, 16 from the Rail's edge.
- [x] The Remove cable tooltip opens above and the row's label stays readable.

## ✅ RESOLUTION — 2026-12-27

**kol-component 0.467.0**, on npm.

A cable row draws no hover, the x's tile is inside the row's box, and the Remove cable tooltip opens above. A module row in `RailModules` draws no hover either.

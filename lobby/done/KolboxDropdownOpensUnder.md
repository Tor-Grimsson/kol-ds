# The kolbox Dropdown lays its list over its own field and ignores `align`

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** `Dropdown variant="kolbox"` (kol-component `molecules/Dropdown.jsx`): where its list opens

---

## The problem, in one case
In fxr's Write every picker (font, size, zoom, folder and eight more) opened its list on top of its own button, hiding it. The user, 2026-11-28, with Preview's menu and Figma's beside them: *"most of the times menulist opens below the menu item , like we do in Preview - but you do it almost exclusivly..."*. Figma opens a list under its button; fxr's own split button does too.

The kolbox Dropdown always lays the list over the field, the current row on the button, as a system select does, and its `align` prop does not move it.

fxr works round it today without CSS: a small wrapper (`src/writer/parts.jsx`, `DropdownUnder`) uses the part's own `menu` slot to draw the same rows with the base `Menu` anchored under the button. Thirteen pickers go through it. The Editor, Labs and Morph still open over.

## The fix
The kolbox Dropdown opens its list under the button, its edge on the button's edge, 4 between (Figma's, measured), and over it only where there is no room under. `align` picks the edge (left or right) and the side when asked.

## Rejected alternative
Leaving it to each app's wrapper: two rules in one system, and the base part's users (the Editor's own rails) stay on the old one.

## Definition of done
- [ ] `Dropdown variant="kolbox"` opens under its button by default, 4 apart, and does not cover the button
- [ ] With no room under, it opens over
- [ ] `align` chooses the edge
- [ ] The version is named in the return, so fxr can bump and retire `DropdownUnder`

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

`Dropdown variant="kolbox"` opens its list through `PopoverLayer` under the field, 4 apart, and over it when there is no room under; `align="right"` puts the right edges together (`PopoverLayer` gains `placement="bottom-end"`). Measured: mid-page list top = field bottom + 4, field uncovered; at the window's foot list bottom = field top − 4; `align="right"` right edges 0 apart.

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.

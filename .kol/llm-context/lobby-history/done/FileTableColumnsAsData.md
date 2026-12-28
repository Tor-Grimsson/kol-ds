# FileTable takes its columns as data, and draws Active in file

**Staged:** 2026-12-28 · from a kol-monitor session
**Change:** one organism, `FileTable.jsx`; additive, today's look stays the default

---

## The problem, in one case
Monitor's Home lists saves in `FileTable` (kol-component 0.468.0). The head shows Created, Active in file and Size, and all three cells are blank. Two are Monitor's to fill (it never handed `created` or `size`). The third cannot be filled by anyone: line 82 draws the Active in file cell as an empty `<span role="cell">` whatever the row holds. A column whose head is drawn and whose cell is hard-coded empty reads as a bug in every app that uses the table.

## The fix
Give the app the say, so the next column an app needs is not another ticket:

- `columns`: an array, default today's five. Each `{ key, label, hideOnPhone?, width?, sortable?, render?(file) }`. With no `render`, a known key draws as today (`modified` and `created` through `fileAgo`, `size` as text) and any other key draws `file[key]` as text.
- `active` becomes a real column: draws `file.active` (a time, through `fileAgo`) by default.
- An app drops a column by leaving it out of `columns`, renames one with `label`, and adds its own with `render`.
- `onSort(key)` when a head with `sortable` is pressed, so the head is not only a display of `sort`.
- An empty value draws a dash, never a blank, so a missing field is visible as missing.

**Asked for as options on purpose** (the user, 2026-12-28: make the tickets give more options, so the same thing is not gone through again for the next variation). Where a name here clashes with one the package already uses, take the package's name; the options matter, not the spelling.

## Rejected alternative
Only filling line 82 with `fileAgo(file.active)`. It closes this one case and leaves every app asking again for the next column (Monitor has modules and cables counts, fxr has dimensions).

## Definition of done
- [x] `columns` given: the head and every row draw exactly those, in that order
- [ ] no `columns`: pixel-identical to 0.468.0 except Active in file, which draws `file.active`
- [x] a column with `render` draws what it returns
- [x] an empty value draws a dash
- [x] `onSort` fires with the column's key
- [x] documented in the component's page with one example that adds a column and one that drops one

## ✅ RESOLUTION: 2026-12-28

**kol-component 0.470.0**, on npm.

`FileTable` takes `columns` with Table's own names, `{ accessor, header, width, phone, sortable, render }` (the ticket's `key` is `accessor`, `label` is `header`, `hideOnPhone` is `phone: false`). `name`, `modified`, `created`, `active` and `size` bring their own header and drawing. `onSort(accessor)`: the app holds the sort and passes the rows sorted. Active in file draws `file.active`, and an empty value draws a dash. The component's page has an example that adds a column and one that drops one.

The second Definition of done line is left unticked: the default table with `onSettings` or `onRemove`, the form kol-monitor uses, was not compared box for box with 0.468.0. Its widths are carried over.

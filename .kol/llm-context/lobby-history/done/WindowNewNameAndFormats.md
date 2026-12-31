---
component: WindowNewNameAndFormats
source: kol-hq/apps/social/src/screens/Home.jsx#L25-L45
staged: 2026-12-30
status: draft
deps: [WindowNew, ModalDialog, Input, LabeledControl]
---

# WindowNewNameAndFormats

## Purpose
`WindowNew` makes a file from a kind and one size. kol-hq's social app makes a post from a title, a kind and several shapes at once, so the window does not fit and the app draws a form on the page. The chassis rule is that work that floats is a window.

## What happens today
Source: `packages/component/src/organisms/WindowNew.jsx`, the same file as the installed `kol-component@0.476.0`.

- Props are `open`, `onClose`, `kinds`, `kind`, `onKind`, `groups`, `mine`, `onSaveMine`, `onCreate` (lines 13 to 21). There is no name.
- One tile is picked at a time: `pick` is one id (line 44), and a press replaces it (line 55).
- `onCreate` gets `{ kind, w, h, transparent }` (line 57): one size, no name, no preset id.
- The heading beside the tiles is the picked size's name or `Custom` (lines 53 and 65). It is not a field.

Social's form, which stands in the `list` slot of Home as a page:

| Field | Line | Value |
|---|---|---|
| Title | `apps/social/src/screens/Home.jsx#L38` | text; an error when a post has that name |
| Kind | `Home.jsx#L39` | one of the kinds; a change of kind sets that kind's shapes |
| Formats | `Home.jsx#L40` | several of portrait, square, tall, wide, pin |
| Make the post | `Home.jsx#L42` | off with no title, a taken title or no shape |

## Props
| prop | type | default | controls |
|---|---|---|---|
| `name` | string | unset | set with `onName`: a field over the size fields, in the aside |
| `onName` | Function | unset | `(text) => void` |
| `nameLabel` | string | `'Name'` | the field's label |
| `nameError` | string | unset | the field's error; Create is off while it is set or the name is empty |
| `multiple` | boolean | `false` | a press on a tile adds or takes away; the Width, Height and swap fields are not drawn |
| `picked` | string[] | the kind's first | with `multiple`: the preset ids picked |
| `onPicked` | Function | unset | `(ids) => void` |
| `onCreate` | Function | as now | gets `name` too; with `multiple`, `sizes: [{ id, name, w, h }]` in place of `w` and `h` |

## The case that fails today
```jsx
<WindowNew kinds={kinds} kind="figure" onKind={setKind} groups={[{ title: 'Shapes', presets: shapes }]}
  onCreate={({ kind, w, h }) => ...} />
```

There is nowhere to type the title, a press on Square drops Portrait, and `onCreate` cannot say which shapes by id. Social needs `{ kind, name, sizes }`.

## Styling
As now. A picked tile in `multiple` wears the same ring (line 30); `aria-pressed` already says it.

## Recreation notes
- With `multiple`, a double press on a tile cannot create; Enter in the name field does.
- Create is off with no tile picked.
- Search sizes, My presets and Transparent background stay as they are.

## ✅ RESOLUTION — 2026-12-31 · kol-component@0.477.0

WindowNew takes name, onName, nameLabel and nameError (a field over the size fields; Create is off while empty or in error) and multiple, picked and onPicked (a press adds or takes away; no Width, Height or swap). onCreate gets name, and with multiple sizes: [{ id, name, w, h }]. Enter in the name field creates.

**Remainder here:** none — kol-hq bump kol-component to 0.477.0; replace the form on Home with the window.


# The kolbox Input has no plain text field: sm is mono, md has 4 of side padding

**Staged:** 2026-11-28 · from a kol-fxr session
**Change:** `Input variant="kolbox"` (kol-component `atoms/Input.jsx`, `KOLBOX_SIZE`) and its type rule in kol-theme

---

## The problem, in one case
The writer in fxr (Write, the Folio writer) uses the kolbox Input for a file name and for a list filter. The user, 2026-11-28, on the two: *"input mono is wrong here"* and *"padding left and right?? are we using DS components?"*. They are the DS's own part, used as given:

| size | box | type | built for |
|---|---|---|---|
| `sm` (the default) | 24 high, `px-2` | mono 12 / 16 | a value field (a number, a hex) |
| `md` | 32 high, `px-1` | sans 11 / 16 | the rail's search, which carries a glyph |
| `lg` | 44 high, `px-3` | | the search window's |

So a name typed into the default field is set in mono, and a field at `md` with no glyph has its text 4 from the edge. There is no size for plain words.

fxr works round it today by giving both fields a glyph at `md` (the glyph is what insets the text); Home's rail search passes `pl-2! gap-2.5!` for the same reason.

## The fix
- `md` with no `iconLeft`: 8 of side padding (`px-2`), so plain words sit as they do in `sm`. With a glyph it stays as it is.
- A way to ask for words at `sm`: `sm` keeps mono as its default (values), and takes sans when the field is text (`type="text"` with no `onCommit`, or a `text` prop: the DS's call).

## Rejected alternative
Leaving it to each caller's `className`. That is how Home's search came to carry `pl-2!` and `gap-2.5!`, an override of the part from outside.

## Definition of done
- [ ] `<Input variant="kolbox" size="md" />` with no glyph has its text 8 from each edge
- [ ] A kolbox `sm` field can be set in sans 11 / 16 without a class from the caller
- [ ] Number and value fields at `sm` are unchanged (mono)
- [ ] The version is named in the return, so fxr can bump and drop its two glyphs if he wants them gone, and Home's `pl-2! gap-2.5!`

## ✅ RESOLUTION — 2026-11-28, kol-theme 0.228.0 and kol-component 0.382.0

`Input variant="kolbox"`: `md` with no `iconLeft` is `px-2`; a new `text` prop sets the value in the sans 11 / 16 (an explicit prop, so no existing `sm` hex field moves); `sm` without it stays mono. Measured: `size="md"` text 8 from each edge; `size="sm" text` Inter 11 / 16; `size="sm"` JetBrains Mono 12 / 16.

Live on the registry: @kolkrabbi/kol-theme@0.228.0, @kolkrabbi/kol-component@0.382.0. Receipt returned to kol-fxr.

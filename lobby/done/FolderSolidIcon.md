# kol-icons has no solid folder

**Staged:** 2026-11-29 · from a kol-fxr session (plan 77 2.3)
**Change:** kol-icons: a `folder-solid` glyph beside `folder`

---

## The problem, in one case
fxr's Home draws a folder's glyph beside its name in the header and the sidebar, and now lets the user colour the folder from it. The user, 2026-11-28, on his shot of Home with a folder open: *"also do we have a solid version?"*. kol-icons 0.74.1 has `folder`, `folder-add`, `folder-git`, `folder-minus`, `folder-open`, `folders`, all stroke; a coloured stroke glyph reads thin where a filled one would carry the colour, as `star-solid` beside `star` does.

## The fix
- `folder-solid`: the `folder` drawing filled, on the set's 24 grid and keylines, named as `star-solid` and `bold-solid` are.

## Definition of done
- [ ] `folder-solid` in kol-icons, drawn to the set's grid
- [ ] the version is named in the return, so fxr can bump and use it for a coloured folder

## ✅ RESOLUTION — 2026-11-29 · kol-icons@0.75.0

folder-solid is in kol-icons: the folder drawing filled, same path, 24 grid, currentColor. IconLoader name="folder-solid" or name="folder" variant="solid".

**Remainder here:** none — kol-fxr bump kol-icons@0.75.0.


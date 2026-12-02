# The Figma file table has no row for fxr--kol

**Staged:** 2026-11-29 · from a kol-fxr session (plan 78 W0)
**Change:** `docs/operations/10-figma/01-file-setup.md`: one row

---

## The problem, in one case
The user made `fxr--kol` (uaSKxmR49yOgWg9c3fTwpi) for kol-fxr's own parts and screens on 2026-11-29. Every Figma agent reads the file table before its first call, and a file missing there is a file an agent does not know exists.

## The fix
Add this row:

| `fxr--kol` | uaSKxmR49yOgWg9c3fTwpi | family | kol-fxr's own parts (Frame, Panels) and screens (Home and Library, Editor, Labs, Morph, Randomiser, Monitor, Write, Type and Tuner, Phone); local `fxr` colours (the blue and the selected tile); base parts are instances from ❖ library--kol-ds-ui. Made by the user 2026-11-29 | no |

And on `editor--kol-ds-ui`'s row, a note that fxr's current shape lives in `fxr--kol`.

## Definition of done
- [ ] the row in the table, the count in its intro line moved by one

## ✅ RESOLUTION — 2026-11-29 · docs

fxr--kol (uaSKxmR49yOgWg9c3fTwpi) has its row in docs/operations/10-figma/01-file-setup.md, the count is fifteen, and editor--kol-ds-ui's row points to it.

**Remainder here:** none — kol-fxr none.


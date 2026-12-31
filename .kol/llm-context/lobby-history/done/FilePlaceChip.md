# A small chip button for the folder under the file title

**Staged:** 2026-12-31, from a kol-fxr session, on his word ("yes obviously its a ticket")
**From:** kol-fxr plan 125, 1.1. It was to be ask 3c of `EditorFileHeadAsFigma`, which closed before it was written. Pictures: `lobby/_assets/FilePlaceChip-01-figma.png`, `-02-fxr-clipped.png`, `-03-fxr-now.png`.

---

## What he wants

Under the file title in the Editor's left rail head, the folder the file lives in is a small chip that opens that folder. Picture 01 is Figma's.

Measured from picture 01 at 2x:

| | Figma |
|---|---|
| Height | 18 |
| Width for "Drafts" | 40 |
| Corners | 5, the same on all four |
| Side space | 6 |
| Words | 11, medium |
| Fill | one step lighter than the rail (55 on 44 in the picture) |
| Place | its box starts 5 left of the title's edge, so its words stand under the title's |

His words: "it should be a chip button type", "small chip much smaller then f.e. 'Design' 'Prototype' in editor right top rail", "this is what you are happy with? the chip? its a ds ?"

## How it stands in fxr

- `src/editor/ui/LeftRail.jsx` 31 hands `LeftRail` its `place` as KOL's `Tag variant="tertiary" size="md" hash={false}` with five of the Tag's knobs set by hand (`--kol-tag-h` 18, `-px` 6, `-size` 11, `-weight` 500, `-r` 5) and its link underline turned off with `hover:no-underline!`. Picture 03.
- `Button`'s smallest is 24, the height of the rail's tabs. `Tag` with `onClick` underlines on hover, as a link.
- A fault found on the way, picture 02: `.kol-rail-header-sub` is `truncate`. A chip pulled 5 left to match Figma lost 1 px of its left corners, so they looked tighter than the right ones. His words: "why did you make one side corner ratio different then the other?" fxr's chip now starts at the title's edge, 5 right of Figma's.

## The ask

KOL's call how. What fxr needs to drop its six overrides:

1. A chip button at those sizes, as a part or a size of one KOL has.
2. `LeftRail` (or `RailHeader`) draws `place` as that chip when it is given a press, 5 out to the left, not clipped.

## Definition of done

- [ ] fxr passes the folder's name and a press, and sets no size, corner, weight or underline itself
- [ ] The chip's four corners are the same, and its words stand under the title's

## ✅ RESOLUTION: 2026-12-31

Shipped in kol-component 0.488.0 and kol-theme 0.321.0.

`LeftRail` takes `onPlace`. With it, `place` is drawn as a small chip that is pressed; `RailHeader file` takes the same as `file.onPlace`. The sizes are his, read from Figma's page in the browser, not the ticket's: 16 high, 4 at each side, 4 px corners, the rail's small text (11 on 16 in Kolbox), weight 500, the field's fill. The chip starts 4 left of the title's edge and is not clipped; measured, its words and the title's start at the same x.

It is not a size of `Tag` or `Button`: it is a part of the rail head, as a tab is a part of `TabsRow`.

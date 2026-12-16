# FileStarAtRest — a file's star shows only where it means something

**Filed:** 2026-12-15 from **kol-fxr** (plan 101 W4, his pictures 2 and 3)
**Parts:** kol-component `FileTable` (0.450.0), `ContentCard` (record look)

## What is wrong

- `FileTable` draws the outline star on every row (`FileTableRow`, `iconOnly="star"`). A starred row differs only by the pressed ground: never `star-solid`, never yellow. A list of fourteen files shows fourteen stars.
- `ContentCard`'s star shows `star-solid` when starred, but at rest every card carries the outline too, and its ink is not the yellow.
- `FolderCard` already does it right: `IconToggle icon="star" iconOn="star-solid"`, hidden at rest with `invisible group-hover:visible group-focus-within:visible` unless starred.

## What he asked for

His words: "we shouldnt show all the stars", "hover state should only show star outline, only favorite has star in yellow".

## The ask

1. At rest, no star on an unstarred row or card.
2. On row or card hover, and on keyboard focus inside it, the outline star.
3. A starred file keeps `star-solid` in `--kol-accent-secondary`, at rest and on hover.
4. A coarse pointer has no hover: the star column may stay empty there; fxr's file menu carries Star.
5. `FileTable` and `ContentCard` follow `FolderCard`, so list, grid and folders agree.

## Acceptance

One file starred, pointer away: exactly one star is visible in the list and it is yellow. Hovering another row shows one outline star beside it. The same two readings on the grid.

## Resolution — 🟢 closed 2026-12-15

**kol-component 0.451.0 (and kol-theme 0.289.0).** `FileTable` and `ContentCard`'s star take `FolderCard`'s rule: nothing at rest, the outline on hover and on keyboard focus, `star-solid` in `--kol-accent-secondary` when starred, in all three. Where there is no hover, the outline always shows, so a file can be starred on a touch screen. ContentCard's two star opacity rules left kol-theme. Read: one file starred, pointer away, one star visible in the list, the grid and the folders, its colour `--kol-accent-secondary`; hovering another adds one outline star.

**Remainder in kol-fxr:** bump to kol-component 0.451.0 and kol-theme 0.289.0; nothing else, fxr already passes `onStar`.

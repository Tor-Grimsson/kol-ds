# Plan — Button in Figma

**Raised:** 2026-12-20, taken out of `plan-2026-12-19-button-seven-looks.md` on his word ("remove figma"). The numbers are the ones it had there.
**Status:** PARKED until he asks for Figma. W4 is drawn and not published; 6.5 is not started.
**Shape:** W › phase › list.

## W4 — Figma, drawn after 2.4, 2.5 and 2.6
- Read 2026-12-19: the masters are on the Atoms page `3565:69274`, in the sections Button `3568:73604` and Toggle `3568:73614`. The file-setup note still names `309:88`, which is stale.

### 4.1 — The size and corner variables
- Cause: no collection in the file switches a button's size. The heights exist only as single values (`ctl/xs` to `ctl/lg`), so "size is a mode" has nothing to stand on yet.
- One collection with the modes xs, sm, md and lg, holding the height, the inset around an icon alone, the side padding on the label and the side icons, the type size and the icon size, each with the code's value and name.
- One collection with the modes sm and full for the corner. Kept apart from size, or the two would multiply into eight modes.
- Acceptance: both collections exist with those modes; every value equals the code's computed value at that size; neither holds a variable nothing reads.
- Built: `kol-button` (xs, sm, md, lg) and `kol-button-radius` (sm, full). The corner differs by size: 4, 4, 8, 8.

### 4.2 — The three sets, 1:1 with `/demo/button5`
- Cause: today's Button set has 239 drawings from settings that are gone. It lacks accent, has gaps and unlabelled rows, and some of its icons cannot be seen. The Toggle set has 128 and IconToggle 40, and `IconToggle` is no longer a part in code.
- **Button**, 21: seven looks by rest, hover and disabled. Properties are `variant`, `state`, `label`, and `iconLeft`, `iconRight`, `chevron` and `iconOnly` on or off, with the icon as a swap.
- **Toggle**, 12: `filled` true or false, and `plain`, by rest, hover, pressed and disabled. `iconOnly` is on or off here too, and `plain` takes IconToggle's place.
- `iconOnly` is a switch, not a drawing: the side padding sits on the label and the side icons, so with them off and the icon on the button is square.
- **_ButtonBase**, 3: rest, focus and disabled, with an icon to switch on. The underscore keeps it out of the publish, so it is used inside the library file only.
- No Button icon, no Toggle icon and no Link set. A text button that is a link, and one with a chevron closed and open, are examples under Button.
- Size and corner are the modes of 4.1, never drawings. Held, focus and loading on Button stay in code, and an open Button is the hover drawing.
- Each set has its doc frame, its labels, and its row of examples under it. Dark, in the sections named above.
- Tab and the rail field are not part of these sets.
- Review: Figma has no inheritance, so Button is not built on `_ButtonBase` there. A change to one does not reach the other.
- Acceptance: component sets drawn: 3, with 21, 12 and 3 drawings; `iconOnly` on gives 24 by 24, 28 by 28, 32 by 32 and 40 by 40; every name of a property and a value is the code's; each drawing's box, fill, ink and line equal the code's in light and dark; each size mode gives 24, 28, 32 and 40 high; the audit has 0 errors.
- Built on his page `3705:40235`: Button `3700:5959` 21, Toggle `3700:11956` 12, `_ButtonBase` `3700:11972` 3. An icon alone takes `iconOnly` on and `showLabel` off.

### 4.3 — What uses today's sets moves over
- The places that use the old Button, Toggle, IconToggle and Link sets are counted first, in the library and in the KOL files that take from it.
- They move to the new sets, and the four old ones go to `_trash` with the `_` prefix.
- Review: the new sets reach the other files only when he publishes the library, which is his click.
- Acceptance: uses of the four old sets left in the library file: 0; the other files are listed with their counts.
- Built: the four old sets are in `_trash`, 0 live uses in the library. Other files still use the old Button about 3,500 times. Open: no ButtonGroup or ButtonSplit master, so six hosts draw theirs as plain frames (3733:926, 3733:1108, 3733:1747, 3733:1878, 3734:492, 3734:586); about 30 Media header copies lost their own split label; light mode not looked at.

### 4.4 — The plain toggle's colors when on — ruled 2026-12-19: white only in Figma, as `/demo/button5`; the colors stay in code
- In code a plain Toggle that is on can be white, red, blue or yellow (`tone`: default, danger, accent, starred). The page draws white only.
- Proposed: one more property on Toggle, `tone`, used by the plain row only: three more drawings, not twelve.
- Acceptance: his ruling written here.
- Built: no tone on the Toggle set. Where the code gives a tone, the copy carries the color (the five stars are yellow).

### 4.5 — The code links
- `figma/Button.figma.js` is written again for the one Button set, and Toggle gets its own. `figma/IconToggle.figma.js` names a part the code no longer has and goes to `_local/retired/`, and `figma/Link.figma.js` goes with it.
- Acceptance: each new set that publishes has a link, and no link names a setting or a part that is gone.
- Written 2026-12-19: `figma/Button.figma.js` and `figma/Toggle.figma.js`; the IconToggle and Link files are in `_local/retired/292-figma-button-links/`. Not sent to Figma; that goes with the publish.

## W6 — Primary is the grey button, in Figma

### 6.5 — Figma's Button — after he has seen the page with the real buttons and said it is done
- The Button set in Figma is drawn with the old names and is not published. Its two rows get the new names and `secondary` is added.
- Toggle in Figma is measured against 6.3: on and off have one width.
- Acceptance: the sets match `/demo/button` look for look; `figma/Button.figma.js` names the same eight.

- Figma's Toggle takes the same one property, with 6.5.

## From W13 — the code link files

- Review: nine of the parts that go have a code link file in `figma/`. Each is pointed at the part that took over, as QuantityInput's was.

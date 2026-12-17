# Plan — The showcase in Figma, kolbox only

**Raised:** 2026-12-17, the user: *"we are gonna publish this and push and do a little figma exercise, I want in figma ds a new file for atoms molecules and organisms and what else is in the new showcase and you will build whats there. that way its not everything at once, many may be in figma already, we will only build kolbox versions and then we can move on"*.
**Status:** W0 published 2026-12-17, his push open. Replaces `plan-2026-12-16-figma-core-and-tools.md`, which stays parked as written. Open: all.
**Shape:** W › phase › list.
**Laws carried:** the KOL Figma law (`/kol-figma`): the code is the truth, a master is measured from the live showcase, never drawn by eye; variables and text styles bound, no loose values. Never delete: what leaves goes to `_trash`. A saved Figma version before each W. He publishes Figma files, never an agent. Names are the code's names.
**How a phase closes:** on its measurable acceptance line. One look when the plan closes: each Figma page beside its showcase pages, kolbox light and dark.

## The cause

The showcase was cut to a small kolbox set, and the Figma library still holds the old, larger one in both looks. A new file that holds only what the showcase shows, in kolbox, is the size that can be kept level with the code.

## W0 — Publish the code

### 0.1 — Publish and push — published 2026-12-17: 14 packages (icons 0.82.2, theme 0.297.0, component 0.456.0, framework 0.90.0, shell 0.173.0, hardware 0.13.5, workshop 0.59.1, dashboards 0.25.0, content 0.19.2, store 0.5.2, notes 0.3.2, chess 0.19.1, print 0.2.2, folio 0.14.0), all 53 gates clean, shipped list and lockfile updated, a release ticket in nine repos. His push is open.
- The publish of `plan-2026-12-16-small-kol-code.md` as built (component 0.456.0, theme 0.297.0, framework 0.90.0, shell 0.173.0, dashboards, folio), with its tickets out to the other repos. Then he pushes.
- **Acceptance:** every bumped package is on npm at its changelog's version; `docs/operations/01-release/02-shipped-packages.md` says so; the lockfile installs; the tickets are filed.

## W1 — The new file

### 1.1 — The file and its foundations
- A new Figma design file next to the library, one page per showcase group: Atoms, Molecules, Organisms, Charts, Files, Workbox, and a Foundations page first. The design tools (the showcase's "later" groups) are not in it.
- Foundations: the kolbox colour, type, size, radius and effect variables and styles, light and dark modes, copied from the library where they equal the code and corrected where they do not. No classic.
- **Acceptance:** a new frame in the file draws kolbox light without setting a mode; 0 variable values that differ from the code's tokens.

### 1.2 — Atoms, Molecules, Organisms, Charts, Files, Workbox
- Built one page at a time in that order. On each page a section per showcase page, named as the page, holding the masters its examples use.
- A master that exists in the library is copied in and measured against the live showcase: kept where equal, fixed where not. One that does not exist is built from the showcase.
- Variants are the ones the showcase shows, no more: sizes, variants and states (rest, hover, down, on, disabled) as the code draws them in kolbox.
- **Acceptance per page:** every component on the showcase pages of that group has one master; each master measures within 1px of the code at 1280 wide, light and dark; 0 unbound fills, strokes or text styles.

## PARKED
- The design tools in Figma: their own plan, after this one.
- The old library: left as it is, classic and kolbox, until he rules on it.

---
component: WindowNew
source: packages/component/src/organisms/WindowNew.jsx (written here through kol-fxr's link, plan 116 2.2)
staged: 2026-12-21
status: built in source, unpublished
deps: [ModalDialog (settings variant), Button, Input, Switch, LabeledControl]
---

# WindowNew

## Purpose
The New file window, after Affinity's (the user, 2026-12-21: "should we not rather have a modal with presets for our features?"). kol-fxr's New LYR asked for a size in a bare prompt; now New opens this window instead, and the quick Create rows open straight away.

## Anatomy
ModalDialog `variant="settings"`, 880 by 600: the kinds down the left (`sections`), Search sizes in the header, the kind's sizes as tiles in groups (My presets first), the picked size in the aside (Width, Height, swap, Transparent background), and Save to My presets, Cancel and Create in the footer. A double-click on a tile creates; Enter in a size field creates.

## Props
`open`, `onClose`, `kinds [{key,label}]`, `kind`, `onKind`, `groups [{title, presets:[{id,name,w,h}]}]`, `mine`, `onSaveMine({name,w,h})`, `onCreate({kind,w,h,transparent})`.

## Already done in source
- The file, its export in `packages/component/src/index.js` (beside WindowNewSlide).
- Rows in `docs/documentation/03-components/01-inventory.md` and `families/02-editor.md`.
- Checked in kol-fxr dev at 1440 by 900: opens from ⌘N and Drafts' plus; Design, LYR and Labs create at the size shown; a saved preset lists after a reload.

## Owed here
- [ ] Any other registry the release checks need (system tracker, manifest tree), then publish kol-component.
- [ ] Return the version to kol-fxr; it bumps off the link.

## ✅ RESOLUTION — 2026-12-21 · kol-component@0.462.0

WindowNew ships in kol-component 0.462.0, as written from kol-fxr. Fixed on this side for the gates: the preview's corner is --kol-radius-2, the effect's comment became a named function (startOnFirstSize), and WindowNew is listed with WindowNewSlide as drawn by the app. kol-fxr bumps off the link.

**Remainder here:** none — kol-fxr bump kol-component@0.462.0.


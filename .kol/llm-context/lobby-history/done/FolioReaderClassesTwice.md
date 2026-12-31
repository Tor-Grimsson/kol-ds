# kol-folio loads the reader type classes a second time

**Staged:** 2026-12-31, from a kol-fxr session, on his word
**Change:** one line out of `packages/folio/kol-folio.css`

---

## What is there

`packages/folio/kol-folio.css` line 2 is `@import "@kolkrabbi/kol-theme/kol-type-reader-classes.css";`. `packages/theme/kol-theme.css` line 18 imports the same file, in the components layer. An app that loads the theme and kol-folio gets it twice.

The second copy is in no layer, so it wins over the theme's copy and over Tailwind's utilities. Taking it out puts the reader classes back in the components layer, where a utility on the same element wins.

Seen in kol-fxr's `src/kolbox.lib.css`, with kol-theme 0.318.0 and kol-folio 0.24.2.

## Who else has it

These three load the whole theme and `kol-folio.css` too, so none of them needs the line:

- kol-ds-ui `apps/folio/src/index.css`
- kol-hq `apps/folio-hq/src/index.css`
- kol-website `apps/record/src/index.css`

## Closes when

`kol-folio.css` no longer imports the file, a kol-folio version ships, and the reader, the resume and Write's page look the same as before.

## ✅ RESOLUTION: 2026-12-31

`kol-folio.css` no longer imports the reader classes. Two elements of the document had leaned on the second copy, so their reader class moved to an inner span. Open: a `Figure` caption in Folio on Kolbox now takes KOL's caption line, 15 px, where it had 1.21.

Shipped in kol-folio 0.25.0.

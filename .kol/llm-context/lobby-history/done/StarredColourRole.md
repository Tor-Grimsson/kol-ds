# StarredColourRole — a role colour for "starred", the yellow out of the accents

**Filed:** 2026-12-16 from **kol-fxr** (while taking ColourOwnSwatches-fxr)
**Parts:** kol-theme `kol-color.css`; kol-component `IconToggle` (`accent="secondary"`), `FileTable` and `FolderCard`'s star

## What is wrong

A starred file's star is yellow (`#FABD2F` today, rgb(250,189,47)), and it reaches it through the secondary accent. In kol-theme the secondary accent is now the primary's copy (`kol-color.css:11`); the yellow only arrives through `kol-color-handback.css` and the brand sheet, which ColourOwnSwatches-fxr removes from fxr. Without them every star turns blue. The yellow is not an accent: it is a meaning, "starred", the way `--kol-status-danger` is a meaning. His words, 2026-12-16: *"that yellow shouldnt be accent in a theme? wouldnt it be something else?"*

## Measured in fxr, 2026-12-16

With the brand and handback sheets gone (kol-theme 0.291.0, kolbox variant): dark `--kol-accent-secondary` is `#fabd2f`, light is `#9c4a1e`, so the star is yellow in dark and brown in light.

## The ask

A role token for starred (e.g. `--kol-status-starred`, the name yours), holding the yellow in light and dark, beside `--kol-status-danger`. `FileTable`'s and `FolderCard`'s star, and the `IconToggle` they use, read it for the starred state instead of the secondary accent.

## Acceptance

In fxr with no brand sheet and no handback sheet: a starred file's star in the list, and on the folder card, is the starred yellow in light and dark; hover still shows only the outline.

## Meanwhile in fxr

The folder's top-bar star (`src/editor/pages/Home.jsx`, `--kol-accent-secondary`) moves to the new role when it lands. Until then fxr keeps the yellow.


## ✅ DONE — 2026-12-16 · kol-theme 0.293.0, kol-component 0.454.0

`--kol-status-starred` holds the star: `#B57614` light, `#FABD2F` dark, in every theme, beside `--kol-status-danger`. `IconToggle tone="starred"` draws it pressed; the stars of `FileTable`, `FolderCard`, `ContentCard` and `MobileFileRow` use it. Hover still shows the outline only.

**Remainder there:** bump to kol-theme >=0.293.0 and kol-component >=0.454.0; the folder's top-bar star in `src/editor/pages/Home.jsx` reads `--kol-status-starred` in place of `--kol-accent-secondary`.

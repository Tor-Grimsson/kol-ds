# Plan — App page titles take a heading size, not a display size

**Raised:** 2026-12-13, his words: *"KOL's page header has a big display title ok why are they using a display title then? display is big, heading might work better? but I dont like that kol has bigger sizes, we shoulg at least try to have kolbox and default pull from a similar bag of tricks, thats the whole thing right."*
**Status:** DRAFT — 2026-12-13. Open: W1 is TALK.
**Shape:** W › phase › list.
**Laws carried:** type by role (SectionText `headlineSize`); one size set for both Styles; no comments; Tailwind first.
**How a phase closes:** measurable acceptance line first, `pnpm validate` green, Playwright, pictures in `_local/screenshots/`.

Where it stands: Default and Kolbox already read the same size tokens; nothing in the theme gives Kolbox its own sizes. The bigness is the screen width: `display-01` is 56px, 80px from 768px wide, 96px from 1280px. `SectionText variant="page"` and `variant="app"` title with `display-01`, so an app page on a desktop gets a 96px title. Only chess (7 files) and folio (2) use `variant="page"`; chess overrides it to `heading-05`.

## W1 — The size — TALK

- Proposed: `variant="page"` titles with `heading-03` (32px, no width steps); display sizes stay for the site's hero and the brand pages only.
- Chess drops its `headlineClass` override and takes the variant's size.
- He rules the size.

## W2 — Built

### 2.1 — The variant
- `packages/component/src/molecules/SectionText.jsx` VARIANT `page` title → `kol-sans-heading-03`; chess's overrides removed.
- **Acceptance:** chess and folio page titles measure 32px at 1440px wide in Default and Kolbox; 0 `headlineClass` overrides on `variant="page"` in the tree.

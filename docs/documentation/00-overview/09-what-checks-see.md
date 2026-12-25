---
title: What checks see
type: reference
status: active
created: 2026-12-13
updated: 2026-12-25
description: Which gates read source, which read pages
covers:
  - every gate, and whether it reads source text or a rendered page
  - what no gate sees
sources:
  - scripts/validate-all.mjs
  - scripts/validate-render.mjs
  - package.json
tags:
  - domain/architecture
  - domain/conventions
related:
  - "[[INDEX|Overview]]"
  - "[[08-system-tracker|system tracker]]"
  - "[[../../operations/01-release/INDEX|release pipeline]]"
  - "[[../../operations/01-release/04-retirements|retirements]]"
---

# What checks see

A green gate proves only what it reads. **Source** gates read text (code, CSS, docs, SVGs, generated
files): a class that exists, a tone that exists and a third-party theme prop all pass, whatever the page
then draws. **Page** gates open the page in Chrome and read what it computes. `pnpm validate` runs the
56 gates in the first table, all of them source; the page gates run on their own, and
`pnpm validate:render` runs before every publish wave (release pipeline, step 3).

Written after the 50 source gates and the old render check passed a chess page that drew off-system in
Kolbox (plan-2026-12-13-checks-that-see W4).

## Source gates

The 56 gates `pnpm validate` runs.

| Gate | Reads | Holds |
|---|---|---|
| `syntax` | source | every package, showcase, workbench and app file transforms |
| `roster` | source | every barrel export has a classification |
| `preview-files` | source | every component has a preview file, one thing per default |
| `placements` | source | every page sits under a frame |
| `relative-imports` | source | a relative import in a package names its file and extension |
| `homes` | source | every level has a markdown home |
| `imports` | source | no app imports a forked copy of a KOL part |
| `taxonomy` | source | placement rules (02-placement.md) |
| `groups` | source | the showcase sub-part overlay matches the code |
| `foundations` | source | the foundations docs name tokens that exist |
| `width` | source | content widths are the closed set |
| `rails` | source | one rail system |
| `frontmatter` | source | one metadata contract across doc surfaces |
| `references` | source | every canon node still exists |
| `drift` | source | generated files match what generates them |
| `reachable` | source | every page is reachable |
| `vault-links` | source | wikilinks resolve |
| `headings` | source | H2s are nav labels |
| `chrome` | source | variant and state classes exist |
| `metadata` | source | frontmatter shape |
| `fences` | source | every code fence names a language |
| `chapters` | source | three pages earn a folder |
| `tags` | source | tags discriminate |
| `retirements` | source | every alias has a ledger row and drops on time |
| `theme-unused` | source | kol-theme defines nothing nobody uses |
| `shadows` | source | every shadow reads the shadow set or a role |
| `icon-cuts` | source | every glyph's cut is recorded |
| `icon-tags` | source | every glyph has search tags |
| `motion` | source | the motion sheet stays one file |
| `props` | source | docstring and signature agree |
| `dd-trigger` | source | the MenuDropdown trigger has rest and open only |
| `skin-geometry` | source | a skin sets colour, font, radius and density, nothing else |
| `colour-roles` | source | grounds, fills, lines and inks name a surface or role |
| `system` | source | the system tracker is current |
| `families` | source | the family pages are current |
| `styles` | source | styles.json is current; computes kol-theme on probe elements in Chrome, never an app page |
| `consumption` | source | the showcase obeys the KOL's own law |
| `icon-ink` | source | icons are inked on the opaque ladder |
| `step-word` | source | one word for a step of a scale |
| `icon-duplicates` | source | one drawing per idea |
| `icon-fills` | source | line icons are strokes, not fills |
| `native-title` | source | no browser tooltip on KOL chrome |
| `no-middots` | source | no middot in copy |
| `variants` | source | a component is given only variants it has |
| `control-type` | source | a control's text size comes from its `size` |
| `views` | source | nothing hidden |
| `helper-text` | source | no `kol-helper-*` on a sentence |
| `public` | source | every file in `public/` is loaded |
| `figma-sync` | source, `figma/masters.json` | every kept part has a master, every master a code part, every drawn part a linked Code Connect file; icon files match their generator |
| `mirrors` | source | the system-follow dark block matches the stamped one |
| `tone-aliases` | source | no `tone="grey"` or `tone="faint"`: they draw primary |
| `comments` | source | no comment the no-comments rule refuses |
| `app-pages` | source and docs | every place in chess's and Folio's switcher has a page in 09-apps, with the same sections |

## Page gates

Run on their own, never by `pnpm validate`.

| Gate | Reads | Holds |
|---|---|---|
| `validate:render` | page | every app route in Default and Kolbox, light and dark: the Style proven first (STYLE), no throw (R0), one row one height (R1), no overlap (R2), dropdown siblings paint alike (R3); at desktop, faces of the Style's type set (R4) and paint from its tokens (R5) |
| `validate:open` | page | every route of the apps opens without throwing |
| `validate:previews` | page | every showcase component page shows a working preview |
| `validate:rail-pages` | page | every showcase rail category and group opens its own page |
| `validate:gaps`, `validate:phone` | page | no rule sits flush against content on the showcase |

## Blind spots

What neither kind sees.

- Routes not in `validate:render`'s ROUTES, and every page in another repo (kol-fxr, kol-website and the rest).
- States reached by hand: hover, focus, drag, an open menu or modal, except the few presses a route names.
- Faces and paint at phone width (R4 and R5 run at desktop only), and anything below three screens of scroll.
- Pictures, canvas, svg art and the chess board squares (R5's PAINT_SKIP), gradients and background images, shadows as drawn.
- Contrast, legibility, spacing rhythm, alignment and whether a screen looks right; motion and timing.
- Copy and voice, and whether a part is the right part for the job.
- The Figma library.

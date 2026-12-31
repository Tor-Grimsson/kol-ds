---
title: What checks see
type: reference
status: active
created: 2026-12-13
updated: 2026-12-28
description: Which gates read source, which read pages
covers:
  - every gate, and whether it reads source text or a rendered page
  - how often each check runs, who runs it and what it takes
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
  - "[[../../operations/04-content-pipeline/04-conventions|Conventions and gates]]"
  - "[[../../operations/04-content-pipeline/05-lookup|Content-pipeline lookup]]"
  - "[[../../operations/08-cloud-sessions/02-branch-and-handoff|Branch and handoff]]"
  - "[[../../operations/08-cloud-sessions/03-publishing|Cloud publishing]]"
---

# What checks see

A green gate proves only what it reads. **Source** gates read text (code, CSS, docs, SVGs, generated
files): a class that exists, a tone that exists and a third-party theme prop all pass, whatever the page
then draws. **Page** gates open the page in Chrome and read what it computes. `pnpm validate` runs the
54 gates in the first table, all of them source but `folio-parts`; the page gates run on their own, and
`pnpm validate:render` runs once per job, on his yes (release pipeline, step 3). How often each runs, and what it costs, is in Running them.

Written after the 50 source gates and the old render check passed a chess page that drew off-system in
Kolbox (plan-2026-12-13-checks-that-see W4).

## Running them

A check is run as often as the table says and no more (his word, 2026-12-27: *"I cant believe we have to check everything so often its taking so much time"*, after the 58 gates ran about ten times in a day and once more for each of eight packages published).

| Command | Who, when | Takes |
|---|---|---|
| `pnpm validate <gate> <gate>` | The session that edits, or an agent whose brief names them, after the last edit: only the gates that read the files touched | A second or two a gate; `folio-parts` 20, `icon-duplicates` 12 |
| `pnpm validate` | The session that publishes, once per wave | 26 seconds (the gates run at once, one per core) |
| `pnpm validate`, nothing changed since a clean run | A second run he asks for | At once: the clean run is remembered against the tree. A publish runs no checks since 2026-12-31 (`prepublishOnly` left every package) |
| `pnpm validate:render` | The session that publishes, once per job, on his yes | Only the apps whose files or used packages changed, in Kolbox dark, each at most once a day after a clean run; a changelog or a version number is no change |
| `pnpm validate --force`, `pnpm validate:render --force` | Only when he asks; `validate:render --every-look` adds Classic and light | The full run |

- A build agent runs no gate on its own (its own rule). Its brief names the gates its files touch and never the full set; the full set is the publishing session's.
- Nothing runs per phase, per edit or per ticket.
- The memory is two files in `node_modules/.cache/` (`kol-validate.json`, `kol-validate-render.json`): the state is every file's size and time under `packages`, `apps`, `docs`, `scripts`, `figma`, `tools` and `lobby`. A run that fails, or a tree that changes during the run, is not remembered.
- One app failing or crashing in the render check does not stop the others.

## Source gates

The 54 gates `pnpm validate` runs.

| Gate | Reads | Holds |
|---|---|---|
| `syntax` | source | every package and app file transforms |
| `roster` | source | every barrel export has a classification |
| `preview-files` | source | every component has a preview file, one thing per default |
| `placements` | source | every page sits under a frame |
| `relative-imports` | source | a relative import in a package names its file and extension |
| `taxonomy` | source | placement rules (02-placement.md) |
| `groups` | source | the showcase sub-part overlay matches the code |
| `width` | source | content widths are the closed set |
| `rails` | source | one rail system |
| `references` | source | every canon node still exists |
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
| `scheme-copies` | source | each theme block's copy for the system's setting matches its source |
| `system` | source | the system tracker is current |
| `families` | source | the family pages are current |
| `styles` | source | styles.json is current; computes kol-theme on probe elements in Chrome, never an app page |
| `icon-ink` | source | icons are inked on the opaque ladder |
| `step-word` | source | one word for a step of a scale |
| `icon-duplicates` | source | one drawing per idea |
| `icon-fills` | source | line icons are strokes, not fills |
| `native-title` | source | no browser tooltip on KOL chrome |
| `no-em-dashes` | source | no em dash in a string, in JSX text or in an app's Docs pages; comments are skipped |
| `no-middots` | source | no middot in the prose of `docs/`, the showcase's content pages and the package READMEs and changelogs; code, code spans and his quoted words are skipped |
| `variants` | source | a component is given only variants it has |
| `control-type` | source | a control's text size comes from its `size` |
| `mobile-size` | source | on mobile a control's corner and height come from the theme: no app sets either in a class, a style or its own stylesheet |
| `views` | source | nothing hidden |
| `helper-text` | source | no `kol-helper-*` on a sentence |
| `public` | source | every file in `public/` is loaded |
| `rail-width` | source | no rail opens wider than 380: no rail width token and no `<Rail width>` over it |
| `core-imports` | source | every file `kol-theme.css` imports is in `kol-core.css` or a named pack |
| `figma-sync` | source, `figma/masters.json` | every kept part has a master, every master a code part, every drawn part a linked Code Connect file; icon files match their generator |
| `mirrors` | source | the system-follow dark block matches the stamped one |
| `tone-aliases` | source | no `tone="grey"` or `tone="faint"`, and none of their classes: both names are dropped |
| `comments` | source | no comment the no-comments rule refuses |
| `app-pages` | source and docs | every place in Folio's switcher has a page in 09-apps, with the same sections, and every page named in the chess repo is there |
| `app-head` | source, and the other repos' apps on this machine | no app types its own status bar colour or Apple line; `headApp` writes them |
| `folio-parts` | page, `apps/folio` | every part of his Folio designs is on the screen |
| `resizable` | source | the Resizable split's arithmetic holds |

## Page gates

Run on their own, never by `pnpm validate`.

| Gate | Reads | Holds |
|---|---|---|
| `validate:render` | page | every route of a changed app in Kolbox dark (`--every-look`: Classic and light too): the Style proven first (STYLE), no throw (R0), one row one height (R1), no overlap (R2), dropdown siblings paint alike (R3); at desktop, faces of the Style's type set (R4), paint from its tokens (R5) and, on a route that declares an fxr screen (none does today), that screen's regions (R6) |
| `validate:open` | page | every route of the apps opens without throwing |

## Blind spots

What neither kind sees.

- Routes not in `validate:render`'s ROUTES, and every page in another repo (kol-fxr, kol-website and the rest).
- States reached by hand: hover, focus, drag, an open menu or modal, except the few presses a route names.
- Faces and paint at phone width (R4 and R5 run at desktop only), and anything below three screens of scroll.
- Pictures, canvas, svg art and Folio's book covers (R5's PAINT_SKIP), Folio's two Fraunces lines (R4's FACE_SKIP), mono in code and in a written page's table head (MONO), gradients and background images, shadows as drawn.
- Contrast, legibility, spacing rhythm, alignment and whether a screen looks right; motion and timing.
- Copy and voice, and whether a part is the right part for the job.
- The Figma library.

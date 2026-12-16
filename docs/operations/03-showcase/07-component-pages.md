---
title: Component pages
type: reference
status: active
created: 2026-12-13
updated: 2026-12-15
description: What a component page shows, and from where
tags:
  - domain/showcase
  - audience/agency-internal
related:
  - "[[INDEX|Showcase]]"
  - "[[06-audit-component-pages|Component pages audit]]"
  - "[[../../documentation/03-components/families/INDEX|Families]]"
  - "[[../../documentation/01-foundations/19-styles|The two Styles]]"
---

# Component pages

## Preview file

A preview is `showcase/src/previews/<Name>.jsx`; the file name registers it (`showcase/src/lib/previews-registry.js`).

| Export | What it does |
|---|---|
| `default` | The card: **one** instance of the component (his rule P20). It receives the picked axes as props. |
| `examples` | Everything else, behind the card's **Show all**. The button shows only when `examples` draws something for the picked axes. |
| `showAll = 'replace'` | `examples` is the whole set and holds the card's one, so Show all shows it in place of the card's instead of adding it underneath. |
| `variants`, `tones`, `sizes`, `aligns`, `states` | String arrays; each becomes a column of the card's one picker and arrives as a prop. |
| `props` | Any other look prop as data, `{ type: ['mono', 'sans'] }`, or a function of the picked variant returning that (null leaves a column out); each key is a column too and arrives under its own name. Tabs Row uses it. |
| `stage` | `hug`, `sm`, `md`, `lg` or `full`: how the card lays the preview out (`lib/PreviewStage.jsx`). |
| `frame` | A layout part with a mobile version, from a card or a rail to a whole page, previews in BlockViewer (`lib/BlockViewer.jsx`): desktop, tablet and phone widths, the drag handle and the open button, the iframe on `/components/preview/:name`. The number is the frame's height, as tall as the part needs. The picked axes, Show all (`all`) and the Background (`ground`) ride in the frame's address; an `sm`, `md` or `lg` stage draws as a padded column in the frame, `hug` and `full` draw bare. `lib/PreviewSwitch.jsx` holds the rule: `frame` goes to BlockViewer, every other preview to PreviewCard. |
| `Card` | A slim single instance the Components index and Home prefer. |

The card's Background column sets the ground behind the preview, Primary at first; the `#` field beside it takes a typed hex. The last pick is kept in `localStorage` as `kol-showcase-preview-ground`.

## Checks

`pnpm validate:preview-files` (`scripts/validate-preview-files.mjs`) fails on:

| Message | Means | Fix |
|---|---|---|
| `STACKED` | `default`, or a helper it draws, draws its component more than once (`scripts/lib/preview-stack.mjs`) | one in `default`, the rest in `examples` |
| `TYPED MONO` | the preview types the code font itself (`font-mono`, the family variable) | a KOL type class; `kol-mono-*` and `kol-helper-*` follow the Style |
| `TYPED COLOUR` | a hex, `rgb()` or `hsl()` outside the listed content | a token, or list the file in `CONTENT_COLOUR` as `picked` or `picture` |
| `UNDRAWN` | a family component with no preview, no host and no reason | a preview, `SHOWN_IN` or `NO_PREVIEW` in `nav/classification.js` |
| `NO PREVIEW`, `STALE EXEMPT`, `DEAD KEY` | the barrel walk's coverage rules | as the message says |

## The page

| Part | Source |
|---|---|
| Preview card | its own preview; else its host's (`SHOWN_IN`) under a line naming the host; else no card, the page starts at Installation |
| Nested components, Used by | `usage/composition-index.json` (`scripts/extract-composition.mjs`) plus the component's own source, read when the page opens |
| Nested icons, Nested text styles | the component's own source |
| Tags | the component doc's frontmatter (`scripts/sync-mdx-frontmatter.mjs`); without one, its tier and function |
| Related (right rail) | `relatedOf` in `lib/component-page-parts.jsx`: what it nests, what uses it, then its family, up to eight |

## Listings

The sidebar and the Components index list only components with something to show: their own preview or a host's (`hasPreview` in `nav/registry.js`). Settings (⌘ + ,) › Components › **Without a preview** lists the rest too; it is off by default and kept in `localStorage` as `kol-showcase-unpreviewed`. A hidden component's page, links and docs stay; search still finds it.

## Generated pages

| Command | Writes | Checked by |
|---|---|---|
| `pnpm picture:families` | `docs/documentation/03-components/_assets/families/<family>/<slug>--default.png` and `--kolbox.png`; fails on a preview that is empty or throws | by hand; `-- --url <showcase>` uses a running one, `-- --only A,B` retakes some |
| `pnpm extract:families` | `docs/documentation/03-components/families/` | `validate:families` |
| `pnpm extract:styles` | `showcase/src/usage/styles.json` and `docs/documentation/01-foundations/19-styles.md`, computed in Chrome | `validate:styles` |

Retake the pictures after preview changes, then run `pnpm extract:families`.

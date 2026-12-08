---
title: Type ramp
type: reference
status: draft
created: 2026-11-14
updated: 2026-12-06
description: The size ramp and its styles
aliases:
  - type-ramp
  - size-ramp
covers:
  - the five rows and their steps
  - size and line height per step
  - tracking and weights, which belong to the font
  - ramp, style and set, defined
  - the three reading styles (MarkdownPage variants) the sets serve
  - the font modes, `data-font`, one per Figma column
sources:
  - packages/framework/src/MarkdownPage.jsx
  - packages/framework/src/markdownVariants.js
  - packages/theme/kol-type-ramp.css
  - packages/theme/kol-markdown.css
  - packages/theme/kol-typography-modes.css
  - "Figma: ○ type--kol-ds-ui mmBE8t8EcxSdN7g4bUeHok, frame 1:3828 (UI font options)"
tags:
  - domain/tokens
  - domain/typography
related:
  - "[[03-typography|type classes]]"
  - "[[12-typography-lookup|type lookup]]"
  - "[[16-type-references|type references]]"
  - "[[17-type-sets|type sets]]"
---

# Type ramp

Draft 2 (2026-11-14). A ramp is the ordered list of steps, and each step is a **size and a line height**. Nothing else:
tracking, weight, font and case are not in the ramp. Tracking and the weight set belong to the **font** (each font carries
its own tracking per size and offers its own weights; switch the font and both follow). A text style is one step plus one
weight and one font, paired by each purpose set (article, site, research, and UI later).

Text, Utility and Label share one list of 12 sizes and differ only in line height: Text reads (about 140–150%), Utility
sits at 100% with vertical trim cap height to baseline (CSS `text-box: trim-both cap alphabetic`) and stays on one line,
Label runs about 130%. Display and Heading fall toward and below 100% as they grow.

| Row | Step | Size px | Size rem | Line height px | Line height % |
|---|---|---|---|---|---|
| Display | D1 | 128 | 8 | 116 | 91% |
| Display | D2 | 112 | 7 | 104 | 93% |
| Display | D3 | 96 | 6 | 90 | 94% |
| Display | D4 | 80 | 5 | 76 | 95% |
| Display | D5 | 72 | 4.5 | 70 | 97% |
| Display | D6 | 64 | 4 | 64 | 100% |
| Heading | H1 | 56 | 3.5 | 56 | 100% |
| Heading | H2 | 48 | 3 | 50 | 104% |
| Heading | H3 | 40 | 2.5 | 44 | 110% |
| Heading | H4 | 36 | 2.25 | 40 | 111% |
| Heading | H5 | 32 | 2 | 36 | 112% |
| Heading | H6 | 28 | 1.75 | 32 | 114% |
| Text | T1 | 24 | 1.5 | 34 | 142% |
| Text | T2 | 20 | 1.25 | 30 | 150% |
| Text | T3 | 18 | 1.125 | 27 | 150% |
| Text | T4 | 16 | 1 | 24 | 150% |
| Text | T5 | 14 | 0.875 | 20 | 143% |
| Text | T6 | 12 | 0.75 | 18 | 150% |
| Text | T7 | 11 | 0.6875 | 16 | 145% |
| Text | T8 | 10 | 0.625 | 15 | 150% |
| Text | T9 | 9 | 0.5625 | 14 | 156% |
| Text | T10 | 8 | 0.5 | 12 | 150% |
| Text | T11 | 7 | 0.4375 | 11 | 157% |
| Text | T12 | 6 | 0.375 | 9 | 150% |
| Utility | U1 | 24 | 1.5 | 24 | 100% |
| Utility | U2 | 20 | 1.25 | 20 | 100% |
| Utility | U3 | 18 | 1.125 | 18 | 100% |
| Utility | U4 | 16 | 1 | 16 | 100% |
| Utility | U5 | 14 | 0.875 | 14 | 100% |
| Utility | U6 | 12 | 0.75 | 12 | 100% |
| Utility | U7 | 11 | 0.6875 | 11 | 100% |
| Utility | U8 | 10 | 0.625 | 10 | 100% |
| Utility | U9 | 9 | 0.5625 | 9 | 100% |
| Utility | U10 | 8 | 0.5 | 8 | 100% |
| Utility | U11 | 7 | 0.4375 | 7 | 100% |
| Utility | U12 | 6 | 0.375 | 6 | 100% |
| Label | L1 | 24 | 1.5 | 32 | 133% |
| Label | L2 | 20 | 1.25 | 26 | 130% |
| Label | L3 | 18 | 1.125 | 24 | 133% |
| Label | L4 | 16 | 1 | 21 | 131% |
| Label | L5 | 14 | 0.875 | 18 | 129% |
| Label | L6 | 12 | 0.75 | 16 | 133% |
| Label | L7 | 11 | 0.6875 | 14 | 127% |
| Label | L8 | 10 | 0.625 | 13 | 130% |
| Label | L9 | 9 | 0.5625 | 12 | 133% |
| Label | L10 | 8 | 0.5 | 10 | 125% |
| Label | L11 | 7 | 0.4375 | 9 | 129% |
| Label | L12 | 6 | 0.375 | 8 | 133% |

Line heights are worked out from the formulas below; check them on the type-size-ramp sheet before they become tokens.

## Ramp tokens

Shipped in kol-theme 0.262.0.
The 48 steps are CSS variables in `packages/theme/kol-type-ramp.css` (imported by `kol-theme.css` and `kol-core.css` before
`kol-typography.css`), named as the Figma variables `ramp/size/<STEP>` and `ramp/line-height/<STEP>` in the `kol-typography`
collection, lowercase: `--kol-ramp-t2` (size, 20px) and `--kol-ramp-t2-lh` (line height, 30px). They are the same in every font
mode. Read against Figma once, 2026-12-06 (0 missing, 0 different); no gate keeps them in step. The older
`--kol-ramp-size-<step>` and `--kol-ramp-line-height-<step>` in `kol-typography.css` and the `--kol-text-*` set stay until nothing reads them.

## Tracking

Per font, not per step.

| Font | Tracking | Status |
|---|---|---|
| Inter | the dynamic-metrics curve in the formulas below, per size | in code as `--kol-tracking-<size>` under `data-font="inter"` (Font modes, below); read since W5.2 by every switched type class that sets a letter spacing, on top of its own value ([[03-typography|type classes]]) |
| TG Rot | its own curve | to set; the slot classes carry none |
| Special Gothic | its own curve | to set; the library's `sans` styles carry 0 on every step |
| JetBrains Mono | its own curve | to set |

## Guidelines

Not rules.

- The UI rarely needs text under 11px; the ramp goes to 6 so nothing is ever missing.
- UI headings usually stay at or under about 32px (twice a 16px body); the larger steps are for the website and brand.

## Layers

Ramp, style, set.

| Word | Is | Is not |
|---|---|---|
| Ramp | the ordered steps; each step is a size and a line height | tracking, a font, a weight, a case |
| Style | one ramp step + one weight + one font (+ case) | a size of its own: a style always points to a step |
| Set | the list of styles one purpose uses: `article`, `site` and `research` (MarkdownPage's three variants, below), and UI later | a second ramp |

Fonts per role (2026-11-14, display face since the TG Rot default): TG Rot for display and headings, Inter for text, JetBrains Mono for labels.
A new style picks a step and joins a set; if no step fits, the ramp changes on purpose.

## Reading styles

MarkdownPage's variants are the five **markdown modes**.

The text sets serve one component: **`MarkdownPage`** (kol-framework), whose `variant` picks the reading style and sets
`data-markdown="<variant>"` on its root. The map is `packages/framework/src/markdownVariants.js`, shared with kol-content's
`PortableTextRenderer`. The type of each style is kol-theme's `kol-markdown.css`: one element sheet reading `--kol-md-<role>-*`
variables, and five modes that set them, one per Figma `markdown-sets/<set>` (116 text styles, read 2026-12-06), as `data-theme` and
`data-font` switch a theme and a font. Roles style their tag inside `[data-markdown]` (h1 to h6, p, li, blockquote and its cite, code, pre,
td, th, figcaption, the footnote) and are `.kol-md-<role>` for blocks that are not that tag (lede, label, tagline, a folio shelf title).
A style bound to the ramp reads `var(--kol-ramp-<step>)` and `-lh`; one bound to nothing (all of workshop, research `th`) keeps its stored
value. Switching the attribute on one page changes it to each set (showcase: Markdown modes).

| Mode | Is | Old root class (kept, on the retirement ledger) | Shown in |
|---|---|---|---|
| `research` (default) | the document sheet: a long document, numbered paragraphs and footnotes | `.kol-sheet` (its layout, gutter and notes stay its own; its type is the mode's) | kol-branding's document app, kol-atlas |
| `article` | the website article | `.kol-prose` | the website's articles |
| `site` | the brand-guide text style, on `SiteLayout`: hero, chapter cards, one section per heading. Names no markdown element, so its elements are article's | `.kol-prose` in a page wash | brand pages |
| `folio` | the reading app's text (`kol-reader-*`) | `.kol-reader-*` | folio, from W3.2 |
| `workshop` | the workshop's documentation text (`kol-doc-*`) | `.kol-doc-*` | kol-workshop's DocumentationReader |

Article held two generations of h1, title and display; the ramp-bound one is built. `MarkdownPage` folio and workshop render on the article's
page structure (`.kol-prose`). "Document" in KOL names the sheet style (kol-branding's document app, `DocumentView`, `DocumentLibrary`), so it is not free
as a package name.

## Formulas

Starting points, not the rule.

Logged 2026-11-14 to build on, not to apply as they are.

| For | Formula | Gives |
|---|---|---|
| Tracking by size (Inter's published dynamic metrics) | tracking (em) = −0.0223 + 0.185 × e^(−0.1745 × size in px) | about +1% at 12px, −0.5% at 16, −2% at 24 and up |
| Line height by size | the ratio falls as size grows: about 140–150% for text, 115–120% for headings, 100–105% for display | leading that shrinks optically with size |
| Line height from 64px to 128px | headings and display dip below 100%, down to about 90–95% at the top of the range | tight display lockups; each step holds its own percentage, no extra prop |

## Off ramp

Classes with no ramp step.

Read 2026-12-04 from the type CSS. Each class below writes its size and line height as raw values, so its Figma style
has no ramp variable to bind. The nearest step is named, not set.

The ui rows (since 2026-12-05) are variables, `--kol-ui-<role>-text` and `-text-lh`, that a theme may set: their base is
the number shown, or a ramp step where the pair is one ([[03-typography|typography § UI roles]]).

| Set | Class role | Size / line height | Nearest step |
|---|---|---|---|
| workshop | eyebrow, table-th | 10 / 10 | U8 |
| workshop | caption | 12 / 16 | L6 |
| workshop | code-inline | 12 / auto | U6 |
| workshop | code | 14 / 22.4 | T5 |
| workshop | footer | 10 / 14 | T8 |
| workshop | table-token | 12 / 12 | U6 |
| workshop | table-copy | 12 / 18 | T6 (equal, written raw) |
| workshop | heading | 32 / 38.4 | H5 |
| workshop | section-title | 24 / 24 | U1 |
| workshop | lede | 16 / 25.6 | T4 |
| workshop | body | 14 / 22.4 | T5 |
| card | eyebrow, kicker, meta | 12 / 12 | U6 |
| card | excerpt | 14 / 18 | L5 |
| card | value | 16 / 22 | T4 or L4 |
| card | tag | 10 / 10 | U8 |
| card | title | line height 125% | T2 |
| app | display | 116 / 110 | none |
| app | editorial | 76 / 84 | D4 |
| app | sheet | 38 / 44 | H3 or H4 |
| app | section | 24 / 32 | L1 |
| app | window | 18 / 24 | L3 |
| app | body-lg | 16 / 24 | T4 |
| app | body | 14 / 22 | T5 |
| app | panel | 13 / 18 | none |
| app | hint, timecode | 12 / 18 | T6 |
| app | label | 11 / 16 | T7 |
| app | ruler | 10 / 14 | T8 |
| ui | title | 16 / 22, a variable (`--kol-ui-title-text`, `-text-lh`) | T4 |
| ui | rail-title, body | 14 / 20, a variable whose base is T5 (on the ramp) | T5 |
| ui | document | 13 / 22, a variable | none |
| ui | brand | 15 / 21, a variable | none |
| ui | section, label, row | 11 / 16, a variable whose base is `--kol-ui-text` (a token, not a ramp step) | T7 |
| ui | help | 11 / 15, a variable | T7 |
| ui | value | 12 / 16, a variable whose base is L6 (on the ramp); kolbox sets T7, 11 / 16 | L6 |
| ui | meta | 10 / 14, a variable | T8 |

## TG Rot

**The default since plan-2026-12-03-font-modes-tg-rot-default W1 (unpublished).** The three slot tokens
`--kol-font-family-sans-narrow`, `-sans-compact` and `-sans-tight` name `'TG Rot Narrow'`, `'TG Rot Compact'` and
`'TG Rot Tight'`: the one file `public/fonts/tg-typefaces/TGRotVF.woff2`, with its italic `TGRotItalicVF.woff2` (both from the Glyphs export `kol-foundry/tg-collection/web/tg-rot/`; `desktop/` there holds the otf and ttf; the files, dates and update steps are in [[03-typography|Typography]] § Font files) (width 64 to 172, weight 100 to 900, named
instances at widths 64 Condensed, 82 SemiCondensed, 100, 136 SemiExpanded and 172 Expanded, each in weights 100, 300,
400, 500, 600, 700 and 900) pinned to the width below. `display-01` and the top bar wordmark are back at their Right
Grotesk sizes, and the Special Gothic Tight face lost its 70% scale. Special Gothic stays declared for the `special-gothic`
mode. The library's sans set draws the whole TG Rot at its default width (Font modes, below).

### The match, measured

Each Right Grotesk cut and weight in use set beside TG Rot at 100px in Chrome, off the real files, kerning on, on real
lines: the showcase hero "The design system for KOL tools.", the wordmark "DESIGN SYSTEM", the brand guide's heading
"Sections", its display "Voyager" and its lede "The brand's building blocks, and the lab it is made in." Each cut is
matched on the lines it sets (Tight: hero and wordmark; Narrow: display and hero; Compact: lede and heading; the
regular cut, for `BlockType` only: all five), the mean of their width ratios. Stem is the dark run through the middle of
`I` and `l`. Percent is TG Rot over Right Grotesk.

| Cut | Asked weight | Right Grotesk file | TG Rot wdth | TG Rot wght drawn | Width | Stem | Cap height | x-height | Named cut (Figma) | Width at the named cut |
|---|---|---|---|---|---|---|---|---|---|---|
| Tight | 500 | `PPRightGrotesk-TightMedium` | 64 | 672 | +0.5% (hero +1.3, wordmark -0.4) | 0% | 0% | -0.2% | Bold Condensed (64, 700) | +1.7% |
| Narrow | 400 | `PPRightGrotesk-NarrowRegular` | 87.4 | 400 | -1.6% | -11.1% | 0% | -0.2% | between 82 and 100: Regular SemiCondensed | -8.0% |
| Narrow | 500 | `PPRightGrotesk-NarrowMedium` | 87.4 | 500 | -0.2% | -10.2% | 0% | -0.2% | between 82 and 100: Medium SemiCondensed | -6.4% |
| Narrow | 600 | `PPRightGrotesk-NarrowDark` | 87.4 | 700 | +1.4% | -13.3% | 0% | -0.2% | between 82 and 100: Bold SemiCondensed | -4.8% |
| Compact | 400 | `PPRightGrotesk-CompactRegular` | 112.6 | 400 | -1.4% | -3.5% | 0% | -0.2% | between 100 and 136: Regular | -11.5% |
| Compact | 500 | `PPRightGrotesk-CompactMedium` | 112.6 | 500 | +1.3% | -1.0% | 0% | -0.2% | between 100 and 136: Medium | -9.1% |
| Regular (`BlockType`) | 100 | `PPRightGrotesk-Fine` | 139.1 | 100 | 0% | -12.2% | 0% | -0.2% | between 136 and 172: Thin SemiExpanded | -2.1% |
| Regular (`BlockType`) | 300 | `PPRightGrotesk-Light` | 134.5 | 300 | 0% | +0.9% | 0% | -0.2% | Light SemiExpanded | +1.1% |
| Regular (`BlockType`) | 400 | `PPRightGrotesk-Regular` | 131.3 | 400 | 0% | -1.5% | 0% | -0.2% | Regular SemiExpanded | +3.4% |
| Regular (`BlockType`) | 900 | `PPRightGrotesk-Black` | 120 | 900 | 0% | -7.2% | 0% | -0.2% | between 100 and 136: Black SemiExpanded | +12.4% |

- Every cut matches within 2% in width; none is listed as not matched.
- Cap height is the same number in both fonts (1400 on 2048, 0.6836 em, read from TG Rot's `OS/2` and measured on `H`), so a
  line sets as tall as it did; x-height is 0.2% lower.
- Width is per line, not per cut: short strings move more than the mean (the typography page's `Sample display-01` is
  -5.7%, `Sections` set in Tight would be -9.5%). The hero and the wordmark are the lines measured against the live site.

### Weight: where the stem asked for more

At the asked weight and the matched width, TG Rot draws lighter than Right Grotesk in every narrow cut: Tight 500 -15.3%
(the stem matches at 672, width 64), Narrow 400 and 500 -10.2% (match at 459 and 584), Narrow 600 -22.7% (900, TG Rot's
heaviest, at width 82.4 is still -7.4%). Compact is within 3.5%, the regular cut within 1.5% except at 100.

How code draws it, with `@font-face` alone, so it works the same in Chrome and Safari: the browser clamps the weight a
class asks for to the face's declared weight range, and picks a face by width before weight, so every face of one
family shares one width.

| Family | Faces (weight range at the width) | A class asking | Draws |
|---|---|---|---|
| `TG Rot Tight` | 672 to 900 at 64% | 500 (every use) | 672, the stem match |
| `TG Rot Narrow` | 100 to 500, and 700 to 900, at 87.4% | 400, 500 / 600 | as asked / 700 |
| `TG Rot Compact` | 100 to 900 at 112.6% | 400, 500 | as asked |

- Narrow 400 and 500 stay as asked: one face cannot send a 400 and a 500 to two heavier weights, because a 500 takes a
  face below it before one above. Lifting the 500 to 584 would lift every 400 with it.
- Narrow 600 goes to 700, not 900: at the family width a 900 sets 6% wider; 700 is the heaviest within 2%.
- Measured in Chrome (`_local/tmp/005-font-modes/`). Run once in Safari's engine (Playwright WebKit 26.6, 2026-12-04, `_local/tmp/007-type-modes-w52/`): WebKit loads the same faces with the same ranges, draws a Tight 500 at 672 like Chrome (the hero at 100px: 743.5 px at 500 and 672, 788.9 at 900, in both), and every mode's hero sets within 0.1 px of Chrome's (Sizes per mode, below).

### Against the live site (Right Grotesk), 2026-12-03

Hero and wordmark set length against `ui.kolkrabbi.io`: 375 hero -0.1%, wordmark -0.3%; 768 hero +1.3%, wordmark -0.3%;
1440 hero +1.3%, wordmark -0.3%. Over the showcase home, `/foundations/typography`, `/sets/preview/specimen` and the
brand guide front, every text node in the slot is TG Rot (none is Special Gothic or Right Grotesk), with 0 new wraps and
0 new overflows at 375, 768 and 1440.

## Font modes

**plan-2026-12-03-font-modes-tg-rot-default W2 (unpublished).** The Figma library's `kol-typography` collection has one
column per font; code has `data-font` on the root, beside `data-theme` and `data-accent`, in
`packages/theme/kol-typography-modes.css` (imported by `kol-theme.css` and `kol-core.css` after the mono file). No
attribute is the default, TG Rot. Each value is a Figma column, copied row for row; no class changes.

| `data-font` | Figma column | `sans`, `sans-neutral` | `sans-narrow`, `-compact`, `-tight` | Tracking | Faces it loads |
|---|---|---|---|---|---|
| none | Right Grotesk (TG Rot after W3) | Inter | TG Rot, pinned 87.4, 112.6, 64 | 0 | TG Rot Narrow, Compact, Tight |
| `special-gothic` | Special Gothic | Inter | Special Gothic, pinned 75, 81.7, 75 | 0 | Special Gothic Narrow, Compact, Tight |
| `inter` | Inter | Inter | Inter | Inter's curve | Inter |
| `jetbrains-mono` | JetBrains Mono | JetBrains Mono | JetBrains Mono | 0 | JetBrains Mono |
| `malromur` | Malromur | TG Malromur | TG Malromur | 0 | TG Malromur (`TGMalromurRomanVF.woff2`, `TGMalromurItalicVF.woff2` from `tg-collection/web/tg-malromur/`, weight 300 to 900 read from their `fvar`) |

- The library's sans set (`.kol-sans-d1` to `.kol-sans-l12`) reads `--kol-font-family-sans-set` (`--kol-font-family-sans-gothic` until 2026-12-05, now its alias), which takes each mode's whole font at its default width (ruled 2026-12-04): none `'TG Rot', sans-serif`, `special-gothic` `'Special Gothic', sans-serif`, `inter` `'Inter', sans-serif`, `jetbrains-mono` `'JetBrains Mono', monospace`, `malromur` `'TG Malromur', serif`. The default is the `TG Rot` face (every width, drawn at 100 by the class's `font-stretch: 100%`), not a pinned slot cut: the set is the whole ramp in the font at weight 400 and width 100. Until this change the token was Special Gothic in every mode.
- `font/mono` is JetBrains Mono in every column, so `--kol-font-family-mono` is not set by a mode. The float family, `--kol-font-family-float`, is gone since the float fold (2026-12-04): the app roles read `--kol-font-family-sans` and follow the mode; the old token is an alias of the sans until 2027-01-03.
- Rows with no token in code: `font/family`, `font/name`, `font/pair/display`, `font/pair/text`, `font/link`, `font/role`, `font/description`, `font/detail`, `tracking-text/*` (strings for the doc frames). The Tailwind `--font-display` and `--font-text` are not emitted, as nothing uses them, so a mode does not set them.
- `font-style/*`, `font-weight/*` and `font-has/*` name Figma styles. In code the browser does the same from each face's weight range: a weight outside it falls to the nearer end.
- The Special Gothic Tight cut is his setting (Font Book, width 75, weight 400): its face declares weight 400 alone, so the 500 the display classes ask for draws at 400, as the TG Rot faces map weight. Measured: the hero line at 100px sets 964 px, the same as Special Gothic at width 75 weight 400 (at 500 it is 1051).
- Tracking: `--kol-tracking-<size>` is the column's `tracking/<size>` in px, 0 in every column but Inter's. Since W5.2 (plan-2026-12-04-type-in-figma-one-ramp-one-specimen) every type class whose family a mode switches and that sets a letter spacing adds its size's token to its own value, `calc(<own em> + var(--kol-tracking-<size>, 0px))`, so the default sets as before and Inter's curve applies in `inter` (`.kol-prose-lede` at 24: 0.48 px, in `inter` 0.01 px). The slot classes `kol-sans-display-*` and `kol-sans-heading-*` set no letter spacing and do not read it; the list is in [[03-typography|type classes]].
- The showcase's settings (the gear) have a **Type** section with one **Font** row, the five modes; the choice is kept in localStorage `kol-font` and stamped by `showcase/index.html`'s boot script before first paint, like the theme.

### Acceptance, measured (2026-12-03)

The five pages (showcase home, `/foundations/typography`, `/components/button`, studio-hub `/studio`, the brand guide
front) at 375, 768 and 1440, dark and light, in Chrome (`_local/tmp/005-font-modes/modes/`).

- No attribute against the state before the change: 8988 text nodes, 0 differ in family, weight, stretch, style, letter spacing or size.
- Every mode's family and tracking tokens against its Figma column: 0 differences (the pinned cuts count as their font; Figma's `TG Malromur Variable` is the face `TG Malromur`). The default column differs on one row: Figma's Right Grotesk column has `font/sans` PP Right Grotesk, code has had Inter since 2026-11-14; left as code has it.
- Every face a mode names that a page uses loaded; none failed.

### Each mode, looked at

Counted against the default on the same load. A wrap is a text node set on more lines; an overflow is text cut in its
own box or past the page edge. Light gives the same counts as dark.

| Mode | Wraps | Overflows | Weights missing (from `font-has/*`) | Seen |
|---|---|---|---|---|
| TG Rot (none) | the reference | the reference | none: 100 to 900; Tight draws a 500 at 672, Narrow a 600 at 700 (W1) | |
| `special-gothic` | 1: the home hero at 768, one line to two (fixed in W5.2: display-01 D6 at 768) | 0 | 100 to 300 fall to 400, 800 and 900 to 700 (thin, extralight, light, extrabold, black); the slot asks 400 to 600, none falls; Tight's 500 draws 400 by his setting | the hero beside his Font Book picture: the same cut, narrow and regular |
| `inter` | 4: the home hero at 375 (2 to 3), 768 (1 to 3), 1440 (1 to 2); the typography page's "Reading hierarchy (descriptors)" at 375. The hero and wordmark are fixed in W5.2 | 0 | none | the top bar wordmark runs under the header glyphs at 375 (fixed in W5.2: U3) |
| `jetbrains-mono` | 66: the home hero at every width (fixed in W5.2), 41 paragraphs and headings on the typography page, 20 on Button, 2 on the brand front | 0 | Figma's semibold falls to Bold and black to ExtraBold; code's variable file draws 600 as asked and lets 900 fall to 800 | body text set in mono; the wordmark runs under the header glyphs at 375 (fixed in W5.2: U2) |
| `malromur` | 5: the home hero at 375 and 768 (fixed in W5.2), three class names in Button's table at 375 | 0 | 100 and 200 fall to 300 (thin, extralight); asked 300 to 700, none falls | a serif in the slot and the body; the wordmark runs under the header glyphs at 375 (fixed in W5.2: U1) |

- In every mode the typography page's token tables set wider and scroll sideways further (cells past the table's visible edge, at 375, 768 and 1440: Special Gothic 2, 11, 46; Inter 4, 40, 94; JetBrains Mono 4, 52, 115; Malromur 3, 39, 59). Nothing is cut; the table scrolls.
- studio-hub's front has no text in the slot; no mode changes it.

### Sizes per mode (W5.2, 2026-12-04)

A mode's wider font in a size chosen for TG Rot wrapped the showcase hero (`kol-sans-display-01`) and ran the top bar
wordmark (`.shell-wordmark-label`, 33 px, its own size and not a ramp step) under the header icons at 375. Each mode
that needs it sets a smaller ramp step in `kol-typography-modes.css`: `--kol-text-display-01` per breakpoint, and the
wordmark below 768 by its class (it has no size token).

| `data-font` | display-01: phone / 768 / 1280 | Wordmark below 768 |
|---|---|---|
| none | H1 56 / D4 80 / D3 96 (unchanged) | 33 (unchanged) |
| `special-gothic` | H1 56 / D6 64 / D3 96 | 33 |
| `inter` | H4 36 / H3 40 / D4 80 | U3 18 |
| `jetbrains-mono` | H5 32 / H5 32 / D6 64 | U2 20 |
| `malromur` | H3 40 / H2 48 / D3 96 | U1 24 |

Measured on the showcase home in Chrome and WebKit (`_local/tmp/007-type-modes-w52/probe.mjs`). Lines: the hero's line
count. Wordmark: its right edge against the first header icon's left edge (179 at 375, 568 at 768, 1272 at 1440).

| Mode | 375: lines, wordmark | 768: lines, wordmark | 1440: lines, wordmark | Hero width, WebKit against Chrome |
|---|---|---|---|---|
| none | 2, 140 / 179 | 1, 257 / 568 | 1, 448 / 1272 | 0% at every width |
| `special-gothic` | 2, 174 / 179 | 1, 291 / 568 | 1, 482 / 1272 | 0% |
| `inter` | 2, 166 / 179 | 1, 395 / 568 | 1, 586 / 1272 | 0% |
| `jetbrains-mono` | 2, 176 / 179 | 1, 394 / 568 | 1, 585 / 1272 | 0% |
| `malromur` | 2, 175 / 179 | 1, 350 / 568 | 1, 541 / 1272 | 0% (500.9 against 501.0 px at 375) |

- At 375 the hero is two lines in every mode, the default included (it is two lines on `ui.kolkrabbi.io` too). One line
  at 375 (335 px) would take H3 40 for the default, H5 32 for `special-gothic`, and no Display or Heading step for the
  other three: `inter` T2 20, `jetbrains-mono` T3 18, `malromur` T1 24. Not set; listed here.
- WebKit draws the header icons blank in the headless run (the buttons are there and measured); not looked into.

## Special Gothic

The test, in Right Grotesk's place.

**The swap was the default from kol-theme 0.250.0 to the TG Rot default** (2026-12-03, plan-2026-12-03-special-gothic-replaces-right-grotesk).
The family tokens copy the Figma library's `kol-typography` column `Special Gothic`, row for row, and keep their names:
`sans`, `float` and `sans-neutral` Inter, `sans-narrow`, `sans-compact` and `sans-tight` Special Gothic pinned to the
widths measured below (75, 81.7, 75), `mono` JetBrains Mono. Two sizes changed with it (W1.2, decided for review): `kol-sans-display-01` moved down
the ramp (phone H2, 768 H1, 1280 D3) because the showcase hero wrapped one line more at 375 and 768, and the top bar
wordmark `.shell-wordmark-label` is H6 (28) below 768, where at 33 it ran under the header's first glyph. Right Grotesk's faces and old token values are on the retirement ledger in the opt-in
`kol-typography-right-grotesk.css` until 2027-01-02; its files left `public/fonts/`.

What follows is the test that led there (plan-2026-12-03-special-gothic-into-code W3), kept as the record. Its switch,
`kol-typography-gothic-test.css` under `data-font-test`, and the showcase's Font test row were retired with the swap.

| `data-font-test` (retired) | Did |
|---|---|
| `special-gothic` | the Figma library's `kol-typography` collection, column `Special Gothic`, row for row: sans Inter, sans-compact, sans-narrow and sans-tight Special Gothic, sans-neutral Inter, mono JetBrains Mono, float Inter. Special Gothic at its default width, 100 |
| `special-gothic-widths` | the same, with each Right Grotesk cut on a face pinned to the width measured below (what 0.250.0 ships) |

The font: `public/fonts/special-gothic/SpecialGothic-Variable.woff2`, one variable file, its axes read from its `fvar`:
weight 400 to 700 (default 400), width 75 to 125 (default 100). kol-theme declares it as `'Special Gothic'`; it was
`--kol-font-family-sans-gothic` in every mode until 2026-12-04, and is now that token's value in the `special-gothic` mode (the token is `--kol-font-family-sans-set` since 2026-12-05). The column's `pair/display` and `pair/text` rows have no token in code; the Tailwind
`--font-display` and `--font-text` name the same face.

### The library's `sans` set — one class per style

The Figma library's node `2261:37816`, read 2026-12-03: 48 styles, every size and line height bound to `ramp/size/<step>`
and `ramp/line-height/<step>`, family Special Gothic in every `kol-typography` mode, no case, decoration or OpenType
features. In code the family follows the font mode since 2026-12-04 (TG Rot by default; Font modes, above). Classes in `packages/theme/kol-type-sans-classes.css` (`kol-type-sans-gothic-classes.css` until 2026-12-05, an import of it now); a Figma style name and its class differ only by
the separator.

| Style | Group | Step | Size | Line height | Weight | Width | Tracking | Class |
|---|---|---|---|---|---|---|---|---|
| `sans/D1` | Display | D1 | 128 | 116 | 400 (Regular) | 100 | 0% | `.kol-sans-d1` |
| `sans/D2` | Display | D2 | 112 | 104 | 400 (Regular) | 100 | 0% | `.kol-sans-d2` |
| `sans/D3` | Display | D3 | 96 | 90 | 400 (Regular) | 100 | 0% | `.kol-sans-d3` |
| `sans/D4` | Display | D4 | 80 | 76 | 400 (Regular) | 100 | 0% | `.kol-sans-d4` |
| `sans/D5` | Display | D5 | 72 | 70 | 400 (Regular) | 100 | 0% | `.kol-sans-d5` |
| `sans/D6` | Display | D6 | 64 | 64 | 400 (Regular) | 100 | 0% | `.kol-sans-d6` |
| `sans/H1` | Heading | H1 | 56 | 56 | 400 (Regular) | 100 | 0% | `.kol-sans-h1` |
| `sans/H2` | Heading | H2 | 48 | 50 | 400 (Regular) | 100 | 0% | `.kol-sans-h2` |
| `sans/H3` | Heading | H3 | 40 | 44 | 400 (Regular) | 100 | 0% | `.kol-sans-h3` |
| `sans/H4` | Heading | H4 | 36 | 40 | 400 (Regular) | 100 | 0% | `.kol-sans-h4` |
| `sans/H5` | Heading | H5 | 32 | 36 | 400 (Regular) | 100 | 0% | `.kol-sans-h5` |
| `sans/H6` | Heading | H6 | 28 | 32 | 400 (Regular) | 100 | 0% | `.kol-sans-h6` |
| `sans/T1` | Text | T1 | 24 | 34 | 400 (Regular) | 100 | 0% | `.kol-sans-t1` |
| `sans/T2` | Text | T2 | 20 | 30 | 400 (Regular) | 100 | 0% | `.kol-sans-t2` |
| `sans/T3` | Text | T3 | 18 | 27 | 400 (Regular) | 100 | 0% | `.kol-sans-t3` |
| `sans/T4` | Text | T4 | 16 | 24 | 400 (Regular) | 100 | 0% | `.kol-sans-t4` |
| `sans/T5` | Text | T5 | 14 | 20 | 400 (Regular) | 100 | 0% | `.kol-sans-t5` |
| `sans/T6` | Text | T6 | 12 | 18 | 400 (Regular) | 100 | 0% | `.kol-sans-t6` |
| `sans/T7` | Text | T7 | 11 | 16 | 400 (Regular) | 100 | 0% | `.kol-sans-t7` |
| `sans/T8` | Text | T8 | 10 | 15 | 400 (Regular) | 100 | 0% | `.kol-sans-t8` |
| `sans/T9` | Text | T9 | 9 | 14 | 400 (Regular) | 100 | 0% | `.kol-sans-t9` |
| `sans/T10` | Text | T10 | 8 | 12 | 400 (Regular) | 100 | 0% | `.kol-sans-t10` |
| `sans/T11` | Text | T11 | 7 | 11 | 400 (Regular) | 100 | 0% | `.kol-sans-t11` |
| `sans/T12` | Text | T12 | 6 | 9 | 400 (Regular) | 100 | 0% | `.kol-sans-t12` |
| `sans/U1` | Utility | U1 | 24 | 24 | 400 (Regular) | 100 | 0% | `.kol-sans-u1` |
| `sans/U2` | Utility | U2 | 20 | 20 | 400 (Regular) | 100 | 0% | `.kol-sans-u2` |
| `sans/U3` | Utility | U3 | 18 | 18 | 400 (Regular) | 100 | 0% | `.kol-sans-u3` |
| `sans/U4` | Utility | U4 | 16 | 16 | 400 (Regular) | 100 | 0% | `.kol-sans-u4` |
| `sans/U5` | Utility | U5 | 14 | 14 | 400 (Regular) | 100 | 0% | `.kol-sans-u5` |
| `sans/U6` | Utility | U6 | 12 | 12 | 400 (Regular) | 100 | 0% | `.kol-sans-u6` |
| `sans/U7` | Utility | U7 | 11 | 11 | 400 (Regular) | 100 | 0% | `.kol-sans-u7` |
| `sans/U8` | Utility | U8 | 10 | 10 | 400 (Regular) | 100 | 0% | `.kol-sans-u8` |
| `sans/U9` | Utility | U9 | 9 | 9 | 400 (Regular) | 100 | 0% | `.kol-sans-u9` |
| `sans/U10` | Utility | U10 | 8 | 8 | 400 (Regular) | 100 | 0% | `.kol-sans-u10` |
| `sans/U11` | Utility | U11 | 7 | 7 | 400 (Regular) | 100 | 0% | `.kol-sans-u11` |
| `sans/U12` | Utility | U12 | 6 | 6 | 400 (Regular) | 100 | 0% | `.kol-sans-u12` |
| `sans/L1` | Label | L1 | 24 | 32 | 400 (Regular) | 100 | 0% | `.kol-sans-l1` |
| `sans/L2` | Label | L2 | 20 | 26 | 400 (Regular) | 100 | 0% | `.kol-sans-l2` |
| `sans/L3` | Label | L3 | 18 | 24 | 400 (Regular) | 100 | 0% | `.kol-sans-l3` |
| `sans/L4` | Label | L4 | 16 | 21 | 400 (Regular) | 100 | 0% | `.kol-sans-l4` |
| `sans/L5` | Label | L5 | 14 | 18 | 400 (Regular) | 100 | 0% | `.kol-sans-l5` |
| `sans/L6` | Label | L6 | 12 | 16 | 400 (Regular) | 100 | 0% | `.kol-sans-l6` |
| `sans/L7` | Label | L7 | 11 | 14 | 400 (Regular) | 100 | 0% | `.kol-sans-l7` |
| `sans/L8` | Label | L8 | 10 | 13 | 400 (Regular) | 100 | 0% | `.kol-sans-l8` |
| `sans/L9` | Label | L9 | 9 | 12 | 400 (Regular) | 100 | 0% | `.kol-sans-l9` |
| `sans/L10` | Label | L10 | 8 | 10 | 400 (Regular) | 100 | 0% | `.kol-sans-l10` |
| `sans/L11` | Label | L11 | 7 | 9 | 400 (Regular) | 100 | 0% | `.kol-sans-l11` |
| `sans/L12` | Label | L12 | 6 | 8 | 400 (Regular) | 100 | 0% | `.kol-sans-l12` |

- The 11 local `sans/*` styles the set does not use (`sans/display-01`, `-03`, `heading-01` to `-05`, `body-01` to `-03`, `display-03-upper`) are not part of it.
- The weight has two modes, Regular and Medium (`kol-typography-weight`, `weight/sans`); Medium is a weight utility on the same class.

### Widths — measured, per cut

Average advance width per glyph (em) over `a` to `z`, `A` to `Z` and `0` to `9`, kerning off, measured in Chrome from
the font files at the weights each cut is used at. Special Gothic's width is the `wdth` value giving the nearest
advance at the same weight.

| Cut | Weight | Right Grotesk | Special Gothic at 75 / 100 / 125 | Nearest width |
|---|---|---|---|---|
| Narrow | 400 | 0.3504 | 0.3677 / 0.5490 / 0.7243 | under 75, so 75 |
| Narrow | 500 | 0.3626 | 0.4051 / 0.5667 / 0.7465 | under 75, so 75 |
| Narrow | 600 | 0.3911 | 0.4176 / 0.5725 / 0.7540 | under 75, so 75 |
| Compact | 400 | 0.4267 | 0.3677 / 0.5490 / 0.7243 | 83.1 |
| Compact | 500 | 0.4393 | 0.4051 / 0.5667 / 0.7465 | 80.3 |
| Tight | 500 | 0.2860 | 0.4051 / 0.5667 / 0.7465 | under 75, so 75 |
| Regular | 400 | 0.5032 | 0.3677 / 0.5490 / 0.7243 | 93.7 (no token in the switch: nothing in the packages sets the regular cut) |

Pinned per cut in `special-gothic-widths`: Narrow 75, Compact 81.7 (the mean of 83.1 and 80.3), Tight 75. Narrow and
Tight are narrower than Special Gothic's narrowest at every weight in use; Tight by about 30%.

### Every Right Grotesk use in the packages

One row per `font-family` in `packages/` that resolves to Right Grotesk (43, the `@font-face` declarations left out).
Weight is the rule's own; "inherited" takes the element's (400 under the theme's preflight).

| Token | Cut | Weight | Class | Where | Under the switch |
|---|---|---|---|---|---|
| `--kol-font-family-sans-narrow` | Narrow | 500 | `SocialMocks` type | `styleguide/src/SocialMocks.jsx:45` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | (alias: `--kol-font-family-heading`) | `:root` | `framework/kol-brand-color.css:135` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `StationeryMocks` type | `styleguide/src/StationeryMocks.jsx:52` | Special Gothic, width 75 under `-widths` |
| named in code (`familyFor`) | every cut, by name | its `weight` prop, 100 to 900 | `BlockType` style | `styleguide/src/BlockType.jsx:67` | stays Right Grotesk (names the family) |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `TypeLab` FACES | `styleguide/src/TypeLab.jsx:24` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | inherited | `TypeLab` FACES | `styleguide/src/TypeLab.jsx:25` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-doc-heading` | `theme/kol-type-roles.css:48` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-doc-section-title` | `theme/kol-type-roles.css:57` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-card-title` | `theme/kol-type-roles.css:277` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.board-playback__title` | `theme/kol-components-chess.css:365` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.board-playback__value` | `theme/kol-components-chess.css:432` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.board-playback__avatar-name` | `theme/kol-components-chess.css:540` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.analysis-table__result` | `theme/kol-components-chess.css:600` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 600 | `.chess-hero-metric__value` | `theme/kol-components-chess.css:760` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.chess-hero__title` | `theme/kol-components-chess.css:820` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 600 | `.chess-hero__value` | `theme/kol-components-chess.css:835` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 600 | `.chess-hero__side-value` | `theme/kol-components-chess.css:949` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.chess-donut-chart__title` | `theme/kol-components-chess.css:1075` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 600 | `.chess-stacked-bar-chart__title` | `theme/kol-components-chess.css:1209` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-tight` | Tight | 500 | `.kol-sans-display-01` | `theme/kol-typography.css:905` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-tight` | Tight | 500 | `.kol-sans-display-02` | `theme/kol-typography.css:912` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-tight` | Tight | 500 | `.kol-sans-display-03` | `theme/kol-typography.css:919` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-tight` | Tight | 500 | `.kol-sans-display-04` | `theme/kol-typography.css:926` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-sans-heading-01` | `theme/kol-typography.css:942` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-sans-heading-02` | `theme/kol-typography.css:949` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-sans-heading-03` | `theme/kol-typography.css:956` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-sans-heading-04` | `theme/kol-typography.css:963` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-sans-heading-05` | `theme/kol-typography.css:972` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-prose-display` | `theme/kol-typography.css:1069` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-prose-display-md` | `theme/kol-typography.css:1079` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-prose-title` | `theme/kol-typography.css:1089` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 400 | `.kol-prose-lede` | `theme/kol-typography.css:1106` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | 500 | `.kol-prose-tagline` | `theme/kol-typography.css:1119` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-narrow` | Narrow | inherited | `.kol-prose h1` | `theme/kol-typography.css:1145` | Special Gothic, width 75 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 400 | `.kol-prose h2` | `theme/kol-typography.css:1146` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 400 | `.kol-prose h3` | `theme/kol-typography.css:1147` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 400 | `.kol-prose h4` | `theme/kol-typography.css:1148` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-prose h5` | `theme/kol-typography.css:1149` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-prose h6` | `theme/kol-typography.css:1150` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-segment-title` | `theme/kol-typography.css:1423` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-combo-label` | `theme/kol-components-styleguide.css:73` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-compact` | Compact | 500 | `.kol-combo-stripe-method` | `theme/kol-components-styleguide.css:195` | Special Gothic, width 81.7 under `-widths` |
| `--kol-font-family-sans-tight` | Tight | 500 | `.shell-wordmark-label` | `theme/kol-components-workshop.css:218` | Special Gothic, width 75 under `-widths` |

Also Right Grotesk by name, with no use in the packages: the Tailwind exposures `--font-display`, `--font-text`,
`--font-serif` (regular cut) and `--font-narrow` (`kol-typography.css`, `@theme`). The switch leaves them alone, as the
Figma column has no row for them.

### Weights outside 400 to 700

Special Gothic stops at 400 and 700; a weight outside falls to the nearer end, as the Figma column's weight rows do
(`thin`, `extralight` and `light` to Regular; `extrabold` and `black` to Bold).

| Use | Weights asked | Under the switch |
|---|---|---|
| Every token use in the table above | 400, 500, 600 and inherited | none falls: all inside 400 to 700 |
| `BlockType` (`styleguide/src/BlockType.jsx:67`), weight from `typographyCuts.js` `WEIGHTS` | 100, 300, 900 among them | rebuilt in kol-styleguide 0.30.0 on Special Gothic's own axes; since the TG Rot default on TG Rot's: `WEIGHTS` its seven named weights, 100 to 900, a `width` prop 64 to 172 |

### The test, looked at (3.3, code)

Each page captured with the switch off, `special-gothic` and `special-gothic-widths`, in light and dark, at 1440 by 900
(`_local/tmp/002-special-gothic/captures/`). Counted against the off capture: text nodes that wrap to more lines or newly
overflow their box, and the height of the page's scrolling content. The apps take the test file as a style tag on the
page; nothing in them was changed.

| Page | Right Grotesk nodes (off) | `special-gothic`: wraps, overflows, height | `-widths`: wraps, overflows, height |
|---|---|---|---|
| Showcase home | 2 (Tight 500) | 1 (the hero, one line to two), 0, 0 | 0, 0, 0 |
| Type specimen (`/sets/preview/specimen`) | 0 | 0, 0, 0 | 0, 0, 0 |
| Button (`/components/button`) | 11 (Compact 500, Tight 500) | 0, 0, 0 | 0, 0, 0 |
| studio-hub (`/studio`, its canvas front) | 0 | 0, 0, 0 | 0, 0, 0 |
| Brand guide front (`apps/brand`, `/`) | 4 (Narrow 500, Compact 400 and 500) | 0, 0, 0 | 0, 0, 0 |

Light and dark give the same counts.

| Cut | What holds | What breaks |
|---|---|---|
| Narrow | weights 400 to 600 all inside the font; no wrap on the brand front | width out of range: narrower than Special Gothic's 75 at every weight, so `-widths` sits on 75 |
| Compact | weights 400 and 500; 81.7 lands within 4% of the measured advance; no wrap on Button or brand | nothing measured |
| Tight | weight 500 inside the font; at 75 the home hero keeps one line | width out of range by about 30%; at the default width the home hero wraps to two lines and the top bar wordmark is about twice as wide (120 to 245 px; 167 at 75) |
| Weights | every token use asks 400 to 600 | none falls on these pages; only `BlockType` asks 100, 300 and 900, and it is not switched |

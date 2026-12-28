---
title: Layout systems registry
type: reference
status: active
created: 2026-08-01
updated: 2026-10-02
description: Which system owns which width, and where
aliases:
  - layout-systems
  - width-systems
  - container-registry
sources:
  - packages/theme/kol-theme.css
  - packages/theme/kol-typography.css
  - packages/theme/kol-type-roles.css
  - packages/theme/kol-components-workshop.css
  - packages/framework/kol-framework.css
tags:
  - domain/layout
  - domain/app-shell
related:
  - "[[04-layout-breakpoints|layout & breakpoints]]"
  - "[[03-typography|typography]]"
  - "[[../04-compositions/02-shells|shells]]"
  - "[[../08-breakpoints/04-kol-ds-rules|KOL-DS rules]]"
  - "[[../08-breakpoints/INDEX|breakpoints lookup]]"
---

# Layout systems registry

**Why this doc exists (2026-07-30):** the MDX docs pages shipped wearing the blog
prose container: nobody could look up which system owned the page body, so the
wrong one got reused. This is the registry that lookup should have hit. One row
per active system: what it's for, where the rules live, what it must never be
used for.

## The systems

| System | Purpose | Values | Rules live at | Never use for |
|---|---|---|---|---|
| **One-frame family** (`--kol-content-*`) | THE width family: one shell frame; inside it width is the **page's** decision, canvas left against the nav (the doc-page default), shell centred, or none | shell 1800, **canvas 87.5rem** (the page body inside the shell's main column: item fields), **panel 960** (tables / code / framed panels), column 768, measure 65ch | `kol-theme.css` content block | hardcoded `max-w-[Npx]` at call sites, if no cap fits, file it |
| **Framework container** (`--kol-container-max`) | The **responsive resolution of the shell**, NOT a second family (unified 2026-07-30): `.kol-page`/`.kol-page-hero`/`.kol-overlay-sheet` clamp through it | 100% → 1400 (lg) → 1600 (xl) → `var(--kol-content-shell)` (≥1920) | `kol-framework.css` `:root` blocks | referencing it in new consumer code: reach for `--kol-content-*` |
| **Full-bleed** (`.kol-full-bleed`) | THE one full-bleed: cancels the DS inset with a negative margin, container-relative, sidenav-safe | `margin-inline: calc(-1 * var(--kol-pad-section-x))` | `kol-framework.css` (with the 50vw-trap warning) | the viewport pull (`50vw`): clips inside sidenav grids (the /review slice bug) |
| **Shell content grid** (workshop shell) | rail / main / toc gutters in the packaged shell | gap 32, 48 ≥1600, theme-owned, **no `gap-*` utility on the element** | `kol-components-workshop.css` (`.shell-content-grid`), ShellLayout.jsx | per-consumer gutter overrides |
| **`.kol-prose`** | **The blog/editorial system**: CMS portable text (kol-content), workshop vault viewer (`DocumentationReader`) | 720px cap, 16/24 w300 editorial voice | `kol-typography.css:962` | **docs pages: ever** (user law 2026-07-30); anything containing previews/tables |
| **`kol-doc-*` roles** | **The docs voice**: DocKit chrome + MDX bodies; per-element roles, text self-caps | body/lede cap at measure (65ch of own size), code/table/figure/caption roles | `kol-type-roles.css` | editorial/blog copy (that's kol-prose's job) |
| **MDX page system** (showcase) | Component + docs pages ARE documents; markdown typed per-tag via the doc roles; every code surface = kol-component `CodeBlock` (one code idiom, 2026-07-30); h2 carries the section air (`mt-6 first:mt-0`) | text at measure, fences/tables/Api/Install cap at **panel**, previews (stages) run the full column | `MdxDoc.jsx` + `mdx-components.jsx` + `component-page-parts.jsx` | wrapping the body in any container class; bespoke `pre`/copy twins |
| **Card wall** (masonry columns) | THE demo/card wall, column count derives from the wall's **own width**, never the viewport: the shell rails eat width that viewport breakpoints can't see, so a forced count compresses every card (user call 2026-08-09) | `columns: 4 20rem`: min card 20rem, cap 4; the count falls 4→3→2→1 as the wall narrows | `Home.jsx` (bento wall), `Components.jsx` (waterfall index) | `sm:columns-2 … xl:columns-4` viewport steps, that is how the compression started **The page can say the count instead**, `ContentCollection cols={N}` (1 below md, N from md) or a map per step (`cols={{ md: 3, xl: 4 }}`) for grids ruled as a column count, kol-website's filtered grids first (ContentCollectionCols, 2026-08-27); a page's call, not the default. |
| **Inline-code chip** (`.kol-doc-code-inline`, `.kol-table-token`) | ONE chip, two entry points: prose inline code and a code token inside a Table. Fill, radius and color are one answer (`--kol-fg-08`, `--kol-radius-4`, `--kol-fg-80`); only **size** differs, relative in prose (`0.875em`) and fixed in chrome. They had drifted on every one of those values. `.kol-doc-table-token` is **not** a chip: it is a `td` slot that types a whole cell, sharing only the word | fill `--kol-fg-08`, radius `--kol-radius-4` | `kol-type-roles.css` (inline code), `kol-components-organisms.css` (`.kol-table-token`) | a hand-rolled Tailwind lookalike: that is how the second spelling started |
| **Seam/border law** (chrome borders) | Framed chrome + seams use the OPAQUE tier, weight 08: alpha `fg-*` borders brighten over tinted fills (the table-seam disease, fought all day 2026-07-30) | `var(--kol-oq-08)`: doc-figure, table wrapper/seams, PreviewCard tab bar | `kol-type-roles.css` (`.kol-doc-figure`), `kol-components-organisms.css` (table), PreviewCard.jsx | `border-fg-*` classes on framed chrome |
| **Padding ladder** (`--kol-pad-*`) | page/section/band padding rhythm for **page content** (and since theme 0.135.0 the shell page's too: `--kol-shell-page-pad` is an alias of `--kol-pad-section-x` (two-page-scaffolds-one-job, 2026-09-03) the shell had a second ladder that agreed with this one only at 48) | 3-breakpoint responsive ladder (20, 32, 48) | `kol-framework.css` `:root` blocks, the shell alias in `kol-components-shell.css` | shell chrome: that is the chrome inset below; a second gutter ladder anywhere |
| **Chrome inset** (`--kol-pad-chrome-x`) | the inset for shell **chrome**: header rows + the shell content frame. Added 2026-07-31 on the user's ruling ("it's what lives in kolkrabbi"). One step since 2026-10-02 (user ruling, the phone pass): on a phone it is the page ladder's 20, so header, frame and page stand on one edge | `var(--kol-spacing-5)` (20) below 768, `var(--kol-spacing-6)` (24) from 768 | `kol-framework.css` `:root` | page containers: those take `--kol-pad-section-x` |
| **Rail stack** (`.shell-rail-stack`, `-inner`) | the SECTION container in every rail: categories at 24, groups inside a category at 16. Added 2026-08-01 after the user found one layout shipping as **four** idioms: `flex flex-col gap-6` (left), `space-y-6` (right), `space-y-4` (sidebars), `space-y-0` (rows). `space-y-*` is a margin on every child but the first, so it fights the eyebrow box, which owns its own margin: flex `gap` does not | `--kol-spacing-6` outer, `--kol-spacing-4` inner | `kol-components-workshop.css` | a `space-y-*` or `gap-*` utility on a rail container: that is how the four started |
| **Overlay padding** (`--kol-pad-overlay`) | the inset of every rail and overlay holding settings-shaped content (`Rail`, `SettingsPanel`'s overlay, `ShortcutsOverlay`) so one content has one edge wherever it is shown. Added 2026-10-18 on the user's ruling (the rail stood at 16, 20, 24, the overlays at a flat 24) | the chrome inset's values: `var(--kol-spacing-5)` (20) below 768, `var(--kol-spacing-6)` (24) from 768 | `kol-design-tokens.css` `:root` | `CommandOverlay`, its rows align to the field (8 + 16), the Quick Look header, a toolbar (8) |
| **Rail row indent** (`--kol-pad-rail-row-x`) | the row's TEXT edge, so anything that must line up with a row (the tag shelf) reads the indent instead of retyping it. It was the last value of `.shell-nav-item`'s padding shorthand and unreadable from anywhere else | `1.25rem` | `kol-theme.css` `:root` | page content |
| **Rail row rhythm** (`--kol-pad-rail-row-y`) | the y-padding EVERY sidebar row shares: the eyebrow (`.shell-sidebar-toggle` / `.shell-sidebar-label`) and the nav group header (`.shell-nav-group-header`). Added 2026-08-01; see the eyebrow-box law in [[../04-compositions/02-shells\|shells]] | `0.375rem`: deliberately **off** the `--kol-spacing-*` scale (a tighter chrome rhythm than `--kol-spacing-1`) | `kol-theme.css` `:root` | page content: this is rail chrome only |
| **Rail widths** (`--kol-shell-nav-w`, `--kol-shell-toc-w`) | the workshop shell's two rail **grid tracks**: its own pair since 2026-09-28 (the left read `--kol-sidenav-w`, the draggable app sidenav's 264/320 ladder, so the docs shell rendered 320, main, 256). Both fixed and equal; the right rail holds its column even with nothing in it (user ruling 2026-08-01). Each rail ends in an opaque 08 **seam** with the chrome inset inside it | `256px` both | `kol-framework.css` `:root` | `--kol-sidenav-w` (the app sidenav's, draggable, a different shell; `--kol-toc-w`) the BRAND layout's rail |
| **Shell scroll region** (`.shell-scroll`, `.shell-rail`, `#shell-scroll`) | the ONE region under the workshop header, scrolling edge to edge (2026-09-28: each rail and `#main` scrolled themselves inside the chrome inset, so the scrollbar sat inside the frame). Rails are sticky inside it, one region tall. Between a rail and the page there is ONE space: the seam, then main's `--kol-pad-section-x`, never the page's own padding as well | a size container; rails `100cqh` | `kol-components-workshop.css`, `ShellLayout.jsx` | a page padding itself on x inside the shell; a scroll observer rooted on `#main` (use `SHELL_SCROLL_ROOT`) |

## Rule

**Width is content, not page identity.** The page frame is one decision made
once (the shell); inside it, a block's cap comes from what the block *is*:
running text takes the measure, reading blocks take the column, chrome and
furniture take the frame. If you are typing `max-w-[Npx]` at a call site, the
registry above has failed you: file it, don't improvise it.

### The component declares its own width (2026-08-01)

A table used to be capped by whatever `<div>` a page happened to wrap it in, and
`validate:width` policed that by grepping the page for the token *name*. So a
legitimately wide data table had to buy clearance with a magic `width-ok:`
comment: a string a human must remember and a gate cannot reason about.

**`Table` declares its width instead**, and applies the cap on its own wrapper:

| `width` | Cap | For |
|---|---|---|
| `panel` *(default)* | `--kol-content-panel` | prose tables: props, tokens, specimens |
| `column` | none; the content column | data tables whose columns need the room (the reference graph's seven) |

Both are correct by construction, so the gate stopped checking for a token name
and asserts the real law: **a Table may not be hand-wrapped in a panel cap**,
because the prop is the seam. On its first run that rule caught three pages
already doing it. `width-ok:` was deleted rather than kept: an exemption that
survives becomes precedent.

`CodeBlock` keeps the original page-level rule; it has no width prop.

## Scrollbars

Under the Kolbox style a scrolling region draws no scrollbar. It still scrolls by wheel, keys and touch.

| What | Rule | Where |
|---|---|---|
| Every scrolling region (canvas, rails, reader text, windows, the page) | no bar: `scrollbar-width: none` | `kol-utilities.css`, one rule for the Kolbox style |
| A code block's sideways scroll, a multi-line field, anything marked `data-scrollbar="thin"` | the thin bar, in the line colour on a clear track | the same rule's kept list |
| Any bar the browser draws | follows the mode, never light on dark | `color-scheme` on the root and on `[data-theme]` |

A new scrolling region needs no class. A region that must show its bar takes `data-scrollbar="thin"`; it does not write its own scrollbar styles. The classic style is not changed.

## Page-chosen width

**Re-scoped 2026-08-26 (user).** The 1400 cap and the left anchoring were calls
made about *doc pages*, narrow content keeping a constant gap to the nav rail
is the consistency that matters there, and they were written into
`ShellLayout` as one rule for every page. The home page showed the cost: its
centred hero centred on the cap, not on the track, so collapsing the TOC moved
nothing and collapsing the nav moved everything. In the user's words: *"there
isnt one size fits all … what I want is consistency, sometimes that is done by
left align, to get consistent spacing from sidebar, sometimes its a different
method."*

`ShellLayout` now takes the width from the page (`ShellContentWidthContext`,
workshop ≥0.24.0):

| Setting | Renders | Use it when |
|---|---|---|
| `canvas` (default) | capped at `--kol-content-canvas`, **left** against the nav | doc pages: a constant gap to the rail, however narrow the content |
| `shell` | capped at `--kol-content-shell`, centred | the frame step, when a page should centre as a whole |
| `none` | spans the main track | a landing page with a centred hero; a wall that should use the room it is given |

What stays true regardless of setting: a **canvas, panel, column, measure**
cap is never centred with `mx-auto` (W4 in `pnpm validate:width`). Those are
content *inside* whatever frame the page chose, and centring them there is
centring twice. `mx-auto max-w-shell` remains the one sanctioned centring
pattern. The 2026-08-01 finding that started this, the main column centring a
canvas cap and drifting off the rail, is still a defect *for doc pages*; it is
no longer a sentence about every page.

## Resolved contradictions

The kol-website audit's three findings (`lobby/WidthSystemContradictions.md`,
now carrying the full RESOLUTION table for the consumer):

| # | Was | Now |
|---|---|---|
| 1 | Two token families; law said 1800, `.kol-page` rendered 1600 | one family: `--kol-container-max` = the shell's responsive ladder, last step `var(--kol-content-shell)` ≥1920 |
| 2 | No cap between 768 and 1800; consumers improvised `max-w-[920/960/1200px]` | `--kol-content-panel: 960px` |
| 3 | Three full-bleed mechanisms; the 50vw pull clipped inside the sidenav | `.kol-full-bleed` (negative-margin, container-relative) shipped; trap documented at the rule |

## History

- **2026-07-28**: the one-frame law declared (`--kol-content-*`, "chess law": one outer frame + nested content caps); `kol-doc-*` role set shipped.
- **2026-07-30**: shell gutter moved theme-side (workshop 0.3.1 / theme 0.12.2) after a `gap-8` utility made the 48px wide step dead code (ARCHITECTURE §5 disease, geometry edition).
- **2026-07-30**: MDX bodies stripped of `.kol-prose` (user-surfaced bug: the blog cap caged previews and tables); markdown typed per-tag through the doc roles instead.
- **2026-07-30 (later)**: the width family unified (theme 0.13.0 / framework 0.7.0): container-max became the shell's ladder, `--kol-content-panel: 960px` filled the missing stop, `.kol-full-bleed` promoted from kol-website's local utility; MDX furniture capped at panel.
- **2026-10-02**: the phone pass: the chrome inset steps to 20 below 768 (framework 0.49.0); a `.kol-page` inside the workshop shell yields its x pad, cap and auto margin (theme 0.164.1); a floating panel caps at the window's width and doc body text wraps an unbroken run (theme 0.165.0).
- **2026-11-08**: `.kol-page` takes `width: 100%` + `box-sizing: border-box` (framework 0.74.1): inside a flex parent (PageShell) its auto margins had shrunk it to its content; it now fills to `--kol-container-max` and still centres above the cap.

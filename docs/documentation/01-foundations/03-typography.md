---
title: Type classes
type: reference
status: active
created: 2026-07-31
updated: 2026-12-31
description: The two families, and when to use which
aliases:
  - type-classes
sources:
  - packages/theme/kol-type-mono-classes.css
  - packages/theme/kol-type-sans-classes.css
  - packages/theme/kol-typography.css
  - packages/theme/kol-typography-modes.css
tags:
  - domain/typography
  - domain/tokens
related:
  - "[[19-styles|The two Styles]]"
  - "[[04-layout-breakpoints|layout & breakpoints]]"
  - "[[../03-components/02-placement|component placement]]"
  - "[[../04-compositions/26-kolbox-system|Kolbox style]]"
---

# Type classes: the two families and when to use which

Both Styles side by side, every value computed: [[19-styles|The two Styles]].

Every piece of text in a KOL component uses a `kol-*` type class, never freestyle Tailwind sizing (`text-sm`, `text-[13px]`). The inventory splits on one fault line: **does the class carry a line-height?**

## Fault line

| Family | Line-height | Use for |
|---|---|---|
| **Helper scale** `kol-helper-*` | `1` (none) | **Single-line chrome only**: menu rows, labels, chips, badges, value readouts, chevrons/affordance glyphs, label/value pairs. Text that wraps in a `line-height: 1` class sets solid, never give a helper class to anything that *can* wrap. |
| **Line-height-bearing sets** `kol-mono-*`, `kol-sans-body-*`, `kol-sans-heading-*`, `kol-sans-display-*` | 12–26px / 100–160% | Anything that can run to more than one line: paragraphs, descriptions, notes, multi-word labels in narrow containers, and all headings/display type. |

The quick test: *can this string ever wrap?* Yes → line-height set. No (structurally single-line) → helper.

The gate: `pnpm validate:helper-text` (in `pnpm validate`, 2026-10-23) fails on an element whose literal `className` carries `kol-helper-*` and whose own literal text has five or more words, holds a `. ` or ends with a period (H1), or a helper beside `whitespace-normal`, `line-clamp-*` or `text-wrap` (H2). A `SettingsRow` label never wraps by construction (`whitespace-nowrap truncate`).

## Style-aware sets

The Style is Default or Kolbox (`data-theme-variant="kolbox"`). A set that follows it draws in the Style's face; a set that does not draws the same face in both. Measured 2026-12-12, the computed font of one class per set in each Style. Since kol-theme 0.277.0 `kol-helper-*` and `kol-mono-*` read the face from the Style (`--kol-type-label-font`, `--kol-type-text-font`), keeping their sizes.

| Set | Follows the Style | Default | Kolbox |
|---|---|---|---|
| `kol-helper-*` | **yes** | JetBrains Mono | Inter, the UI tracking |
| `kol-mono-*`, `kol-mono-heading-*`, `kol-mono-display-*` | **yes** | JetBrains Mono | Inter |
| `kol-sans-display-*` | no | the font mode's face (TG Rot Condensed) | the same |
| `kol-sans-heading-*` | **yes** | the font mode's face (TG Rot) | Inter |
| `kol-sans-body-*` | no | the font mode's face | the font mode's face |
| `kol-sans-*` (the library's set: d, h, s, t, u, l) | no | the font mode's face (TG Rot) | the font mode's face (TG Rot) |
| `kol-doc-*`, `kol-eyebrow` | **yes** for their mono roles; the sans ones (doc heading) follow the font mode | JetBrains Mono | Inter |
| `kol-app-*` | timecode and ruler **yes**, the rest Inter in both | Inter, mono for timecode and ruler | Inter |
| `kol-reader-*` | no | Inter | Inter |
| `kol-ui-title`, `-section`, `-label`, `-row`, `-help`, `-body`, `-document`, `-value`, `-meta` | **yes** | JetBrains Mono | Inter |
| `kol-ui-rail-title`, `kol-ui-brand` | no | Inter | Inter |
| `kol-hw-*` | **yes** | JetBrains Mono | Inter |

The sans sets follow the font mode (`data-font`, see the library's sans set below), not the Style.

**Every mono in KOL follows the Style**: mono on Default, Inter on Kolbox, through `--kol-type-text-font`. Two exceptions keep mono on purpose: the reader's mono setting (`data-family="mono"`) and AsciiCursor, whose layout is fixed-width.

## Inventory

### Role sets: `kol-doc-*` + `kol-eyebrow` (2026-07-28, `kol-type-roles.css`)

Opt-in role families over the scales below, see [[07-doc-card-sets|the doc+card sets plan]].
**Doc set** (11): `kol-doc-{eyebrow,heading,section-title,subsection-title,lede,body,code,code-inline,table,figure,caption}`: doc-chrome ramp; the content-furniture roles (code/table/figure/caption/footer) are twin-selectored with `.kol-prose` bare tags (one rule, two entry points; prose code rules moved there, prose gains table/figure styling). Since 2026-11-14 the twins split on size and line height only: the `.kol-prose` half reads the [[15-type-ramp|type ramp]] per [[17-type-sets|type sets]] (code block 14/20, inline code 12, table 14/20, table head 10/10, caption 12/16, footer 10/13), the `.kol-doc-*` half keeps its own values.
**Card set**: `kol-eyebrow`, the mono overline. The other card roles, `kol-card-{title,meta,excerpt,value,tag}`, and `kol-doc-footer` left 2026-12-28: nothing used them ([[../../operations/01-release/04-retirements|retirements]]).
Head roles are deliberately NOT twinned with prose: the editorial `.kol-prose-*` head family stays its own scale.
**Prose on the ramp** (2026-11-14): every `.kol-prose` and `.kol-prose-*` size and line height is a `--kol-ramp-*` token, the step per role from [[17-type-sets|type sets]] on the [[15-type-ramp|type ramp]]. Body and list 16/24, lede 24/34, label 12/16, tagline 14/18, quote 24/32, cite 12/16; h2 32/36, h3 24/32, h4 20/30, h5 and h6 16/24. Responsive at 768: display 56/56 then 80/76, display-md 48/50 then 64/64, title 48/50 then 56/56. `h1` keeps heading-01's breakpoints: 48/50, 56/56 from 768, 64/64 from 1280. The `--kol-text-*` tokens are unchanged; the prose rules no longer read them.
**Sheet** (`.kol-sheet` (2026-10-24, `kol-typography.css`): the DOCUMENT voice beside the editorial prose) kol-atlas's Research-Spec carried class for class: 16/24 body on a 724 edge, h1 36/40, h2 24/32 and h3 18/24 with hairlines (every size and line height a ramp token since 2026-11-14, per [[17-type-sets|type sets]]; the half-pixel sizes moved to their steps) and the `why` aside, `when` / `dw` meta lines with a `k` key, `note`, `tb` item text, footnotes, `term`s, the `media` figure grid, `tablewrap` plain and `kv`, `totalbar`, the `ol` outline and `proj`, the numbered margin. Its four tokens map onto KOL's (ink, fg-64, fg-12, fg-04, accent-primary, ui-error), the sub-class names stay the spec's so an atlas document renders unchanged. Shown on itself at `apps/site-hub` › Research › Sheet.
**Markdown modes** (kol-theme 0.262.0, `kol-markdown.css`; plan-2026-12-06-folio-home W3.1): the markdown text-style sets as one element sheet and its modes. `data-markdown="article|research|docs"` on a container sets `--kol-md-<role>-{font,weight,size,lh,ls,tt}`; h1 to h6, p, li, blockquote, cite, code, pre, td, th, figcaption and the footnote read them, and every role is `.kol-md-<role>` inside the container. Values are Figma's `markdown-sets/<set>/<style>` (116 styles): ramp steps as `var(--kol-ramp-<step>)` (docs [[15-type-ramp|type ramp]], § Ramp tokens, § Reading styles), the stored value where a style is bound to nothing, families from the `--kol-font-family-*` tokens. `.kol-prose`, `.kol-sheet`'s type, `.kol-reader-*` and `.kol-doc-*` keep their own rules until their retirement ([[../../operations/01-release/04-retirements|retirements]]); where one root carries both, the mode is later in the cascade and wins on type. The folio mode's sizes and line heights are multiplied by `--kol-md-scale` (1 unless set; folio's text-size setting sets it as size / 16); `data-family="mono"` on the container sets the running text (body, li, quote, td) in mono; a link inside a mode takes the mode's `--kol-md-link-deco` (W3.2).


### Helper scale: the Style's label face (mono on Default), weight 500, `line-height: 1`, letter-spaced

| Class | Size | Letter-spacing |
|---|---|---|
| `kol-helper-8` | 8px | 0.10em |
| `kol-helper-10` | 10px | 0.10em |
| `kol-helper-12` | 12px | 0.06em |
| `kol-helper-14` | 14px | 0.06em |
| `kol-helper-16` | 16px | 0.06em |
| `kol-helper-20` | 20px | 0.06em |

Since 2026-11-15 each helper reads its [[15-type-ramp|type ramp]] Utility step (8 U10, 10 U8, 12 U6, 14 U5, 16 U4, 20 U2), each mono class its step (8 T10, 10 L8, 12 L6, 14 L5, 16 L4, 20 L2), and the table cells `.kol-table-cell-title` and `-text` read L6 12/16. Since 2026-12-15 (plan-2026-12-15-metric-on-kolbox 2.3) the two cells take Kolbox's ui text: L6 stays the fallback, the head reads `--kol-ui-label-text`, the label weight and `--kol-ui-meta-ink`, the cell the list row weight.

Beyond the missing leading, helpers differ from mono in **weight (500 vs 400)** and **letter-spacing**: they're labels, not copy.

**A CHIP TAKES THE LEADING AND REFUSES THE TRACKING (user finding 2026-08-01).** `Tag` and `Pill` were moved onto this ramp for its `line-height: 1`, a `sm` chip was inheriting the body's ~1.5 and standing twice its own height beside the rail rows, and they inherited `0.10em` with it. That tracking exists for **uppercase labels** at the smallest two stops; a tag renders an authored string (`#domain/design-system`) and at that tracking it reads as a spaced-out caption. `.kol-tag` and `.pill-{sm,md,lg}` now declare `letter-spacing: normal`.

**The general rule this makes explicit:** adopting a ramp for ONE of its properties adopts all of them. If only the leading is wanted, the component's own rule says so, at the component, not by forking the ramp.

### The mono family is VARIABLE (2026-08-01)

JetBrains Mono ships as **two** `@font-face` rules (roman and italic, each `font-weight: 100 800`) not seven static cuts. Any weight is a number, not a new file.

| | Before | After |
|---|---|---|
| Files | 7 static woff2 | 2 variable woff2 |
| Payload | 1024 kb | **151 kb** |
| Weights | 300, 400, 500, 600 | every value 100–800 |

**Why it changed.** The rail needed a Page weight lighter than its Chapter, and the lightest cut in the folder was 300. Measured on the H stem at the 14 stop: 400→500 is 1.26→1.39 device px, 300→500 is 1.11→1.39, a **0.28** difference, applied and correct in the cascade and completely invisible. Reaching a weight that reads meant shipping another static, and the next question would have meant another one. The axis removes the question.

**The pair that reads** (user ruling, after five attempts): `100` = 0.70 against `700` = 1.75, **150%**, both ends of the usable axis. Everything narrower failed: 400/500, 300/500 and 200/500 all applied correctly and none of them looked like hierarchy.

### Mono scale: the Style's text face (mono on Default), weight 400, with leading

| Class | Size / LH |
|---|---|
| `kol-mono-8` | 8 / 12px |
| `kol-mono-10` | 10 / 13px |
| `kol-mono-12` | 12 / 16px |
| `kol-mono-14` | 14 / 18px |
| `kol-mono-16` | 16 / 21px |
| `kol-mono-20` | 20 / 26px |
| `kol-mono-heading-03`, `kol-mono-display-03`, `kol-mono-display-02` | 32 / 110%, display-03, display-02 tokens / 100% (**weight 500**, the app tier's masthead voice (was `PageHeader voice="mono"`, 2026-08-27) retired 2026-10-18, PageHeader is one sans header) |

### Sans sets: tokens, with leading

| Class | Size (desktop base) | LH | Family / weight |
|---|---|---|---|
| `kol-sans-display-01/02/03/04` | 48 / 44 / 36 / 32px | 100% | sans-condensed 700 |
| `kol-sans-heading-01/02` | 48 / 40px | 110/110% | sans-semicondensed 500 |
| `kol-sans-heading-03/04/05` | 32 / 24 / 20px | 120/120/125% | sans-set 500 |
| `kol-sans-body-01/02/03` | 16 / 14 / 12px | 160/160/150% | sans 400 |

(`heading-06` token exists; class deferred until a consumer needs it. Sizes step up at the responsive breakpoints, see `kol-typography.css`. `display-01` reads `--kol-text-display-01` (56, from 768 80, from 1280 96); kol-theme 0.250.0 had stepped it down the ramp for Special Gothic, and the TG Rot default put it back.)

**The families (plan-2026-12-03-font-modes-tg-rot-default W1, unpublished):** `sans`, `float` and `sans-neutral` are Inter; `sans-narrow`, `sans-compact` and `sans-tight` are TG Rot (`/fonts/tg-typefaces/TGRotVF.ttf`, width 64 to 172, weight 100 to 900), each the one variable file pinned to the width measured to set as wide as the Right Grotesk cut it replaces (87.4%, 112.6%, 64%); the Tight face starts at weight 672, so a class's 500 draws with Right Grotesk Tight Medium's stem, and the Narrow face lifts a 600 to 700 ([[15-type-ramp|type ramp § TG Rot]]); `sans-set` (`sans-gothic` until 2026-12-05, now its alias) is the whole TG Rot at its default width (Special Gothic until 2026-12-04; it follows the font mode); `mono` is JetBrains Mono. From kol-theme 0.250.0 to this change the three slot tokens named Special Gothic. Right Grotesk, the display face until then, is on the retirement ledger with an opt-in alias file, `kol-typography-right-grotesk.css`, until 2027-01-02 ([[../../operations/01-release/04-retirements|retirements]]).

**Density (plan 4.2, unpublished):** `data-density="comfortable"` on the root sets `--kol-ui-text` to 12, and the parts that write their size as a number take the 12 step; unset it is 11, as dense tools want, and touch is 16 either way. The showcase and chess set it. In kolbox the control text follows it too: unset, a control at `sm`, `md` or `lg` writes at `--kol-ui-text` (11); with `comfortable` it takes the ramp, 13, 14 and 16 (FxrTextAndHoverAfterRelease, 2026-12-19).

**The font modes (plan-2026-12-03-font-modes-tg-rot-default W2, `kol-typography-modes.css`, unpublished):** `data-font` on the root, beside `data-theme` and `data-accent`, swaps the family tokens to another column of the Figma library's `kol-typography` collection, row for row: `special-gothic` (the slot on Special Gothic pinned at 75, 81.7 and 75, Tight drawn at weight 400), `inter` and `malromur` (`jetbrains-mono` retired 2026-12-15) (every `sans*` token that one font). No attribute is TG Rot. `sans-set`, the library's sans set, takes the mode's whole font (Special Gothic, Inter, JetBrains Mono, TG Malromur). `mono` and `float` do not change. Since W5.2 of plan-2026-12-04-type-in-figma-one-ramp-one-specimen a mode also sets the sizes its wider font needs, from the ramp: `--kol-text-display-01` in `special-gothic`, `inter` and `malromur` (`jetbrains-mono` retired 2026-12-15), and the top bar wordmark below 768 in `inter` (U3), `jetbrains-mono` (U2) and `malromur` (U1). **Tracking:** every type class whose family a mode switches and that sets a letter spacing reads its size's `--kol-tracking-<size>` on top of its own value, `calc(<own em> + var(--kol-tracking-<size>, 0px))`: `.kol-prose` and its `p`, `h6`, `blockquote p` and `blockquote cite`, `.kol-prose-display`, `-display-md`, `-title`, `-lede`, `-tagline`, `.kol-doc-lede` and `.kol-doc-body`. The token is 0 outside `inter`, so the default sets as before. Not reading it: mono and float classes (no mode switches them), `.kol-sheet` (a verbatim port), `.kol-ui-*` (they read `--kol-ui-text-ls`), and the slot classes `kol-sans-display-*` and `kol-sans-heading-*`, which set no letter spacing. The columns, the faces and what each mode was measured to do are in [[15-type-ramp|type ramp § Font modes]].

### The library's sans set: the mode's font on the ramp (2026-12-03, `kol-type-sans-classes.css`; `kol-type-sans-gothic-classes.css` until 2026-12-05, that path now imports it)

One class per text style of the Figma library's `sans` set: `sans/D1` is `.kol-sans-d1`, through `d6`, `h1` to `h6`,
`t1` to `t12`, `u1` to `u12` and `l1` to `l12` (48). Each reads `--kol-font-family-sans-set` (TG Rot by default, each
font mode's own font under `data-font`; Special Gothic in every mode until 2026-12-04) and its step's
`--kol-ramp-size-*` and `--kol-ramp-line-height-*`, at weight 400 and width 100%; no tracking, no case. The library's
Medium weight mode is a weight utility on the same class. The styles, one row each:
[[15-type-ramp|type ramp § The Special Gothic test]].

### App roles: Inter + mono, fixed sizes (float-everything W0.6, 2026-11-04, `kol-type-app-classes.css`)

The app's voices, carried from the float exploration (style-float--kol-ds-ui, W2.0 row 2). They were the float style's `kol-float-*` roles on `--kol-font-family-float` until the float fold (2026-12-04); the old classes and the old family token are aliases until 2027-01-03 (`kol-type-float-classes.css` imports this file). The family is `--kol-font-family-sans`, Inter by default, so a font mode reaches these roles too. Sizes are fixed: an app role is a control-sized voice, not a fluid one. Figma still names them `roles/float/<role>`.

| Class | Size / weight / LH, tracking | Use |
|---|---|---|
| `kol-app-sheet` | 38 / 500 / 44, −1.2 | a sheet's display line |
| `kol-app-body` | 14 / 400 / 22 | description |
| `kol-app-panel` | 13 / 500 / 18 | panel titles, control labels |
| `kol-app-hint` | 12 / 400 / 18 | hints, tooltips |
| `kol-app-label` | 11 / 400 / 16 | supporting labels |
| `kol-app-timecode` | 12 / 400 / 18, mono | timecode, technical readouts |
| `kol-app-ruler` | 10 / 400 / 14, mono | metadata, rulers |

Five of the twelve, `kol-app-{display,editorial,section,window,body-lg}`, left 2026-12-28: nothing used them.

### UI roles: a type set a theme can carry (plan-2026-11-18-kolbox-system W31.2, 2026-11-18; variables 2026-12-05, `kol-type-ui-classes.css`)

| Class | Base: size / weight / LH | Size, LH | Weight | Family | kolbox | Use |
|---|---|---|---|---|---|---|
| `kol-ui-title` | 16 / 500 / 22 | 16, 22 | `--kol-ui-title-weight` 500 | sans | dark: weight 550 | a window's or a rail's title line |
| `kol-ui-rail-title` | 14 / 500 / 20 | T5 | the title weight | sans | dark: weight 550 | the selection's name in a rail's header |
| `kol-ui-body` | 14 / 400 / 20 | T5 | 400 | sans | | body text |
| `kol-ui-document` | 13 / 500 / 22 | 13, 22 | the title weight | sans | dark: weight 550 | the file's name (rail and top rail) |
| `kol-ui-brand` | 15 / 600 / 21 | 15, 21 | 600 | sans | | the KOL mark's word |
| `kol-ui-section` | 11 / 500 / 16 | `--kol-ui-text`, `-lh`, `-ls` | the title weight | sans | dark: weight 550 | a section heading |
| `kol-ui-label` | 11 / 500 / 16 | `--kol-ui-text`, `-lh`, `-ls` | `--kol-ui-label-weight`, 500 unset | sans | dark: weight 450 | control labels |
| `kol-ui-row` | 11 / 400 / 16 | `--kol-ui-text`, `-lh`, `-ls` | `--kol-ui-row-weight` 400 | sans | | list and menu rows |
| `kol-ui-help` | 11 / 400 / 15 | 11, 15 | 400 | sans | | help and hints |
| `kol-ui-value` | 12 / 400 / 16, mono | L6 | 400 | mono | Inter (the sans) 11 / 16 (T7) at 450 | values in fields |
| `kol-ui-meta` | 10 / 400 / 14, mono | 10, 14 | 400 | mono | | metadata |

| Variable | What it carries |
|---|---|
| `--kol-ui-<role>-font` | the family; base: `--kol-font-family-sans`, or `--kol-font-family-mono` for value and meta |
| `--kol-ui-<role>-text` | the size |
| `--kol-ui-<role>-text-lh` | the line height |
| `--kol-ui-<role>-weight` | the weight |
| `--kol-ui-<role>-text-ls` | the letter spacing; unset leaves it inherited, as it always was, except section, label and row, which read `--kol-ui-text-ls` |

**Control text (2026-12-08, plan-2026-12-08-default-on-roles 8.2).** A control's label reads `--kol-ctl-font`, `--kol-ctl-weight`, `--kol-ctl-ls` and, per size, `--kol-ctl-text-xs` to `-lg` with `--kol-ctl-text-lh-xs` to `-lg`. Default sets the mono face at 400 on its own ramp; Kolbox the sans at the label weight with `--kol-ui-text` at every size, and 13 on 18 under a coarse pointer. A part's own variable (`--kol-btn-size`) falls back to the role, so a skin sets a value once.

**The rule (his ruling, 2026-12-05).** A ui role's values are variables. The base theme holds the defaults, the numbers in the first column. A theme may set its own value for any role; a role gets a theme value only from a measurement (the reference UI, read in its page), never by eye. A component never asks which theme it is in (ARCHITECTURE §8): it reads the role.

**Kolbox's set.** The `value` role is Inter 11 / 16 at 450 under `data-theme-variant="kolbox"`, in both modes: the X, Y and rotation fields measure that (his ruling 2026-12-05 on InputKolboxInterAndStepArrows row 1, "yes, for kolbox only"). Mono stays the value role in every other theme. The family is the theme's sans, Inter in kolbox, so a `data-font` mode switches it with the rest of the sans. The small and extra small kolbox `Input` draw their value in the role (`kol-components-atoms.css`). Kolbox's dark weights are in `kol-color.css`: title 550, label 450, and the components' list row weight `--kol-ui-list-row-weight` 450 (OptionRow, TreeRow `list`, Breadcrumb). The `row` role does not take it: `--kol-ui-row-weight` is the role's own, 400 in every theme, so FindBar's count stays 400 in kolbox dark (2026-12-05; until then `--kol-ui-row-weight` was the components' name).

**Kolbox's text for parts drawn on Default's helpers (2026-12-15, plan-2026-12-15-metric-on-kolbox 2.3).** Under `data-theme-variant="kolbox"` the role block also sets `--kol-ui-label-text` and `--kol-ui-label-text-lh` (the ui text, 11 / 16), `--kol-ui-row-ink` (the on-primary ink for rows and values) and `--kol-label-case: none`. Default sets none of them, so a part that reads one with its Default value as the fallback (`var(--kol-ui-label-text, var(--kol-ramp-size-u6))`) is unchanged on Default and takes the ui role on Kolbox. The dashboard cards' `.kol-dash-text` and the table cells read them; `.kol-ui-label` and the quick look title read `--kol-ui-label-text` with the same value they had.

**Where the base value lives.** A default that is a number is a `:root` value in `kol-type-ui-classes.css`. A default that is another variable (the theme's family, a ramp step, `--kol-ui-text`, the title weight) is the fallback inside the class, so it resolves where the class is used: a nested theme part or a font mode reaches the role. `--kol-ui-label-weight` has no base value because components read it with fallbacks of their own (450 in the menu, 400 in the dropdown field); the label class's fallback is 500.

The families are the theme's own, as kolbox reads them. Sizes are fixed. The classes are for text that is not a control; a control sets its type in its own rule, reading these variables where it draws a role.

### Hardware roles: a rack panel's own dense text (plan-2026-12-09-fxr-forks-home 4.2, 2026-12-09, `kol-type-ui-classes.css`)

| Class | Default: size / weight / LH | Family | kolbox | Use |
|---|---|---|---|---|
| `kol-hw-label` | 8 / 500 / 1 (helper step u10) | mono | the ui label role: sans 11, line height 1 | a control's label on a panel |
| `kol-hw-tip` | 10 / 500 / 1 (helper step u8) | mono | the ui label role: sans 11, line height 1 | a panel's tips and menu rows |
| `kol-hw-head` | 12 / 500 / 1 (helper step u6) | mono | the ui section role: sans 11, line height 1 | a module's header |
| `kol-hw-read` | 10 / 400 (mono step l8) | mono | the ui value role | readouts |

Each class reads `--kol-hw-<role>-font`, `-text`, `-text-lh`, `-weight` and `-text-ls`, set once per skin; Default's are the steps kol-hardware named by hand before, so Default did not move. `--kol-hw-scope-font` is the same for a canvas, as one font shorthand. Kolbox's sans 11 and line height 1 are not yet measured. The panel's colours (`--kol-ctl-hw-*`, `--kol-ctl-led-*`) are hardware's in both skins.

### Folio roles: the sans face, fixed sizes, a sized prose (Folio migration batch 0, 2026-11-22, `kol-type-reader-classes.css`)

The folio look's fifteen voices and its reading text, carried value for value from apps/folio's own family (`src/folio/reader.css`, where they were `kol-reader-*`), as the kolbox roles were. The face is the sans, `--kol-font-family-sans` (the float style's Inter until 2026-12-04); the prose's mono switch is `--kol-font-family-mono`. Sizes are fixed except the prose, which the viewer sizes with `--kol-reader-prose-size` (16 when unset) and whose inner steps are in em. A `variant="folio"` control sets its type in its own rule at these values; the classes are for text that is not a control. apps/folio and apps/style import the file a second time unlayered, as the old copy was, until the part batches drop the font utilities it outranks there.

| Class | Size / weight / LH, tracking | Use |
|---|---|---|
| `kol-reader-wordmark` | 38 / 800 / normal, -2 | the masthead's "folio" |
| `kol-reader-title` | 72 / 700 / 1, -3.4 | a page title |
| `kol-reader-figure` | 56 / 700 / 1, -2.5 | a big count |
| `kol-reader-chapter` | 56 / 700 / 1.05, -2.4 | a chapter's opening title |
| `kol-reader-section` | 28 / 700 / 1.2, -0.8 | a section heading |
| `kol-reader-book` | 25 / 700 / 1.21, -0.7 | a book's title in a card or the rail |
| `kol-reader-shelf` | 16 / 700 / 1.2, -0.3 | a title under a cover |
| `kol-reader-row` | 14 / 600 / 1.21 | a book's title in the table |
| `kol-reader-glyph` | 16 / 400 / 1 | the glyph beside a control's label |
| `kol-reader-nav` | 13 / 500 / 1.21 | masthead and rail links |
| `kol-reader-body` | 13 / 400 / 1.5 | interface body text |
| `kol-reader-control` | 12 / 600 / 1.21 | buttons and fields |
| `kol-reader-meta` | 11 / 400 / 1.21 | supporting text |
| `kol-reader-meta-sm` | 10 / 400 / 1.21 | table metadata |
| `kol-reader-label` | 10 / 600 / 1.21, +1.1, capitals | kickers and column heads |
| `kol-reader-prose` | `--kol-reader-prose-size` / 400 / 1.65 (mono 1.6 with `data-family="mono"`) | the reading text; h2 1.75em, h3 1.25em, h4 0.625em capitals, quote 1.25em, table 0.875em, th 10 capitals, pre 0.9em |

### Display: one face, since theme 0.59.0

The display ramp is **TG Rot Condensed (width 64), weight 700 (`--kol-text-display-weight`), no tracking**, 01 → 04 (DisplayTightRamp, user ruling 2026-08-27: *"the lg is correct, MORE correct than the numbered ramp … make 01 and 02 tight 500, replace the lg and retire lg … so we only have one system"*). Before 0.59.0 the ramp was Narrow and the Tight cut lived in a second, size-named system lobbied from the website's elder type. Case is a role (`uppercase` at the call site, `headlineCase="upper"` on `SectionText`) not a transform on the class.

**Retired: the elder display voice.** Four aliases, each on the retirement clock ([[../../operations/01-release/04-retirements|retirements]]); they keep the uppercase their contract baked in, the swap adds `uppercase`:

| Elder class | Swap to |
|---|---|
| `kol-display-lg` | `kol-sans-display-01 uppercase` |
| `kol-display-section` | `kol-sans-display-02 uppercase` |
| `kol-display-section-sm` | `kol-sans-display-03 uppercase` |
| `kol-display-subsection` | `kol-sans-display-03 uppercase` |

No `-xs/-sm/-md/-lg/-xl` type class is left in the theme.

## Font files

The TG fonts (TG Rot, TG Rot Mono, TG Malromur) come from the Glyphs export, `~/dev/projects/kol-foundry/tg-typefaces/typefaces-exports/`. It is written by
`tools/_scripts/collect.sh` and keeps its ledger in `CHANGELOG.md`. `web/` holds the woff2 an app serves; `desktop/` holds
the otf and the variable ttf for installing. The theme ships no font files: an app copies the files from `web/` to its
`public/fonts/tg-typefaces/`, and the theme loads the woff2 only (0.260.0; 0.259.0 kept the old ttf as a fallback).

| File | Export path | Created | Ledger hash |
|---|---|---|---|
| `TGRotVF.woff2` | `web/tg-rot/` | 2026-12-13 | `c074e3b22c00` |
| `TGRotItalicVF.woff2` | `web/tg-rot/` | 2026-12-14 | `f0bc211176e9` (file hash; the export's ledger has no line for it yet) |
| `TGRotMonoVF.woff2` | `web/tg-rot-mono/` | 2026-12-12 | `bda905155fd0` |
| `TGRotMonoItalicVF.woff2` | `web/tg-rot-mono/` | 2026-12-12 | `fcbcf8627581` |
| `TGMalromurRomanVF.woff2` | `web/tg-malromur/` | 2026-11-12 | `130159131671` |
| `TGMalromurItalicVF.woff2` | `web/tg-malromur/` | 2026-11-12 | `b1fd1ec3e4c6` |

The export has no version numbers. A file is known by its creation date and its ledger line (`added`, `updated` or
`removed`, with the first 12 characters of the file's sha256). A newer date, or a newer `updated` line for one of the
files above, means the copy here is stale.

**When the export changes:**

1. Copy the changed files from `typefaces-exports/web/` into this repo's `public/fonts/tg-typefaces/`.
2. Change the date and hash in the table above.
3. Publish kol-theme.

TG Rot Mono is the mono: `--kol-font-family-mono` is `'TG Rot Mono', 'JetBrains Mono', monospace` on `:root`, with no attribute and no switch (kol-theme 0.287.0, ticket MonoToggleNotWanted). The opt-in `data-mono` and kol-shell's Mono row (0.285.0 to 0.286.0, kol-shell 0.166.0) are retired.
4. File one ticket to each repo below, to copy the same files.

**The repos that serve the fonts** (2026-12-06; kol-foundry is the source, and kol-ds-ui is this repo):

| Repo | Folder |
|---|---|
| kol-website | `public/fonts/tg-typefaces/`, and `public/fonts/tg-foundry/` for its foundry pages |
| kol-fxr | `public/fonts/TG/` |
| kol-atlas | `apps/workspace/public/fonts/tg-typefaces/` and `fonts/TG/` |
| kol-hq | `apps/site/public/fonts/` and `apps/rec-dash/public/fonts/`, each `tg-typefaces/` and `TG/` |
| kol-branding | `public/fonts/tg-typefaces/` |

Rebuild the list from disk before filing:

```sh
find ~/dev/projects/kol-*/ \( -name node_modules -o -name _local -o -name dist -o -name _tmp -o -name .git \) -prune -o -path '*/public/fonts/*' \( -name 'TGRot*' -o -name 'TGMalromur*' \) -print 2>/dev/null | sed "s#$HOME/dev/projects/##; s#/[^/]*\$##" | sort -u
```

## Text smoothing

kol-theme sets text smoothing at the root (his ruling, 2026-12-31): `:root` carries `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, in `kol-typography.css`. An app on that release sets nothing itself, and its own `class="antialiased"` comes out. Before it the same font drew bolder on a Mac, which is how kol-v1dr was found.

Who had it of their own before that release, read 2026-12-31 over `~/dev/projects` and its `_incoming/`: 32 apps list `@kolkrabbi/kol-theme`. kol-mirror is not on this machine and was not read.

| Has it on `body` (3) | Has it in one file, not at the root (2) | Has none (27) |
|---|---|---|
| kol-fxr, kol-v1dr, kol-ds-ui showcase | kol-branding brand (`src/manual/index.css`, `src/studiolab/index.html`), kol-hq social (`src/kit/kit.css`) | kol-atlas website, workspace; kol-branding lab, site, workspace; kol-chess; kol-ds-ui docs, folio, layouts, media, media-fixture, metric, pulse, vcap; kol-foundry typelab; kol-hq recap, docs-hq, folio-hq; kol-monitor; kol-phrm; kol-sp3d; kol-website cli, foundry, media, metric, record, web |

Some KOL parts set it on themselves (`NavRow`, `HomeRail`'s group, `ProfileCard`, `AppLanding`, Folio's Writer, the tooltip under Kolbox), so in an app without it those parts are thinner than the text round them.

## Casing

**Casing is a property of the ROLE, not a law about strings (user ruling 2026-08-26: the fourth time it was said).** Eyebrows, kickers and section labels are **uppercase by contract**: `SectionText` stamps `.kol-section-text-eyebrow` (`text-transform: uppercase`, theme ≥0.55.0) on every label it renders, whatever voice class rides beside it. Body copy, headlines, buttons, tags and chips render **as authored**, no transform, the call site writes the string in the case it should read.

The earlier line: "no `text-transform`, ever", was one call about button and tag strings written up as a law for every string, then quoted back at every eyebrow that should have been caps. It is retired. The older component comments that still cite it are true of body strings and nothing else.

## Worked examples

| Component | Was | Now | Call |
|---|---|---|---|
| Avatar initials | `text-xs/sm/base/3xl` | `kol-helper-12/14/16/20` | Single glyph = single-line → helper. **`xl` dropped 30→20px** (largest helper stop). |
| Checkbox / Switch hint | `text-[10px]` | `kol-helper-10` | Inline single-line hint; keeps its `tracking-normal` de-emphasis override. |
| Accordion chevron | `font-mono text-[18px]` | `kol-helper-16` | Affordance glyph; 18px sits between stops, took the tighter one. |
| SideNav collapse button | `text-[14px] leading-none` | `kol-helper-14` | `leading-none` was hand-rolling what helper already is. |
| AssetPlaceholder note | `text-[12px]` | `kol-helper-12` | "missing": structurally single-line. |
| AssetPlaceholder label | `text-[12px]` | `kol-mono-12` | `category · name` **can wrap** in a narrow tile → the wrapping side of the fault line. |

## Enforcement

`pnpm extract:docs` reports any component source using freestyle Tailwind type utilities (`text-xs…xl`, `text-[Npx]`, `font-sans/serif`): currently clean. Each component page also lists its type classes in the **Type styles** row, mined from source.

## Prose color

`.kol-prose` maps onto the kol-opacity **text roles**, not raw `fg-*` stops: body copy at `--kol-fg-body` (64), `em` climbs to `--kol-fg-strong` (80, italic), `strong` and all headings land on `--kol-fg-emphasis` (full ink); captions/cites sit at `--kol-fg-meta` (48). Edit the role token, every prose consumer follows. Raw stops remain only where a role has no business meaning (blockquote border `fg-32`, code wash `fg-04`).

## Prose wrapping

`.kol-prose` and every `.kol-prose-*` class carry `overflow-wrap: anywhere` from one rule in `kol-typography.css` (`[class^="kol-prose"], [class*=" kol-prose"]`), so a new prose class inherits it. An unbroken path or URL breaks at the column's edge, inside flex and grid items too (`break-word` would not shrink their min-content width); ordinary text breaks as before.

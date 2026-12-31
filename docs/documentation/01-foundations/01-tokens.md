---
title: Tokens
type: reference
status: active
created: 2026-07-29
updated: 2026-12-27
description: The token foundation under every KOL component
aliases:
  - foundations
  - tokens
sources:
  - packages/theme/kol-opacity.css
  - packages/theme/kol-color.css
  - packages/theme/kol-design-tokens.css
tags:
  - domain/tokens
  - domain/color
related:
  - "[[../04-compositions/29-chassis|Chassis]]"
  - "[[../04-compositions/26-kolbox-system|Kolbox style]]"
  - "[[02-color|color]]"
  - "[[03-typography|typography]]"
  - "[[04-layout-breakpoints|layout & breakpoints]]"
  - "[[08-motion|motion]]"
---

# Foundations: the token system

KOL's foundation is **translucent ink over surfaces**, not flat fg/bg pairs. Everything below renders live on the showcase's `/foundations/tokens` page: that page reads the installed theme at runtime and is always the truth; this doc is the portable summary.

## Ink ladders

Moved to [[10-opacity|opacity: the lookup]] (2026-09-03): the twelve `fg-*` /
`oq-*` families, their stops, which flips which way, and the eight semantic ink
roles. They were the most-looked-up thing on this page and sat between the
content widths and the z-index scale; hue lives in [[02-color|color]], ink
weight lives there, and this page keeps the rest.

### Semantic surfaces sit on top

`--kol-surface-*` names *where* a color is used; the ladders name *what it is mixed from*. Reach for the surface token in a component rule; reach for a ladder when defining a new surface.

`--kol-surface-sunken` is the well, and it is **two declarations, deliberately** (user ruling 2026-08-30: *"I really only wanted that extreme for light"*):

| | token | value |
|---|---|---|
| light | `--kol-surface-ab-split` | `#ffffff`: the pole itself |
| dark | `--kol-oq-ab-96` | 10, under an 18 page |

Light takes the **pole** because a page wash moves the page 250 → 245 and the 96 step is *also* 245: the well and a washed page collided. At the pole no wash step can reach it. Dark stays at 96: pure `#000` was a 23-level step, too deep, and dark never had the collision because its wash is a white film moving the page *away* from the well.

> ### In light, `sunken` is not sunken
>
> `#ffffff` (255) on a `#fafafa` (250) page is **five levels ABOVE it**. The
> token is raised in light and lowered in dark, and only the dark side means
> what the name says. Recorded, not hidden: the light value was chosen to dodge
> the wash collision, not because it reads as a well.
>
> **The cause is the base, not the token (user, 2026-09-03):** *"we have much
> more headroom in the darks than we do in the lights, or the perceived light.
> the base should have been much greyer."* The light page sits 5 levels off the
> ceiling, so there is nothing above it, and the steps below it are
> perceptually mushy near white: a near-black step of the same size reads,
> which is why dark's 18 → 10 works. A light base nearer `#f0f0f0`–`#ebebeb`
> would give both directions somewhere to go.
>
> Parked, not scheduled: it moves every surface in the system.

**Opaque neutrals (`--kol-oq-*`)** are the married solid mirror of the same 15 stops (`kol-opaque.css`): ink mixed into the surface instead of into transparent, plus an `oq-inverse-*` twin. Since 2026-07-08 the rule is: **interactive fills (button/tag/switch states, anything that can sit over media) use `oq`; decoration that always sits on a panel (dividers, table washes) keeps `fg`.** `--kol-accent-primary-strong` is likewise an opaque accent mix now, not a transparency.

## Surface tiers

| Token | Dark | Light |
|---|---|---|
| `--kol-surface-primary` | `#121215` | `#FAFAFA` |
| `--kol-surface-secondary` | `#19191D` | none |
| `--kol-surface-tertiary` | `#0B0B0C` | none |
| `--kol-surface-inverse` | `#FAFAFA` | `#0B0B0C` |

kolbox has its own, the page (`primary`), one raised and three below:

| Token | Dark | Light |
|---|---|---|
| `--kol-surface-secondary` | `#282828` | `#FFFFFF` |
| `--kol-surface-primary` | `#212121` | `#FFFFFF` |
| `--kol-surface-tertiary` | `#1E1E1E` | `#F2F2F2` |
| `--kol-surface-sunken` | `#161616` | `#EEEEEE` |
| `--kol-surface-deep` | `#0F0F0F` | `#E6E6E6` |

Outside kolbox `--kol-surface-deep` reads `--kol-surface-sunken`.

**Every surface reads a base (theme ≥0.202.0).** The tiers hold no hex of their own: each points at one of the poles (`--kol-color-ab-white`, `-ab-black`, `--kol-color-white`, `-black`) or at a grey of `kol-color-bases.css` ([[02-color|color]], Base colours). A theme picks which base a tier reads. The Figma library's `primitives` collection mirrors it, so its surfaces are aliases.

Each tier pairs with an `--kol-surface-on-*` ink. Theme switching is `data-theme` on `<html>` under the standing law **explicit choice > system/auto > light** (corrected 2026-07-28): a stamped `data-theme` or saved toggle choice wins; an un-stamped page follows `prefers-color-scheme` live via the `:root:not([data-theme])` mirror blocks in `kol-base-tokens.css`/`kol-theme.css`; light is the last-resort fallback. The same stamp on any **element** themes that subtree (theme ≥0.52.0): surfaces, fg ramp, roles, `oq` and borders all re-resolve on the stamped element; the **accent family deliberately does not**, `kol-brand-color.css` rebinds it at `:root`, so a nested pane keeps the app's accent. The showcase boots un-stamped (system-follow) unless a saved choice exists; ThemeToggle (framework ≥0.6.0) cycles light → dark → system.

Font switching is `data-font` on `<html>`, beside `data-theme` (plan-2026-12-03-font-modes-tg-rot-default W2, `kol-typography-modes.css`): `special-gothic`, `inter`, `jetbrains-mono` or `malromur` sets the `--kol-font-family-sans*` tokens (the sans set's `--kol-font-family-sans-set` among them, since 2026-12-04; `--kol-font-family-sans-gothic` until 2026-12-05, now its alias) and `--kol-tracking-<size>` to that column of the Figma library's `kol-typography` collection, and where its wider font needs it `--kol-text-display-01` to a smaller ramp step (plan-2026-12-04 W5.2); no attribute is the default, TG Rot. The showcase keeps the choice in localStorage `kol-font` and stamps it before first paint, as it does the theme. See [[15-type-ramp|type ramp § Font modes]].

## Theme variants

A theme variant re-points the color **bases** and the two font families and leaves every derived step to KOL's own formulas, so it is a mode of the color and type collections, not a second system. Four ship (plan-2026-11-18-kolbox-system W6, phase 8.2 and W15): `kolcore`, `kolbox` and `folio`. `kolcore` is KOL's default look under a name. Each is equal value for value to the library `theme` and `type` modes of the same name (`kol-ds-ui-retired-001-122-2026-12-03.zip/retired/068-kolbox/kolbox-system/themes.json`).

| `data-theme-variant` | Modes | Sets |
|---|---|---|
| `kolcore` | kolcore light, kolcore dark | nothing: every color and family is KOL's default, the same as no variant |
| `kolbox` | kolbox light, kolbox dark | the bases, status, palette, six pinned oq steps (08, 16, 24, 32, 48, 64) |
| `minimal` | minimal light, minimal dark | the bases, six pinned oq steps (08, 16, 24, 32, 48, 64) and status; light is the plain inverse of dark, with status darkened to the least that holds 4.5:1 on its white ground |
| `folio` | folio light, folio dark | the bases, `--kol-accent-tint` (folio's mint), two pinned oq steps (16, 64); status and palette stay KOL's |

| Stamp on `<html>` | Result |
|---|---|
| `data-theme-variant="<name>"` | its light, or its dark when the OS is dark |
| `data-theme-variant="<name>" data-theme="light"` | its light |
| `data-theme-variant="<name>" data-theme="dark"` | its dark |

**What a variant may set:** values only, never markup (ARCHITECTURE §8): colors, the two families `--kol-font-family-sans` and `--kol-font-family-mono` (`kol-typography.css`, `kol-typography-mono.css`), radius, control heights, padding and type values. A value equal to KOL's default is not set. Where a variant needs a step its bases cannot derive (a pinned oq step, a solid accent tint), it sets that variable directly. A type value is set only from a measurement (kolbox's from the reference UI).

**The ui type variables** (`kol-type-ui-classes.css`, 2026-12-05), one pattern per role of the eleven `kol-ui-*` roles (title, rail-title, body, document, brand, section, label, row, help, value, meta):

| Variable | Carries | Base |
|---|---|---|
| `--kol-ui-<role>-font` | family | the class's fallback: `--kol-font-family-sans`, mono for value and meta |
| `--kol-ui-<role>-text` | size | a `:root` number, or the class's fallback (T5, L6, `--kol-ui-text`) |
| `--kol-ui-<role>-text-lh` | line height | as the size |
| `--kol-ui-<role>-weight` | weight | a `:root` number, or the title weight |
| `--kol-ui-<role>-text-ls` | letter spacing | unset (inherited); section, label and row fall back to `--kol-ui-text-ls` |
| `--kol-ui-text`, `-lh`, `-ls` | the shared ui text, 11 / 16 at 0.005em (`kol-design-tokens.css`) | section, label, row and most kolbox controls |
| `--kol-ui-title-weight`, `--kol-ui-label-weight`, `--kol-ui-list-row-weight` | the shared weights components read (the list row one by OptionRow, TreeRow `list`, Breadcrumb; it was `--kol-ui-row-weight` until 2026-12-05, now the role's) | title 500 at `:root`; label and list row unset (components keep their own fallbacks); kolbox dark 550, 450, 450 (`kol-color.css`) |

| Theme | Sets |
|---|---|
| kolbox (both modes) | `--kol-ui-value-font` the sans (Inter), `-text` T7 11, `-text-lh` T7 16, `-weight` 450 |
| kolbox dark | `--kol-ui-title-weight` 550, `--kol-ui-label-weight` 450, `--kol-ui-list-row-weight` 450 |

The table of every role's numbers is in [[03-typography|typography § UI roles]].

### Colour sets

`data-theme-colors` on `<html>` picks the colours apart from the style: `classic`, `kolbox`, `folio`, or a set of your own. With none, the colours follow `data-theme-variant`. The switch wins over the style word on every element below it.

**A new set** is one more value: a CSS file loaded after `kol-theme.css`, keyed on `[data-theme-colors="<name>"]`. A set with one look needs one block:

```css
[data-theme-colors="mine"]:is(:root, [data-theme], .light, .dark) {
  --kol-surface-primary: #f7f3ea;   --kol-surface-on-primary: #1c1a16;
  --kol-surface-secondary: #efe9dc; --kol-surface-on-secondary: #1c1a16;
  --kol-surface-tertiary: #fbf8f1;
  --kol-surface-sunken: #e6dfcf;    --kol-surface-deep: #dcd3bf;
  --kol-surface-inverse: #1c1a16;   --kol-surface-on-inverse: #f7f3ea;
  --kol-accent-primary: #8a3b12;    --kol-accent-on-primary: #ffffff;
}
```

A set with light and dark has three:

```css
[data-theme-colors="mine"]:is(:root, [data-theme="light"], .light) { /* the light values */ }
[data-theme-colors="mine"]:is([data-theme="dark"], .dark) { /* the dark values */ }
@media (prefers-color-scheme: dark) {
  :root[data-theme-colors="mine"]:not([data-theme]) { /* the same dark values */ }
}
```

| Role tokens | |
|---|---|
| A set must give | `--kol-surface-primary`, `-on-primary`, `-secondary`, `-on-secondary`, `-tertiary`, `-sunken`, `-deep`, `-inverse`, `-on-inverse`, `--kol-accent-primary`, `--kol-accent-on-primary` |
| Worked out from those, set only to differ | `--kol-fg-*`, `--kol-oq-*`, `--kol-ui-*`, `--kol-accent-tint`, `--kol-accent-primary-strong`, `--kol-border-default`, `--kol-focus-ring`, `--kol-page-ground` |
| Classic's until set | `--ui-error`, `--ui-warning`, `--ui-success`, `--ui-info`, `--kol-palette-*` |

A set gives colours only. Fonts, sizes, heights and radii belong to the style word. Folio leaves tertiary, sunken and deep at Classic's.

**In kol-theme** a rule that draws colour for a set is written for the switch, and falls back to the style word when no switch is on the element or above it:

```css
:is([data-theme-colors="folio"], :where([data-theme-variant="folio"]):not(:where([data-theme-colors], [data-theme-colors] *)))
```

A line only one style draws (a field's focus outline, a swatch's ring, a shadow, a thin scrollbar) stays with the style word and reads its colour from a role.

The two-attribute selectors outrank KOL's light and dark blocks, and the system mirror follows the OS only when no `data-theme` is stamped: explicit choice beats system beats light.

**Kolbox in detail.** It sets the surface, accent and secondary-accent roles, the `--kol-ui-*` fill, line, icon, selected and tooltip roles, the seven `--kol-palette-*` and six oq steps (08, 16, 24, 32, 48, 64) in each mode (`kol-color.css`); the status colours are the one set every Style shares ([[02-color|color § Status]]). The other oq steps stay derived; `kol-opaque.css` is untouched, the kolbox selector's higher specificity wins. fg, the other oq steps, border, focus, accent-strong and the accent tints follow from those; absolutes, glass, the float well, sunken and tertiary stay the DS's dark and light. The same law as the themes: explicit choice beats system beats light. Stamp it on `<html>` or on an element that also carries `data-theme`, since the ramps re-resolve only on the theme selectors. Kolbox light is neutral: white grounds, black ink, fills off the neutral ramp, the accent `#0d99ff`; Kolbox dark's page ground is `neutral-129`. Every computed value is in [[19-styles|Styles]]. Its type is the eleven `kol-ui-*` roles in `kol-type-ui-classes.css`, whose values are variables a theme sets (above), see [[03-typography|typography § UI roles]]. Its floating parts share one surface, `.kol-overlay-surface` (`kol-components-atoms.css`: the file's `shadow/dock`, the float well as its second drop, and the oq-24 line where a part keeps a border), and two widths, `--kol-popover-w` 240 and `--kol-modal-w` 480 (`kol-design-tokens.css`, see [[09-sizes|sizes § Kolbox widths]]) (W31.2 batch 4, 2026-11-18).

**Folio's own tokens** (Folio migration batch 0, 2026-11-22). Apart from the `folio` variant above, which re-points KOL's bases, Folio's look reads its own seven colors, moved value for value out of apps/folio into `kol-color.css`: `--kol-reader-paper`, `-ink`, `-muted`, `-rule`, `-surface`, `-mint` and `-green`, with Folio's day set at `:root`. Folio's switches are attributes on its frame, nearest wins: `data-reader-theme="light|dark"` (Folio's day or night set), `data-reader-palette="kol"` (paper and ink from the KOL neutrals the frame passes as `--kol-reader-kol-light`, `--kol-reader-kol-dark` and optionally `--kol-reader-kol-surface`; muted, rule and surface mixed from those two) and `data-reader-accent="green|teal|blue|orange|red|purple"` (`--kol-reader-accent` and `--kol-reader-accent-soft`, which become green and mint; on dark the ink lifts toward white and the ground sinks into the paper). A Tailwind host registers them `@theme inline` (`--color-folio-paper: var(--kol-reader-paper)` and so on), so a utility resolves at its own element and every switch reaches it. Its type is the `kol-folio-*` roles, see [[03-typography|typography § Folio roles]].

## Spacing

`--kol-spacing-*` in `kol-design-tokens.css`, named px ÷ 4 with a dash for a decimal.

| Token | px |
|---|---|
| `--kol-spacing-0-25` | 1 |
| `--kol-spacing-0-5` | 2 |
| `--kol-spacing-1` | 4 |
| `--kol-spacing-1-5` | 6 |
| `--kol-spacing-2` | 8 |
| `--kol-spacing-2-5` | 10 |
| `--kol-spacing-3` | 12 |
| `--kol-spacing-3-5` | 14 |
| `--kol-spacing-4` | 16 |
| `--kol-spacing-5` | 20 |
| `--kol-spacing-6` | 24 |
| `--kol-spacing-8` | 32 |
| `--kol-spacing-10` | 40 |
| `--kol-spacing-12` | 48 |
| `--kol-spacing-16` | 64 |
| `--kol-spacing-20` | 80 |
| `--kol-spacing-24` | 96 |

1, 6, 10 and 14 were added 2026-11-18 (plan-2026-11-18-kolbox-system W1.1); no other stop moved. Tailwind reads them through `@theme`: `p-4` is `--kol-spacing-4`, and `gap-px`, `p-1.5`, `p-2.5` and `p-3.5` the new stops.

## Content widths

`--kol-content-{shell,column,measure}`: 1800/768/65ch: ONE frame per page, two
inner caps, width is never a page identity. Detail: [[04-layout-breakpoints|layout]].

## Radius & shadows

- Radii: `--kol-radius-{0,2,4,5,6,8,12,13,16,full}`, named by the number (plan-2026-11-18-kolbox-system W1.2): components reference these, never hardcoded corners. One value in every theme. **4 is the container** (ruling 2026-08-09: "change 8px radius to 4px in containers. everywhere."); 2 is the hairline step; 6, 8, 12 and 16 are there for tool UIs, not a re-widening. 13 is the file card and toolbar corner, measured (plan-2026-11-23-editor-measured-against-figma W7), read only by kolbox's `ContentCard` and tool rail. 5 is the tooltip, measured (KolboxTooltipDelayAndSize, 2026-11-28), read by `Tooltip variant="kolbox"`, and by kolbox's menu rows, whose panel takes 13 (MenuKolboxAsFigma, kol-fxr 2026-12-04). The old names `none`, `xs`, `sm`, `md`, `lg`, `xl` and `2xl` are aliases on the [[../../operations/01-release/04-retirements|retirement ledger]], each the px it was: none 0, xs 2, the rest 4.
- Shadows, named by what casts them, black in both modes and stronger in dark, every value on [[20-effects|Effects]]: `--kol-shadow-float` lifts a window or a popover (the solid surface; the float motion and state tokens `--kol-app-hover-opacity`, `-press-scale`, `-enter-scale`, `-enter-shift`, `-duration`, `-duration-rail`, `-ease` sit beside the float sizes, see [[08-motion|motion]]); `--kol-menu-shadow`, `--kol-modal-shadow` and `--kol-tooltip-shadow` lift their parts; `--kol-shadow-rail-up` lifts a Rail rising from the bottom edge (no top rule with it, kol-theme 0.207.0). The old size scale, `--kol-shadow-{sm,md,lg,xl,inner}`, reads the float shadow until it drops (04-retirements.md).
- Glass (W16, round 3 (2026-10-31): `--kol-glass-dark-*`, `--kol-glass-light-*`) `fill`, `blur-s`, `blur-m`, `rim`, `shadow-s`, `shadow-m`; worn through `.kol-float-glass`, which follows the page's mode (light glass on a light page, dark on a dark one; `.kol-float-m` for a menu or a box), never inline. A part over a picture or video adds `.dark` and wears dark glass on any page (`surface="glass-dark"`); every value is on [[20-effects|Effects]]. glass-dark: rgb 26 at 62%, blur 6 / 16 with saturate 1.8; glass-light: rgb 236 236 232 at 10%, blur 6 / 6. Reduced transparency → solid.
- App sizes (the float style's until 2026-12-04, `--kol-float-*`, aliases until 2027-01-03): `--kol-app-h-{sm,md,lg}` 28, 36, 44 (touch 36, 44, 52), `--kol-app-t-{sm,md,lg}` 12, 13, 14 (13, 15, 16), `--kol-app-ic` 18 (20), `--kol-app-row` 40 (48), `--kol-app-inset` 6, `--kol-float-tip-h`, `-tip-t` 24, 11 (28, 12), `--kol-app-well` (the field's well, per theme). Touch = `pointer: coarse`.
- App radii (float-everything W0.1, 2026-11-04, the exploration's own scale): `--kol-app-list-r` 8 (10) a bare list; `--kol-app-menu-r` 20 (24) a sheet or panel, was 26 (30) in round 3 (`--kol-app-window-r` 28 (32), a window, cut in plan 2.65 with MenuBar's capsule); a control is a pill. Float focus: `--kol-app-focus` = `0 0 0 2px` of the ink on every float control's `:focus-visible` (W0.2). Float selection is `--kol-fg-16`, never `--kol-oq-16`, so glass shows through (W0.3). Float type: `--kol-font-family-sans` = Inter (self-hosted, `kol-typography.css`), the twelve `kol-float-*` roles in `kol-type-float-classes.css`, see [[03-typography|typography § Float roles]].

## State colors

`--ui-error` / `--ui-warning` / `--ui-info` / `--ui-success`: theme-tuned pairs (dark and light values differ; see `kol-color.css`).

## Palette tokens

`--kol-palette-{blue,teal,green,yellow,red,orange,purple}` + `-light` muted variants: the shared categorical palette for tags, charts, and data viz, lifted verbatim from the monorepo theme. The dashboards and chess component CSS were already referencing these; the definitions had never migrated (found dangling by the first real kol-dashboards consumer, the kol-chess stats page). Defined once in `:root`: deliberately not theme-tuned.

## Hyperlinks

`--kol-link` / `--kol-link-hover`: a **per-repo hook, not a shipped color** (user law 2026-07-29; theme ≥0.12.0). Defaults to `currentColor`, so links render as surrounding ink everywhere until a consumer binds the token at its root, e.g. `:root { --kol-link: var(--kol-color-yellow-300) }` against the brand ramps. Consumers of the hook: `.kol-link` (call-site opt-in) and `.kol-table a` (underline always, color only when bound). History: the global `a {}` rule died in 0.11.3; the old blue-600/400 defaults (raw Tailwind, never brand-bound) died in 0.12.0 after a consumer's DS-Table flush exposed them.

## Media focus

`--kol-media-focus`: **a per-repo binding, not a shipped value** (user ruling 2026-08-27, ContentMediaFocusBinding from kol-monitor: *"make it so that the focus can be set per repo"*; theme ≥0.73.0, component ≥0.111.0). The anchor of a card's image, where the `natural` / `compact` fit pins it and from where the hover zoom grows, is ONE `transform-origin` per image, and both readers take this token: `ContentMedia`'s fits default it to `top left`, `.kol-media-zoom` to `center`. Unset, everything renders as before. Bound once on a consumer's `:root` (`:root { --kol-media-focus: top left }`, monitor's), every card's image pins there and zooms from there. Per-card focus is not a prop today; if one catalog ever mixes anchors it becomes one, defaulting to this token.

## Stacking

`--kol-z-base 1 · --kol-z-dropdown 10 · --kol-z-sticky 20 · --kol-z-overlay 50 · --kol-z-modal 100 · --kol-z-toast 200 · --kol-z-tooltip 300 · --kol-z-nav 1000` (kol-theme.css). **The ladder is the z-contract** (user ruling 2026-08-27, EditorOverlaysOnFullscreenOverlay from kol-fxr, six hand-rolled editor overlays at `z-[1000]` / `z-[1100]` above every DS layer): DS chrome sits on it, `.kol-overlay` and `ShellSearchOverlay` at `modal`, a `ShellDrawer` sheet at 200 over its scrim at 100, `.kol-popover-float` at 210 (above the sheet), `.kol-popover` / `.kol-tooltip` at `tooltip` (they sat at 1000, the nav tier, until theme 0.76.0), and a consumer's chrome never rises above `--kol-z-nav`, nor a consumer's overlay above `--kol-z-modal`. A hand-typed `z-[1000]` in an app is either a nav or a mistake.

## Overlays

**One mechanism: `FullscreenOverlay`**, Escape, backdrop dismiss (the backdrop only, so portalled dropdowns survive), the DS Button close, scroll lock, focus trap, stacking at `modal`. The lightbox is **`MediaViewer`** on it: full-bleed media, prev/next `fixed` at the viewport edges, slides inside 10rem gutters. There is no third archetype (user ruling 2026-08-27): a modal-shaped overlay is `FullscreenOverlay`, a paged media view is `MediaViewer`. **Two scrims, no token:** `.kol-overlay` is a flat `surface-primary` (the backdrop is the surface, ruled 2026-08-27); `.kol-overlay-scrim` is a flat `--kol-color-ab-black` at **48 %**, the one scrim tint, shared with `.kol-shell-drawer-scrim` since 2026-09-03 (it was a raw `#000` at an off-ladder 60, so the same gesture dimmed differently in the site shell and the app shell); the `blur(1px)` it carried was cut 2026-09-01 (`OverlayScrimBlur`: a compositing layer on every overlay open, on a phone, for separation the tint already gives), worn by `ShellDrawer`, `ShellSearchOverlay` and the framework's mobile nav backdrop. A consumer's `rgba(0,0,0,.6)` is `.kol-overlay-scrim`; a heavier lightbox wash is not a step: the lightbox takes `MediaViewer`'s flat scrim.

**One card over the canvas:** while `MediaPicker` is open, `EffectSourceCard` is hidden, and it is back when the picker closes without a pick. The theme does it (`kol-components-organisms.css`); the app writes nothing.

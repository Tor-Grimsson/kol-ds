---
title: Shell system
type: reference
status: canonical
created: 2026-08-14
updated: 2026-12-29
description: The application shell and its page scaffolds
aliases:
  - shell
  - kol-shell
  - app shell
  - nav rail
sources:
  - packages/shell/src/index.js
  - packages/shell/README.md
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[../00-overview/01-package-topology|package topology]]"
  - "[[02-shells|reference shells]]"
  - "[[09-dashboards-system|dashboards system]]"
  - "[[12-section-system|section system]]"
  - "[[16-app-anatomy|app anatomy]]"
  - "[[26-kolbox-system|Kolbox style]]"
  - "[[29-chassis|Chassis]]"
  - "[[../10-products/02-chassis/04-phone|Chassis on mobile]]"
---

# Shell system: `@kolkrabbi/kol-shell`

This page is about the package and Classic, its app frame (`AppClassic`, `step` `frame`, `pages` or `studio`; `AppShell`, `AppHub` and `AppStudio` are the old names of the three): one nav rail and a page. The frame with a Home, a switcher and two rails is the [[29-chassis|Chassis]].

The **application** shell set: the rail (a collapsed kol-framework `SideNav`
since 0.13.0), the AppClassic layout root, and the page scaffolds an app is
built from. Lifted 2026-08-14 from the
hand-copied twins in kol-monitor ("Monitor") and kol-mirror ("Hall of
Mirrors"), whose copies had already drifted (shared dead import, shared
light-theme `GridCard` border bug, the same active-state ruling implemented
two different ways, twice-maintained shortcut lists disagreeing in both).

**The rail is the flat 48px column** (RailFlatGrabOpen, user ruling 2026-08-28:
*"the div structure is super simple ok … it's 1 div parent and everything is just
in that container"*). This **reverses** the 2026-08-28 morning ruling that made
it a collapsed kol-framework `SideNav` (shell 0.13.0–0.15.0): on the rail that
replaced it the user's shape was *"impossible"* to reach. `NavRail` is one fixed
div, every child a direct child of it, and `AppClassic` offsets the content by
`margin-left: var(--kol-shell-rail-width)`, the one live variable the rail
writes. **`kol-framework.css` is no longer required by the shell.**

**Grab to open** (*"when you grab it should not move the icons one pixel, only
reveal the title, and a chevron to see sub categories"*, *"when it opens it
should push the main content inside"*): the pill on the rail's edge, kol-r2b2's,
verbatim, drags the width anywhere between 48 and **560** (`RAIL_MAX`) and **holds it on
release**, no snap (RailDragHoldsWidth, kol-fxr 2026-10-31). A click on the pill still
toggles: any width past 48 collapses to 48, 48 opens to the rail's own open width,
`--kol-shell-rail-open` in kol-theme (256 since 2026-12-28), so a click resets a custom
width. **Label threshold 160** (`RAIL_LABELS`): below it the rail is icons only, labels,
section chevrons and the mark's title hide (a container query on the rail), never a label
clipped in a narrow strip; at 160 and up the rows are labelled and `railOpen` is true
(sub rows, the consumer slot, `aria-expanded`). Open or folded is remembered between visits
(`kol-rail-open` in local storage); a dragged width is not. A button at the rail's head does
what the pill's click does. Every row is `NavRow size="md"`: 32 high, a 16 icon on the folded
rail's centre line, the word in sentence case, the whole row lit. The icon column never moves, and the
content column follows the same variable. **The rail has three presets** (2026-10-24, `NavRail preset`): `app` the studio rail described here, `site` the brand rail (brand.kolkrabbi.io), `workshop` the workshop rail (ui.kolkrabbi.io, kol-workshop's ShellRail registered under the name). `AppClassic rail` names one and passes nothing else about the rail. **Sections, two word pairs** (2026-10-23, against fxr's labs rail; the words ruled 2026-10-24): an item with `sub` is a section. A section **expands** (`sections="expand"`) (a `NavGroup`: its rows open under it in place, 28 high along a 1px line, starting on its name) and **collapses**. A section **enters** (`sections="enter"`, the `app` preset's), its rows replace the list under a Back row, and **exits** on Back. One rule decides which: a section whose rows hold sections of their own enters; a section whose rows are leaves expands. Chrome enters, Labs enters, Effects expands. The 12px-glyph, oq-64 L2 row of 2026-08 is retired. Nothing auto-expands. A sub row with no `icon` renders label-only on the label column.

`settings` and `themeToggle` left with the SideNav rail: Settings is a
`bottomItems` step whose open/close is the consumer's `onNavigate`, and the
theme toggle lives on the settings page.

```js
import {
  AppClassic, NavRail, useNavHidden,
  PageShell, PageBleed,
  ContentFilters, TabStrip, GridCard,
  SettingsScaffold, LabeledControlSection, LabelRow,
  WalkthroughPanel, ShortcutsOverlay (lives in kol-component since 0.228.0, re-exported), VectorLoader,
} from '@kolkrabbi/kol-shell'
```

## Contracts

**The rail's list fades at its foot (kol-shell 0.61.0, 2026-10-02).** `NavRail`'s rows sit in their own scroll region between the mark and the pinned bottom rows; a list longer than the window scrolls and runs out under a 3rem fade, the workshop rail's mask, instead of being cut by the edge. `fade` (default `true`) on `NavRail`, `railFade` on `AppClassic`; `false` draws the list plain.

**`NavRail` lives in kol-component (2026-10-22, the one nav rail).** `NavRail`, `Logomark` (now `VectorLoader`; the old name dropped in kol-shell 0.143.0) and `RailSlotProvider` / `useRailSlot` moved out of kol-shell, which re-exports all of them: every import from `@kolkrabbi/kol-shell` keeps working. `NavRail variant="site"` is the site sidebar that was kol-framework's `SideNav`, carried class-for-class; `SideNav` is now that variant under its old name, on the retirement ledger, with react-router and the ThemeToggle wired in. A site needs no kol-shell for its sidebar: the `PageHeader` precedent.

**What the `app` rail holds (2026-12-28).** Props of `NavRail preset="app"`; `AppClassic` takes the first three and passes them on.

| Prop | Shape | What it draws |
|---|---|---|
| `groups` | `[{ label, items, content }]` | after `items`: a quiet label over its rows, or over any node as `content`, such as a `Tree`. Folded, the label keeps its place so no icon moves, and `content` is not shown |
| `account` | `{ name, detail, src, initial, items }` | the account and its menu at the foot (`AccountMenu`); folded, the avatar alone |
| `defaultOpen` | boolean, `false` | open on the first visit; after that the rail comes back as it was left |
| `count`, `trailing` on a row | a number, any node | at the row's right end, such as a `Badge` with a status letter. A row with `sub` takes `count` only: its arrow stands there. Folded, neither shows |

A row lights by its `path` against `currentPath`; an app with no routes gives any unique string. The showcase's Blocks draw all of it: Sidebar to icons, Sidebar with sections, Sidebar with a file tree.

**How a section opens is opt-in (kol-shell, 2026-10-06, 2026-10-22).** Two independent choices, both off by default:

| Choice | Prop | Default | Opt-in |
|---|---|---|---|
| A section expands in place or enters under a Back row | `sections` on `NavRail` (`expand`, `enter`), the `app` preset's is `enter`; `railSections` on `AppClassic` overrides | the rule: rows that hold sections enter, leaf rows expand |
| A section is also a page: a **folder note** | `to` on the section item | no `to`: the row only folds or enters | `to`: icon and label open the page, the chevron alone folds or enters (`RailSection`'s `to` split in kol-workshop) |

**Active icon is ink (kol-theme, 2026-10-22).** The site rail's active row icon is `var(--kol-sidenav-active-icon, var(--kol-surface-on-primary))`, no accent. A repo that wants a colour sets `--kol-sidenav-active-icon` on `:root`; nothing else needs overriding.

- **Router-agnostic**: `currentPath` + `onNavigate` props; render the
  router's element as children. No react-router dependency.
- **Icons**: resolved through the consumer's registry via Button's
  `iconComponent` seam; `ContentFilters` needs `filter` + `search` (in the DS
  set; the seam accepts any renderer). Since kol-shell 0.142.0 the same seam reaches the phone
  nav and the rail trigger (`PhoneNav`, `RailTrigger` take `iconComponent`), so an
  app's own mark (kol-identity) is drawn by its renderer, never looked up by name.
- **Chrome in kol-theme**: `kol-components-shell.css`:
  `--kol-shell-rail-width` is **live** (theme ≥0.80.0), the sidenav's width in
  its current state, `0px` while hidden, for consumers that offset a fixed
  element by it; `--kol-shell-page-pad` (48px). The rail's own geometry,
  collapse and active rules are the sidenav's (kol-framework.css, the
  `.kol-sidenav-hop` atoms). `.kol-shell-rail` and the 2026-08-12 rail
  active-state rules retired with it.
- **`CatalogPage preset`** (shell ≥0.50.0, slide-variant-and-shelf-preset, user:
  *"this is a layout SET, I do NOT want to do this again"*): the whole page as
  one word. `catalog` is the defaults; `shelf` is a shelf of slide decks
  (capped, 3 tracks on a 280 floor, the `slide` card and row (component ≥0.178.0),
  stacked list, `kol-tone-secondary` on the root, the All / Recent view strip)
  and `toCard` returns fields and handlers (`bytes count cover onDownload
  onFavourite onDelete favourited`) while the page renders the slots. `app`
  (shell ≥0.75.0) is an app's saved files: the `app` card and row, three list
  columns, and the page's one Rename, Duplicate, Delete menu; `toCard` returns
  `verbs download menuItems date size media meta`. Opt-in. Explicit props win
  over a preset.
- **`StudioCreate`** (shell ≥0.77.0, plan-2026-10-23 § 3.4, reference monitor): Create as a catalog of parts beside
  the case on the studio canvas, monitor's page made once. A page fixed on the case view and scrolling on the parts
  view; an editable masthead; `ContentFilters` with CASE ⇄ PARTS (`labels`), the parts' groups (`partGroups`, `exclusive`
  per group), LIST and GRID on `CatalogGrid` with `ContentCard` / `ContentRow variant="catalog"` (the Catalog's own grid,
  card and row: studio-hub review 2), Insert as the card's and the row's `actions` (an `ActionButton` in the plate,
  `onPlace`); the case on kol-component's `CanvasStudio` under the
  whole-page dot grid; the masthead is `PageHeader level="app"` with both editable fields on `SECTION_TEXT_LEVELS.app`'s
  title and lede classes (2026-10-23), the same header as Library's; a `ZoomBar` at the foot (kol-component 0.464.0) with the consumer's `caseActions` and `caseLink`. The case
  model, Add row and Set HP (`caseControls`), the parts and the workbench stay the consumer's; a consumer with its own
  viewport on `CanvasStudio` renders it through `canvas({ gridRef, view, onViewChange })`. The `studio` step's `create`
  slot takes it as children with `shell: false`.
- **`CatalogGrid`** (shell ≥0.77.0, studio-hub review 2 § 3.1): the catalog grid lifted out of `CatalogPage`, the
  measured track count (up to 6, never under 160, gap 24, `--kol-catalog-n` on the grid and reported through
  `onColumns`), `.kol-catalog-grid`, and the list grid (`listColumns`, never under 240; or `listLayout="stack"`).
  `CatalogPage` and `StudioCreate` both draw on it, so Create's parts and a Library's measure the same.
- **`StudioDetail`** (shell ≥0.78.0, plan home-library-detail-one-card § 3.1): the page a Library card opens, a module, a
  patch, a file, made once from data: `back` (a TEXT LINK `‹ Back` in the masthead's eyebrow, history back by default,
  never a pill, user 2026-10-24: *"what back is this"*), `title`, `subtitle` (`SectionText level="app"`), `description`
  (sentences), `sections` of rows `{ kind?, label, value?, hint? }` or `text`, `code` (the first lines, "View full source"
  in an overlay with download), `preview` (an image with click-to-expand, or the consumer's node: a rendered module
  front), `actions` `[{ label, onClick }]` as DS Buttons under a hairline, `notFound`. Routes are one scheme on every
  app: `/library/module/<id>` and `/library/patch/<id>`; a patch card opens its page, Load lives there. The prose is
  `kol-mono-12`, the section headings `kol-helper-14`: kol-monitor's page of 2026-09-02 was the source. Since 0.180.0
  each section is a `SectionText` and its rows a `SpecList`: `kind` before the `label`, `hint` after the `value`.
- **`CatalogPage mode`** (shell ≥0.77.0): `fixed` is the app tier's default (the `app` and `catalog` presets), `scroll` the site tier's (`capped`, `shelf`), the page at the viewport's height, the
  catalog scrolling in its own region to the page's edge; Home's New and Walkthrough in the masthead's round button and its sheet (the phone More's rows, 2026-10-23), no foot row
  (plan-2026-10-23 § 4.12, his idea, shown on the studio hub as Home B; `apps/layouts`, `/app/studio` since 2026-12-05).
- **Grid geometry (documented default):** catalog grid = **up to** six tracks,
  gap 24, list = up to four, gap 8, a CEILING WITH A FLOOR, the same law
  `ContentCollection` carries (2026-09-01): the floor is `CatalogPage
  minColumn` (default 160) and the ceiling `maxColumns` (default 6, shell
  ≥0.49.0, a three-deck shelf passes 3; the floor is a minimum, never a count, a 26-tile catalog's number; a shelf of three decks
  ), and no grid may take a track narrower than the floor. Six holds from
  1080px of container (160 × 6 + 24 × 5); a `width="capped"` page at 1280 is a
  920 container and renders FIVE at ~165 (measured, kol-client-olina
  2026-09-03). That is the law working, not the page failing: the six was
  ruled on monitor's full-bleed desktop, the floor is what keeps a narrower
  grid from slivers. The grid is `.kol-catalog-grid` (theme ≥0.138.0), the count is
  MEASURED by `CatalogPage` and published as `--kol-catalog-n` (a CSS-only
  count shipped in 0.137.0 and rendered one column in Firefox), and
  `ContentFilters`' first group reads the SAME number, so it sits over the first
  card at every width, not only at six. Corrected 2026-09-03: this line used to read
  `repeat(6, 1fr)` as if the count were fixed. `trailingActions`
  fills the header's right slot (`MediaLibrary`'s SELECT / FLAT slot), never
  empty beside the divider (user, 2026-09-03). **A composition forwards the whole
  contract of what it composes** (user ruling 2026-09-03): `toCard`'s return is
  spread onto `ContentCard` / `ContentRow`, so every prop either takes is
  reachable per card (`media`, `ratio`, `date`, `size`, `meta`, `tags`,
  `selected`, `variant`, and the ones not written yet; `cardVariant` /
  `rowVariant` set the variant per page, `variant` per card beats them;
  `listLayout` is `grid` (four across, the ruling) or `stack` (one per line);
  `rowVariant` picks the row) `catalog` (default,
  the 36px no-thumb row the app tier was ruled on) or `file` (the 48px thumb
  row) for a catalog whose grid shows a cover. `width="capped"` also takes `.kol-page`'s 64px
  vertical step (theme ≥0.136.0), so a capped catalog sits level with the
  `PageSection` pages beside it.
- **Shortcuts single-source:** one consumer array feeds both
  `CommandOverlay mode="shortcuts"` (the keys window) and the settings page's `LabelRow` map.
- **`AppClassic navKeys`** (shell ≥0.12.0, user ruling 2026-08-28): Option+1…9
  navigates to the rail's nth **row** through `onNavigate`, never while typing,
  Option not Command (⌘1–9 is the browser's), matched on `e.code`. With a
  `logomark` that is the mark (`/`) then the items, the order on screen; without
  one, `items[n-1]` (shell ≥0.19.0, until then it counted `items` only, so ⌥1
  landed on the second step). Off by default; monitor, mirror, fxr pass it.
- **`PageHeader` left for `kol-component`** (component 0.174.0, 2026-09-03,
  page-header-one-masthead): the app-shell tier is rails, drawers and the
  portal frame, and a site with no shell could not take the masthead without
  the whole package. Same props plus `register`; kol-shell does not re-export
  it: the import path is the whole migration. Its contract (`actions` on the
  sub-line's baseline at no height, `subtitleMaxWidth`, `--kol-page-header-mb`)
  lives in [[12-section-system|section system]].
- **`PageShell` is a class, one gutter, one tier prop** (shell ≥0.43.0, theme
  ≥0.135.0, two-page-scaffolds-one-job, kol-client-olina 2026-09-03): the
  geometry is `.kol-shell-page` (+ `--fixed`, `--capped`) in
  `kol-components-shell.css`, inline only for the `style` prop, so a consumer
  has a selector to reach. `--kol-shell-page-pad` aliases `--kol-pad-section-x`:
  the estate's ONE page-content ladder (20, 32, 48), which `.kol-page`
  already wore; the shell's own clamp had agreed with it only at 48 and stays
  as the fallback for a theme-only consumer. **`width`** is the tier: `bleed`
  (default) fills the window, the app tier; `capped` takes
  `--kol-container-max` and centres, the site tier. That is the one real
  difference between a shell page and a `.kol-page`, and `CatalogPage`
  forwards it so a site adopting the shipped catalog page does not silently
  get app geometry. Whether the two scaffolds stay two components after this
  is recorded as an open question, not ruled.
- **`PageShell` reserves the scrollbar gutter** (shell ≥0.18.0,
  PageShellScrollbarGutter): a page's content width used to depend on whether it
  scrolled (`scroll` mode gives the viewport scrollbar's width up, `fixed`
  keeps it) which is invisible until something downstream is measured in
  container units. `.kol-filters-first` is `calc((100cqw - 120px) / 6)`, so a
  scrollbar divided by six into the first filter group. One catalog column now
  means one thing on every surface of an app.
- **`useNavHidden`**: load-bearing seam: full-bleed routes (monitor's rack,
  mirror's studio) hide the rail at runtime and render their own nav header.
- **The page background steps up from a primary back (ShellPageWash, user
  ruling 2026-08-27: shell ≥0.11.0):** `AppClassic`'s content wrapper paints
  `surface-primary` always, the back of the back, in every app, and takes
  `pageWash` (a CSS color, e.g. `'var(--kol-fg-12)'`, default none), set as
  `--kol-shell-page-wash` on that wrapper; `PageShell` paints
  `var(--kol-shell-page-wash, var(--kol-surface-primary))`, and a page root
  that is not `PageShell` reads the same variable. It is a **transparent wash
  over primary, not a surface swap**: `secondary` is the module faceplate, and
  an opaque `oq-*` is the same pixel but hides the structure, the wash steps
  the lightness up and keeps it. Unset renders exactly as before. A prop rather
  than a token each app binds, because fxr's stylesheet is imports-only by rule.
  **One owner per pixel (2026-09-03):** the variable means what is LEFT to
  paint. `AppClassic` hands the wash down and `PageShell` paints it; kol-framework's
  `SiteLayout` paints it on its own plane and hands down `transparent`, so a
  `PageShell` inside that frame paints nothing over it: both painting made
  `fg-02` render as two 0.02 layers on olina's /slide-deck. It is not
  `--kol-tone-ground`: the wash is a translucent film, the ground is the opaque
  color a floating surface paints, and CSS cannot flatten one into the other.

## App tier

Since 2026-09-29. Three decisions the apps review made once, in the Shell, so no app makes them again. The layers
they sit in are [[16-app-anatomy|the app anatomy]]'s.

An app in the Chassis: [[../10-products/02-chassis/04-phone|Chassis on mobile]]. Mobile is under 768 and an upright tablet; one rule asks it, `useMobile()` and the `mobile:` and `desk:` variants.

**The phone.** `AppClassic touch` is the touch policy, and under `drawerBelow` (768) four of its
values take the rail off the screen:

| `touch` | under 768 | for |
|---|---|---|
| `bar` | a **bottom bar** (`PhoneNav`, kol-shell 0.179.0): up to five destinations, else four and **More**, a menu with the rest and Settings. The page runs under it and clears it by `--kol-shell-bar-clear`; `--kol-shell-bar-h` is 0 | an app whose destinations are pages, the Hub's default |
| `pill` | the same bar; the name stays because the `app` rail preset passes it | studio-hub's default |
| `drawer` | the rail off-canvas behind a hamburger, in over a scrim | an app whose rail carries a tool's own rows: the editor's labs categories ride it |
| `shell` (default), `bare`, `overlay` | the rail regardless, no shell on a coarse pointer, the touch-device notice | older consumers, unchanged |

**The phone bar is one part** (kol-shell 0.179.0, 2026-12-25, plan-2026-12-25-held-masters): `PhoneNav` has one look. `AppFloatNav` and its dock, panel, transport and bar without labels are gone, with `navVariant`, `floats` and `moreItems` on AppClassic ([[../../operations/01-release/04-retirements|retirements]]). `phoneNav.sheetItems` are the rows after the first four, and `barActions` come last. **A signed-out Home** (`home.signedOut`, or `home.stage` with no files) is `HubLanding` (0.180.0; `HubHome` drew it before) and has no catalog: the page box pinned to the screen (`fixed`, from the rail's edge, iOS sizes `dvh` short in a home-screen app, kol-shell 0.99.2), the `stage` full-bleed behind, the mark top-left alone, the round + with New, Walkthrough and Sign in (always the inverted round button), `home.chromes` in `PhoneNav` on a phone, where More lists the rail, and nothing in their place on a desk; frames A2, B2 of fxr's plan 44. On a desk the mark and the + sit on one 64 gutter (2026-10-29). **The rail starts hidden while signed out** (`AppClassic railHidden`, `home.railHidden` on the Hub, 2026-10-29): hidden on first paint and on route entry, `⇧\` still shows it (the rail keys, [[17-rail-and-overlay|rail and overlay]]), signing in returns it. **Sign in over Home** (`signIn.form` on the Hub, AccountForm's data, 2026-10-30): signed out, every Sign in opens a 672 `surface-primary` column sliding in from the left on a desk, the mark stays above it, the rest of Home turns `surface-secondary`, the stage stays full-bleed under it, never resized, and slides half the column right so the growth's centre sits in the grey that is left (kol-fxr SignedOutStageStill, 2026-10-30), the + stays, and a floating box centred at the 16 gutter on a phone. The + shows on the phone too, top-right on the mark's line (16 / 24); the signed-out menus are style B (`FloatingStyle`).

**Round 3's float, in the code** (W16, accepted 2026-10-31: *"accept the style, both glass styles"*). It was drawn on `AppFloatNav`, which left in kol-shell 0.179.0. `AccountForm` has no box of its own since 0.180.0; `HubLanding` draws it on `kol-overlay-surface`, 340 wide, 20 in, 8 between rows. A glass is kol-theme's `.kol-float-glass-*` (tokens `--kol-glass-dark-*`, `--kol-glass-light-*`), no hairline: its rim is the edge; glass-dark stamps `.dark`, so what sits on it takes dark-theme ink in either theme; reduced transparency falls back to solid. Touch sizes ride `pointer: coarse`.

Both phone navs ship (2026-10-23: *"fxr on mobile uses the bottom a lot … we should ship both versions"*). The
bar's labels wear the rail's row type and ink (`kol-helper-12 uppercase`, oq-64 at rest, oq-96 on the route, the
20px glyph) from one constant (`hooks/railRow.js`) that `NavRail` and `RailKit` both read.
`barHiddenOn` (paths) lets the bar step aside for a tool: on one, the bar unmounts and `--kol-shell-bar-h` is 0,
so the canvas takes the full height (the studio hub: `/studio` and under `/chrome`). Below `md` a `CatalogPage`
draws rows (the preset's row, no LIST / GRID strip (`phoneLayout="grid"` opts back)) and `HubHome`'s
`touch.doors` are an opt-in 2 × 2 of large buttons above them (`CatalogPage lead`; fxr's chromes). `PageShell`'s
heights are `100dvh` with `100vh` as the fallback, so a fixed page's foot sits above iOS Safari's chrome.

No app fixes its own phone nav: the hamburger over a masthead's controls (media-hub) was the bug
that made this the Shell's job. `barItems` overrides what the bar lists; `shell` lives in
`apps/shell` with ten placeholder pages, so More is always exercised.

**The masthead.** `AppClassic masthead`: `display` (the display voice, no description: MEDIA,
CURVES) or `mono` (the mono title with its description), is the app's ONE header voice, read from
context by every page inside: `PageHeader`, the Hub's Home and Settings, `CatalogPage`, a tool's
own title. **No default** (the user, revising D3): unset, every page renders as its own props say,
so a bump moves nobody's headers, fxr, mirror, monitor stay mono. A Catalog with no Shell takes
`header.masthead` itself. A page that overrides the app's voice is the thing the render gate is
for. **Superseded for `PageHeader` 2026-10-18** (kol-component 0.276.0): it ignores the masthead and
renders the one Round 11 header; `CatalogPage`, the Hub's pages, Settings, Dev and the `studio` step's create page
default to its `app` level (display-01 at 46 / 60, kol-shell 0.72.0, kol-component 0.279.0).

**The Hub is opt-in, page by page.** `AppClassic step="pages"` = the Shell + the standard pages around a tool:

| page | prop | without it |
|---|---|---|
| Home (a `CatalogPage` on `preset="app"`, drawn by `HubHome` from DATA: `files` (with `tags` and `details`), the handlers, `filterGroups`, `action` (HubHomeContract, 2026-10-23) no `toCard`, no passthrough, files only, the app row three across; the cog opens the file's info rail; see [[16-app-anatomy\|app anatomy]]; signed out, `HubLanding`: over an intro stage its chrome fades in on the stage's `onIntroBreath`, kol-shell 0.99.0) (the mark goes here) | `home` | no Home: `homePath` renders the tool and the mark goes there (media-hub: the column browser IS the app) |
| Settings, pinned at the rail's foot (three tiers, opt-in (2026-10-23): the rail (default; `SettingsPanel` over `sections` as TYPED rows) `type: 'choice' | 'switch'`, a text `value`, a section's `note`; the Hub draws every control and string, no JSX reaches it (2026-10-24); the tab row is exactly Settings, Shortcuts, About, Docs, the three drawn by the Hub on every app, no app tab, the rail is exported as `HubSettingsRail` (2026-10-29), which kol-workshop's `ShellLayout` opens too; the theme toggle (kol-framework's, drawn by the Hub) and a live reset, the theme back to the system, then the app's, in its footer; no route), `page: true` (`HubSettings` at `settingsPath`, two columns from `lg`, no filter bar, the gear opens the drawer), `filters: true` (the page keeps its filter bar, tabs and search) | `settings` | no row, no route, no `,` key |
| the shortcuts sheet, every section open on arrival and Collapse all folding them (2026-10-23) | `shortcuts` + `shortcutsKey` (`s`; `null` = off) | an empty sheet |
| the walkthrough | `walkthrough` (Home's button) | no button |
| the search modal on ⌘K / Ctrl+K, one `CommandOverlay` over Files (Home's `files`, Enter opens), Pages (the rail) and Shortcuts (the keymap as folds, every one open on arrival, the footer reading Collapse all) (2026-10-23) | always on; `home.files` fills Files | Pages and Shortcuts only |
| Media, a row at the rail's foot opening `MediaLibrary variant="picker"` (the column browser with the preview pane, Cancel and Use, mirror's) over the app's client (2026-10-23) | `media` (`{ client, accept?, onSelect? }`) | no row |
| Sign in, the user row at the foot (a person while out, a cloud while in); the Hub asks in the DS dialog: the password prompt, then `onPress(password)`; signed in, the sign-out confirm, then `onPress(null)` (fxr's flow, 2026-10-23) | `signIn` (`{ signedIn, onPress(password \| null), page? }`: `page`, a path or a function, sends every Sign in the Hub draws to the app's own page instead, 2026-10-29) | no row |

The Hub mounts `ModalProvider` (2026-10-23): the file rail's Delete confirm, the Rename prompt and the Sign in
prompt are the DS dialog on every Hub; a consumer's own provider above it keeps working.

When a tool sits in a Hub, its own settings gear hands over to the Hub's page (`onOpenSettings`):
one settings object, one place. Alone, a tool keeps its gear.

No `kol-helper-*` on a sentence: `pnpm validate:helper-text` (in `pnpm validate`, 2026-10-23) fails on an element
whose literal class carries a helper and whose own literal text runs five words, holds a sentence break or ends with a
period, or on a helper told to wrap ([[../01-foundations/03-typography|typography]], the fault line).

Every exported view has to be mounted somewhere a person can open it: `pnpm validate:views`
(V1). A Shell feature with no app to show it on is a feature nobody checks.

**One header, collapse-v / collapse-h** (kol-shell 0.129.0, needs kol-component 0.376.0): PropertyRail's header is `Header variant="property"`, expand (`onExpand`), collapse-h (`onCollapseH`, the panel button; `onCollapse` deprecated), collapse-v (`collapsibleV`, `collapsedV`, `defaultCollapsedV`, `onCollapseV`; the fold names deprecated). RailTrigger's menu header draws the same title and close. `Header` left kol-component 2026-12-25; no part here draws PropertyRail's.

**The tool bars now** (plan-2026-12-19-button-seven-looks 7.6 to 7.8, unreleased): `ToolRail` is the dock only, across or down, 48 or 32 thick, and `Transport` is its own part. `variant="dock"` does nothing.

**The kolbox look** (W31.2 batch 5, 2026-11-18): `ToolRail variant="kolbox"` is kolbox's tool dock (the panel fill at
radius 12 on `.kol-overlay-surface`, a tool's `more` behind its 12 chevron with `onVariants`, `end` after a rule; its tools
`ToolSplit`s); `CatalogPage` and `CatalogGrid` take the look for kolbox's file browser and its top rail's
document title. See the [[29-chassis|Chassis]]. `MenuBar variant="kolbox"` (Folio on kolbox, 2026-11-22) is
kolbox's own menu bar, retired from its top rail in round 3 and carried back: 56 on the panel fill, 16 in, the rails'
line under it, triggers at the kolbox control height in the label role, the field fill while open; its lists are `Menu
variant="kolbox"` from Menu's own `items`; Folio's words, `menus` and `children` (at the right).

**The folio look** (Folio migration batch D, 2026-11-22): `ToolRail variant="folio"` is Folio's toolbar row under the menus
(56 high, 56 in, a rule under it, its tools as `children`).

**Windows and the collapsing transport** (kol-shell 0.131.0, needs kol-component 0.378.0, plan-2026-11-12-one-header W10.1, W11): PropertyRail `windows`, `[{ id, title, kind, sections, children, footer, defaultCollapsedV, … }]` renders the Rail as a stack of separate RailFloat windows, 24 apart, each collapsing alone, the stack scrolling only when they outgrow it; `kind` is the title's quiet second text. Collapsible sections are LabeledControlSection's own `collapsible` (the chevron at the head's right end) and no section pads itself.

**RailFloat retired** (2026-12-16, plan-2026-12-16-minimized-ui 3.1): kol-component no longer exports `RailFloat` and kol-shell no longer re-exports it; `RailHeader` stays. The entries below that name it are history.

**Family-prefix renames** (kol-shell 0.127.0, needs kol-component 0.373.0): kol-shell re-exports `RailFloat` and `RailHeader` (FloatModule / FloatModuleHeader keep as deprecated aliases) and PropertyRail draws on RailFloat. The float menu joins the Menu family: `MoreSheet.jsx` is `MenuFloat.jsx`, `FloatMenu` is `MenuFloat`, `MoreRows` is `MenuFloatRows` (internal, not exported, so no aliases). Both left in kol-component 0.463.0: a menu's rows are `MenuList`.

**Out since 2026-12-25:** `DocumentCapsule`, `TopControlsBar`, `PanelsRestore`, `RailFlyout`, `PeriodNav`, `FooterStrip`, `SceneBreadcrumb` and `ZoomReadout`, named in the two paragraphs below, left the package; their replacements are in [[../../operations/01-release/04-retirements|Retirements]].

**Off float, 2026-12-13** (kol-shell 0.160.0, plan-2026-12-13-component-families 6.1): `TopControlsBar`, `RailFlyout` and `PeriodNav` are bars on the secondary surface with the line at radius 4, and `FooterStrip` is `kol-mono-12`; `surface` does nothing on these. DocumentCapsule's default look is a bar too, radius 4 with its menu card on the same surface (kol-shell 0.161.0, 6.7); FloatActionMenu keeps the float look, the round inverted button.

**The float chrome** (float left 2026-11-27: `FloatLayout` and every `variant="float"` look are gone, the parts below render their default; `AppFloatNav` left in kol-shell 0.179.0, its transport is `Transport`; kol-shell 0.101.0, float-everything W5, W9, 2026-11-04, the gap map's rows 63–81 and 129–144 in kol-float--style). The editor's and the workspace's chrome on the float tokens, each boxed part on its `surface` (`solid` default, `glass-dark`, `glass-light`, kol-theme's `.kol-float-*`), every control on it a kol-component float Button: nothing forked, the sheet is the only new chrome. The editor: `ToolRail` (52 capsule, 40 slots, the armed tool lit `--kol-fg-16`, each named beside it by the float Tooltip with its key), `PropertyRail` (the 272 inspector: header + ⇥, chip tabs, the selected object, sections of two-up Input float, MenuDropdown, Slider float, Switch float), `AppFloatNav variant="transport" timecode` (`Timecode` inside the pill after the slots, TabsRow's `trailing`, kol-shell 0.101.1 on kol-component 0.335.0; the slots keep their places, the pill grows rightward), `DocumentCapsule` (←; name ▾, a `MenuTrigger variant="float"`, clear at rest, lit while open, its float menu; the status, with `statusIcon`, `check` + Saved, drawn as an Icon, never a text ✓), `GlobalActions` (undo, redo, Export, account), `ZoomReadout`, `SceneBreadcrumb`, `CanvasHint`, `SelectionMeasure` (the handles, the label, the size cap, optional since 0.102.1: no `width`/`height`, handles alone). The workspace: `TopControlsBar` (one 64 bar: document, tabs, search, `PanelsRestore`, the action), `ReaderBar` + `ProgressDock` (the reader's top and foot). The rail: `RailTrigger` (the hidden state, a 44 float button and the breadcrumb; a press opens the whole nav as a float card, the More sheet's rows), `RailFlyout` (a section's children beside a 72 rail, 34 rows on `--kol-float-list-r` with counts; `anchor` hangs it off a row), `RailDisplayControls` (ThemeToggle over Collapse, Hide), `AccountFooter`, `StatusStrip`, `Breadcrumb`, `FooterStrip`, `PeriodNav`, `DataStatus`. Today's shell is untouched: the float is opt-in, part by part. **FloatLayout** (kol-shell 0.102.0, float-views W1.1) is the float's page frame, assembled from these parts: the float NavRail in three states (`expanded` 280, `collapsed` 72 with RailFlyout on hover, `hidden` 0 with RailTrigger), the TopControlsBar, the content and one `inspector` slot; PanelsRestore shows exactly while the nav or the inspector is hidden and restores it as it was. `defaultExpanded` (0.102.1) opens nav sections at mount. **0.103.0 (float-operational W1, W4.2):** `bottom` is a bottom Rail under the content AND the inspector (24 below, its own height; record float's filter capsule + Task index dock, 9:14340), `eyebrow` a line in the 40 under the bar that takes no height (WORKSPACE / TASKS); `AppFloatNav variant="transport" inline` is the desktop capsule (9:8791: 48 tall, float Buttons 36 four apart, the Timecode inside; the phone pill below md); PropertyRail's tabs are TabsRow float `xs` (26), the `tab` value the lit chip. `apps/float` runs on it. **0.104.0 (float-figma-review W3.5):** `GlobalActions` draws redo with kol-icons `redo`, the mirror of `undo`; `SelectionMeasure` draws its 1px outline on oq-64 with the handles centred on it (eight 6 with a size cap, four 4 without). **0.105.0 (RailShortcutsAllFrames, FloatRailOverlayShadowRestore):** the rail keys (`\` expand ↔ collapse, `⇧\` hide ↔ show) on AppClassic, FloatLayout and kol-framework's SiteLayout through one prop, `railKeys` (`railToggleKey` the alias for `hide`; the Hub lists them as Rail); `FloatLayout railMode="overlay"` floats the nav over the content at the 24 inset so expand, collapse and hide never move the page (`push`, the default, as before); RailTrigger's card ends on a **Show navigation** row (`onRestore`) that brings the rail back as it was; the float NavRail wears `--kol-shadow-float` at 280 and 72. **0.109.0 (plan-2026-11-05-float-editor W1):** `MenuBar` (the app's menu bar inside the browser, above the app (his Section 5): the app's name, `menus` and `end` as data on kol-component's `Menu` parts, ← / → between open menus, Esc closes; `ToolRail more`) a 36 ⋮ circle 16 under the rail opening a float list beside it (Hand, Zoom, Fill / stroke, Reset colours); ToolRail's slots, GlobalActions' undo, redo and DocumentCapsule's ← at full ink (oq-96, his frame; the ghost's oq-48 read as disabled); `Breadcrumb` in the hint role, the root crumb at the emphasis ink and the rest oq-48 (his "FXR / Editor / Still in motion"). **0.110.0 (plan-2026-11-05-float-editor W2):** MenuBar's triggers are 26 line boxes (leading 26: a 13 line box in a 26 pill started on a half pixel and the labels rode high; cap centre on the pill centre in Chromium and Firefox); `ToolRail orientation="horizontal"` is the phone's tool row (names above); DocumentCapsule's ▾ opens its `menuItems` again (an `onClick={undefined}` had wiped the popover's press). **0.111.0 (plan-2026-11-05-float-editor W2b):** `MenuBar variant="capsule"`, his phone menu capsule (frame 06, 19:9544): the menus on a float sheet, caps triggers in the float label role with a 10 chevron; the bar's keys and lists unchanged. **0.112.0 (plan-2026-11-05-float-editor W7.6):** PropertyRail carries a tool Rail (`onExpand` (the ↗ to the tool's expanded form), `collapsible` sections (chevron, title, `meta`), `labeled` rows (a 110 label column, the control right) and `subhead` rows, a `footer`, and `density="compact"` (8 between rows, 24 before a section)) the design editor's generator Rails. **0.121.0 (plan-2026-11-12-float-system W2):** PropertyRail is a module of the float spec (out since 2026-11-27): `wide` the 352 module (`--kol-float-module-w-wide`), the inspector `--kol-float-module-w` by default; every labelled row is kol-component's `LabeledControl variant="float"`, the Slider float bare under it. **0.123.0 (W4.1):** the sheet, header, fold and folded pill are kol-component's `RailFloat` (re-exported here), the one shell NavRail float and ReadingContents draw on too; the body scrolls under the header. **0.125.0 (plan-2026-11-12-float-rails-figma W8.1 and W10.1):** the selected object's line is kol-component's `LayerRow variant="head"`; every section, collapsible ones included, and every `subhead` with the rows under it is a float `LabeledControlSection`; `RailHeader` is re-exported beside `RailFloat`.

## Stays per-app

Domain surfaces (rack, studio, detail pages), accent bindings, product names,
logomark files, nav arrays, walkthrough/shortcut/settings **content**,
touch-device gates. Data and copy are consumer-injected: the set never
fetches.

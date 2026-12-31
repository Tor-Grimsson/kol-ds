# @kolkrabbi/kol-dashboards

## 0.35.0: 2026-12-31

- `ProportionBar joined`: the thin bar's parts touch and its ends are round.

## 0.34.0: 2026-12-30

- Every chart and `RankedList` take `play` and `hidden`: a chart held at nothing, then its entry. TrendChart draws its line, RankedList grows its bars, the rest uncover from the left. Nothing moves under reduced motion.
- `CalendarHeatmap`: `onPick`, `colorOf`, `year` and `bands`; the day's label takes a function. With `onPick` a counted day is a button.
- `RadialBars` (new): bars round a dial, the first at 12 o'clock, with `shade`, `ticks`, `colorOf`, `onPick`.
- `LineageChart` (new): chains of ids over time, one row an id, with `ends`, `colorOf`, `from`, `to`, `onPick`.

## 0.33.0: 2026-12-29

- CHANGE OF LOOK: `DashboardBar`'s mobile row has the shared mobile sizes, and `ChartHead`'s dots lie flat on mobile.
- Needs kol-component 0.475.0 and kol-theme 0.315.0.

## 0.32.0: 2026-12-29

- BREAKING: `DashboardWall` has no hover buttons and no `status`. `pages` and `onPage` still answer the keys 1 to 9.
- Needs kol-theme 0.314.0.

## 0.31.0: 2026-12-29

- `DashboardBar` (new): a dashboard's count, filter, dates and menu on one row, each button with a fill.
- `ChartHead` on mobile is the chart's title with one menu for the views and the series. It takes `seriesView`.
- `formatRange` takes a second argument; `false` leaves the years out.
- Needs kol-component 0.473.0 and kol-theme 0.313.0.

## 0.30.0: 2026-12-27

- `StatTiles` takes `size="xl"`, a page's headline figures at 32 with no lines between, and a tile takes `mark`, a node in the dot's place.

## 0.29.0: 2026-12-26

- BREAKING: `DashTooltip` and `useChartTooltip` are gone. The charts' label is kol-component's `Tooltip`, 18 from the pointer, and a tap opens it.
- `ProportionBar` takes `variant="labelled"`: as tall as a control, each part's percent and label inside it, `label` and `count` over it, and a segment's `ink`.
- `TopStats` takes `columns`; a `RankedList` column takes `width`; `TrendChart` no longer fails on a press without `onPick`, and its tooltip dot takes the chart's colour.
- Needs kol-component 0.466.0 and kol-theme 0.307.0.
- `ProportionBar variant="labelled"` rounds with `--kol-radius-8`.
- `ProportionBar variant="labelled"`: the words stand 12 in from each end (4 before).
- `TopStats variant="colour"` takes `foot`, a quiet line under the chart.
- `StatTiles`: a tile's label wraps under 768.

## 0.28.1: 2026-12-25

- Cards read `--kol-ui-card`, the new name of `--kol-dash-card-bg`, at the same colour. The old name is gone, with no alias, so take it with kol-theme 0.306.2: 0.28.0 on that theme draws its Card on `--kol-surface-secondary`.

## 0.28.0: 2026-12-25

- BREAKING: `CalendarIcon`, `Candlestick`, `CaptureCard`, `ContinueCard`, `DashAlertCard`, `DashSlotCard`, `LiveCard`, `MetricsDashboard`, `SectionHead` and `SourceCard` are gone. What to write instead is in `docs/operations/01-release/04-retirements.md`.
- BREAKING: `ChangeBadge`, `ChartWithLegend`, `ColorKey`, `DashFeaturedCard`, `DashListCard`, `DashTableCard`, `GoalsTable`, `MetricTiles`, `ProjectCard`, `RecordsTable` and `WeeklyBars` are a prop of another part now; the same page has the prop for each.
- DashChartCard takes `metricLabel`, its number large at the right, and `items`, rows in place of a chart, with `variant` for the rows.
- Legend takes `variant="dots"`, StatTiles `variant="metric"`, RankedList `columns` and Histogram `current`.
- DeltaBadge takes `lowerIsBetter`, and has no arrow and no colour when nothing moved.

## 0.27.0: 2026-12-21

- BREAKING: the old names are gone: `SegmentBar`. Each one's replacement is in `docs/operations/01-release/04-retirements.md` under Dropped 2026-12-20.
- The item window's fields are LabeledControls.
- Its search fields are `<Input type="search">`.
- Needs the kol-component and kol-theme released with it.

## 0.26.1: 2026-12-19

- The item window's Delete is `variant="danger"`, Button's name for the red look again.
- CaptureCard's and SourceCard's buttons are the grey fill, not the sunken one. The tables and tiles are pressed through `ButtonBase`; they look the same.
- Needs kol-component >=0.459.0 and kol-theme >=0.300.0.

## 0.26.0: 2026-12-19

- Peers: `@kolkrabbi/kol-component` >=0.457.0, `@kolkrabbi/kol-theme` >=0.298.0.
- `DashboardWall`: Folio's dashboard as one screen for a big monitor (DashboardWall, plan-2026-12-16-small-kol-code 6.4): Today, Now, Pulse, the week and the projects, every item from the keys with ten seconds to undo a delete, `late` and `signedOut` per block, and wall mode (full screen, a screen wake lock, the pointer hidden, dimmed in the evening, a small shift every three minutes). Changes come as `(kind, next, prev)`. Needs kol-theme unreleased.

## 0.25.0: 2026-12-17

- `SegmentBar` retires into `ProportionBar`: the name is a deprecated alias of ProportionBar and goes in a later release; its `total` prop is gone.
- JourneyExplorer's columns go down to 176 wide, so three fit side by side in a 540-wide box.
- Histogram thins its labels by width, so none collide or clip.
- Card head rows read `--kol-ctl-xs`.
- Cards read `--kol-dash-card-bg`, so they stand a step from the page in kolbox light.
- Its view switches are `ToggleGroup`, its tick boxes `Checkbox`. Needs kol-component 0.456.0 and kol-theme 0.297.0.
- `SectionHead`'s focus ring is the one outline every control has, on Tab only.

## 0.24.0: 2026-12-14

- `GridCard` takes an `id`, for a rail that scrolls to the card (plan-2026-12-14-database-on-fxr W7).

## 0.23.3: 2026-12-13

- ProjectCard names `tone="primary"` where it wrote its alias `grey`; the same paint (plan-2026-12-13-checks-that-see W3).

## 0.23.2: 2026-12-13

- TrendChart's and WorldMap's hover cards read `--kol-shadow-float` instead of `shadow-lg` (plan-2026-12-13-shadows-and-effects W2).

## 0.23.1: 2026-12-13

- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.23.0: 2026-12-13

- **ProgressLine off float** (plan-2026-12-13-component-families 6.1): its label, percentage and note are `kol-mono-12`, which follows the Style, and the track has square ends. ProjectCard, ContinueCard and PositionBlock draw it.

## 0.22.0: 2026-12-13

- **The card ground on KOL's tokens** (plan-2026-12-13-component-families 6.1): `SHEET` is radius 4, `WELL` the field fill, `PRESS` the focus ring; KanbanColumn, TaskCard and ProjectCard redrawn (chips are `Tag`, type `kol-mono-*`). SourceCard, ContinueCard, CaptureCard and LiveCard take the new ground too.

## 0.21.0: 2026-12-13

- **BREAKING: 6 unused cards removed** (plan-2026-12-13-component-families W4): AssetRow, CoverTile, FoldedHead, LinkCard, NoteCard, PositionBlock. Nothing in the estate imported them.
- **LiveCard draws LiveDot** for its count and unit (it drew its own copy of LiveDot's row); same words, LiveDot's type (needs kol-component 0.438.0).

## 0.20.0: 2026-12-12

- **Mono follows the Style (look, Kolbox only).** Every place that wrote JetBrains Mono itself (Tailwind `font-mono`, `font-family: var(--kol-font-family-mono)`) reads `var(--kol-type-text-font, var(--kol-font-family-mono))`: mono on Default as before, Kolbox's sans on Kolbox (needs kol-theme 0.277.0). AsciiCursor and Folio's Writer keep mono, their layout is fixed-width.

## 0.19.1: 2026-12-06

- `Card`'s tab label carries its type on its own element inside the Button, where a type class on the Button fought the size's own. Drawn the same.

## 0.19.0: 2026-12-05

Needs kol-theme ≥ 0.252.0 (peer floor raised: the `--kol-app-*` tokens live there).

- **The float style's names are `app`:** the cards, `Legend` and `WeeklyBars` wear `kol-app-*` classes and read `--kol-app-*` where they used the `float` names; the cards' shared module `cards/_shared/float.js` is `cards/_shared/card.js`, the same three exports (package-internal, not exported, so no alias). Names only: nothing renders differently.

## 0.18.0: 2026-11-27

- **BREAKING: float is out** (ARCHITECTURE §8, 2026-11-27, no aliases). `FloatCard` is gone; `Card`, `StatTiles`, `RankedList` and `LineChart` lose `variant="float"` and its float-only props.

## 0.17.0: 2026-11-12

plan-2026-11-12-one-header W2.1 leftovers:
- **`Card`, `SectionHead`**: `collapsedV`, `onCollapseV`, `defaultCollapsedV` (collapse-v, as the Rails); `folded`, `onFold`, `defaultFolded` still accepted, deprecated.
- **`FoldedHead`**'s ⌄ is 12 (`--kol-float-chev-sm`, was the lg 16).

## 0.16.0: 2026-11-12

plan-2026-11-12-float-system W3: needs kol-theme ≥0.218.0:
- `FoldedHead`'s chevron reads `--kol-float-chev-lg` (16, unchanged in size).

## 0.15.0: 2026-11-08

- **`DetailsOverlay` draws its panel through `ModalShell`** (plan-2026-11-08-modal-system 1.1): the lift surface and the one modal radius (4px), where it drew `kol-overlay-panel` itself. Content and copy unchanged. Peer `@kolkrabbi/kol-component` >=0.356.0.

## 0.14.0: 2026-11-08

- Renders `IconLoader` (kol-icons' `Icon`, renamed; `Icon` is its deprecated alias). Peer `@kolkrabbi/kol-icons` >=0.68.0.

## 0.12.0: 2026-11-04

- **The metric page's parts** (plan-2026-11-04-float-figma-review W5.1). What apps/metric drew itself is exported, each with props for its data and no baked fixture: **`TopStats`** (`variant` plausible | colour, `items`, the chart as `children`) with **`MetricTiles`**, **`ChartHead`**, **`ChangeBadge`**, **`DeltaBadge`**; **`TrendChart`** (the fitted line chart, `multi` for combined series) with **`ChartWithLegend`**; **`Behaviours`** (owns the tab, its children are a function) with **`GoalsTable`**, **`FunnelChart`**, **`JourneyExplorer`**; **`WorldMap`** (shapes built in, `rows` + `onFilter`) and `REGION_NAMES`; **`ColorKey`**, **`RecordsTable`**, **`SegmentBar`**, **`CalendarIcon`**. The series formatters `formatCount`, `formatDuration`, `formatRange`, `formatBucket`, `formatTick` are exported too. Carried class for class; apps/metric renders pixel-identical. Not published.

## 0.11.0: 2026-11-04

- **The record dashboard's source and capture cards** (plan-2026-11-04-float-views W3.2, kol-float--style 13:5037). **`SourceCard`** takes `meta` (mono, at the title's right ("4 items") and `children` (its rows under the head, `TaskCard size="sm"`)) a healthy source that lists what it holds. **`CaptureCard`** draws the 5:3 frame only when `image` or `src` is given (a text capture from a list source has none), and takes `onPrev` (←) and `action` + `onAction` (a labelled float button: "Archive"); with either, the moves sit in their own row under the meta. Existing calls (an image + `onNext`) render as before. Not published.

## 0.10.0: 2026-11-04

- **Float, all of it: W7 cards + tiles and W10 charts** (plan-2026-11-04-float-everything; the gap map's rows 95–114 and 153–157, each built to the exploration piece). Needs kol-theme ≥ 0.211.0 (the float tokens, Inter and the `kol-float-*` roles). The float look: a 20 sheet (`--kol-float-menu-r`) on the secondary surface, Inter through the float type roles and JetBrains Mono for numbers, no rim, selection at fg-16, the 2px focus ring, hover fg-08.
  - **`variant="float"`** on **`Card`** (`count`, `meta`, `description`, `value`, `onFold` + `folded`, `addLabel` + `onAdd`; the group card, the card with options + fold, the collapsed group), **`StatTiles`** (lg: the stat tile with `delta`, `note` and a `spark` sparkline; sm: the small metric tile with its window), **`RankedList`** (Inter rows, the 8 round bar) and **`LineChart`** (`tabs` + `tab` + `onTab` metric selector, `legend` + `interval`, the y scale with grid rules, a `dashed` series, `peak`; the record card form is `Card variant="float"` around it).
  - **New cards:** `SectionHead` (a float card's head: title, count, meta, value, controls, fold), `FoldedHead` (the folded pill), `FloatCard` (the glass recipe sheet), `TaskCard` (checkbox, title, group, date pill, chip; `size` sm for a group's rows, `selected`), `SourceCard`, `CaptureCard`, `KanbanColumn`, `ProjectCard`, `LinkCard`, `CoverTile`, `ContinueCard`, `AssetRow`, `LiveCard` (its live dot drawn inline until W2's LiveDot lands), `NoteCard`, `PositionBlock`.
  - **New charts:** `Legend` (`items` `{ label, color?, dashed? }` + `interval`), `WeeklyBars` (`weeks` `{ count, label, current? }`), `ProportionBar` (`segments` `{ value, color?, label? }` down the ink ladder). `Sparkline` takes `strokeWidth` and no longer calls a hook after its empty-data return.
  - Shared inside the package: `cards/_shared/float.js` (the sheet's classes) and `cards/_shared/ProgressLine.jsx` (the 4 / 6px progress line of ProjectCard, ContinueCard, PositionBlock). No new CSS: every float value is a kol-theme token worn inline.

## 0.9.0: 2026-11-03

- **The card set** (DashboardCardSet, kol-website): metric's cards, carried class for class from its app code, general enough for a dashboard that is not analytics. **`Card`**: one header for a single `title`, a `tabs` row and a tab with `options` (a `Menu`), `controls` + `onExpand` on the right, `footLeft` / `footRight`; `Card.Head` is the header alone. **`RankedList`**: rows of any `{ label, value, icon?, display?, prev?, disabled? }`, a column head, `onPick(row)`, `limit`, `empty` / `loading`. **`StatTiles`**: static or selectable (`selected` + `onSelect`) number tiles, any count, `size` sm (in a card body) or lg (a section's head). **`DetailsOverlay`**, the expanded table: search, sortable columns. Phone rules built in (min-width steps): tabs 12 apart, row labels 14 under md and two lines, rows 36 apart, tiles 2 across, values 20 → 24. Peer `kol-component` ≥ 0.323.0 (`Menu`).

## 0.8.0: 2026-11-03

- **`CalendarHeatmap weeks`** (BareButtonTouchRung, kol-website metric): the number of week columns, the last one `end`'s week (default 53, output unchanged). Month labels stay over their first week, so a phone can show the last 26 weeks without a sideways scroller.

## 0.7.1: 2026-10-31

- **`CalendarHeatmap` month labels** (kol-website metric): a label within two week-columns of the next month's is skipped, so a first month with one week no longer prints "OctNov".

## 0.7.0: 2026-10-31

- **One tooltip** (user 2026-10-31: *"what is this tooltip/popover? not ours?"*). `DashTooltip` renders KOL's `.kol-tooltip` (mono 11, the tooltip surface + oq-08 hairline); `.dash-tooltip` keeps only the chart's placement. **`Heatmap colTick`**: every Nth column label on the axis, the full label in the tooltip, so a sparse axis never reads "C10" on hover.

## 0.6.0: 2026-10-31

- **MetricDashboardUpstream** (kol-website metric's /demo-11). **`Heatmap variant="dots"`**: each cell a dot whose area follows the value in the scale's first colour, an empty cell a 2px speck; its labels kol-helper-10 at fg-48, the hours on the grid's own columns, the day labels stopping where the dots stop. Default `cells` unchanged. **`fill`** is a flex share (`flex-1 min-h-0`), not `h-full`: Firefox resolved the percentage differently and pushed a card's foot into its padding. New **`CalendarHeatmap`** (a year of days as GitHub's contributions: weeks across, Mon–Sun down, month labels, five steps of `color`) and **`CalendarScale`** (its Less → More key). Hover shows the chart's `DashTooltip` (the copy's native `title` is not carried).

## 0.5.1: 2026-10-28

- **Relative imports name their file** (WebsiteFrameDuplicateModules, kol-website): every `./x` import now carries its extension. Vite serves raw source by the URL it was imported with, so `./Ctx` and `./Ctx.jsx` were two modules in dev and a provider and its hook held two contexts. `validate-relative-imports` keeps it from coming back. No behaviour change.

## 0.5.0: 2026-10-09

- **Phone layout for `MetricsDashboard`** (kol-website, measured at 390): the section tabs scroll sideways inside their own strip; below md the deploy timeline takes its own line under the range control, and the status line drops the build duration so the ref has room. Desk unchanged. Pairs with kol-theme 0.172.0.

## 0.4.3: 2026-09-30

- Comments only: one spelling, `color`.

## 0.4.2: 2026-09-25

- **`DashStackedBarCard` legend ink takes `oq-64`, not `fg-64`**: the icon-ink law
  (icons and glyph plates take `oq-*`; translucent `fg` shows overlaps). Sat in the tree
  unpublished since 2026-09-23.

## 0.4.1: 2026-09-01

- **CardHeader's subtitle wears `.dash-lede`**: 0.4.0 pointed it at
  `.dash-subtitle`, a name that was already the pack's 16 → 22 medium
  sub-heading. Needs kol-theme 0.120.1. 0.4.0 is deprecated.
  (DashDetailWrapsWithoutLeading follow-up)

> Started 2026-08-14 at 0.2.2: earlier versions shipped without entries (that history
> lives in the repo's session logs). From here every publish adds an entry, and
> breaking or global-surface changes are flagged **BREAKING**.

## 0.4.0: 2026-09-01

- **CardHeader's subtitle wears `.dash-subtitle`, not `.dash-detail`**: the
  subtitle is a sentence that wraps, and dash-detail is line-height-1
  single-line chrome; at 390 every card subtitle rendered three lines with no
  leading. Footers and labels keep dash-detail. Needs kol-theme 0.120.0.
  (DashDetailWrapsWithoutLeading, kol-chess)

## 0.3.0: 2026-08-31

- `DashTableCard` renders the `badge` it accepts. It had destructured the prop
  and called `CardHeader` with three arguments, so `<DashTableCard badge={…} />`
  rendered nothing and warned about nothing. It now wears `DashListCard`'s
  shape, header and badge in a `justify-between` row, so the four cards that
  take a badge place it the same way. `badge` is CONTENT, not a node: the card
  wraps it in `<Badge>`, matching `DashListCard`/`DashChartCard`/`DashFeaturedCard`.
- Call sites that pass no `badge` are unchanged: the wrapper is inert.

## 0.2.3: 2026-08-15

- `CardHeader` and `DashStackedBarCard` ink their icons on the opaque tier
  (`text-oq-88`, was `text-fg-88`). A translucent stroke stacks alpha where the
  glyph self-overlaps.

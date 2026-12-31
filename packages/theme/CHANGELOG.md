# @kolkrabbi/kol-theme

## 0.324.0: 2026-12-31

- `EffectSourceCard` is hidden while `MediaPicker` is open.
- `--kol-overlay-caret-mark`, the triangles of `OverlayCaret variant="type"`, under Kolbox.

## 0.323.0: 2026-12-31

- Change of look: `:root` sets `-webkit-font-smoothing: antialiased` and `-moz-osx-font-smoothing: grayscale`, so every app draws the same thinner text on a Mac. An app's own `antialiased` class comes out.

## 0.322.0: 2026-12-31

- Change of look: the rail head's place chip is quiet text at rest; the fill and the strong ink come on hover and on focus.
- `OverlayName`.

## 0.321.0: 2026-12-31

- The rail head's place chip (`kol-rail-header-place`).

## 0.320.0: 2026-12-31

- `Toggle variant="boxed"`: a 24 square with a 1 px line and 2 px corners.
- `ControlGroup variant="joined"`: the slider and its number as one field, the track 6 high, its lit part in the accent.
- `LightPad`: the pad, its lit corner and its light.
- `LabeledControl`: the `readout` and `sentence` rows.
- Change of look: a `RailHeader file` name that can be edited is 13 on 22 in Kolbox. The field rule had made it 11.
- The slider's handle sits on the middle of a track of any height.
- BREAKING, change of look: the chevron of a button, a split button, a menu trigger and a dropdown is 6 at desk, the size of the chevron in the rails. It was 8. On a phone all of them are 12.

## 0.319.0: 2026-12-31

- BREAKING, change of look: on mobile every field's text is 16 on 20, the fields between arrows too (they were 14). Nothing zooms on focus.
- `ControlSlider` paints its track from `--kol-slider-paint` (the `track` prop).
- `DropZone`: its label's type, `.kol-drop-zone-label`.
- `data-phone-bars-hidden` on a phone screen hides `[data-phone-top]`, `[data-phone-rail]` and `[data-mobile-tab-bar]`.
- Tree rows in a window are 44 high on mobile.
- `ModalDialog` with `line` and its own `data-theme` takes that theme's inks.
- Terminal: the text is 14 on 1.6, caps 14, the aside 19. See kol-terminal.
- Gone, unused: the `[data-kolbox-popover]:has([data-window="settings"])` rules, `.kol-btn--kolbox`, `.kol-input--kolbox`, `.kol-icon-btn--kolbox`.
- `.kol-home-rail-foot::before` is deprecated: a docked `Rail` draws its own foot line.

## 0.318.0: 2026-12-31

- Change of look: `TabsRow variant="track" choice` draws the picked cell darker than the track in dark, edge to edge, with a 1 px line.
- Change of look: `Checkbox` fills a little on hover, and is the accent with a white tick when on, `variant="media"` included.
- Change of look: `Switch` has a 1 px line, an oval knob, a lighter fill on hover and on press, and the accent when on. `touch` is unchanged.
- Fix: `Switch size="xs"` is 20 by 12. It drew at 28 by 16.
- New `.kol-menu-foot`, `.kol-menu-check--start`, `.kol-menu-checkbox`, `.kol-menu-select--ticked`.
- New `.kol-overlay-mark`. `.kol-mesh-point` and `.kol-control-gradient-dot` are old names kept for the window; nothing in kol-component draws them.
- The slider track can fill from a point other than its low end.
- `.kol-media-ring` is an old name kept for the window: `ContentMedia` draws its hairline with `Output`.

## 0.317.0: 2026-12-30

- `.kol-card-feature-visual`, `.kol-card-feature--text` and `.kol-doc-code` are old names: their parts are retired. `--kol-surface-absolute-split` is gone; nothing read it.
- `.kol-transport-length` (new): the type of Transport's length.
- `.kol-database-type` is an old name: Database no longer writes it.
- `--kol-row-fill` (new): 4% of the ink over whatever ground a row is on. CHANGE OF LOOK: a row's hover, stripe and grey picked state use it in `Table`, the file list, tree rows, nav rows, the Files browser, the plain rail, the timeline and the layer stack, in place of `--kol-ui-field`, which in Kolbox is a solid grey mixed over `--kol-ui-base`.
- CHANGE OF LOOK: Database's grid has no stripe and takes Table's hover.

## 0.316.1: 2026-12-30

- CHANGE OF LOOK: a table row's fill stays inside the table, in `simple` too, whose first and last cells have their 8 at the outer edges again.
- CHANGE OF LOOK: the hover, footer and picked fills are one fill at half strength. Hover adds to a footer or a picked row.

## 0.316.0: 2026-12-29

- CHANGE OF LOOK: a table's cells have 8 round them, where they had 12 by 16. The head is 40 high. Text stands in the middle of its row, where it stood at the top.
- CHANGE OF LOOK: no lines between a table's columns and no fill on its head. The `default` look is the box, now with a corner of 8; `simple` is the same table without the box.
- CHANGE OF LOOK: a table's row lights under the pointer, and its footer has a fill.
- A picked row (`data-selected`) has a fill. A caption can stand under the table. A column can end on the right edge.
- A code chip in a table cell is no taller than the line, so wrapped lines are evenly spaced.
- `compact` is a head of 32 and cells of 4 by 8.

## 0.315.1: 2026-12-29

- An open dropdown looks as it does closed: no fill on a button with a chevron, or on Home's name, while its menu is open.

## 0.315.0: 2026-12-29

- BREAKING: `--kol-float-label-w` is gone; nothing read it.
- `.kol-phone-nav-scrim` is deprecated: More opens the small menu.
- CHANGE OF LOOK: on mobile every control is round and 32, 40 or 44 high, and takes a press at 44.
- CHANGE OF LOOK: `.kol-menu-panel` draws every menu, without the light line in its shadow, on a desk too.
- CHANGE OF LOOK: a colour field's swatch stands on the line its neighbours' text starts on.
- `.kol-mobile-glass` (new): the see-through fill of a button over a picture. The rail from the foot has its corners and its motion here, and the status band its blur.

## 0.314.0: 2026-12-29

- BREAKING: `.is-near`, `--kol-rail-grab-x` and `--kol-rail-grab-y` draw nothing. `.kol-rail-grab--line` is an old name of `.kol-rail-grab`.
- BREAKING: `--kol-phone-rail-w` is always 0px. It stays defined for apps that read it.
- `.kol-dash-wall-nav` and `.kol-dash-wall-status` are deprecated: no part draws them.
- CHANGE OF LOOK: one rule draws the resize grip on every rail and on the column browser's lines: 4 by 24, fixed at the middle, on hover, focus and drag, always on a touch screen.
- `.kol-a4-sheet[data-grow]` (new): a sheet as tall as its content, never under one page.
- The dashboard wall sizes itself to its height, so its rows no longer run into each other, and scrolls in a very low window.

## 0.313.0: 2026-12-29

- BREAKING: the mobile styles also apply on a tablet held upright, `(max-width: 1100px) and (orientation: portrait)`. They stopped at 767.
- Tailwind variants `mobile:` and `desk:` (new, `kol-variants.css`, imported by `kol-theme.css` and `kol-core.css`).
- `--kol-phone-rail-w` (new): 360 while a `PhoneRail` stands at the side of an upright tablet, else 0.
- The file preview fills the screen on mobile.
- Small Kolbox tabs on mobile are 48 high.
- A menu button with a fill keeps it, pressed too.

## 0.312.0: 2026-12-29

- `data-density="desk"` (new): on any part inside a phone screen it turns the phone's text and touch sizes off there, the ones every screen under 768 gets included. Nothing changes on a desk.
- `CommandOverlay` on a phone has the phone's text, 16 for rows and field, 13 for the rest.
- A list `Table` on a phone has 16 rows under a 13 head; it was 11.
- Nav rows, tree rows, their counts, a docked rail's title and the account's name take the phone's weights, and the `md` search field is 44 high there.
- Tabs in a `PhoneRail` are 13, so four names fit at 390; pass `fill` for equal widths.
- A slider dragged in a `PhoneRail` keeps its label in sight, and the speed stands clear of the knob.

## 0.311.0: 2026-12-29

- BREAKING: `--kol-figure-rule` is out. A picture in a page has no border.
- BREAKING: `--kol-app-chev-sm` is out. Read `--kol-rail-chevron`.
- `--kol-rail-chevron` and `.kol-rail-chevron` (new): the chevron in every rail, 6 on a desk and 12 on a phone.
- `FullscreenOverlay`'s close button keeps the top right corner, 12 in.
- On a phone, help and meta text is 13 on 16, and `.kol-mono-16`, `.kol-mono-10` and `.kol-field-label` take the phone's weight, the first and last its size too.
- `.kol-shell-page` takes `--kol-shell-page-safe`, added over its top padding.

## 0.310.1: 2026-12-28

- Under Kolbox the display sizes (`kol-sans-display-*`) and the workshop wordmark are TG Rot Condensed again; 0.307.0 had set them in Inter. Headings stay Inter.

## 0.310.0: 2026-12-28

- In Kolbox the eyebrow of a `data-markdown` text (`.kol-md-eyebrow`, as `ReaderPage` draws over its title and in its Previous and Next links) is set in the sans face, where it fell to the mono one.
- CHANGE OF LOOK for every `AppHub` and `AppShell` app: the side rail opens to 256, where it was 380 (`--kol-shell-rail-open`), its rows are 32 high in sentence case and the whole row is lit. Set the token to keep your own width.
- `.kol-shell-rail` draws the lit `NavRow` on `--kol-ui-field`, and a group's label quiet, 32 high.
- A `Tree size="md"` in `.kol-shell-rail` has the rail rows' type and corners.
- BREAKING: the chess styles are out: `kol-components-chess.css`, the `--chess-*` tokens, the four `kol-chess-*` keyframes and kol-chess's `@source` line. They are the chess app's own, in its `src/chess/chess.css`.
- BREAKING (look): a menu stands on its button's own fill, `--kol-menu-bg`, now `--kol-ui-field` in Kolbox and the same colour solid in Classic. It replaces the menu ground of 0.301.0 (`--kol-surface-tertiary`, 2026-12-20). Every menu, Dropdown list and `LinkPreview` in every app; a popover keeps its ground, and `ground` still picks one of the four surfaces.
- An open `MenuSelect` keeps its rest fill, as every other button with a menu does; in Classic it turned to the inverted fill.
- `.kol-menu-tag` is `--kol-ui-field-hover`, one step over the menu it lies on.
- A `Tag` in the facts of a `ColumnBrowser`'s preview takes the facts' text size.
- BREAKING: `.kol-tone-grey`, `.kol-tone-faint` and `.kol-icon-frame-grey` are gone. Write `.kol-tone-primary`. The `grey` look of a MenuDropdown stays.
- BREAKING: the `site` text style of `data-markdown` is gone, with `.kol-md-hero-title`, `.kol-md-hero-label`, `.kol-md-section-title`, `.kol-md-section-label`, `.kol-md-section-lede` and `.kol-md-chapter-card-14`, `-12` and `-10`. Write `data-markdown="article"`, which has the same text styles.
- BREAKING: `.kol-card-kicker` is gone, an alias since 2026-08-27. Write `.kol-eyebrow`.
- BREAKING: 21 classes nothing used are gone: `.kol-badge-destructive` and `.kol-badge-critical` (Badge draws both variants with `.kol-badge-error`), `.kol-codeblock-copy`, `.kol-table-pill-muted`, `.kol-table-cell-meta-strong`, `.shell-nav-item-title`, `.kol-app-display`, `.kol-app-editorial`, `.kol-app-section`, `.kol-app-window`, `.kol-app-body-lg`, `.kol-doc-footer`, `.kol-card-title`, `.kol-card-meta`, `.kol-card-excerpt`, `.kol-card-value`, `.kol-card-tag`, `.kol-icon-swap-container`, `.kol-icon-default`, `.kol-icon-hover` and `.kol-reveal-group`. `.reveal-group` stays, and the `.kol-float-*` names keep working until 2027-01-03.

## 0.309.0: 2026-12-27

- `.kol-tooltip[data-hover-board]`: the chess hover card's white ground, no line, point and 6 of padding live here now, not in the part. The two unused `.chess-hover-board` rules are retired.
- `.kol-toggle-group--segmented`: the look of `ToggleGroup variant="segmented"`, a lined well with 4 of padding and a raised chip.

## 0.308.0: 2026-12-27

- `data-theme-colors` on `<html>` (`classic`, `kolbox`, `folio`) picks the colours apart from the style; `data-theme-variant` keeps the type and the shapes. With no `data-theme-colors` the colours follow the style word and nothing draws differently.
- A colour set of an app's own is one block on `[data-theme-colors="<name>"]`; the README names the role tokens it gives.
- kol-chess's clock takes its face here (`[data-clock]`): the mono on Default, the sans on Kolbox.
- BREAKING: `.kol-bezel` and its parts are out, with `--kol-hw-shadow-clock` and `--kol-hw-glow-clock`, as kol-hardware's `Bezel` is.
- `--kol-hw-word-gap` (2px) and `--kol-hw-word-gap-box` (4px): the gap between a knob or a jack and its word, and between a boxed control and its word.
- `.kol-hw-lane`, a fader's track, is a 1px outline inside `.kol-hw-panel--outline`.

## 0.307.0: 2026-12-26

- A menu opened while a phone part is on screen has rows 44 high in phone type, wherever it is drawn.
- Under Kolbox the heading faces are Inter, as the body is.
- Under Kolbox no scrollbar is drawn; code blocks, text areas and `data-scrollbar="thin"` keep a thin one. `color-scheme` follows the mode.
- Chess: the board set's layout (`.chess-set`), the board's grid clipped to its radius, coordinates 4 clear of the edge.
- Chess: `--chess-result-win`, `-draw` and `-loss`, each with its `-ink`, the colours of a result.
- `.kol-spec-list-label` and `.kol-spec-list-value` hold `SpecList`'s type; the `docs` set gives it the table cell's size.
- BREAKING: `.dash-tooltip` and `.dash-chart-element--active` are gone with kol-dashboards' own tooltip.
- Chess: `.chess-set__grid` runs the panel the height of the whole set, with a 32 gutter (`--chess-set-gutter`) between the board and the panel and a `side` area beside the top bar.
- Chess: `.chess-set__grid`'s panel is 0.54 of the board and the gutter 0.04; the panel's 360 minimum and its cap at the app rail's width are gone.
- Chess: `--chess-row-alt`, the ground of every second row in the move list.
- `.kol-table--list .kol-table-row` is rounded with `--kol-radius-8`, so the lit row has corners.
- Chess: a `.chess-set` taller than its box starts at the box's top instead of spilling above it, and under 700 wide the set keeps the box's height, the panel scrolling in what is left.
- `[data-stats-wall]` sets `--kol-ui-card` to `--kol-surface-secondary`: a wall of dashboard cards on a page's primary ground. It was a rule in the chess app.
- Phone tokens: `--kol-safe-top`, `--kol-safe-bottom`, `--kol-phone-margin` (16), `--kol-phone-row` and `--kol-phone-top` (52), the type scale `--kol-phone-title` 17, `-text-1` 16, `-text-2` 13 and `-label` 10 with their `-lh`, `--kol-phone-weight` 450, `-weight-strong` 600 and `--kol-phone-ctl-radius`.
- `data-density="phone"`: a button's corner is `--kol-phone-ctl-radius` (8), no longer a full pill; `radius="full"` stays round. The shared text classes, buttons, fields, dropdowns, tabs, toggles, badges and menu rows take the phone scale and its two weights.
- Chess: an Explore row on a phone is 48 high.
- Hardware: `.kol-hw-panel--outline` draws the controls in a panel as outlines, and `.kol-bezel` is kol-hardware's `Bezel`.
- `.kol-phone-press`: a phone's press, 56 high in the strong weight; `--field` keeps its words centred with the chevron at the right edge.
- On a phone `--kol-rail-row-h` is 44.
- Chess: a board drawn as a card's picture takes the picture's box.

## 0.306.3: 2026-12-26

- `@kolkrabbi/kol-theme/core` imports `kol-type-app-classes.css` and `kol-type-ui-classes.css`, so hardware labels, rail titles and settings headings draw styled in an app on `core`. An app that imports the two files itself can take those lines out.
- Cut from 0.306.2 as it is on npm plus those two imports. The changes under Unreleased are not in it.

## 0.306.2: 2026-12-25

- BREAKING: `--kol-dash-card-bg` is `--kol-ui-card`, with the same values. The old name is gone, with no alias. Take it with kol-dashboards 0.28.1: 0.28.0 on this theme draws its Card on `--kol-surface-secondary`.

## 0.306.1: 2026-12-25

- `--kol-dash-card-bg` (kolbox) is the ink over `--kol-surface-tertiary`, at 2% in light and 4% in dark, and `--kol-ui-track` in light is the same 2%, so both follow the `fg-*` ladder. Each is one step of 255 darker than before.
- `--kol-ui-track-active` in dark names `--kol-ui-field`, the fill it already drew.

## 0.306.0: 2026-12-25

- BREAKING: the rules of parts that left are gone: `kol-rail-flyout`, `kol-view-toggle` with its `--kol-view-toggle-*` names, `kol-spectrum-grid`, `kol-control--plain`, `kol-media-tiles` and `kol-document-title--breadcrumb`. Take it with kol-component 0.465.0 and kol-shell 0.181.0. An older one of either draws its own parts without them.
- `.kol-dd-panel` is an old name now: write `kol-menu-panel kol-menu-panel--fused`. The rule stays for 30 days, and the `kol-dd-panel--` looks stay.

## 0.305.0: 2026-12-25

- `data-density="phone"`: a menu's rows are 44 high with 16 over 20 type and icons of 20, on a `kol-menu-panel` inside it or one that carries the attribute. A MenuDropdown's list keeps its own size.
- `--kol-menu-glyph`: the size of a menu row's icon, 20 at phone density and 16 where it is not set. MenuList reads it from kol-component 0.463.0.
- Nothing in KOL stamps `kol-more-sheet`, `kol-more-sheet-bordered`, `kol-more-sheet-float`, `kol-phone-nav`, `kol-phone-nav-pill`, `kol-phone-nav-slot`, `kol-phone-nav-more` or `kol-btn-float` any more; the rules stay for markup of your own.

## 0.304.0: 2026-12-23

- `--kol-btn-danger-bg`, `--kol-btn-danger-hover-bg` and `--kol-btn-inverted-hover-fill` (kolbox): the danger Button's fill, its hover, and the inverse Button's hover, as names. The danger fill reads its name; the two hovers still draw as a layer and the names state the result. Nothing looks different.
- BREAKING (look): `--kol-construction-accent` is `--ui-warning`, the yellow, in both modes. It was its own orange (`#d98a5f` dark, `#a9532e` light).
- `--kol-shadow-color-float`, `--kol-shadow-color-float-near` and `--kol-shadow-color-rail-up`: the black of the float and rail shadows, by mode. `--kol-shadow-float`, `--kol-menu-shadow`, `--kol-modal-shadow` and `--kol-shadow-rail-up` read them; every value is unchanged.

## 0.303.0: 2026-12-23

- BREAKING (look): the kolbox inverse surface in dark is the grey `#e6e6e6` (was the cream `#ebdbb2`).
- BREAKING (look): `.kol-ui-document` is 14px (was 13) and `.kol-ui-brand` 16px (was 15), so both sit on the type ramp; their line heights are unchanged.

## 0.302.0: 2026-12-21

- `.kol-resizable-split` (the line between panels) and `.kol-resizable-handle-x`, `-y` (the edge line); `.kol-column-browser-resize-x` and `-y` are their old names, kept beside them.

## 0.301.1: 2026-12-21

- The Home head (the Home trigger and the action at its right) keeps full ink at rest and on hover, with the hover layer behind it.

## 0.301.0: 2026-12-21

- A kolbox menu row lights under the pointer in any MenuList, not only in an open Menu; with the arrow keys in use only the keyed row is lit.
- BREAKING (look): kolbox menus stand on `--kol-surface-tertiary`, darker than the page (was `--kol-surface-primary`, the page's own ground). Every menu, Dropdown list and popover in every app. `.kol-menu-panel--tertiary`, `--sunken`, `--primary` or `--secondary` picks one of the four grounds.
- Menu: `.kol-menu-panel--sm` (28 px rows, sm text); radio rows keep the empty mark column as checkbox rows do.
- `.kol-menu-select` (new): a Button that opens a menu keeps Button's own hover and open looks.

- A slider's handle has a ring of the ground around it where it lies on the line, 2 at `sm` and 4 at `lg`, also with two handles. `.control-slider--lg` makes it 16 (`--kol-slider-handle`, `--kol-slider-handle-ring`); the keyboard ring is unchanged.
- BREAKING (look): a Dropdown's list is the Menu's panel again: 12 corners, 8 inside, the menu's ground, rows with 4 corners, rules from edge to edge, the picked row blue until another is pointed at. 0.298.0's field-colored list at the field's corner is gone.
- Dropdown triggers: the word is full white on outline and ghost, and they get the 6% layer on hover; `.kol-dd-trigger--text` and `.kol-dd-panel--text` (new) draw the text look.
- Textarea looks as Input: outline has no fill, no hover, typing the blue line with no fill. Each size sets its text, line height, spacing and corner (4 at xs and sm).
- Input: while you type, a field standing alone loses its fill and keeps the blue line, in every look. `.kol-control--ghost` (new) has no fill and no line until you type.
- BREAKING (look): `--ui-success` is the blue's own green, `#22C55E` in the dark themes and `#15803D` in light (new bases `--kol-base-default-green-723` and `-527`), in place of kolbox's yellow greens. Badges, live dots, progress and SegmentedField's `valid` follow.
- A slider with two handles has the same 2 line as one with one, and dims when it is disabled. `.kol-control-group` (new) lays out ControlGroup.
- While a finger drags a slider in a PhoneRail, its whole ControlGroup stays visible, value and all.
- The fills of a field, a Button and the like are solid in dark, as they were in light: `--kol-ui-field`, `-lift`, `-hover`, `-strong` and `-deep` are mixed over the new `--kol-ui-base`. Nothing shows through them, and they are one color on the page and in a window. The `danger` Button is solid too.
- Input's sides are the scale's at every size, everywhere: 10, 12, 14 and 16. With a letter or an icon first, `xs` starts 4 in and `sm` 8 in.
- `.kol-control-gradient` (new): the handles, line and flags of ControlGradient.
- A Button keeps its own fill on hover, with 6% of the text color over it (`--kol-btn-hover-layer`): `primary`, `secondary`, `outline`, `ghost` and `danger`, and the halves of a ButtonSplit. A Toggle that is off does the same, with 4% on `primary`. On a `primary` or `secondary` ButtonSplit 8%, in a ButtonGroup of icons 8%, and on `danger` 6% of its red. On `accent` and `inverse` the layer is the other theme's text color, 24% on `accent` and 16% on `inverse` (new `--kol-surface-on-flip`), so it is dark in dark and light in light. `--kol-btn-primary-hover-bg`, `--kol-btn-strong-hover-bg`, `--kol-btn-outline-hover-bg` and `--kol-btn-ghost-hover-bg` no longer change these in the default theme. New `--kol-ui-field-lift`.
- The `unit` of an Input at `xs` and `sm` no longer covers the last digit.
- Dropdown has Button's padding at every size: 10, 12, 14 and 16 beside the text, and 4 less beside the chevron. Its rows line up with it.
- Every chevron in a Button has a 1 px line, as in a Dropdown and a menu button. It was 1.25.
- The color in a joined ColorInputRow sits 10 in at `lg`, as far as it is from the top and bottom.
- The words under a field sit 2 px in from its left edge.
- A search Input at `lg` has 16 text, as any other Input at `lg`. It drew 12.
- Button has 10, 12, 14 and 16 at the sides for `xs`, `sm`, `md` and `lg` (it was 12, 12, 12 and 16), and 4 less on the side with an icon. ButtonSplit has the same.
- `.kol-inline-control` is deprecated; an icon button in a row is `<Button variant="ghost">`.
- New motions in `kol-animation.css`: `--kol-motion-swap` (200 ms), `--kol-motion-fold` (300 ms) and `--kol-motion-open` (600 ms), with `.kol-motion-swap`, `.kol-motion-turn` and `.kol-motion-open`. Every chevron that turns uses them; the `kol-expand` classes are gone.
- `.kol-media-control` holds its pressed look while Button shows its tick (`[data-confirmed]`). `.kol-media-control--pressed`, `.kol-inline-control--on` and `.kol-copy-btn` are deprecated.
- Kolbox: a field has Button's space, 12 at the sides at xs, sm and md, 16 at lg, 8 between its parts, and 4 less on a side with an icon. In a rail, window, popover or dialog xs and sm keep 8 and 4.
- Kolbox: a field's line is grey on hover and the accent while typing. `kol-control--outline` is a line with no fill, brighter on hover.
- New `kol-input-group` (`--joined`, `--linked`), `kol-input-bridge`, `kol-input-clear` and `kol-field-note`.
- `kol-color-row-field`, `-hex`, `-rule` and `-unit` are deprecated, kept for markup of your own; ColorInputRow's joined row is an InputGroup.
- A ButtonSplit's open chevron holds its look's own hover fill in the primary, accent, danger and outline looks (plan-2026-12-19-button-seven-looks 5.2); accent, danger and primary had the accent tint, outline the grey. Secondary and ghost stay grey.
- A ButtonSplit's chevron keeps its hover fill while the mouse is down; outline, primary and accent went a step stronger.
- A ButtonSplit's text half no longer moves down when clicked.
- `kol-btn-split--accent` makes a ButtonSplit's open chevron blue too, on every look but inverse, accent and danger.
- `kol-btn-strong`, the stronger grey of Button's new `secondary` (plan W6 6.2): 12% at rest and 24% on hover in Kolbox dark, #e6e6e6 and #d6d6d6 in Kolbox light (`--kol-btn-strong-bg`, `--kol-btn-strong-hover-bg`).
- A Button's icon side has 4 less space than its text side, in every size: 8 and 12 at `xs`. It was 2 less.
- ButtonExpand has no look of its own while you press it, and its fill is there at once when it opens.
- Slider's handle has no ring on hover. It keeps the one for the keyboard.
- ToggleGroup: `joined`, `icons` and `multiple` have a hover: the icon or the words go from 64% to full and the fill stays. `outline` is laid out exactly as `primary`, and has no line.
- ToggleGroup is drawn by its own cells, `kol-toggle-group-cell`, and no longer by Button or the tabs track; at phone density it is 44 high.
- ButtonGroup's icons grow with the size, as Button's do: 16 at xs and sm, 20 at md, 24 at lg. They were 14 at every size.
- A full-width ButtonGroup of `icons` (`w-full`) shares its width between them; they stayed square.
- ButtonGroup's icons are in the full text color, look the same clicked as hovered, dim only their icon when disabled, and get the on fill when `pressed`.
- A plain Toggle with words does not move when clicked.
- A Toggle keeps its width when it is on; on added a 1px border, so it was 2 wider.
- The tool chevron of an icon split (ToolSplit) has a fill on hover, and a disabled one is at 0.4 and does not light. Open, the chevron is grey in every look; `kol-btn-split--accent` makes it blue.
- An icon split's `action` has a clicked look: the half under the mouse is one grey stronger than its hover while it is held down.
- `kol-btn-split--single` is an icon split with no chevron, with `is-lit`, `is-join-left` and `is-join-right`. The `kol-tool-slot` classes are gone; update kol-component with this.
- Joined icon buttons (ButtonGroup and ToggleGroup `icons`) take Button's corner at `md` and `lg`: 8 in Kolbox, 4 before.
- A field or a ButtonSplit inside a ToolRail keeps its own corners, 8 when it is 32 high; the tools have 4 (plan-2026-12-19-button-seven-looks 7.6). `--kol-tool-rail-r` sets the bar's own corner.
- `kol-tool-rail`, `kol-tool-chevron`, `kol-tool-search`, `kol-transport--toolbar` and `kol-transport-time` are deprecated: no part draws them.
- PickerColor's format menu is as wide as its word, 8 and 4 at the sides with the word 28 wide, and the opacity field has 6 at the sides.
- `.kol-swatch-grid-cell`, `.kol-swatch-none-marker`, `.kol-swatch-stack--compact`, `.kol-swatch-stack-chip--fill`, `.kol-swatch-stack-chip--stroke` and `.kol-swatch-stack-none` are back as deprecated rules for markup of your own; the parts draw Swatches instead.

## 0.300.0: 2026-12-19

- A Button that opens a menu and has no `variant` keeps its grey fill and its ink while hovered, pressed and open (MenuButtonKeepsItsFill, kol-fxr): the one-fill rule ends on the same values as the rest rule, `--kol-ui-field` and `--kol-surface-on-primary`.
- A joined ButtonSplit's open arrow is grey with the plain ink, not the accent tint, in every tone without a colour of its own (SplitArrowGreyWhenOpen, kol-fxr): `--kol-ui-field-hover` and `--kol-surface-on-primary`, as its `primary` tone already was. The accent, danger and inverted tones and the icon split are as they were.
- `.kol-btn-text`, Button's words-alone look; `.kol-btn-link` and `.kol-btn-disclosure` are its aliases (plan-2026-12-19-button-seven-looks).
- A danger Button that is an icon alone is red; it drew as a ghost one.
- The current-page marks of `.kol-btn-nav` are on a ghost Button too. `.kol-btn-quiet` is deprecated.
- A Button with `aria-expanded="true"` holds its look's hover fill and ink, but for the text look, a field, a tab and a button with `aria-haspopup`. `--kol-link-ink` is gone and `.kol-link` takes the text's color.

## 0.299.0: 2026-12-19

Six looks 0.298.0 changed in a dense app, put back (FxrTextAndHoverAfterRelease, kol-fxr):
- Kolbox control text at `sm`, `md` and `lg` is `--kol-ui-text` again (11, 12 with `comfortable`); with `data-density="comfortable"` it takes the ramp, 13, 14 and 16, so the showcase keeps its 14. The `md` track tabs follow it.
- The account chip's photo has its 1px ring again.
- A joined ButtonSplit fills both halves on hover, and its open chevron has the accent tint and ink: the one-fill rule for menu buttons leaves `.kol-btn-split-menu` alone. A Dropdown and other menu buttons keep their one fill.
- A kolbox menu draws no line round it in dark: `--kol-menu-edge` is gone from `--kol-menu-shadow`, and the token with it.
- The slider's track is 2 high again, the range slider's too, with the thumb centred on it.

## 0.298.0: 2026-12-19

- `kol-sources.css` no longer names kol-store (retired 2026-12-19).
- A fused Dropdown list's side padding (1 on the panel, 8 on a row, 11 at md) is the same in every skin; only kolbox set it. DashboardWall's inks and lines read the colour roles (`--kol-fg-body`, `--kol-fg-scream`, `--kol-ui-line`, `--kol-ui-line-strong`, `--kol-ui-field-strong`).
- `.kol-a4-sheet`, `.kol-a4-clip` and `.kol-a4-measure` in `kol-components-organisms.css`, for kol-component's `A4Pages` (from kol-styleguide's own sheet).
- A button that opens a menu no longer takes the down fill while pressed, and an icon one (the Menu's icon trigger, the icon ButtonSplit's ⌄) no fill on hover or open: one fill at rest, held and open. Kolbox: Dropdown's list is its field's fill, solid, at the field's corner, its rows' text in line with the field's; MenuBar's menus (`.kol-menubar-menu`) are one step above the bar in dark. `--kol-app-window-r` is cut: its one reader was MenuBar's capsule.
- `.kol-dash-wall-*` in `kol-components-dashboards.css`: DashboardWall's look, one unit from the container's width and height, one column under 900.
- `data-density="phone"` (PhoneControlSizes, kol-fxr): on any container, its controls and the windows opened while it is up take the phone's table, controls 44, rows 48, type 16 / 20, icons 20, chevrons and carets 16, buttons round, fields 8 on `--kol-ui-field`; no `!important`. `.kol-chevron svg` reads `--kol-chevron-glyph` (8 unset). The Slider's touch rules (`[data-slider-touch]`, `[data-slider-speed]`) and PhoneRail's (`[data-phone-rail]`) are new.

## 0.297.0: 2026-12-16

- `.kol-row-hit`, `.kol-color-picker-panel` and `.kol-search-popover` are deprecated (no part draws them); `--kol-app-chev-md`, `--kol-kolbox-track` and `--kol-slider-value-bg` are gone (nothing read them). The color picker's ring on a colour field is an allowed shadow.
- The classes this release took out stay as deprecated aliases for one release: `.kol-layer-stack-*`, `.kol-tabs-vertical-*`, `.kol-tree-row--list-xs/sm/md`, `.kol-tree-row--type-*`, `.kol-tree-row-icon--muted`, `.kol-codeblock--md`, `.kol-tabs-document-label`, `.kol-search-input-glyph` and `.kol-slider-range--in/--out`.
- Every skin has its own value for the radio border, danger fill, option row hover and search modal corners; the terminal text uses `--kol-fg-strong`; the dropdown trigger is out of the pressed rule in toggle and icon button groups.
- The checkbox mark, text area padding, dropdown trigger padding and lede width are one build for every skin (kolbox's). SegmentedField's caret animation moved to `kol-animation.css`; the state colours' light copy was regenerated.
- Dropdown's list shows its check at the right end, as Menu does. Tabs (TabsRow and Tabs) and every button that opens a menu (Dropdown's excepted) show the down fill while held. Outline and Ghost step to the down fill when pressed without moving.
- Button's `destructive` (and `tone="danger"`) is a red tint with red text (10, 14 and 18 percent of the error red), not a solid fill.
- A held Button that moves 1px keeps its hover fill; one that does not move, and every Button under reduced motion, shows the down fill. Icon ButtonGroup cells show it too.
- In Menu, ContextMenu and MenuBar the check stands at the right end, after a shortcut; no row or heading is indented for it. In dark every menu has a 1px edge of ink at 10 percent (`--kol-menu-edge`).
- Badge's `color` and status variants are tinted: the hue at 18% as fill, the text in the hue, 4.5 to 1 or more in both themes. Tag's hover fills removed. The account chip's cut is a mask on the chevron's disc (`--kol-account-chip-cut-color` removed); a picture draws no ring.
- `data-density="comfortable"` on the root raises `--kol-ui-text` to 12, and the parts that write their size as a number take the 12 step. With no attribute nothing changes; touch stays 16.
- Chart axis labels (`.dash-caption`, `.kol-dash-text--sm`) are 12 at every width; kolbox's playback time is 12.
- Article and site inline code is U6 (12 on 12). `.kol-table--md`, `.kol-files--md`.
- Radio and Checkbox are an outline at rest (`--kol-ui-line-strong`, no fill), as shadcn's; `--kol-radio-line`, `--kol-radio-bg`, `--kol-check-line` and `--kol-check-bg` set them. The fold button's quiet ink is solid (`--kol-oq-48`).
- **Kolbox is the default** (plan 4.1): with no `data-theme-variant` KOL draws kolbox; today's default is `data-theme-variant="classic"`, kept and not built further. Every kolbox rule also matches a root with no variant, at the same specificity; rules that were for the default alone read `classic`. `folio` keeps what it had. **Breaking for every consumer that sets no variant:** set `classic` to keep the old look.
- **Heights are 24, 28, 32 and 40** (`xs`, `sm`, `md`, `lg`): `--kol-size-xs` and `--kol-ctl-xs` are 24, `--kol-size-sm` and `--kol-ctl-sm` 28, in kolbox and classic. kolbox's `sm` text is 12; `xs` draws what `sm` drew. The hardware panel keeps 22 and 24, IconFrame its 22 and 24. `.kol-codeblock-more` is gone. **Breaking for other repos:** `sm` becomes `xs`, and `size={28}` becomes `sm`.
- No ring after a pointer press on the slider thumbs, cards, radio marks and the colour thumbs either: their ring is a shadow, which `data-pointer-focus` now reaches.
- `.kol-copy-btn` holds no colour or transition. Button's link and disclosure looks; a held Button stands 1px lower (not with reduced motion). Kbd caps one size.
- Menu rows, headings and text follow the size: `md` is 14 on rows of 32. `.kol-link` takes its paragraph's size.
- Slider's value is set left in tabular figures, with no fixed 40 box. Textarea's corner drags both ways in every theme. Inline code is U6 mono, 12 on 12, in the docs and workshop markdown too.
- Tag reads the state ladder, has no active border, is fully round, and lights on hover only when it can be pressed. The touch Switch is on in the ink, not the accent.
- Table's simple look keeps one padding on every cell, a footer row, and sort arrows with no fade.
- `--kol-dash-card-bg`: a dashboard card a step from the page in kolbox light. `.kol-tab--md` and `.kol-nav-row--md`. The playback bar's icons are 16.
- `--kol-state-rest`, `-hover`, `-down` and `-on` (new): one ladder of fills for every button and toggle; the tones, tabs, toggles and ToggleGroup read it.
- A button that opens a menu keeps one fill at rest, hovered and open; only its chevron turns.
- Search at `md` is 32 high with a 16 icon, 14 text and 12 at the sides.
- Inline code is TG Rot Mono. `CopyButton` and the breadcrumb take the solid ink, so no icon shows through itself.
- A focused field has a 1px line in `--kol-ui-line`. A button inside a field is 24 with corners of 4 and no fill.
- Slider: track 4 and round, thumb 12, a ring round the thumb on hover and focus; no fill round the track and no gap of 2.
- CodeBlock: 12 corners, the header, the floating buttons, line marks, the footer, `--error` and `--terminal`.
- Corners of 8 on an icon toggle at `md` and `lg`.
- **Hover changes at once**, in and out, on everything you press (`.kol-press`, `.kol-btn`, `.kol-menu-btn`), and their words cannot be selected.
- Dropdown's button has a hover fill.
- Kolbox: controls and fields at `md` and `lg` have 8 corners (Button, Dropdown, Input, ToggleGroup's ends, the search that opens, CopyButton outside a field). A field's label is medium. An `md` field's lead and suffix text match its value. The `md` track's words are 14.
- Toggle and ToggleGroup: on is one step stronger than hover and stays so while hovered; pressing down has its own step; the text keeps its color in every state.
- **BREAKING: `--kol-size-xs/sm/md/lg` is 22, 24, 32 and 40 in every theme** (was 24, 24, 24, 32), and `--kol-ctl-text-md` and `-lg` are 14 and 16. Glyphs and side padding step with them. Pair with kol-component 0.456.0, which names the size to pass instead.
- `.kol-press` (new) holds the focus ring, hover and disabled rules of everything you press; a part sets `--kol-press-hover-bg`, `--kol-press-hover-fg`, `--kol-press-active-bg`, `--kol-press-focus-offset` and `--kol-press-disabled-opacity`.
- The white button's hover is a plain grey, the secondary button's hover is one step lighter with no border, and a field has no border while you type.
- `--ui-error`, `--ui-warning`, `--ui-success` and `--ui-info` have kolbox values, light and dark.
- `.kol-tabs-vertical-*` is `.kol-window-step*`, `.kol-layer-stack-*` is deprecated, and the tree row has one rule set.
- **The widths of TG Rot carry the font's own names and values**: `--kol-font-family-sans-condensed` (64), `-semicondensed` (82), `-set` (Normal, 100), `-semiexpanded` (136), `-expanded` (172), each in weights 100 to 900. They were Right Grotesk's Narrow, Compact and Tight at 87.4, 112.6 and 64. Text set in SemiCondensed or Normal is narrower than it was: check tight fits.
- **Deprecated: `--kol-font-family-sans-narrow`, `-compact`, `-tight`** read `-semicondensed`, `-set` and `-condensed` (04-retirements.md). The faces `TG Rot Narrow`, `Compact`, `Tight` and their Special Gothic namesakes are gone.
- **`--kol-text-display-weight`** (700): the display classes and the top bar wordmark ask for the weight they draw. The old Tight face drew a 500 at 672; a rule of your own on the condensed token now draws the weight it asks for.
- **The `secondary` tone stays solid on hover and press**: its own ground mixed 4 and 8 toward the ink. It turned see-through. A `Button` in it keeps its fill on hover and shows a 1px `--kol-fg-16` border instead, which makes it 2 wider at rest.
- **ButtonGroup `variant="icons"`** grows with its buttons in a narrow window; it cut them off at 24.
- **`.kol-btn-28`** and its tokens (`--kol-size-28`, `--kol-ctl-text-28`): a 28 button with 13px text.
- **`.shell-rail--plain`**: the rails beside `ShellLayout bar="site"`, on the header's 24, names at 13 in 28 rows 4 apart, labels at 12 in 32, the right one 264 wide so its `footer` is 240, the left one's line fading at the top and bottom, grey labels, and On This Page with no line or accent: the section in view is the bright one. The page you are on has the header tab's grey chip, as wide as its name.
- **Three surfaces below the page in kolbox**: `--kol-surface-tertiary` `#1e1e1e`, `--kol-surface-sunken` `#161616` and the new `--kol-surface-deep` `#0f0f0f` (`.bg-surface-deep`); in light `#f2f2f2`, `#eeeeee` and `#e6e6e6`. Tertiary and sunken read the default theme's values before (`#0b0b0c` and `#0a0a0a`, white in light), so the footer, chips, catalog cards and the sunken tone change in kolbox. Other themes keep theirs, and `deep` reads their `sunken`.
- **Workshop text in kolbox** (`.kol-doc-heading`, `-section-title`, `-lede`, `-body`): the same sizes, with Inter headings, lines of 36, 34, 24 and 20, no added letter spacing, and a lede at most 512 wide. Other themes keep theirs.
- **`.kol-doc-subsection-title`**: workshop's h3, 16 on 24 at 500.
- **`data-markdown="workshop"`**: markdown in the workshop styles, body at `--kol-fg-body`, 16 between blocks, 40 over an h2 and 32 over an h3. Kolbox has its own line heights and Inter headings.
- **Textarea at `xs` and `sm`** is as tall as its `rows` again; it was cut to one line.
- **Avatar in kolbox** has a grey disc (`--kol-avatar-bg`, `--kol-oq-12`); it was white on white in light.
- **CommandOverlay**: the icons are 16 (were 20); the text stays where it was. In kolbox its corners are 16, its field, tabs and rows 8, and the field draws no line.
- **ProgressBar in kolbox**: the part that is left is `--kol-fg-40` (was 64).
- **Dropdown and the buttons that open a menu**: their chevron is 8, as every other small chevron (was 5.33).
- **ButtonSplit's hover fades as one colour**: its fill was a colour that faded and an image that switched, so it flashed going in and blinked going out. An accent, inverted, outline or secondary split keeps its own button hover (it turned grey), and the chevron keeps the accent tint under the pointer while its menu is open. On a `primary` split the open chevron is the hover grey, not the accent.
- **kolbox code blocks stand on `--kol-oq-08`** (`--kol-codeblock-bg`, was `--kol-ui-field`): a solid grey, so numbered lines stay readable over code scrolled sideways. The copy button on a code block stands on the same grey.
- **Corners of 13 are 12**: menus, the tool dock, the record and kolbox file cards. `--kol-radius-13` is deprecated and reads `--kol-radius-12`.
- **Toggles**: `.kol-toggle` and `.kol-toggle-group`, `--kol-ui-field` at rest and `--kol-fg-12` when on.
- **Checkbox, Switch and radio in kolbox**: on is the text color, not the accent (a `touch` Switch stays blue). New `.kol-radio`, `.kol-switch-field`, `.kol-field-label`, `-hint` and `-description`.
- **Textarea in kolbox**: no border, 14 text, 12 at the sides and 8 above and below, 8 corners. `variant="outline"` keeps its line.
- **Popover cards in kolbox**: 12 corners, no border, the menu's fill. Centred windows have 16 corners.
- **Dropdown `md` in kolbox** starts its text at 12, as Input does.
- **The small tabs track in kolbox** lights its choice with `--kol-fg-12`; in light it was nearly the track's own grey.
- **Figure's frame** has a fill in place of its border.
- `.kol-search-input-glyph` is deprecated: the search field is Input's. New keyframes `kol-pulse` and `kol-progress-fill`.

## 0.296.0: 2026-12-16

- **BREAKING: `--kol-neutral-980`, `--kol-neutral-076` and `--kol-float-well` are gone.** kol-website and kol-fxr moved off them, so nothing reads them. Use `--kol-base-default-grey-985`, `--kol-base-default-grey-184` and `--kol-app-well`.

## 0.295.0: 2026-12-16

- `.bg-surface-inverse` named its own `--kol-surface-secondary` and `-tertiary`, which left both without a value inside it; they now read the inverse surface.
- **BREAKING: 201 colour names nothing draws are gone** (plan-2026-12-16-colour-cut W1; 675 colour names to 474). No colour on screen changes. The ladder copies keep only the steps something draws: `fg-ab` 08, 12, 24, 48; `oq-ab` 96; `fg-absolute` 80; `oq-absolute` 96; `oq-absolute-inverse` 96; `fg-inverse` 80; `oq-inverse` 48. Every other step of `fg-ab`, `oq-ab`, `fg-absolute`, `oq-absolute`, `fg-inverse`, `oq-inverse`, `fg-ab-inverse`, `oq-ab-inverse`, `fg-absolute-inverse` and `oq-absolute-inverse` goes with its `text-`, `bg-`, `border-` and `hover:` classes; `text-fg-inverse-48`, `-64` and `-88` stay as classes (kol-website, kol-monitor and kol-hardware draw them). Divider's `inverse` prop now draws no rule (its classes left; nothing passes it).
- **BREAKING: aliases nobody reads are dropped, not kept**: `--kol-neutral-973`, `-949`, `-933`, `-878`, `-839`, `-259`, `-129`, `-137`, `-106`, `-045`; `--kol-accent-secondary-strong`, `-secondary-tint`, `-secondary-tint-soft`; `--kol-palette-ink` and `--kol-palette-blue-ink`, `-yellow-ink`, `-orange-ink`, `-magenta-ink`, `-light-gray-ink`; `--kol-kolbox-track-active`, `-field-strong`, `-tooltip`; `--kol-folio-surface`, `-mint`, `-green`, `-accent`, `-accent-soft`, `-page`, `-page-ink`, and the `data-folio-accent` rules that set only those. `--kol-neutral-980`, `-076`, `--kol-accent-secondary` and `-on-secondary` stay, read by kol-website and kol-branding.
- **BREAKING: the other unread names**: `--kol-surface-secondary-hover`, `-secondary-press`, `-secondary-inverse`, `-tertiary-inverse`, `-support-split`, `-support-split-inverse`, `-ab-split-inverse`, `-absolute-split-inverse`; `--kol-reader-page`, `-page-ink`; `--kol-btn-group-line`; the Tailwind `--color-ui-warning`, `-info` and `-success` (their `text-` and `bg-` utilities; `--color-ui-error` stays); and the bases only these read, `--kol-base-default-grey-949`, `-907`, `-871`, `-379`, `-248`, `-246`. `--kol-surface-sunken` in light reads `--kol-surface-ab-split` (was `--kol-oq-ab-100`; the same colour in all six scenes). The files as they were: kol-ds-ui `_local/retired/235-colour-cut-w1/`.
- **BREAKING: 63 colour names that only repeated another are gone** (plan-2026-12-16-colour-cut W2; with the grey merge, 474 colour names to 399). Each was the same name in every theme, at every part that sets it; its readers in kol-theme, kol-component and the apps read the name it repeated: `--kol-ui-icon-hover`, `--kol-btn-icon-hover-fg`, `--kol-btn-fg`, `--kol-btn-hover-fg`, `--kol-xy-puck-bg` read `--kol-surface-on-primary`; `--kol-ui-well`, `--kol-xy-bg`, `--kol-btn-field-bg`, `--kol-btn-bg`, `--kol-doctabs-line`, `--kol-menu-trigger-hover-bg`, `--kol-menu-tag-bg`, `--kol-dd-field-fill`, `--kol-account-chip-caret-bg`, `--kol-column-browser-trail`, `--kol-rail-field`, `--kol-check-bg`, `--kol-account-chip-fill` read `--kol-ui-field`; `--kol-switch-track`, `--kol-btn-field-hover-bg`, `--kol-ql-rail-lit`, `--kol-account-chip-caret-hover-bg`, `--kol-rail-field-strong` read `--kol-ui-field-strong`; `--kol-switch-focus-color`, `--kol-btn-focus-color`, `--kol-icon-toggle-focus-color` read `--kol-focus-ring`; `--kol-xy-guide`, `--kol-menu-line`, `--kol-dd-field-line`, `--kol-card-line`, `--kol-section-rule`, `--kol-color-popover-line`, `--kol-menubar-line`, `--kol-check-line`, `--kol-figure-line`, `--kol-find-bar-line`, `--kol-swatch-stack-line` read `--kol-ui-line`; `--kol-kbd-bg` read `--kol-ui-field-hover`; `--kol-btn-icon-fg`, `--kol-input-icon-color`, `--kol-playback-ink` read `--kol-ui-icon`; `--kol-modal-bg` read `--kol-surface-secondary`; `--kol-kind-note-ink`, `--kol-label-help-color`, `--kol-menu-label-ink`, `--kol-menu-kbd-ink`, `--kol-media-viewer-caption-ink`, `--kol-breadcrumb-ink`, `--kol-fg-default`, `--kol-xy-label-color`, `--kol-input-affix-color` read `--kol-fg-body`; `--kol-menu-row-ink`, `--kol-menu-row-current-ink`, `--kol-menu-row-hover-ink`, `--kol-dd-field-ink`, `--kol-playback-ink-hover` read `--kol-fg-emphasis`; `--kol-option-row-focus` read `--kol-accent-primary`; `--kol-account-chip-caret-ring-color` read `--kol-surface-primary`; `--kol-card-cover`, `--kol-editor-canvas-bg` read `--kol-ui-canvas`; `--kol-media-page-ground` read `--kol-page-ground`; `--kol-ui-help-ink`, `--kol-ui-lead-ink` read `--kol-ui-meta-ink`. A name a skin sets with a different value, one another repo reads or sets, one code sets, the status colours and Tailwind's `--color-*` stay. Equal in the six scenes; inside an island of the other mode (`.dark` in a light page and the reverse) the menu, dropdown, kbd, field button, modal, crumb and label inks and fills and kolbox's button, focus and section-rule colours now follow the island, where they used to keep the page's mode.
- **BREAKING: 12 greys merged** (the grey merge, ruled 2026-12-16): within a theme, a grey closer than 0.02 in OKLab to another reads the one with more readers, so 48 bases are 36 and every merged grey moves by less than 0.02: `--kol-base-default-grey-988` #fcfbf8 to `--kol-base-default-grey-985` #fafafa; `--kol-base-default-grey-979` #f8f8f8 to `--kol-base-default-grey-985` #fafafa; `--kol-base-folio-grey-267` #24271f to `--kol-base-folio-grey-275` #262922; `--kol-base-kolbox-grey-940` #ebebeb to `--kol-base-kolbox-grey-949` #eeeeee; `--kol-base-kolbox-grey-375` #414141 to `--kol-base-kolbox-grey-387` #444444; `--kol-base-folio-grey-953` #f0f0e9 to `--kol-base-folio-grey-939` #ecebe3; `--kol-base-default-grey-165` #0e0e11 to `--kol-base-default-grey-150` #0b0b0c; `--kol-base-kolbox-grey-748` #adadad to `--kol-base-kolbox-grey-764` #b2b2b2; `--kol-base-kolbox-grey-293` #2c2c2c to `--kol-base-kolbox-grey-277` #282828; `--kol-base-kolbox-grey-907` #e0e0e0 to `--kol-base-kolbox-grey-925` #e6e6e6; `--kol-base-kolbox-grey-482` #665c54 to `--kol-base-kolbox-grey-475` #5c5c5c; `--kol-base-kolbox-grey-325` #343434 to `--kol-base-kolbox-grey-345` #393939. `--kol-reader-surface` follows its folio greys (`#ecebe3` light, `#262922` dark). Three close pairs stay: pure white and `#fafafa` in default (pure white is a pole), kolbox's `#f2f2f2` and `#eeeeee` (the canvas, track and field would be one colour) and kolbox's `#212121` and `#1e1e1e` (the dark surface and the tooltip would be one colour).
- **Deprecated: `--kol-color-absolute-black`, `--kol-color-absolute-white`, `--kol-float-well`** read `--kol-color-black`, `--kol-color-white` and `--kol-app-well`; kept while other repos read them (04-retirements.md).

## 0.294.0: 2026-12-16

- **BREAKING: the brand colours are gone** (plan-2026-12-16-colour-tokens 4.2): `kol-color-ramps.css` (`--kol-color-<hue>-<n>`, `--grey-*`, Tailwind `--color-kol-<hue>-<n>`) and `kol-color-handback.css` are retired; they live in kol-branding's `@kolkrabbi/kol-brand`. `--kol-status-danger` moves to `kol-color.css`, unchanged.

## 0.293.0: 2026-12-16

- **`--kol-status-starred`** (ticket StarredColourRole): a starred item's star, `#B57614` light and `#FABD2F` dark in every theme, a meaning beside `--kol-status-danger`, not an accent. `.kol-icon-toggle-starred` draws it on the pressed toggle.

## 0.292.0: 2026-12-16

- **One accent per theme** (plan-2026-12-16-colour-tokens 1.1 and 1.2, his ruling: one accent). The `[data-accent="secondary"]` rule is retired, and kolbox no longer sets a second accent (`#9c4a1e` light, `#fabd2f` dark). `--kol-accent-secondary`, `-on-secondary`, `-secondary-strong`, `-secondary-tint` and `-secondary-tint-soft` stay as `@deprecated` aliases of the primary's names in every theme.
- `.kol-design-editor` under kolbox no longer sets the accent to teal (`#458488`, `#5A9DA1`); it draws the theme's.
- `.kol-sheet`'s `--accent` (orange light, yellow dark) and the lit `.kol-inline-control--on` (yellow) take `--kol-accent-primary`.
- `--kol-ui-selected` and `--kol-ui-selected-ink` are worked out from the accent (`oklch(from var(--kol-accent-primary) …)`); in the blue themes they compute to the same `#e5f4ff`, `#007be5`, `#394360` and `#7cc4f8`. Folio's row is now green. Folio's `--kol-accent-tint` is worked out the same way, at its old values.
- `kol-color-handback.css` no longer reverts the accent (the brand layer sets none); it still reverts the palette.
- **Base colours** (plan-2026-12-16-colour-tokens 3.1 and 3.2): new `kol-color-bases.css`, imported by `kol-theme.css` and `kol-core.css`, holds each theme's bases as `--kol-base-<theme>-<hue>-<step>` (default, kolbox, folio; the step is the value's OKLCH lightness × 1000). They are the values the themes drew, none new and none rounded. Every role in `kol-color.css` and `kol-base-tokens.css` (accent, surface, line, status, palette) names its theme's base; `kol-color.css` types no hex outside the reader's palettes. Every token computes as before in six themes, with and without the brand layer.
- `--kol-neutral-*` are `@deprecated` aliases of the default greys (`--kol-neutral-980` is `--kol-base-default-grey-985`). `--kol-color-ab-white`, `-ab-black`, `--kol-color-white` and `--kol-color-black` point at them too.
- **Tile ink from one rule** (3.3): `.kol-icon-frame--color` works its glyph out from the fill, the theme's dark ink when the fill's OKLCH lightness is over `--kol-palette-ink-cut`, else white (`--kol-palette-ink-cut` 0.67, `--kol-palette-ink-floor` 0; kolbox dark 0 and 0.247757, every tile its `#212121`). `--kol-palette-yellow-ink`, `-orange-ink`, `-magenta-ink` and `-light-gray-ink` are `@deprecated` and give the rule's answer in every theme (in kolbox, yellow and orange now resolve where they were unset). A theme still overrides one colour with `--kol-palette-<key>-ink`: kolbox dark keeps blue white and magenta and light-gray black. Every tile draws the same ink as before.
- **No hand-picked tile ink** (3.4): kolbox dark no longer sets `--kol-palette-blue-ink`, `-magenta-ink` and `-light-gray-ink`; its blue, magenta and light-gray tiles draw the theme's dark ink, `#212121` (were white, black and black), the higher-contrast ink on each. `--kol-palette-blue-ink` joins the `@deprecated` names that give the rule's answer.
- **Dark written once** (3.4): the copy of each theme rule for the system's setting (`@media (prefers-color-scheme: …)`, 14 blocks in 9 files) is written by `scripts/generate-scheme-copies.mjs` from the rule above it and marked `GENERATED`. `kol-design-tokens.css`'s `--kol-app-well` copy moved under its source. Every token computes as before.
- **KOL reads no brand colour** (plan-2026-12-16-colour-tokens 4.1): chess's square marks, target dots, armed palette and sideline read `--kol-palette-yellow` (were `--kol-color-yellow-400` and `-500`); the docs callout's rule (`.docs-callout`, workshop) reads `--kol-accent-primary` (was `--kol-color-red-200`).
- **The brand ramps are leaving** (4.2): `kol-color-ramps.css`'s brand block (`--kol-color-<hue>-<n>`, `--grey-*`) and its Tailwind `--color-kol-<hue>-<n>` are marked `@deprecated 2026-12-16`; they still ship, and go to kol-branding's `kol-brand` (tickets `BrandColoursHome-branding`, `ColourOwnSwatches-fxr`, `ColourOwnValues-website`).

## 0.291.0: 2026-12-16

- `--kol-float-module-w`, `--kol-float-module-gap` and `--kol-float-collapsed-h` are retired: nothing in the estate reads them since kol-component retired `RailFloat` (plan-2026-12-16-minimized-ui 3.1).

## 0.290.0: 2026-12-16

- **The Carousel's look ships here** (ticket CarouselRulesInTheme): `.kol-embla*` and `.kol-featured-carousel.is-full` moved unchanged from kol-framework into `kol-components-organisms.css`, beside `.kol-featured-carousel-media`. An app that loads kol-theme without kol-framework (kol-fxr) gets its carousels; the slides measure the same.

## 0.289.0: 2026-12-15

- **Mono falls back to the system mono**: `--kol-font-family-mono` is `'TG Rot Mono', ui-monospace, monospace`. JetBrains Mono's `@font-face` rules and the `data-font="jetbrains-mono"` mode are retired; an app that wants JetBrains loads it itself.
- `kol-typography-right-grotesk.css` is retired, ahead of its 2027-01-02 date: nothing imported it.
- The Dropdown, Menu trigger and field chevron draw at the account chip's proportions (`--kol-menu-trigger-chevron-stretch: 1`, was 1.25); the size is unchanged.
- Dashboards under Kolbox (plan-2026-12-15-metric-on-kolbox 2.3): `.kol-dash-text` (`--sm`, `--lg`, `--caps`, `--tab`) and `.kol-dash-figure`; Kolbox sets `--kol-ui-label-text`, `--kol-ui-label-text-lh`, `--kol-label-case` and the new `--kol-ui-row-ink`. Default sets none, so nothing on Default changes. Kolbox `Table` cells read the ui roles in every app.

- The settings window's Account tab insets its `account.sections` 16 as Settings does (ticket SettingsAccountTabInset; kol-shell drops the tab's `px-4`).
- `.kol-content-card--record`'s two star opacity rules are gone; kol-component's `ContentCard` hides its star with FolderCard's classes (ticket FileStarAtRest).

## 0.288.0: 2026-12-15

- Fix: a field that asks for its own height gets it. The control shell's height beat `--kol-input-h`, so the search field in a medium `CommandOverlay` drew 24 and not its 32.
- `.kol-search-field` (HomeRail's and SearchPopover's) is 32 high with an 18 glyph, its glyph and text on the line of the rows under it; it was 24 high with a 24 glyph. The corner stays 8.
- A menu's leading icon stands on the line of the rows without one: Kolbox's icon column is 16 (was 24) and the gap after it 8 (was 4, both Styles). The `lg` and `fused` menus keep theirs.
- A picked row's dot is centred in its row; it sat 4.5 high.
- Kolbox's `Textarea` is in the control font, Inter, as `Input`; it was the mono.
- `.kol-seg`'s active cell is the strong field (was clear).
- A Dropdown's chevron is MenuTrigger's: the same glyph, size and line, in its label's ink. It was 8 wide, and at 64 percent in Kolbox.
- `.kol-btn-group--icons` is 44 high on touch, so its buttons are not cut.

## 0.287.0: 2026-12-14

- **BREAKING in look:** TG Rot Mono is the mono. `--kol-font-family-mono` is `'TG Rot Mono', 'JetBrains Mono', monospace` on `:root`; the opt-in `:root[data-mono="tg-rot-mono"]` rule is gone (ticket MonoToggleNotWanted). README says so.

## 0.286.0: 2026-12-14

- Tailwind's font classes follow the switches (FontClassesIgnoreSwitches): `font-sans` reads `--kol-font-family-sans` (was Tailwind's system font), `font-mono` reads `--kol-font-family-mono` (takes TG Rot Mono under `data-mono`), and `font-display`, `font-text` and `font-serif` read `--kol-font-family-sans-set`, `font-narrow` `--kol-font-family-sans-narrow`, so every `data-font` mode reaches them. `@theme inline`, like the surface colours.
- README: the TG files come from `kol-foundry/tg-typefaces/typefaces-exports/`, and TG Rot Mono is listed.

## 0.285.0: 2026-12-14

- TG Rot from the 2026-12-13/14 export: the theme's `TGRotVF.woff2` and `TGRotItalicVF.woff2` are the new files (an app copies them to `public/fonts/tg-typefaces/`; Font files table updated).
- TG Rot Mono: `@font-face` for `TGRotMonoVF.woff2` and `TGRotMonoItalicVF.woff2` (weights 100 to 800), and one switch: `:root[data-mono="tg-rot-mono"]` sets `--kol-font-family-mono` to TG Rot Mono. Without the attribute the mono is JetBrains Mono as before (plan-2026-12-14-tg-rot-mono 2.1).

## 0.284.0: 2026-12-13

- `.kol-seg--vertical`: the joined ButtonGroup stacked in a column, each cell at the size's height (`--kol-size-*`), a rule between cells but in `filled` (plan-2026-12-13-chess-ui-match 3.5). Pair with kol-component 0.445.0.
- Chess on the theme (plan-2026-12-13-chess-ui-match 6.1): `kol-components-chess.css` reads no typed colour but the board's own squares. Square marks and the armed palette read `--kol-color-yellow-400`, the sideline `--kol-color-yellow-500`, the hero deltas and status dot `--ui-success` and `--ui-error`, the hero legend and bars `--kol-palette-yellow` and `--kol-palette-orange`; every corner reads `--kol-radius-*` (the hero cards and palette from 12 to the container's 4); every rem font size reads `--kol-ramp-size-*`.

## 0.283.0: 2026-12-13

- **The right rail wears the left rail's box** (plan-2026-12-13-effects-page-and-rails W4): one label padding, a 16 inset to the row and a rule between categories on both `.shell-rail--nav` and `.shell-rail--toc`; the line and the marked heading are only on `This page` (`.shell-rail-toc-list`). Pair with kol-workshop 0.58.0.

## 0.282.0: 2026-12-13

- **BREAKING: 173 names nothing used are gone** (plan-2026-12-13-shadows-and-effects W0): the old chess dashboard classes, the workshop `shell-*` and `docs-*` classes, the float and crumb tokens left from removed parts, the `.elevation-*` classes and the rest; no repo read any of them. The list is in `docs/operations/01-release/04-retirements.md` History.
- **BREAKING in look: shadows named by job, black in both modes** (W1): `--kol-shadow-float`, `--kol-menu-shadow`, `--kol-modal-shadow` and `--kol-shadow-rail-up` are set per mode, softer in light, the dark values as before; `--kol-tooltip-shadow` as before. The size scale `--kol-shadow-sm` to `-xl` and `-inner` reads the float shadow (aliases), so its white glow in dark is gone. `.kol-popover` reads `--kol-menu-shadow`.
- **Glass follows the mode** (W3): `.kol-float-glass` wears light glass on a light page and dark on a dark one; `.dark` on the part makes media glass, dark on any page. `.kol-float-glass-dark` and `.kol-float-glass-light` stay as aliases of it.
- Every shadow and the glass are on `/foundations/effects` and `20-effects.md`; `pnpm validate:theme-unused` and `pnpm validate:shadows` keep the theme and the parts to it.

## 0.281.0: 2026-12-13

- **BREAKING in look: one status set.** `--ui-success` `#16A34A`, `--ui-warning` `#B88003`, `--ui-error` `#DC2626` and `--ui-info` `#2563EB` are set once on `:root` and no Style or mode overrides them: Default dark, Kolbox (both modes) and the `.dark` tier change colour (plan-2026-12-13-status-colours-one-set W1).
- **BREAKING: the Minimal Style is gone.** `data-theme-variant="minimal"` sets nothing; no repo set it (W2).
- Comments out: every comment the no-comments rule does not allow is gone (`docs/operations/11-development-rules/01-no-comments.md`); the code is unchanged.

## 0.280.0: 2026-12-13

- **The hue ramps live here** (plan-2026-12-13-family-pages 1.1b): `kol-color-ramps.css` holds the eight palette ramps (`--kol-color-yellow-*` … `--kol-color-cream-*`, `--grey-*`), `--kol-status-danger` and its muted step, and their Tailwind exposures (`--color-kol-yellow-100` …). kol-theme read these from kol-framework's brand file and defined none; it now resolves on its own. Imported by `kol-theme.css` and `kol-core.css` before `kol-color.css`. No value changes.

## 0.279.0: 2026-12-13

- **Kolbox sets the key face** (plan-2026-12-13-tracker-to-green 1.3): `--kol-kbd-font` is the sans under Kolbox, as the menu row is. The section split's meta label and caption take `--kol-type-text-font`, so their face follows the Style.

## 0.278.0: 2026-12-13

- **BREAKING (look, Kolbox): light is neutral** (plan-2026-12-13-kolbox-light-is-figma-light). The warm grounds and inks are gone: page and rails `#ffffff`, ink `#000000` (the fg ladder its shares), inverse `#2c2c2c` on white. The fills come off the neutral ramp (field `neutral-949`, hover and strong `neutral-933`, deep `neutral-878`), the oq ladder is black shares on white (`#ebebeb` to `#5c5c5c`), the canvas default `neutral-949`. The mode track (`--kol-ui-track`) no longer reads the canvas, which is the user's: it is `neutral-933`.
- **Kolbox dark's page ground is untinted:** `#1d2021` (a green cast) becomes `neutral-129` (`#212121`), with every copy of it in the dark blocks. The rails and everything else in dark are unchanged.

## 0.277.0: 2026-12-12

- **BREAKING (look): a tone means one thing in both Styles** (plan-2026-12-13-tones-mean-one-thing; SecondaryToneIsNotSecondarySurface). A Button's `primary` is the grey field fill again, as every other control's and as no tone; the colour is `tone="accent"` (Button drew the accent on `primary` since 2026-12-09). On Kolbox `secondary` is the page colour (was a tint) and `inverted` the ink (was the accent), as on Default.
- **BREAKING (look): one size name, one height and text, on every control** (plan-2026-12-13-one-size-one-height; SizeNamesAcrossComponents). The control shell (`.kol-control-*`: Input, SearchInput, Stepper, ViewToggle, Combobox) is pinned to the step at md and lg too, no padding above or below: md 24 (was 32), lg 32 (was 36 to 39). Its text is Button's, `--kol-ctl-text-*`, through a zero-specificity rule; Kolbox's 16px at 500 on a large Input is gone. IconFrame reads the step (was the fixed 22, 24, 32, 40), IconToggle gains `lg` (32), the playback bar's icon buttons read the step. A Textarea keeps the step as a floor.
- **BREAKING: the `pill-*` classes are gone**; Pill draws through Tag (kol-component 0.437.0). A Tag changes on hover only when it acts (a button, or one holding a dismiss); a static Tag stays still.
- **BREAKING (look, Kolbox only): every control corner is 4px** (his word 2026-12-13: "4 px is better then 5px", on the 4 and 8 grid). The 15 uses of `--kol-radius-5` (Button, Input, ButtonSplit, the Dropdown trigger, menu rows, the tooltip, the view toggle, the icon ButtonGroup, the command panel's field, tabs and rows, the tool slot) read `--kol-radius-4`; Kolbox was Figma's 5 since 2026-12-06. The token stays, unused.
- **BREAKING (look, Kolbox only): the plain Dropdown is filled in both Styles.** The Kolbox rule that made `.kol-dd-trigger` transparent with a 1px line is gone, so the trigger takes the field fill as the Input does; `variant="outline"` draws the line in both Styles. Its corner is 4, as every control's. `variant="kolbox"` (the field build) is unchanged (plan-2026-12-12-dropdown-filled-in-both-styles W1; KolboxComponentsNotAligned).
- **BREAKING (look, Kolbox only): `kol-mono-*` and `kol-helper-*` take the Style's face.** They read `--kol-type-text-font` and `--kol-type-label-font` (and `--kol-type-label-ls` for the helpers' tracking); Kolbox sets them to its sans and UI tracking, so every part on those classes draws Inter under Kolbox at its own size. The same token now sets the face of every component rule and type set that wrote mono itself (the dashboards' `dash-*`, chess, the code block, the doc and card sets, the app timecode and ruler, markdown code and the settings heading, 87 rules); the reader's `data-family="mono"` setting keeps mono. Default leaves them unset and draws exactly as before (plan-2026-12-09-type-classes-follow-the-skin W1.1; TypeRolesWhichFollowTheStyle, KolboxComponentsNotAligned, PillAndTagNotKolbox).

## 0.276.0: 2026-12-12

- **BREAKING (look): a large Input is 32, was 40.** `.kol-input.kol-control-lg` reads the size step `--kol-size-lg`, as Button lg does, so a large Input and a large Button are one height in both Styles (SizeNamesAcrossComponents, kol-website). Its only users are kol-website's foundry forms.

## 0.275.0: 2026-12-09

- **A hardware panel keeps its 22 xs** (plan-2026-12-09-folio-tickets-and-leftovers 3.2): `.kol-hw-panel` sets `--kol-size-xs` to the fixed ladder's 22 in every skin; at the one ladder's 24, Patch's cable count ran 3.5px off its 1U plate.

## 0.274.0: 2026-12-09

- **kol-fxr's sheets' rules on KOL classes are the theme's** (plan-2026-12-09-fxr-forks-home 3.19): the editor's engine, rulers, rail rows, drag and phone sizes, Type's input fonts under kolbox, Monitor's media framing. Rules nothing emits were dropped, not moved.
- **`kol-color-handback.css`**, imported unlayered by a host that also loads kol-framework's brand colours: hands the accent and palette back to the theme variant.
- **`.kol-hw-micro`**, the rack's 6px housing legends (RockerSwitch, the Patch module's count), mono on Default, the skin's label font at 6 on Kolbox.

## 0.273.0: 2026-12-09

- **Hardware reads the skin.** Four roles for a rack panel's dense text, `.kol-hw-label`, `-tip`, `-head` and `-read`, with `--kol-hw-*` variables set once per skin in `kol-type-ui-classes.css`; Default keeps the steps kol-hardware used, Kolbox reads its ui label, section and value roles. Geometry tokens `--kol-hw-*` (border widths, shadows, glows) in `kol-components-controls.css`.
- **`--kol-radius-10`**, Present's Restart button as drawn in kol-fxr.
- **The construction marks' roles.** `kol-construction.css`, `--kol-construction-*` under kolbox, from kol-fxr.

## 0.272.1: 2026-12-09

- **The bar's lit row keeps its weight.** 0.272.0's selector outranked `.shell-nav-item.is-active`, so the lit row in the On this page bar drew at 400 against the right rail's 300. The selector is `.kol-reader-page .shell-nav-item`, the same rank as the Rail's.

## 0.272.0: 2026-12-09

- **The reading page's On this page bar draws its rows in the interface type.** Under 1024 the contents rows sit in the bar, outside a Rail, and drew in 14 mono; they now take the same type as in the right rail (`.kol-reader-page [data-reader-text] .shell-nav-item`). Found in kol-fxr's docs.

## 0.271.0: 2026-12-09

- **BREAKING (a text style leaves):** `[data-markdown="folio"]` and its `--kol-md-scale` are retired (plan-2026-12-08-ds-owns-the-ui 3.5; `_local/retired/191-folio-markdown-style/`). Folio reads in `docs`. A page still marked `data-markdown="folio"` by hand gets no type; through kol-framework 0.82.0 the name draws docs.

## 0.270.0: 2026-12-09

- New: `--kol-phone-nav-clear` (91px) is set on the root while AppFloatNav's phone tab bar (`.kol-phone-tabs`) is on screen; a bottom sheet reads it as its bottom offset so the bar stays tappable. From kol-fxr's phone walk.

## 0.269.0: 2026-12-09

- New tokens for the lifted windows: `--kol-window-frame-w` (880), `--kol-window-frame-h` (656), `--kol-window-effects-w` (820). ToggleSwitch `size="touch"` (51 by 31, a 27 knob, a 44 band), the phone kit's switch. plan-2026-12-08-ds-owns-the-ui 3.2: the parts kol-fxr drew itself, lifted here; fxr's engines arrive as props (`engine`, callbacks, slots). None run in a browser here; kol-fxr measures them on its swap. The prop contract per part: `_local/tmp/193-fxr-48-contracts/contracts.md`.

## 0.268.0: 2026-12-09

- **BREAKING (look): `SectionText pageHeader`'s folder glyph is the full ink** (`--kol-surface-on-primary`); it was `--kol-oq-64`. As kol-fxr's page header (SectionTextPageHeaderGlyph).

## 0.267.0: 2026-12-09

- Fix: `--kol-ui-ruler-ground` is the panel ground as a value in each Kolbox block (#282828 dark, #f6f4ea light). 0.266.0 wrote it `var(--kol-surface-secondary)`, and the Kolbox blocks also match a nested element carrying `data-theme`, so on an editor's canvas div it re-resolved to the canvas's repainted panel and the rulers drew #393939. Found by kol-fxr.

## 0.266.0: 2026-12-09

- New token `--kol-ui-ruler-ground` (Kolbox, dark and light): the rulers' ground, the rail ground captured where the skin sets it, so a scope that repaints `--kol-surface-secondary` (an editor's canvas) leaves the rulers alone. `.kol-canvas-ruler--plain` reads it, falling back to `--kol-surface-secondary`. Additive; from kol-fxr's SurfaceNamesFromKol.
- `.kol-search-field` (HomeRail's and SearchPopover's field) is written `.kol-input.kol-search-field`, so its 24 search glyph beats Input's md rule; it drew 18. Fix; from kol-fxr's MediaKolboxDrawFromKol.
- `.kol-nav-row:focus-visible` reads `--kol-focus-ring` (the accent on Default, unchanged; `--kol-oq-64` on Kolbox, where it drew the accent). Fix (look, Kolbox); from kol-fxr's ForksBackToKol.

## 0.265.0: 2026-12-09

- `.kol-full-bleed-hero` sits on `--kol-page-ground`, and `.kol-section-text-body` is the skin's body face (`--kol-ui-body-font`: mono on Default, the sans on Kolbox; it was mono in both).
- New token `--kol-page-ground`: the ground an app's page sits on. Default the primary surface, Kolbox the secondary (the panel). `--kol-media-page-ground` reads it, and kol-workshop's frame paints it: **BREAKING (look)**, the frame on Kolbox is the neutral panel ground where it was the primary surface.
- New text style `docs` (`data-markdown="docs"`, plan-2026-12-08-ds-owns-the-ui 3.1 and 5.1): kol-fxr's docs page on the ramp (h1 `h5` 32, h2 `t1` 24, h3 and lede `t3` 18, body `t4` 16, code and cells `t5` 14, table head `t6` 12, eyebrow `t7` 11), a 760 column, links in the text's ink over an accent rule. `data-doc-roles="docs"` gives the same values to `.kol-doc-*` alone.
- **BREAKING: the text style `workshop` is gone.** `data-markdown="workshop"` draws nothing; kol-framework's `MarkdownBody` and `MarkdownPage` read `variant="workshop"` as `docs`. Write `docs`.
- A set may name its link ink, link rule, list marker and quote rule: `--kol-md-link-ink`, `--kol-md-link-rule`, `--kol-md-marker`, `--kol-md-quote-rule` (unset, the accent as before).
- New token `--kol-docs-rail-w` (264): a docs page's left rail.
- **BREAKING (look): kol-workshop's frame is the docs frame in both skins** (4.6 and 5.2). The rails' rows are `NavRow`; the left rail sits at the page's edge with a rule between sections, the right rail is a mono label over a list on a 1px line. Classes `.shell-nav-item`, `.shell-nav-group-header`, `.shell-sidebar-label` and `.shell-sidebar-toggle` are no longer written by the rail; `.shell-rail-label`, `.shell-rail-row`, `.shell-rail-group` and `.shell-rail-filter` are.
- `.kol-nav-row` takes its hover on a `role="button"` row as on a link or a button.

- **BREAKING (look): the menu's check column is Figma's** (plan-2026-12-09-folio-cards 4.1): the column sits 4 in from the row's edge and the label 4 after it (12 and 32 from the menu's edge; was 16 and 40), and a section title in a list with the column starts where the labels do.
- The record card (`.kol-content-card--record`): `[data-selected]` draws the accent ring; the star waits for hover, focus or selection.
- The search window: a word hint keeps the row's font (`.kol-command-hint--words`).

## 0.264.0: 2026-12-08

- **BREAKING (look): the search window's type is each skin's** (plan-2026-12-08-default-on-roles 13.6). New `--kol-command-font`, `-label-text`, `-label-lh`, `-label-weight`, `-foot-lh`, `-foot-weight`, `-row-text`, `-row-lh`, `-row-weight`; on Default the field, group labels, rows and foot read the mono, where they drew Kolbox's sans. Kolbox is unchanged. On Default the group label is the settings section heading's rule, and the date and foot are a row's meta text (13.8).

- **BREAKING (look): `.kol-settings-key` is gone** (13.7): a settings shortcut is the skin's own key mark. On Kolbox the keys are key caps, where they were plain text. In MediaPicker's window the column browser draws no edge and no corner. `--kol-media-picker-crumb-size` is gone: the window draws the page's own crumb row.

- **BREAKING (look): Default's selection is the blue** (plan-2026-12-08-default-on-roles 12.4). `--kol-ui-selected` and `--kol-ui-selected-ink` are set in every theme (were Kolbox's alone); a picked row, tile and cell in the media browser read them. On Default the picked row was the inverted surface. `--kol-media-tile-lit`, `--kol-media-tile-pill` and `--kol-media-tile-pill-ink` are gone.

- **BREAKING (look): a Dropdown's list row is a menu row in ink and type** (12.3): on Default the full ink at 500, where it was a muted ink at 400.

- **BREAKING (look): the tabs track's corner follows its tabs** (9.4). `--kol-tabs-track-r` and `--kol-tabs-track-inset`; a tab's corner is the one less the other. Small track 6 with the tab at 4, medium 8 with the tab at 4 (both were 4 on 4).

- One hover for an icon button (W11): Default's own group rule and its `--kol-fg-08` are gone, a group cell hovers one step up. A split's halves paint one fill each: rest the field, under the pointer the hover step, the other half the field (the hovered half was painted twice on Kolbox).

- Control text roles (8.2): `--kol-ctl-font`, `--kol-ctl-weight`, `--kol-ctl-ls`, `--kol-ctl-text-xs` to `-lg`, `--kol-ctl-text-lh-xs` to `-lg`, set by both skins; 74 part variables fall back to a role and 49 Kolbox settings are gone. Nothing moved on the previews.

- The media preview's facts have a line between them in every theme (was Kolbox's alone). A media tile's keyboard ring shows on keyboard travel only (`:root[data-kol-keys]`). The play disc keeps its 40 in every theme. The playback bar's rules hang off `.kol-btn-icon`.

- **BREAKING: the control size tokens are `--kol-size-xs`, `-sm`, `-md`, `-lg`** (were `--kol-rung-*`; the word is "step" from here on). The old four names read the new for one release and are on the retirement ledger. `--kol-btn-rung` is `--kol-btn-step` and `--kol-bind-rung-w`, `-h`, `-dot` are `--kol-bind-step-*`, with no alias: nothing outside the theme read them.

- The row browser's band under every other row is half the field (was the whole field since the roles sweep, which read as a hover).

- Default takes Kolbox's step of ink on 28 part variables, now set once for every theme: labels, affixes, crumbs, menu labels and meta text read `--kol-fg-body` (were `--kol-fg-meta`), menu rows, the dropdown field, titles and the current crumb the full ink, an Input's icon `--kol-oq-64` (was the full ink).

- **BREAKING: a ground, a line and a text ink name a role; a skin sets the value** (plan-2026-12-08-default-on-roles). 157 ladder steps typed as grounds and lines in base rules read `--kol-ui-field`, `-field-hover`, `-field-strong`, `-field-deep`, `--kol-ui-line`, `-line-strong` or a surface; 29 typed wash inks read the ink roles. New utilities `bg-ui-field`, `-field-hover`, `-field-strong`, `-field-deep`, `border-ui-line`, `-line-strong` (each with `hover:` and `active:`) and `group-hover:text-<role>`. New gate `pnpm validate:colour-roles`; `pnpm measure:skins --colour` reads fills against their ground.
- Default: the default tone, a filled Input and Textarea, the segment cell, the switch track and the slider value fill with `--kol-ui-field` (were the secondary surface), so none vanishes on a raised window. A bare icon button with no tone is bare with a field hover, as on Kolbox (was a filled square). The grey tone is one step lighter (`field-hover`, `field-strong`, `field-deep`).
- Raised things sit on `--kol-surface-secondary` in every theme: `--kol-modal-bg`, the overlay panel, the menu's head and scroll, the docked playback bar, the selection card (Default typed `oq-04` and `oq-08`).
- 27 colour variables Kolbox alone set are set once for every theme (the checkbox, Kbd, the field button, the bare icon button, the tabs tracks, the account chip's caret and on). The parts a skin still draws its own way are named in `scripts/validate-colour-roles.mjs`.
- The menu panel, its row and the checkbox take their corner from the radius scale on Default (`radius-8`, `radius-6`, `radius-4`; were typed pixels).

- TabsRow's small track: the active tab is the strong field in every theme, lighter than the track (Default drew it on the page ground).

- The expanding search's trigger is the icon button's frame in every theme: the button's corner, no ring on hover (Default drew a circle with an `oq-08` ring).

- Default: the ghost tone's hover and active fills are washes (`fg-04`, `fg-08`; were `oq-04`, `oq-08`), so a ghost button's hover shows on a raised window. The expanding search's trigger has a hover fill in every theme. The Media window's typed view group colours on Default are gone: the group reads the field role, and a pressed cell is told by its ink, as Kolbox's.

- Default's `--kol-ui-field` and `--kol-ui-field-strong` are washes (`fg-04`, `fg-12`; were the secondary surface and `oq-12`), so a field shows on a raised window as it does on the page. Use in the Media window takes the inverted tone's values on Default (`.kol-media-picker-use`).

- The icon group's hover and pressed layer is the cell, never the button's own rung: on Default a 32 layer spilled over the 24 cells beside it. A pressed cell is its layer alone, with no border and no inverted ground under it.
- Kolbox dark: `--kol-ui-field-strong` is `fg-16` (was `fg-24`), as Kolbox light. Every strong hover on Kolbox dark is softer.

- **BREAKING: a control has ONE build; a skin sets colour, font, radius and its density** (plan-2026-12-08-one-build-per-control). Kolbox's geometry (192 values: heights, padding, gaps, glyph boxes, border widths, hit areas) moved out of `[data-theme-variant="kolbox"]` into the components' own rules, so Default draws every control the way Kolbox does. On Default this moves: Button and the Dropdown's trigger are a pinned height with no block padding and no border on the field tones (lg is 40, was 39); a Button's glyph beside a label at sm is 16 (was 14); every chevron is an 8 glyph in a 12 box; Input is pinned (lg 44, was 40) with an 8 inset; ToggleSwitch is 28 by 16 in a 24 hit; ToggleCheckbox, Slider, LabeledControl, Menu, OptionRow, Kbd, Breadcrumb and the media and playback parts take Kolbox's spacing. On Kolbox one thing moves: a Dropdown at lg is 32 (was 24), as its Button. New tokens, the skin's density: `--kol-rung-xs/sm/md/lg`, `--kol-glyph-solo-*`, `--kol-glyph-adj-*`, `--kol-ctl-px-*`. Gone from Kolbox: `--kol-btn-h`, `-py`, `-px`, `-icon`, `-h-lg`, `-icon-solo-lg`, `-layer`, `-layer-lg`, the chevron four, `--kol-input-h`, `--kol-tabs-track-h`, `--kol-btn-group-h`, `--kol-option-row-h-xs/md` (a caller may still set them). Tag is the named exception. `pnpm measure:skins` and the `skin-geometry` gate hold it.
- Default has the UI roles: `--kol-ui-field` (surface-secondary), `--kol-ui-field-strong` (oq-12) and `--kol-ui-line` (oq-08) at the root, Kolbox's values over them, so a part that reads a role draws in both themes. TabsRow's sm track, the icon ButtonGroup's fill and hover and the bucket split's field read them. TabsRow's sm track draws in every theme: the track is the field and the selected pill the page ground when a theme sets neither (was nothing, so Default showed two bare words). Its label falls to the control type, mono 12 on 16 (was the page's sans at 11). ButtonSplit's host-menu ⌄ is a 12 box with the 8 glyph in every theme (was Kolbox's only), and an icon group's cells carry no border, so the hover layer is the whole cell.
- **`sm` is 24 high (was 26).** `--kol-ctl-sm` reads `--kol-ctl-24`, the padded families (`.kol-btn-sm`, `.kol-control-sm`, the sm Input and segment cell) take 3px block padding, and the bind dot's sm rung is 24. Every `sm` control in every consumer gets 2px shorter on a fine pointer; the touch rung is unchanged.
- **ButtonGroup's icon groups draw one way in every theme**, Kolbox's (was Kolbox-only): square cells the group's height, the 14 glyph, the sunken well 2 in with its pressed cell nested and no line, no hover on a sunken cell. A theme sets values only; Default's are the secondary ground, the glyph oq-64 (full ink on hover or pressed) and fg-08 for a cell's hover. The Default-only drawing of the media explorer (production's wells and its 192 bucket field) is retired to `_local/retired/173-default-media-explorer-overrides/`; the explorer's sunken group draws the 12 glyph (`INSET` for its 20 cell) in both skins, and its bucket split sits on the secondary ground on Default. On Kolbox the explorer's trash and settings frames go to oq-96 on hover (`kol-ink-step`), resting at their 64.
- ButtonSplit's hover: a hover on either half lays fg-04 over both halves, and the host-menu shape lays fg-08 on the half under the pointer (was the hovered half alone). Its ghost tone fills both halves on Default too (`--kol-btn-split-fill` falls to fg-04). The host-menu shape's ⌄ takes the accent tint while `is-open`. The media explorer's bucket field on Default shows the same layers.
- The media explorer back to production on Default, Kolbox as values over the same parts (plan-2026-12-06-media-explorer-back): Kolbox drops the explorer's ruled head and foot, its crumb-row and title variables and its count inks; Kolbox's column browser has its 1px edge and the facts rows 2 tall padding. Default draws the Media window in its explorer's values (mono 12, oq-08 lines, the crumb inks), the explorer's ButtonGroup tool groups as production's wells and the page's bucket split as production's field (0 pixels changed outside that field, 1 in its chevron); the picker card is on the page ground (`.kol-media-picker` background, as kol-theme 0.194 shipped). Kolbox's icon groups draw the glyph 14 in even 24 cells; sunken, the pressed cell 2 inside the well at radius 3, no line, no hover layer. ButtonGroup's seam and square cells and ButtonSplit's seam are theme CSS now (`.kol-btn-group--icons`, `.kol-btn-split--narrow { gap: 1px }`), and `.kol-btn-group-rule` is new (none unless a theme draws it).
- SearchPopover and HomeRail hooks (plan-2026-12-06-media-kolbox 10.1): `.kol-search-field` (corners 8, the 24 glyph), `.kol-search-popover` (the panel fill), `-value` and `-label` (the help ink), `.kol-home-rail-*` (the trigger corner 4, the group head at the strong weight, its chevron at oq-40, the foot's rule); `.kol-nav-row.is-lit`. Kolbox's chip keeps a clear 1px line and 6 between its parts (`--kol-tag-line-w` 1, `--kol-tag-gap` 6; were 0 and 4), as fxr's search chip re-read: kolbox chips are 2 wider.
- Kolbox menus (plan-2026-12-06-media-kolbox 8.2): a `choice` list holds its ✓ column on icon rows (check 18, icon 40, label 64; the rule that hid it is gone, fxr's override can retire); the fused list's label skips the single pick's 24 on a row that has its own check column (a multi-select's labels at 40, were 64); the single pick's check is 12 on the 1px line, at 18 (was 17). Kolbox only.
- Kolbox's control corner is 5 (plan-2026-12-06-media-kolbox 7.7): `--kol-btn-r` and `--kol-input-r` are `--kol-radius-5` (were 4), Figma's own; the Dropdown field keeps its 4. Kolbox's small `.kol-control` shell (SearchInput, Combobox) is the outlined Dropdown field: 24, the #444 edge, radius 4, the UI text at 450 (7.6). Default unchanged.
- The preview pane's roles (plan-2026-12-06-media-kolbox 6.1): `.kol-preview-name` (`--kol-preview-name-ink`), `.kol-preview-label`, `.kol-preview-value` carry their default inks; kolbox draws the name a strong row, a label meta, a value a row, and every remaining mono 12 on a media surface in the UI text. The media item-name rule leaves the preview name alone. Default unchanged.
- Tag reads variables (plan-2026-12-06-media-kolbox 7.4, 7.5): `.kol-tag*` take `--kol-tag-gap`, `-h`, `-r`, `-line-w`, `-case`, `-ls`, `-py`, `-px`, `-font`, `-size`, `-lh`, `-weight`, `-fill`, `-fill-hover`, `-fill-active`, `-ink`, `-line`, `-line-active`, unset their old values; kolbox sets fxr's chip. **Changes Default (his ruling):** the radius is the chip's 6, not the pill, and the tracking the ruled 0.04em at every size (the sizes' 0.10em and 0.06em dropped). Kolbox's dismiss focus is the focus line.
- Dropdown keeps its tone under kolbox (plan-2026-12-06-media-kolbox 7.2): the grey tone draws fxr's Page colour field (the field fill, no edge); unset stays the outlined field. Default unchanged.
- Focus on Tab only (plan-2026-12-06-media-kolbox 7.1): kolbox's `--kol-focus-ring` is `--kol-oq-64`, and Button, Switch, Checkbox, IconToggle and the colour wheel draw it (were the accent); Button's and IconToggle's line sit on the edge; IconFrame and the menu buttons read `--kol-focus-w` and `--kol-focus-offset` (unset 2 and 2; kolbox 1 and 0); an open kolbox Dropdown trigger fills white 6% instead of the accent edge. Default unchanged.
- Text reads a role (plan-2026-12-06-media-kolbox 6.1): kolbox names 4.1's missing roles (`--kol-ui-crumb-*`, `--kol-ui-crumb-ink`, `-current-ink`, `--kol-ui-row-strong-weight`, `--kol-ui-lead-weight`, `-lead-ink`, `--kol-ui-help-ink`, `--kol-ui-header-dim-ink`) and meta becomes row 8 (the UI text at 450 in oq-64, `--kol-ui-meta-ink`, no longer mono). Role hooks in `kol-type-ui-classes.css` carry each part's default case and ink and read a role under kolbox: `.kol-rail-head-title` (document), `.kol-text-tab` (row), `.kol-settings-heading` (section), `.kol-settings-row` (`--kol-label-case`), `.kol-media-picker-meta` (meta), `.kol-settings-key` (key). `.kol-labeled-control-label` reads `--kol-label-case`; `.kol-tabs-tab` `--kol-tabs-track-font` (kolbox the UI face); `.kol-kbd-sm` and `-md` carry their box (`--kol-kbd-*-h`, `-px`); kolbox's slider value is the value role; media's title the document role. Default 0 pixels changed (page, Rail, window).
- `kol-design-tokens.css` (plan-2026-12-06-media-kolbox 5.4): the sizes fxr draws that KOL had not named, every theme: `--kol-rail-row-h` 28, `--kol-rail-row-pitch` 32, `--kol-list-row-h` 48, `--kol-rail-head-h` 48, `--kol-rail-head-h-crumb` 64, `--kol-window-media-w` 820, `--kol-window-media-h` 656, `--kol-popover-w-lg` 320, `--kol-search-popover-w` 380. Additive.
- One stroke (plan-2026-12-06-media-kolbox 5.3): `.kol-section--divided`'s rule reads `--kol-section-rule` (unset oq-08); kolbox sets it and the Rail's `--kol-rail-rule` to `--kol-ui-line`, and draws the Dropdown caret on the 1px non-scaling line. Default 0 pixels changed. Additive.
- Wells (plan-2026-12-06-media-kolbox 5.2): kolbox's `--kol-ui-well`, `--kol-ui-well-pick` and `--kol-ui-selected-ink` (#7cc4f8 dark, #007be5 light, the glyph on a selected tile), read off fxr; `.kol-view-toggle` reads `--kol-view-toggle-well` (unset the tone's ground). Kolbox media: both tool groups in the well (24 cells, no gap, the pick the darker ground), the head's IconFrames one-cell wells, the preview frame on `--kol-ui-canvas` through `--kol-column-browser-preview-well`. Default 0 pixels changed. Additive.
- Regions (plan-2026-12-06-media-kolbox 5.1): `[data-region]` draws the line under a region in the middle of its gap, edge to edge of its surface; `[data-region="flush"]` starts on the line above and ends on its own; `[data-region-top]` draws one over the top. Off until a theme sets `--kol-region-line-w` and `--kol-region-inset` (kolbox: 1px and 4). `.kol-overlay-scrim` reads `--kol-overlay-scrim` (unset its 48% black). Kolbox sets `--kol-media-picker-well` and `-r` (transparent, 0) and an over Rail's `--kol-rail-fill` (the panel), `--kol-rail-line` and `-w` (the #444 edge) and `--kol-rail-scrim` (clear). Default 0 pixels changed (MediaPicker and the settings Rail compared before and after). Additive.
- Kolbox: media's header and count bars ruled edge to edge in the line (`.kol-media-head`, `.kol-media-foot`); ColumnBrowser's open path reads `--kol-column-browser-trail` (unset oq-04; kolbox fxr's field grey), the pick stays the selected fill; every row in a menu panel (ContextMenu's MenuRow included) takes the menu's 24 row, its type, ink and the accent on hover, and the 4 gap after a leading icon. Default unchanged.
- kolbox: the fused select (Dropdown's default build) draws kol-fxr's field and Menu (outlined 24 trigger, list 4 under it on the menu panel, 24 rows in the UI text, the pick a check before the label); the accent is Figma's blue (#0c8ce9 dark, #0d99ff light); the media listing sits on the page's ground with #444 frame and column lines. Default unchanged.
- Kolbox's media library as kol-fxr's media window (kolbox media as kol-fxr's media window, 2026-12-06): `kol-components-organisms.css` sets the title, crumb, tool, count and page-ground variables (`--kol-media-*`) and ColumnBrowser's, OptionRow's and ViewToggle's under `[data-theme-variant="kolbox"] .kol-media-library`; `kol-components-molecules.css` gives `.kol-column-browser-column`, `.kol-column-browser-row`, `.kol-option-row-lead` and `.kol-view-toggle` their variables (`--kol-column-browser-col-pad`, `-row-mx`, `-row-gap`, `-chevron`, `--kol-option-row-lead-ink`, `--kol-view-toggle-cell`, `-ink`, `-lit-ink`). Unset everywhere else: 0 pixels change. Additive.
- `--kol-ui-selected` under kolbox, Figma's selected tile (#394360 dark, #e5f4ff light), and `.kol-nav-row` for NavRow. Additive.
- Media parts take kolbox as a second skin (plan-2026-12-06-folio-in-kolbox W6.1 to 6.3): PlaybackBar, Quick Look, Figure, KindPreview's notes, MediaTile, MediaViewer's caption, the media library's type and the `kol-item-name` role read new `--kol-playback-*`, `--kol-ql-*`, `--kol-kind-note-*`, `--kol-figure-*`, `--kol-media-tile-*`, `--kol-media-label-*`, `--kol-item-name-*` and `--kol-view-toggle-lit` variables, unset by default (0 pixels change), set under `[data-theme-variant="kolbox"]`. Additive.

- `kol-components-organisms.css` (plan-2026-12-06-folio-home 4.2): `.kol-canvas-ruler--plain` (CanvasRuler `variant="plain"`: the rail ground, numbers at weight 300 and 0.2 apart in the ink at `--kol-ui-ruler-ink`, the edge on `--kol-ui-line`) and `.kol-status-bar--page` (StatusBar `variant="page"` takes the frame's weight). Additive.
- `kol-markdown.css` (plan-2026-12-06-folio-home W3.2): the folio mode's sizes and line heights are multiplied by `--kol-md-scale` (default 1), the reader's text-size setting as one factor on the set; `[data-markdown][data-family="mono"]` sets body, li, quote and td in mono (what `.kol-reader-prose[data-family="mono"]` did); `a` inside a mode takes `--kol-md-link-deco` at zero specificity. Additive.

## 0.263.0: 2026-12-06

- The looks of folio's parts that moved into kol-component 0.414.0 (plan-2026-12-06-folio-home W1.1), on the reader's inks (`--kol-reader-*`): `.kol-table--catalog` (Table catalog: the head muted over the 2px ink rule, rows on the hairline, the surface under the pointer, the arrow lit with its row), `.kol-content-card--book` (the muted lines) and `.kol-reading-continue` (ReadingContinue: the surface under its hairline, the muted lines, the share in the accent). Additive.

## 0.262.0: 2026-12-06

- **The five markdown modes** (`kol-markdown.css`, imported by `kol-theme.css` and `kol-core.css`): `data-markdown="article|site|research|folio|workshop"` on a container sets `--kol-md-<role>-{font,weight,size,lh,ls,tt}` from Figma's `markdown-sets/<set>/<style>` (116 styles; ramp-bound ones read the ramp), and one element sheet draws h1 to h6, p, li, blockquote, cite, code, pre, td, th, figcaption and the footnote from them; every role is also `.kol-md-<role>` inside the container. Article's old generation of h1, title, display and code is not built (the ramp-bound one is); site names no element, so its elements are article's. Additive: `.kol-prose`, `.kol-sheet`, `.kol-reader-*` and `.kol-doc-*` keep their rules (on the retirement ledger); where a root carries one and a mode, the mode wins on type.
- **The type ramp as tokens** (`kol-type-ramp.css`, W3.0): `--kol-ramp-<step>` and `--kol-ramp-<step>-lh`, 48 steps, Figma's `ramp/size` and `ramp/line-height`.

## 0.261.0: 2026-12-06

- A ring on Tab only, in every theme: after a pointer press no key but Tab draws a focus ring (Shift, an arrow, a shortcut). It was kolbox only. Needs kol-framework's `installPointerFocus()` in the app, as before; without it nothing changes.

## 0.260.0: 2026-12-06

**BREAKING: the TG ttf fallbacks dropped.** TG Rot and TG Malromur load woff2 only: `/fonts/tg-typefaces/TGRotVF.woff2`, `TGRotItalicVF.woff2`, `TGMalromurRomanVF.woff2`, `TGMalromurItalicVF.woff2`. An app still serving only `TGRotVF.ttf` or the Malromur ttf copies the four woff2 from the Glyphs export `~/dev/projects/kol-foundry/tg-collection/web/` before it bumps; its old ttf then leave `public/fonts/tg-typefaces/`.

## 0.259.0: 2026-12-06

- TG Rot and TG Malromur load woff2 first: `/fonts/tg-typefaces/TGRotVF.woff2`, `TGMalromurRomanVF.woff2`, `TGMalromurItalicVF.woff2`, with the old ttf after each as a fallback, so an app still serving only the ttf keeps its font. Copy the files from the Glyphs export `~/dev/projects/kol-foundry/tg-collection/web/` (docs: `01-foundations/03-typography.md` § Font files).
- TG Rot has its drawn italic: each TG Rot face has an italic twin from `/fonts/tg-typefaces/TGRotItalicVF.woff2`. An app that does not serve it keeps the browser's slant.

## 0.258.0: 2026-12-06

**BREAKING: one class alias dropped** (the retirement ledger, R3: past 30 days, nobody in the estate uses it).

- `.kol-dd-menu`: use `.kol-menu-panel`, the same rule (`Menu`'s panel).

Also in this version, from the `pnpm validate` pass (plan-2026-12-06-validate-green W4):

- **Three radius steps:** `--kol-radius-3`, `--kol-radius-14` and `--kol-radius-20`, the values kol-component drew by hand. kol-component 0.412.0 reads them.
- **A dropdown trigger takes no press look.** The float press scale, the float chrome's lit slot and the field's pressed outline exclude `.kol-dd-trigger`; a field trigger keeps its outline while open (`aria-expanded`).

## 0.257.0: 2026-12-05

**BREAKING:** the foundry rules left; kol-website holds them.

- `kol-components-foundry.css` (304 lines, the type specimen rows and the font viewer) is out of the cascade and the package. kol-website carries it as `apps/web/src/components/foundry/kol-foundry.css` (lobby ticket FoundryCssComesHome, closed). Nothing in kol-ds-ui uses it: the showcase's Specimen copy carries its three rules itself.

## 0.256.0: 2026-12-05

**BREAKING:** the styleguide rules left for `@kolkrabbi/kol-styleguide` 0.33.0, which ships them itself; bump both together.

- `kol-components-styleguide.css` (484 lines, the mood tiles, the combo lab, the anatomy samples, the lab window) is out of the cascade and the package. kol-styleguide 0.33.0 carries the same rules in its own `src/kol-styleguide.css`, imported by the components that use them, so a consumer adds nothing.
- `kol-sources.css` no longer names `kol-brand` or `kol-styleguide` (both kol-branding's). A consumer that renders kol-styleguide parts adds its own `@source` for it.
- `kol-components-foundry.css` stays until kol-website takes its foundry copy's CSS home (lobby ticket FoundryCssComesHome).

## 0.255.0: 2026-12-05

**Three palette keys** (PaletteGlyphsLabelColours, kol-fxr).

- Palette: `--kol-palette-brown`, `--kol-palette-magenta`, `--kol-palette-light-gray` and the dark ink for magenta and light gray (`--kol-palette-magenta-ink`, `--kol-palette-light-gray-ink`) (PaletteGlyphsLabelColours, kol-fxr).
- `kol-sources.css` no longer names `kol-foundry` (the package retired from KOL); a consumer that still installs it adds its own `@source`. Comments in `kol-components-atoms.css`, `kol-components-foundry.css` and `kol-typography-modes.css` follow.

## 0.254.0: 2026-12-05

**kolbox, from kol-fxr's SelectionHeadSplitAndFigmaGaps: a ring on Tab only, the icon split's tooltips under, the menu trigger's chevron at Figma's size.** Pairs with kol-component 0.407.0 and kol-framework 0.76.0.

- **kolbox draws a focus ring on Tab only.** While the root carries `data-pointer-focus` (set by kol-framework's `installPointerFocus()` from a pointer press until Tab), no control but a text field draws its ring, also after a key follows the press. The `data-focus-returned` rule of 0.252.1 is retired: the new rule covers a menu closed with Escape.
- **kolbox opens the icon ButtonSplit's tooltips underneath** (`--kol-tooltip-placement: bottom` on `.kol-btn-split--icon`); a Tooltip with no `placement` reads that variable.
- **MenuTrigger's own chevron has a size:** `--kol-menu-trigger-chevron` and `--kol-menu-trigger-chevron-stretch`, defaults today's drawing. kolbox draws it 5 by 3.5 with a 1px line, as Figma's Home head.
- **Input:** `.kol-input-mode` (InputMode's trigger, in the value's ink and type, with its Tab ring) and `.kol-input-value--quiet` (the value in the affixes' ink).
- **OriginPicker `flow`:** the alignment box two field rows tall, the picked point three accent bars.

## 0.253.0: 2026-12-05

**Seven kolbox defaults kol-fxr no longer has to set.** Pairs with kol-component 0.406.0 (lobby KolboxDefaultsFxrStillSets).

- **The Input's lead and suffix are the value's face under kolbox:** Inter 11 / 16 through the value role (`--kol-ui-value-font`, `-text`, `-text-lh`), at 400. They were JetBrains Mono 12 / 16 beside an Inter value.
- **The compact account chip's cut is the rails' ground under kolbox** (`--kol-account-chip-cut-color: var(--kol-surface-secondary)`). On a rail the old surface primary drew a dark ring, not a gap.
- **A pill spaces its children, every theme:** a `radius="full"` Button that is not icon-only puts `--kol-btn-gap` (8) between its children, so a node before the label (an `IconFrame` tile) sits 8 from it, as an `iconLeft` glyph does. A square Button is unchanged.
- **The chevron menu trigger under kolbox:** the chevron 3 after the label and 7 from the edge (it was 8 and 10).
- **A labelled menu trigger draws no pressed border under kolbox,** so its mark, name and chevron no longer move 1 right when its menu opens.
- **A menu row with a leading icon is 4 from its label under kolbox** (44 from the panel's edge), outside the `lg` menu, which stays at 8. Reads kol-component 0.406.0's `--kol-menu-row-gap`; with an older kol-component the row stays at 8.
- **The rule between menu groups is the ink at 12% under kolbox** (`--kol-menu-rule-ink: var(--kol-fg-12)`); it was the edge line.

## 0.252.1: 2026-12-05

**Two kolbox fixes kol-fxr measured after 0.252.0.** Pairs with kol-component 0.405.1.

- **No focus ring on a menu trigger after its menu closes with Escape, under kolbox.** The browser counts Escape as keyboard, so the returned focus drew the ring; Menu marks the trigger `data-focus-returned` until the focus leaves, and kolbox draws no ring on it. Tab to the trigger and it rings as before. Other themes are unchanged.
- **The joined colour row's opacity reads the value role's font** (`--kol-ui-value-font`): Inter under kolbox, as the Input value beside it; mono everywhere else, as before.

## 0.252.0: 2026-12-05

**BREAKING: `--kol-ui-row-weight` changed meaning, and the float style's names are `app`.** Pairs with kol-component 0.405.0, kol-shell 0.141.0, kol-dashboards 0.19.0 and kol-styleguide 0.32.0.

- **BREAKING, `--kol-ui-row-weight` is the `row` role's weight** (400 in every theme; ruled 2026-12-05, the ui type set with no exception to its pattern). The components' list row weight it carried until now (OptionRow, TreeRow `list`, Breadcrumb; 450 in kolbox dark) is **`--kol-ui-list-row-weight`**. No alias is possible, because the old name is reused: a consumer that reads `--kol-ui-row-weight` for a list row draws it at 400 instead of 450 in kolbox dark until it reads `--kol-ui-list-row-weight`. `--kol-kolbox-row-weight` still means the list row weight.
- **BREAKING (names, aliased), the float style is `app`** (the float fold, ruled 2026-12-04). The 12 type classes `.kol-float-<role>` are `.kol-app-<role>`, in `kol-type-app-classes.css`; the 23 `--kol-float-*` tokens are `--kol-app-*`, same suffixes and values, the touch step and the per-theme well included; `--kol-font-family-float` is folded into `--kol-font-family-sans` (Inter by default, as float's was), so the app and reader roles now follow a font mode. The old classes, tokens and file are aliases until 2027-01-03. An old token is read only: an override set on it no longer reaches the parts. Float the behaviour keeps its names (`RailFloat`, `MenuFloat`, `AppFloatNav`, the float motion, surface and Rail module tokens).
- **`.kol-content-card--kolbox` is back, as an alias of `.kol-content-card--record`.** It was removed on 2026-11-29 without an alias, and a consumer that drew its own card with the old name lost the record look (corners, line, type) with no error. **`.kol-color-popover-rule--kolbox`** is restored the same way, an alias of `.kol-color-popover-rule`. Both on the retirement ledger. A kol-theme class is no longer removed without an alias for the window (`validate:retirements` R5).
- **The ui type roles read variables:** each `.kol-ui-<role>` takes its font, size, line height, weight and letter spacing from `--kol-ui-<role>-font`, `-text`, `-text-lh`, `-weight` and `-text-ls`, unset as before. kolbox sets the `value` role to the sans 11 / 16 at 450 (it was JetBrains Mono 12 / 16 at 400), and the kolbox xs and sm Input read the role. Every other theme draws the value as before.
- **The sans set follows the font mode, under the set's name:** `--kol-font-family-sans-set` (TG Rot by default, each mode's own font in `special-gothic`, `inter`, `jetbrains-mono` and `malromur`) and the file `kol-type-sans-classes.css`. `--kol-font-family-sans-gothic` and `kol-type-sans-gothic-classes.css` are aliases until 2027-01-04. The `.kol-sans-*` classes keep their names.
- **Each font mode sets its own display and wordmark step:** `--kol-text-display-01` and the top bar wordmark take a smaller ramp step in the wider modes (the table is in `kol-typography-modes.css`), so the hero no longer wraps there and the wordmark no longer runs under the header icons at 375. **Letter spacings read `--kol-tracking-*`:** the 15 type classes whose family a mode switches and that set a letter spacing add their size's token to it. The tokens are 0 outside the Inter mode, so nothing moves there.
- **kolbox, from kol-fxr's tickets:** Menu as Figma's (panel corners 13, rows 5, 7 above and below the group rule, the group label 11 / 16 at 450 and 16 in, a 24 icon column, an open submenu's row dim while the pointer is in the submenu, the submenu 8 above its row, `.kol-menu-panel--lg` with 40 rows); the menu trigger's hover takes the field fill; a pill Button is 16 in at each side; joined group corners 5; the compact account chip 47 by 24 with the picture on top in a cut of the ground; OptionRow lg 40 with a chip and 48 with two lines, a 24 leading column, the hint in the row's type (`.kol-option-row-hint`, unset the mono 12 at fg-48), a Tag in a row 24 high; the Input step arrows (`.kol-input-step-btn`); `--kol-palette-blue` is `#0c8ce9`, with a white `--kol-palette-blue-ink` in dark. Every other theme unchanged.
- **The Avatar ring's colour is `--kol-avatar-ring`:** unset, the ui line it was; kolbox sets the ink at 40% (white in dark, dark in light).
- **kolbox keeps the focus ring for the keyboard**, as every theme: none after a mouse press, the part's own ring after Tab (ruled 2026-12-05; the ticket had asked for none).

## 0.251.0: 2026-12-03

**BREAKING: the heading and display font is TG Rot, and the font is a mode.** Pairs with kol-styleguide 0.31.0.

- **TG Rot takes the place Right Grotesk held** (plan-2026-12-03-font-modes-tg-rot-default W1). `--kol-font-family-sans-narrow`, `-compact` and `-tight` are TG Rot faces pinned to the width that sets a line as wide as the Right Grotesk cut did: `'TG Rot Narrow'` 87.4%, `'TG Rot Compact'` 112.6%, `'TG Rot Tight'` 64%. A face's weight range maps the asked weight to the one whose stem matches: Tight draws 500 at 672, Narrow draws 600 at 700. Cap height is the same as Right Grotesk's. The Tailwind exposures `--font-display`, `--font-text`, `--font-serif` and `--font-narrow` name TG Rot.
- **The consumer serves `/fonts/tg-typefaces/TGRotVF.ttf`.** Without it the display and heading type falls back to a system font.
- **`.kol-sans-display-01` and `.shell-wordmark-label` are back at their sizes before 0.250.0** (`--kol-text-display-01`, 33px): TG Rot fits where Right Grotesk did.
- **Font modes, `kol-typography-modes.css`**, imported by kol-theme and kol-core: `data-font` on the root, beside `data-theme`. No attribute is TG Rot. `special-gothic`, `inter`, `jetbrains-mono` and `malromur` set the family tokens to the Figma library's `kol-typography` column of that name, row for row. In `special-gothic` the Tight cut is width 75 and draws weight 400. `malromur` declares `'TG Malromur'` from `/fonts/tg-typefaces/TGMalromurRomanVF.ttf` and `TGMalromurItalicVF.ttf`; a mode's faces load only when the mode is set.
- **`--kol-tracking-<size>`** (24 tokens, 6 to 128): 0 by default, Inter's curve under `data-font="inter"`. Nothing reads them yet.
- `kol-typography-right-grotesk.css` is unchanged and still restores Right Grotesk until 2027-01-02.

## 0.250.0: 2026-12-03

**BREAKING: the heading and display font changes.** Pairs with kol-styleguide 0.30.0.

- **Special Gothic replaces Right Grotesk** (plan-2026-12-03-special-gothic-replaces-right-grotesk). The family tokens take the Figma library's `kol-typography` column `Special Gothic`, row for row; the names stay. `--kol-font-family-sans-narrow`, `-compact` and `-tight` are Special Gothic faces pinned to one width each (`'Special Gothic Narrow'` 75%, `'Special Gothic Compact'` 81.7%, `'Special Gothic Tight'` 75%, all the one variable file). `--kol-font-family-sans-neutral` is Inter (was Public Sans). `sans`, `float`, `mono` and `-gothic` do not change. The unused Tailwind exposures `--font-display`, `--font-text`, `--font-serif` and `--font-narrow` name Special Gothic.
- **The consumer serves `/fonts/special-gothic/SpecialGothic-Variable.woff2`** (it already did since 0.249.0 for the gothic classes) and may drop `/fonts/right-grotesk/`: kol-theme declares no Right Grotesk face any more. Special Gothic runs weight 400 to 700; a class asking outside falls to the nearer end.
- **`.kol-sans-display-01` steps down the ramp** for the wider face: phone `--kol-ramp-size-h2` (48, was 56), from 768 `--kol-ramp-size-h1` (56, was 80), from 1280 `--kol-ramp-size-d3` (96, unchanged). Line height and weight unchanged. **`.shell-wordmark-label`** (the top bar wordmark) is `--kol-ramp-size-h6` (28) below 768, where at 33 it ran under the header's first glyph; from 768 it is 33 as before.
- **`kol-typography-right-grotesk.css`, opt-in, imported by nothing:** the old Right Grotesk faces, the old values of the four changed tokens and the Tailwind exposures, and the old `display-01` and wordmark sizes. Import it after kol-theme in the same layer and serve `/fonts/right-grotesk/` yourself. On the retirement ledger until 2027-01-02.
- **`kol-typography-gothic-test.css` is gone** (the 0.249.0 test switch): the swap is the default, so `data-font-test` has nothing left to switch.

## 0.249.0: 2026-12-03

- **Special Gothic in kol-theme:** one `@font-face` (`'Special Gothic'`, weight 400 to 700, width 75% to 125%, read from the file's axes) at `/fonts/special-gothic/SpecialGothic-Variable.woff2`, and the token `--kol-font-family-sans-gothic`. **The consumer serves the file** at that path, as it serves the other KOL fonts; nothing shipped reads the token yet, so no surface changes font.
- **`kol-typography-gothic-test.css`, opt-in, imported by nothing:** the test of Special Gothic in Right Grotesk's place. Under `data-font-test="special-gothic"` on the root it sets the family tokens to the Figma `kol-typography` collection's `Special Gothic` column; under `"special-gothic-widths"` the Right Grotesk cuts sit on Special Gothic faces pinned to measured widths (Narrow 75, Compact 81.7, Tight 75). Without the attribute it changes nothing.
- **`kol-type-sans-gothic-classes.css`, the library's `sans` set as classes:** `.kol-sans-d1` to `-d6`, `-h1` to `-h6`, `-t1` to `-t12`, `-u1` to `-u12`, `-l1` to `-l12` (48), one per Figma style; each reads `--kol-font-family-sans-gothic`, its step's `--kol-ramp-size-*` and `--kol-ramp-line-height-*`, weight 400, width 100%. Imported by kol-theme and kol-core after the mono classes. New class names only; nothing existing changes.

## 0.248.0: 2026-12-03

Pairs with kol-component 0.404.0.

- **`--kol-palette-neutral`** (a slate: #667799, kolbox light #665c54, kolbox dark #928374) and **the palette's ink**: `--kol-palette-ink` (white; kolbox dark the dark ink #1d2021) with `--kol-palette-yellow-ink` and `-orange-ink` the dark ink in the default theme, where white reads under 3 to 1.
- **IconFrame `.kol-icon-frame-3xs`** (16 square, radius 2) and **`.kol-icon-frame--color`** (the fill and ink from `--kol-icon-frame-fill` / `-ink`).

## 0.247.0: 2026-12-03

Pairs with kol-component 0.403.0.

- **ToolRailSlot `.is-filled`, `.kol-tool-slot--action`, `.is-join-left` / `.is-join-right`:** the field fill at rest (`--kol-rail-field`, unset oq-08), the strong field on hover (`--kol-rail-field-strong`, unset oq-16; kolbox now sets it on the slot), the split's corners (5), a squared side.

## 0.246.0: 2026-12-03

Pairs with kol-component 0.402.0.

- **Button `.kol-btn-narrow`:** a labelled button's sides read `--kol-btn-px-narrow` (8).
- **CommandOverlay `.kol-command-panel--md`:** Figma's quick actions sizes (586 by radius 13; field, tabs, titles and rows).
- **OptionRow focus line:** `.kol-option-row:focus-visible` 1px inside in `--kol-option-row-focus` (kolbox the accent), else the focus ring.
- **SwatchStack `.kol-swatch-stack--square`:** 20 square chips, the stroke a 4px ring, a checker for no colour; kolbox's line.

## 0.245.0: 2026-12-03

Pairs with kol-component 0.401.0.

- **Icon-only Button, outline tone:** keeps its 1px line under kolbox (added to the grounds an icon-only button keeps; lobby ButtonIconOnlyOutlineKolbox).
- **Breadcrumb `lg`:** `.kol-breadcrumb--lg` reads `--kol-breadcrumb-lg-gap`, `-size`, `-lh`, `-weight`; kolbox 16, 13, 22, 450.

## 0.244.0: 2026-12-03

A part sets its mode; the inverse ladders retire (plan-2026-12-03-color-styles-and-ladders W1). Every page-level value is unchanged (699 properties compared in 36 theme, mode and system states: 0 differences).

- **A nested mode takes the theme's values:** `.light`, `.dark` or `data-theme` under a `data-theme-variant` ancestor (kolbox, minimal, folio) now draws that theme's mode, as it does on the page; before, the theme blocks needed both attributes on one element and a nested mode drew the default theme.
- **The four inverse ladders are aliases:** `fg-inverse`, `oq-inverse`, `fg-ab-inverse` and `oq-ab-inverse` (64 tokens and their `text-`, `bg-`, `border-` and hover classes) moved verbatim to `kol-inverse-aliases.css`, which kol-theme and core still load; on the retirement ledger until 2027-01-02. The inverse surface stays, as the backup.
- **The inverted tone's hover and active** read the inverse surface directly (the same mixes), so they no longer name the retired ladder.

## 0.243.0: 2026-12-03

Pairs with kol-component 0.398.0.

- **ButtonSplit `action`:** `.kol-btn-split--action`, outer corners `--kol-btn-split-radius` (unset `--kol-radius-5`), both halves on hover (`--kol-btn-split-fill`, filled `-fill-strong`), open the ⌄ in `--kol-accent-tint` with the accent ink.

## 0.242.0: 2026-12-03

Pairs with kol-component 0.397.0 (amendments from kol-fxr plan 90 § 2.1). The default theme draws as before.

- **Icon-only Button keeps an explicit ground:** `variant="accent"` (and the `primary` / `secondary` aliases) and `tone` primary, secondary and inverted no longer take the bare icon look under kolbox, and get no hover layer over the ground; the unset and ghost icon buttons keep the one-set fold's ruling (no tone).
- **ButtonSplit `filled`:** `.kol-btn-split--icon.is-filled`, the split's fill at rest on both halves and `--kol-btn-split-fill-strong` on the hovered half (unset oq-08 and oq-16; kolbox the field and the strong field).
- **AccountMenu chip geometry:** `--kol-account-chip-avatar`, `-pr` and `-caret-*` (box, margins, ring, fill, hover fill), unset as before; kolbox draws Figma's 51 by 24 chip.

## 0.241.0: 2026-12-03

Pairs with kol-component 0.396.0 (lobby tickets from kol-fxr plan 90). The default theme draws as before except where a new class is used.

- **Button lg rung:** `--kol-btn-h-lg` (labelled and icon-only), `--kol-btn-layer-lg` (the icon-only hover layer) and `--kol-btn-icon-solo-lg` (its glyph), each unset in the default theme; kolbox sets 32 (`--kol-ctl-32`), the whole box and 20. kolbox's xs, sm and md stay 24.
- **Button `variant="field"`:** `.kol-btn-field` and `.kol-btn-muted`, read from `--kol-btn-field-bg`, `-hover-bg`, `-pl`, `-pr`; kolbox the field, the strong field, 6 and 8.
- **MenuTrigger `leading` and `chevron`, Menu `head`:** `.kol-menu-trigger--lead`, `--chevron`, `.kol-menu-trigger-body` (kolbox 4 in, 9 to the label, the chevron's box 10 from the right), `.kol-menu-head` (sticky on the menu's fill) and `.kol-menu-head-label` (the row's type).
- **AccountMenu `showName`:** `.kol-account-name`, the UI text in the ink at 400.
- **Input:** kolbox md with a glyph is 8 in and 10 from the glyph's box to the text (was 4 in and 8).
- **IconToggle:** `.kol-icon-toggle-2xs` (20), `.kol-icon-toggle-accent`; the off inks and the focus line read `--kol-icon-toggle-off`, `-off-hover`, `-focus-w`, `-focus-color`, `-focus-offset` (kolbox oq-64, the ink, 1px accent 1 out).
- **OptionRow:** `.kol-option-row-type` (and `--14`), the row's type from `--kol-option-row-*`; kolbox sets the 24 xs height, 8 in, the UI text, the inks and the field, accent-tint fills.
- **TabsRow vertical:** `.kol-tabs-vertical-tab`, `-bar`, `-label`, `-note`.

- **ButtonGrip:** `--kol-button-grip-ink` (unset oq-48); kolbox oq-64.
- **MediaTile pick:** `.kol-media-tile-pick` and `-name` (hover `--kol-ui-field` or oq-08, picked the accent tint, the caption the UI text).
- **SliderStops:** `.kol-slider-stops-thumb` ring (white then `--kol-slider-stops-line`, the accent when selected or focused).
- **Breadcrumb (kol-shell):** `.kol-breadcrumb` carries its own type, gap and inks from `--kol-breadcrumb-*`, unset the float hint as before; kolbox the UI text, 4 apart, oq-64 crumbs, the page and hover the ink.
- **Tag dismiss:** button chrome reset and a focus line from `--kol-tag-dismiss-focus` (unset the focus ring; kolbox the accent).

## 0.240.0: 2026-11-29

The theme words leave the names (plan-2026-11-29-one-set-fold W6). Names only: nothing renders differently, in any theme. Pairs with kol-component 0.394.0 and kol-shell 0.137.0. Every old name below keeps working until 2026-12-29 (the retirement ledger, Theme names): the properties in a block marked `retirement aliases` in each file, the old classes as second selectors marked `alias`.

- **Properties, kolbox → plain:** `--kol-kolbox-ctl` → `--kol-ctl`; `--kol-kolbox-text`, `-text-lh`, `-text-ls` → `--kol-ui-text`, `--kol-ui-text-lh`, `--kol-ui-text-ls`; `--kol-kolbox-label-weight`, `-row-weight`, `-title-weight` → `--kol-ui-label-weight`, `--kol-ui-row-weight`, `--kol-ui-title-weight`; `--kol-kolbox-field`, `-field-strong`, `-line`, `-canvas`, `-track`, `-track-active`, `-ruler-ink`, `-tooltip` → `--kol-ui-field`, `--kol-ui-field-strong`, `--kol-ui-line`, `--kol-ui-canvas`, `--kol-ui-track`, `--kol-ui-track-active`, `--kol-ui-ruler-ink`, `--kol-ui-tooltip`; `--kol-kolbox-popover-w`, `-modal-w` → `--kol-popover-w`, `--kol-modal-w` (already the panel shell's); `--kol-kolbox-rail-w`, `-rail-w-collapsed` → `--kol-rail-docked-w`, `--kol-rail-docked-w-collapsed`; `--kol-kolbox-timeline-h`, `-timeline-h-expanded` → `--kol-timeline-h`, `--kol-timeline-h-expanded`; `--kol-kolbox-search-w` → `--kol-command-w` (now set on `:root`, 576).
- **Properties, folio → reader:** `--kol-folio-*` → `--kol-reader-*`, the same suffixes (paper, ink, muted, rule, surface, mint, green, accent, accent-soft, page, page-ink, kol-light, kol-dark, kol-surface, prose-size). **Attributes:** `data-folio-theme`, `data-folio-palette`, `data-folio-accent` → `data-reader-theme`, `data-reader-palette`, `data-reader-accent`.
- **Classes:** `.kol-kolbox-{title,rail-title,body,document,brand,section,label,row,help,value,meta}` → `.kol-ui-*`; `.kol-folio-{wordmark,title,figure,chapter,section,book,shelf,row,glyph,nav,body,control,meta,meta-sm,label,prose}` → `.kol-reader-*`; `.kol-kolbox-surface` → `.kol-overlay-surface`; `.kol-kolbox-icon` → `.kol-icon-hairline`; `.kol-kolbox-chevron` → `.kol-chevron`. `.kol-section--kolbox` and `.kol-section-title--kolbox` stay read beside `--rail` as kol-fxr's hooks, marked `alias`.
- **Files:** `kol-type-kolbox-classes.css` → `kol-type-ui-classes.css`, `kol-type-folio-classes.css` → `kol-type-reader-classes.css`; the old files import the new.
- **The `folio` theme variant** (`data-theme-variant="folio"`, P3: folio wears the kolbox theme) is kept unchanged in kol-color.css's alias block; nothing in this repo or kol-fxr stamps it.
- **For the window, two overrides keep landing where they did:** an override of `--kol-kolbox-ctl` below the root (kol-fxr's touch size on body) reaches every part that reads the height at its own element, as before (`--kol-ctl` is read from the old name at every element until the drop); a host that sets `--kol-folio-*` on its own element (kol-fxr's `.write-type`) still reaches CodeBlock `header`, Figure's image and ColorPickerPopover `swatches`, which read the old name first.

## 0.239.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W5: tables, lists and content). Pairs with kol-component 0.393.0.

- **New neutral properties**, unset or at their default, set by `[data-theme-variant="kolbox"]` on the part itself: `--kol-tree-row-text` / `-lh` / `-ls` (11 / 16 / 0.005em), `--kol-tree-row-weight` (400), `--kol-tree-row-title-weight` (500), `--kol-tree-row-label-weight` (500), `--kol-tree-row-field` (the list row's fill); `--kol-card-line` and `--kol-card-cover` (the record card); `--kol-section-text-title-weight` (500); `--kol-color-popover-line`. Seams defaulting to Folio's colors, which every theme carries: `--kol-codeblock-rule`, `-bg`, `-muted`, `-hover`, `-ink`; `--kol-figure-rule`, `-muted`; `--kol-color-picker-rule`, `-bg`.
- **Renamed rules**: `.kol-tree-row--list` (and `-{size}`, `.kol-tree-row-count--list`), `.kol-table--list`, `.kol-content-card--record`, `.kol-section-text--page-header`, `.kol-codeblock--header`, `.kol-figure--image`, `.kol-color-popover-rule`, `.kol-color-picker--swatches`. Every value the same as before in both themes.
- **BREAKING (selectors removed):** `.kol-tree-row--kolbox*`, `.kol-tree-row-count--kolbox`, `.kol-table--kolbox`, `.kol-content-card--kolbox`, `.kol-section-text--kolbox`, `.kol-codeblock--folio`, `.kol-figure--folio`, `.kol-color-popover-rule--kolbox`, `.kol-color-picker--folio`; and Folio's own `.kol-tree-row--folio`, `.kol-table--folio`, `.kol-content-card--folio`, `.kol-section-text--folio`, which apps/folio now carries itself. A kol-component older than 0.393.0 loses those looks on this theme. Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w5.css`.

## 0.238.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W4 run 2, the last of W4: the editor's shell, transport, phone nav, document title, file browser and layer timeline). Pairs with kol-component 0.392.0 and kol-shell 0.136.0.

- **New tokens** `--kol-timeline-h` (200) and `--kol-timeline-h-expanded` (480), every theme.
- **New neutral properties**, unset or at their default, set by `[data-theme-variant="kolbox"]` on the part itself: `--kol-rail-field-strong` (a lit fill), `--kol-rail-label-weight` (500), `--kol-editor-canvas-bg` (the docked shell's canvas); `--kol-rail-line`, `--kol-rail-field`, `--kol-rail-title-weight` and the rail text now also reach the layer timeline, the phone nav and the document title.
- **Renamed rules**: `.kol-editor-shell--docked` and `.kol-editor-canvas--docked`, `.kol-timeline--layers`, `.kol-transport--toolbar`, `.kol-phone-nav`, `.kol-document-title--breadcrumb`, `.kol-catalog-page--browser`. Every value the same as before in both themes.
- **BREAKING (selectors removed):** `.kol-editor-shell--kolbox`, `.kol-editor-canvas--kolbox`, `.kol-timeline--kolbox`, `.kol-timeline--folio`, `.kol-transport--kolbox`, `.kol-transport--folio`, `.kol-phone-nav--kolbox`, `.kol-document-title--kolbox`, `.kol-catalog-page--kolbox`. A kol-component older than 0.392.0 or a kol-shell older than 0.136.0 loses those looks on this theme. Copies in `_tmp/2026-11-29-one-set-fold/*.pre-w4b.css`.

## 0.237.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W4 run 1: the rails). Pairs with kol-component 0.391.0 and kol-shell 0.135.0.

- **New tokens** `--kol-rail-docked-w` (240) and `--kol-rail-docked-w-collapsed` (49), every theme.
- **New neutral properties**, unset or at their default, set by `[data-theme-variant="kolbox"]`: `--kol-rail-line` (the rail family's edge), `--kol-rail-field` (a dock slot's hover and lit fill), `--kol-rail-text`, `--kol-rail-text-lh`, `--kol-rail-text-ls`, `--kol-rail-title-weight`, `--kol-rail-label-weight`, `--kol-rail-ctl`.
- **Renamed rules**: `.kol-rail--docked`, `.kol-rail-header--docked`, `.kol-section--rail` and `.kol-section-title--rail`, `.kol-status-bar`, `.kol-tool-rail--dock`, `.kol-tool-slot`; new `.kol-rail-switcher`. `.kol-section--kolbox` and `.kol-section-title--kolbox` are still read, as kol-fxr's hooks (retirement ledger).
- **BREAKING (selectors removed):** `.kol-rail--kolbox`, `.kol-rail-header--kolbox`, `.kol-status-bar--kolbox`, `.kol-status-bar--folio`, `.kol-section--folio`, `.kol-tool-rail--kolbox`, `.kol-tool-slot--kolbox`, `.kol-tool-rail--folio`. A kol-component older than 0.391.0 or a kol-shell older than 0.135.0 loses those looks on this theme. Copies in `_tmp/2026-11-29-one-set-fold/kol-components-*.pre-w4a.css`.

## 0.236.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 3: the search modal, the shortcuts list, the reader's contents). Pairs with kol-component 0.390.0.

- **New rule `.kol-command-panel`** (was `.kol-command--kolbox`), its width the new `--kol-command-w`, read with `--kol-kolbox-search-w` (576) as the fallback; its group title, rule, foot, hint and body rules hang off it. One look in every theme, as before.
- **BREAKING (selectors removed):** `.kol-command--kolbox` and its descendants, `.kol-command--folio-search`, `.kol-command--folio-commands`, `.kol-command-head--folio`, `.kol-command-result--folio`, `.kol-command-search--folio`, `.kol-command-hint--folio`, `.kol-command-empty--folio`, `.kol-command-row--folio`, `.kol-command-field--folio`, `.kol-shortcuts--folio`, `.kol-shortcuts-title--folio`, `.kol-shortcuts-row--folio`, `.kol-shortcuts-combo--folio`, every `.kol-reading-contents--folio` rule, and `.kol-modal-dim--folio` (the last folio dim). Copies in `_tmp/2026-11-29-one-set-fold/kol-components-w3c-removed-selectors.css`.

## 0.235.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 2: ButtonGroup, ButtonSplit, AccountMenu, TabsRow, TabsDocument, FindBar, MenuBar). Pairs with kol-component 0.389.0 and kol-shell 0.134.0.

- **New properties, read with the default theme's own draw as the fallback** (the default theme leaves them unset and measures as before), set for kolbox under `[data-theme-variant="kolbox"]` on the part itself, so a host that re-points `--kol-kolbox-ctl` under it still moves it: `--kol-btn-group-h`, `-fill`, `-line`; `--kol-btn-split-fill`; `--kol-account-chip-fill`; `--kol-tabs-track-*` (`-h`, `-bg`, `-active`, `-md-bg`, `-md-active`, `-size`, `-lh`, `-ls`, `-weight`); `--kol-doctabs-*` (`-bg`, `-line`, `-active`, `-size`, `-lh`, `-ls`, `-weight`, `-ctl`); `--kol-find-bar-line`; `--kol-menubar-*` (`-line`, `-fill`, `-trigger-h`, `-size`, `-lh`, `-ls`, `-weight`).
- **New rules (were the `--kolbox` ones):** `.kol-btn-group--icons` and `-sunken`, `.kol-btn-split--narrow`, `.kol-btn-split--icon`, `.kol-account-chip`, `.kol-tabs-track` with `--sm` and `--md`, `.kol-tabs-document` and its `-slot`, `.kol-find-bar`, `.kol-menubar--rail`, `.kol-menubar-trigger`.
- **BREAKING (selectors removed):** `.kol-btn-group--kolbox`, `.kol-btn-group--kolbox-sunken`, `.kol-btn-group--folio`, `.kol-btn-split--kolbox`, `.kol-btn-split--kolbox-icon`, `.kol-btn-split--folio`, `.kol-btn-split--folio-primary`, `.kol-account-chip--kolbox`, `.kol-tabs--kolbox`, `.kol-tabs--kolbox-sm`, `.kol-tabs--kolbox-md`, `.kol-tabs-document--kolbox`, `.kol-tabs-document--folio`, `.kol-find-bar--kolbox`, `.kol-find-bar--folio`, `.kol-menubar--kolbox`, `.kol-menubar--folio`, `.kol-menubar-trigger--kolbox`, `.kol-menubar-trigger--folio`. kol-component 0.389.0 still writes `kol-tabs--kolbox-sm` on the sm track as a bare hook for kol-fxr. Copies in `_tmp/2026-11-29-one-set-fold/*.w3b-removed-selectors.css`.

## 0.234.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W3 run 1: the Menu fold). Pairs with kol-component 0.388.0.

- **New properties, read with the default's own values as fallbacks** (the default theme leaves them unset and measures as before), set for kolbox under `[data-theme-variant="kolbox"]`: the panel `--kol-menu-bg`, `-r`, `-pad`, `-shadow`, `-min-w`, `-max-h`, `-overflow`, `-gap`, `-line`; the row `--kol-menu-row-h`, `-px`, `-r`, `-ink`, `-current-ink`, `-font`, `-size`, `-lh`, `-ls`, `-weight`, `-hover-bg`, `-hover-ink`, `-disabled-opacity`; `--kol-menu-label-*` (`-pad`, `-case`, `-ls`, `-ink`, `-font`, `-size`, `-lh`, `-weight`); `--kol-menu-rule-my`, `-rule-ink`, `--kol-menu-icon-ink`, `--kol-menu-check-ink`, `--kol-menu-kbd-*` (`-h`, `-min-w`, `-px`, `-bg`, `-border-w`, `-ink`), `--kol-menu-tag-bg`, `--kol-menu-flyout-*` (`-gap`, `-on-row`, `-dy`, `-min-w`, `-max-w`); Dropdown's field `--kol-dd-field-*` (`-font`, `-size`, `-lh`, `-ls`, `-weight`, `-ink`, `-line`, `-fill`, `-h`, `-xs-h`).
- **New rules:** `.kol-menu-check`, `.kol-menu-icon`, `.kol-menu-tag`, `.kol-menu-kbd` (the cap's box), `.kol-menu-kbd-char`, `.kol-menu-panel.kol-menu-flyout`, `.kol-menu-scroll`, the lit row `[data-active]`, and the field `.kol-dd-field` (`--outlined`, `--filled`, `-caret`).
- **BREAKING (selectors removed):** `.kol-menu--kolbox`, `.kol-menu-row--kolbox`, `.kol-menu-heading--kolbox`, `.kol-menu-rule--kolbox`, `.kol-menu-tag--kolbox`, `.kol-menu-sub--kolbox`, `.kol-menu-scroll--kolbox`, `.kol-menu--folio`, `.kol-menu-rule--folio`, `.kol-menu-row--folio`, `.kol-menu-check--folio`, `.kol-menu-kbd--folio`, `.kol-dd--folio`, `.kol-dd-caret--folio`, `.kol-dd-list--folio`, `.kol-dd-option--folio`, `.kol-dd-check--folio`, `.kol-dd--kolbox`, `.kol-dd--kolbox-outlined`, `.kol-dd--kolbox-filled`, `.kol-dd-caret--kolbox`. Copies in `_tmp/2026-11-29-one-set-fold/kol-components-molecules.menu-removed-selectors.css`.

## 0.233.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 runs 3 and 4: ColorInputRow, ColorSwatch, SwatchGrid, SwatchControls, AlignmentGrid, ParamBindDot, the spectrum controls). Pairs with kol-component 0.387.0.

- **New properties, read with the default path's own values as fallbacks** (the default theme leaves them unset and measures as before), set for kolbox under `[data-theme-variant="kolbox"]`: `--kol-color-row-bg`, `--kol-swatch-r`, `--kol-swatch-frame`, `--kol-swatch-sel-border`, `--kol-swatch-sel-ring`, `--kol-swatch-stack-line`, `--kol-bind-*` (`-w`, `-h`, `-r`, `-dot`, `-dot-bound`, `-ring-w`, `-ring`, `-ring-hover`, `-focus`), `--kol-spectrum-*` (`-handle`, `-handle-fill`, `-handle-ring`, `-hue-fill`, `-strip-h`, `-strip-r`, `-checker`, `-inset`, `-sb-aspect`), `--kol-wheel-*` (`-halo`, `-ring`, `-r`, `-focus-style`, `-focus-w`, `-focus-color`, `-focus-offset`).
- **New rules:** `.kol-color-swatch` (`.is-framed`, `.is-selected`), `.kol-color-row--joined` and `.kol-color-row--readonly` (were `--kolbox` and `--folio`), `.kol-swatch-stack--compact` (was `--kolbox`), `.kol-param-bind-dot` with its rungs and `.kol-bind-dot-mark`, `.kol-spectrum-handle`, `.kol-spectrum-strip`, `.kol-spectrum-sb`, `.kol-spectrum-inset`, `.kol-hue-strip`, `.kol-wheel-triangle` and its `-halo` and `-ring`.
- **BREAKING (selectors removed):** `.kol-color-row--kolbox`, `.kol-color-row--folio`, `.kol-color-swatch--folio`, `.kol-swatch-stack--kolbox`, `.kol-bind-dot--kolbox`, `.kol-wheel-triangle--kolbox`, `.kol-spectrum-handle--kolbox`, `.kol-alpha-strip--kolbox`. Copies in `_tmp/2026-11-29-one-set-fold/`.

## 0.232.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 run 2: Slider, QuantityInput, ToggleSwitch, ToggleCheckbox, XYPad). Pairs with kol-component 0.386.0.

- **New properties, read with the default path's own values as fallbacks** (the default theme leaves them unset and measures as before), set for kolbox under `[data-theme-variant="kolbox"]` on the part itself, so a part's `data-accent` reaches the accent: `--kol-slider-*` (`-gap`, `-hit`, `-bg`, `-run`, `-field`, `-field-r`, `-field-px`, `-value-w`, `-value-py`, `-value-bg`, `-value-font`, `-value-size`, `-value-lh`, `-value-weight`, `-value-ls`, `-number-align`, `-number-sizing`, `-number-min`), `--kol-switch-*` (`-w`, `-h`, `-track`, `-track-on`, `-knob`, `-inset`, `-travel`, `-knob-color`, `-knob-on`, `-hit`, `-px`, `-gap`, `-border-w`, `-focus-w`, `-focus-color`, `-focus-offset`, `-disabled-opacity`), `--kol-check-*` (`-size`, `-r`, `-line`, `-bg`, `-on-bg`, `-on-line`, `-mark`, `-mark-w`, `-mark-h`, `-mark-stroke`, `-bare-gap`, `-hit`), `--kol-xy-*` (`-label-font`, `-label-size`, `-label-lh`, `-label-weight`, `-label-ls`, `-label-color`, `-bg`, `-line`, `-line-w`, `-r`, `-guide`, `-puck`, `-puck-bg`, `-puck-line`, `-puck-line-w`).
- **New rules:** `.kol-slider-value`, `.kol-slider-number`, `.control-slider--input`, `.kol-xy-pad-labels`, `.kol-xy-pad`, `.kol-xy-pad-guide`, `.kol-xy-pad-puck`, and the no-label checkbox (`.toggle-checkbox` with an empty label). `.toggle-checkbox input` is visually hidden but focusable (was `display: none`), and `--kol-check-focus-w`, `-focus-color`, `-focus-offset` draw a ring on the box when it is focused (kolbox: 1px accent, 4 off; unset, none). `.control-slider` owns its gap (`--kol-slider-gap`, 12); `.slider-black` draws a run to `--p` when a theme sets `--kol-slider-run` (unset, the track is one colour as before).
- **BREAKING (selectors removed):** `.kol-slider--kolbox`, `.kol-slider--folio`, `.kol-quantity-input--folio`, `.kol-toggle-switch--kolbox`, `.kol-toggle-switch--folio`, `.kol-toggle-checkbox--kolbox`, `.kol-xy-pad--kolbox`. Copies in `_tmp/2026-11-29-one-set-fold/`.

## 0.231.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W2 run 1: Input, Textarea, FieldPair, LabeledControl, Kbd). Pairs with kol-component 0.385.0.

- **New properties, read with the default path's own values as fallbacks** (so the default theme leaves them unset and measures as before), set under `[data-theme-variant="kolbox"]` for kolbox: `--kol-input-*` (`-h`, `-py`, `-px`, `-r`, `-gap`, `-display`, `-min-w`, `-border-w`, `-bg`, `-disabled-opacity`, `-focus-w`, `-focus-color`, `-slot-scale`, `-lead-w`, `-affix-font`, `-affix-size`, `-affix-lh`, `-affix-color`, `-placeholder`, `-font`, `-size`, `-lh`, `-ls`, `-weight`, `-icon`, `-icon-color`, `-icon-opacity`, `-icon-stroke`, `-icon-vector`; kolbox sets the box per size), `--kol-textarea-*` (`-bg`, `-border`, `-py`, `-px`, `-font`, `-size`, `-lh`, `-resize`, `-grip`), `--kol-label-*` (`-font`, `-size`, `-lh`, `-weight`, `-ls`, `-color`, `-w`, `-gap`, `-row-min-h`, `-cell-display`, `-cell-gap`, `-stack-gap`, `-body-display`, `-body-gap`, `-help-size`, `-help-lh`, `-help-color`), `--kol-field-pair-cols`, and `--kol-kbd-*` (`-bg`, `-ink`, `-gap`, `-font`, `-weight`, `-sm-size`, `-sm-lh`, `-sm-ls`, `-md-size`, `-md-lh`, `-md-ls`, `-icon-stroke`, `-icon-vector`).
- **New rules:** `.kol-input` (and `.kol-input-value`, `-icon`, `-lead`, `-suffix`, `-slot`, `-trail`, `--text`), `.kol-textarea`, `.kol-labeled-control-label`, `-row`, `-cell`, `-stack`, `-body`, `-help`, `.kol-kbd`, `.kol-kbd-sm`, `.kol-kbd-md`, `.kol-kbd--on-accent`, `.kol-kbd-icon`. Kbd's and LabeledControl's label type live in these rules, no longer a `kol-helper-*` class on the element; the values are the same.
- **BREAKING (selectors removed):** `.kol-input--kolbox` (with `-sm`, `-md`, `-lg`, `-text`), `.kol-input--folio`, `.kol-textarea--kolbox`, `.kol-kbd--kolbox` (with `-sm`, `-md`, `-on-accent`), `.kol-labeled-control--kolbox`, `.kol-labeled-control--folio`, `.kol-field-pair--folio`. Copies in `_tmp/2026-11-29-one-set-fold/`.

## 0.230.0: 2026-11-29

One component set, a theme is values only (plan-2026-11-29-one-set-fold W1: Tooltip, the panel shell, Button). The kolbox look of these parts now comes from `[data-theme-variant="kolbox"]`; the default theme draws what the default parts drew.

- **New properties, set on `:root` for the default theme and under `[data-theme-variant="kolbox"]` for kolbox:** `--kol-tooltip-*` (ground, ink, radius, border, height, padding, type, shadow, the point, the open delay, the key chip, z), `--kol-modal-*` (width, radius, surface, ink, shadow, the title and body type, the dim, z) and `--kol-popover-w`.
- **`--kol-btn-*`** read by `.kol-btn` with the default path's own values as fallbacks, so the default theme leaves them unset and measures as before (22 / 26 / 32 / 39 by size, the same padding, radius and mono type). Geometry `--kol-btn-h`, `-py`, `-px`, `-r`, `-gap`, `-border-w`; type `-font`, `-size`, `-lh`, `-ls`, `-weight`, `-size-touch`, `-lh-touch`; glyph `-icon`, `-icon-stroke`, `-icon-vector`, `-chevron`, `-chevron-glyph`, `-chevron-stroke`; states `-focus-w`, `-focus-color`, `-focus-offset`, `-icon-focus-offset`, `-disabled-opacity`; fills for an unset tone (`-bg`, `-fg`, `-border`, `-hover-*`, `-active-bg`), per tone (`--kol-btn-primary-*`, `-secondary-*`, `-outline-*`, `-ghost-*`, `-inverted-*`), lit (`-pressed-*`), the icon button (`-icon-bg`, `-icon-fg`, `-icon-hover-fg`) and its hover layer (`-layer`, `-layer-hover-bg`, `-layer-pressed-bg`). The kolbox theme sets one size: 24 high, 12 in, radius 4, the UI text 11 / 16, a 16 glyph.
- **Button's type lives in its size rule** (`.kol-btn-xs` to `-lg`, under `:where()`), no longer the `kol-mono-*` class on the element; the values are the same, and a type class a caller hands the button still wins.
- **An icon-only Button carries a hover layer** (`.kol-btn-icon::before`), clear in the default theme, the 24 field in kolbox.
- **BREAKING (selectors removed):** `.kol-tooltip--kolbox`, `.kol-tooltip--folio`, `.kol-modal--kolbox`, `.kol-modal--folio`, `.kol-modal-title--kolbox`, `.kol-modal-title--folio`, `.kol-modal-body--kolbox`, `.kol-modal-head--folio`, `.kol-modal-close--folio`, `.kol-modal-dialog--folio`, `.kol-popover-layer--kolbox-dim`, and every `.kol-btn--kolbox*`, `.kol-icon-btn--kolbox`, `.kol-btn--folio*` and `.kol-icon-btn--folio` rule. kol-component 0.384.0 no longer emits them; markup that wrote them by hand draws the default. The ButtonGroup, ButtonSplit and section-header kolbox rules now target `.kol-btn` and `.kol-btn-icon`.

## 0.229.0: 2026-11-29

- **BREAKING: the logo board rules are gone** (plan-2026-11-29-editor-leaves-the-ds 5.1). `.kol-logo-board` and its `.kol-logo-form`, `-wedges`, `-lines`, `-grid`, `-trace`, `-dots`, `-comb`, `-handle`, `-label`, `-ref` and `.is-inked` rules in `kol-components-organisms.css` drew only kol-component's `LogoSystem` and `LogoTuner`, which left in kol-component 0.383.0. The block is in `_tmp/2026-11-29-editor-leaves/packages/kol-components-organisms--logo-board.css`.

## 0.228.0: 2026-11-28

kol-fxr's six kolbox tickets (plan-2026-11-28-fxr-tickets-and-doc-frame W1):

- **BREAKING (value flip, kolbox theme only): the primary accent is blue** (KolboxAccentBlueAndSecondary). `--kol-accent-primary` in the kolbox dark block (and its system-dark mirror) `#fabd2f` → `#3b82f6`, in the light block `#9c4a1e` → `#1d4ed8`; `--kol-accent-on-primary` → `#ffffff` in both. Everything that draws the accent in the kolbox theme turns blue. kolcore, minimal and folio: 0 accent values changed in dark and light.
- **A second accent.** New `--kol-accent-secondary`, `--kol-accent-on-secondary`, `--kol-accent-secondary-strong`, `--kol-accent-secondary-tint` and `--kol-accent-secondary-tint-soft` on `:root` (the secondary falls back to the primary; the three mixes are the secondary's, as the primary's are). Kolbox sets the old yellow (`#fabd2f` on `#1d2021`) in dark and the old rust (`#9c4a1e` on `#f9f5d7`) in light.
- **`[data-accent="secondary"]`**: one rule that points every primary accent token, `--kol-focus-ring` and `--kol-border-focus` at the secondary's on that element and inside it. kol-component's `accent="secondary"` stamps it.
- **Kolbox tooltip, Figma's** (KolboxTooltipDelayAndSize): `.kol-tooltip--kolbox` radius 5 on the new `--kol-kolbox-tooltip` ground (`#1e1e1e`, kolbox theme, both modes; outside it the old ground), white 11 / 16 at 450 with 0.005em, Figma's two drops in place of the kolbox surface, and a 14 by 7 point (`::before`, `data-side`, `--kol-tip-point`). New `--kol-radius-5`.
- **Kolbox carets on the 1px line** (KolboxCaretOnePxLine): `.kol-dd-caret--kolbox` and the chevrons in `.kol-btn-split--kolbox` draw the non-scaling 1px stroke; still 6 by 3.
- **`.kol-input--kolbox-text`** (KolboxInputPlainTextField): the value in the sans 11 / 16.


## 0.227.0: 2026-11-27

- **Float is out** (ARCHITECTURE §8, 2026-11-27). The float-variant rules are removed (`kol-control--float`, `kol-seg--float`, `kol-tabs-float`, `kol-tag--float`, `pill-float`, `kol-badge-float`, `toggle-switch--float`, `toggle-checkbox--float`, `kol-slider-float`, `kol-track--float`, `kol-tooltip-float`, `kol-view-toggle--float`, `kol-menu-panel--float`, `kol-menu-trigger--float`, `kol-dd-trigger--float`, `kol-float-fade`, `kol-float-rail`, `is-float`), and the tokens nothing reads any more (`--kol-float-chev-lg`, `-fold-h`, `-ic-sm`, `-ic-md`, `-ic-lg`, `-label-gap`, `-list-row`, `-module-w-wide`, `-tip-h`, `-tip-t`, `-window-w`). The `kol-float-*` type roles, surfaces and the tokens kept components still read stay.

- **Kolbox light's grounds pulled back to near neutral** (plan-2026-11-18-kolbox-system W17, decided for his review): in `kol-color.css`'s kolbox light block, surface primary `#f9f5d7` → `#f7f6f0`, secondary `#fbf1c7` → `#f6f4ea`, and the pinned oq 08 `#f2e5bc` → `#eeebe2`, 16 `#ebdbb2` → `#e8e4db`, 24 `#d5c4a1` → `#d7d3cb`, 32 `#bdae93` → `#c6c2bc` (24% toward white, then 30% of the chroma kept in Oklab). Inks, accent, status and palette unchanged; derived steps (accent-strong, the other oq steps, secondary hover and press) follow. Kolbox dark, kolcore, minimal and folio: 0 variables changed in light, dark, os-dark and os-light.

- **The mono, helper and table cell classes read the type ramp** (plan-2026-11-15-typography-page 6.2): every `font-size` and `line-height` in `.kol-mono-{8,10,12,14,16,20}` (T10, L8, L6, L5, L4, L2), `.kol-helper-{8,10,12,14,16,20}` (U10, U8, U6, U5, U4, U2), `.kol-table-cell-title` and `.kol-table-cell-text` (L6) is a `--kol-ramp-*` token. Changed line heights: `.kol-mono-10` 14 → 13, `.kol-mono-16` 22 → 21, the table cells 16 (title was 15.6, text 16.8). Everything else computes as before. `kol-type-mono-classes.css` now needs `kol-typography.css` loaded for the tokens.

## 0.225.0: 2026-11-12

- **`--kol-float-window-w`**: the float window's width, 562 (plan-2026-11-12-one-header W6.1): ModalDialog float and the useModal float prompts read it (they set 562 / 418 by hand).

## 0.224.0: 2026-11-12

- **`--kol-float-collapsed-h`**: the collapsed-v Rail's pill, 40 (48 on touch) (plan-2026-11-12-one-header W2.1). `--kol-float-fold-h` stays as its deprecated alias (`var(--kol-float-collapsed-h)`).

## 0.223.0: 2026-11-12

plan-2026-11-12-float-rails-figma, the user's pick from the selected-row board:

- **LayerStack's selected row is `--kol-fg-12`** (white 12% in dark, ink 12% in light), fill only, no stroke; its name at
  `--kol-fg-emphasis`, its glyph on `--kol-oq-96` (icons take oq). It was an accent mix at 26%. A selected container's
  expanded children tint `--kol-fg-08` (was accent 11%). Hover stays `--kol-fg-04`.

## 0.222.0: 2026-11-12

plan-2026-11-12-float-rails-figma W11.1 (the user: *"what did I also say now 5 times about hover states and gaps?"*):
- **Added: `--kol-spacing-0-5` (0.125rem, 2px)**: the gap between list rows, so two fills never touch.
- **Changed: the menu panel's current row** (`.kol-menu-panel .kol-menu-row--current`, non-float) takes the ink and its dot, NO fill (it was oq-16, like hover). Hover, keyboard focus (`:focus-visible`, new) and an open flyout's row are the only fill.
- **Changed: RailFlyout's current row** takes no fill (it was fg-16); hover is the only fill.
- **Changed: `.kol-dd-list`'s max-height** counts the 2px gaps between its rows.


## 0.221.0: 2026-11-12

plan-2026-11-12-float-rails-figma 2.1 (his ruling, P1 LAW: *"264 AND 360"*, float Rails are 264 and 360 wide, nothing else):
- **Changed: `--kol-float-module-w` 264** (was 272) and **`--kol-float-module-w-wide` 360** (was 352).
- **Changed: `--kol-shell-float-rail-open` reads `--kol-float-module-w`** (264, was 280): the float NavRail expanded is the default Rail.

## 0.220.0: 2026-11-12

plan-2026-11-12-float-system W3.1:
- **Changed: the float list's states**: hover is the only fill: a hovered, keyboard-focused or opened row lifts on `--kol-float-row-hover` (fg-16); the current row (`.kol-menu-row--current`) takes the ink and its dot on `--kol-float-row-selected` (no fill, it was fg-16). Keyboard focus is the hover fill, not the 2px ring. The two tokens are set on `.kol-menu-panel--float`. The row reads `--kol-float-list-row` (34, unchanged).

## 0.219.0: 2026-11-12

plan-2026-11-12-float-system W2.1:
- **Changed: `.kol-slider-float` stands at `--kol-float-h-sm`** (28; touch 36), was 24, the float Slider is track and thumb only on a row of the control height (kol-component 0.363.0). The track and thumb are unchanged.

## 0.218.0: 2026-11-12

plan-2026-11-12-float-system W1.2 (the float spec, docs/documentation/04-compositions/25-float-spec.md):
- **New float spec tokens**, beside the `--kol-float-*` sizes: `--kol-float-chev-{sm,md,lg}` (12, 12, 16; touch 14, 14, 16), `--kol-float-ic-{sm,md,lg}` (the adjacent glyph, 14, 16, 18; touch 16, 18, 20), `--kol-float-module-w` (272) and `--kol-float-module-w-wide` (352), `--kol-float-label-w` (110), `--kol-float-label-gap` (8), `--kol-float-module-gap` (18), `--kol-float-fold-h` (40; touch 48), `--kol-float-list-row` (34). Additive; nothing reads them differently yet.

## 0.217.0: 2026-11-08

plan-2026-11-08-outstanding W2 (one modal panel):
- **Changed: `.kol-quicklook` and `.kol-media-picker` no longer paint a panel**: their ground, hairline, radius (and the quicklook's flex/position) come from kol-component's `ModalShell` (`.kol-overlay-panel`, `--kol-radius-sm`). The quicklook's 2px border allowance in `--kol-ql-media-h` goes with the hairline. Pair with kol-component ≥0.356.0: an older QuickLookFrame on this theme draws no surface.

## 0.216.1: 2026-11-07

plan-2026-11-07-menu-system 1.2:
- **Changed: `.kol-menu-rule` inks the Divider's line**: MenuDivider is now the Divider atom (kol-component 0.348.0), so the panel's rule colour (oq-16; float oq-08) is set on its inner line (`.kol-menu-rule > div`), not `border-color`. Margins unchanged; renders as before.

## 0.216.0: 2026-11-07

ProgressBar on the slider's track:
- **New: the shared track** (kol-components-atoms.css): `--kol-track-h`, `--kol-track-r`, `--kol-track-bg`, `--kol-track-run`, declared on `.kol-track` / `.slider-black` (2px, square, `var(--kol-slider-track, fg-64)`, run the thumb's ink) and `.kol-track--float` / `.kol-slider-float` (3px capsule, oq-16, run `var(--kol-slider-float-run, fg-64)`). `.kol-track` + `.kol-track-run` draw it on a div. The slider's track pseudo-elements now read the tokens; both sliders render as before, and `--kol-slider-track` still inherits from any ancestor.

## 0.215.0: 2026-11-06

plan-2026-11-06-buttons-page 2.2:
- **Changed: a float button's side padding is on the spacing scale**: `--kol-float-px-sm · md · lg` = 12, 16, 20 (16, 20, 24 on `pointer: coarse`), was `height × 0.42` (11.76, 15.12, 18.48).

## 0.213.0: 2026-11-05

plan-2026-11-05-float-editor W7.6:
- **New: `--kol-slider-float-run`**: the float slider's run (`.kol-slider-float`, kol-components-atoms.css) reads it, falling back to `--kol-fg-64` as before. The design editor's generator Rails set it to the KOL accent.

## 0.212.0: 2026-11-04

FloatActionStatesAndMotion (kol-website):
- **The float state and motion tokens** (kol-design-tokens.css, beside the float sizes): `--kol-float-hover-opacity` 0.88, `--kol-float-press-scale` 0.96, `--kol-float-enter-scale` 0.96, `--kol-float-enter-shift` 4px, `--kol-float-duration` 200ms, `--kol-float-duration-rail` 300ms, `--kol-float-ease` (the house curve).
- **The inverted float ladder** (kol-components-atoms.css): `Button variant="float" tone="inverted"` and `.kol-float-action` (FloatActionMenu's round +) keep their fill on hover and press (hover drops the opacity, press scales) instead of the grey `oq-inverse-40`, `-48`, which the square inverted Button keeps. `.kol-float-action.is-float` wears `--kol-shadow-float`. Every float button eases its states on the float clock.
- **The float family's motion** (kol-animation.css): `.kol-float-motion` (a card in and out, from its trigger's side via `data-side`, out under `data-exit`), `.kol-float-fade`, `.kol-float-rail` (width transition, rows fade in, `is-entering`, `is-exiting`), `.kol-float-turn` (the + turns 45°), the float rows' hover; all off under `prefers-reduced-motion`.

## 0.211.1: 2026-11-04

Float, all of it, W5 Chrome + W9 Navigation (kol-shell 0.101.0), in `kol-components-shell.css`:
- **The float rail's footprints** (W9 row 144): `--kol-shell-float-rail-open` 280, `--kol-shell-float-rail-width` 72, `--kol-shell-float-rail-hidden` 0, beside the app rail's 48 / 380.
- **The float chrome's CSS**: `.kol-float-chrome` lights a pressed or current float Button with `--kol-fg-16` (the More sheet's rule); ToolRail's slot is `--kol-float-row` (40, 48 on touch); RailFlyout's rows are 34 on `--kol-float-list-r`; the float Slider fills ProgressDock's column.

And W2 Controls, W3 Fields, W4 Menus (kol-component 0.334.0), the float rules for the controls, fields and menus; every default is untouched:
- **kol-components-atoms.css** (the FLOATING STYLE section): `.kol-btn-kbd` (the cap inside a float button takes its ink), `.toggle-switch--float` (32 × 20 track, 14 thumb, the ring on the track), `.toggle-checkbox--float` (an 18 plate, no hairline), `.kol-slider-float` (a 3px capsule track, the run fg-64 up to a 12 thumb via `--kol-slider-pct`), the float note field (`.kol-control--float.kol-control--textarea` on `--kol-float-menu-r`), `.kol-control-error`, `.kol-seg-count`, the float ViewToggle's ring.
- **kol-components-molecules.css** (a new FLOAT CHIPS AND MENUS section at the end): `.kol-tag--float` (+ `--md`, `.kol-tag-count`), `.pill-float`, `.kol-badge-float`, `.kol-menu-panel--float` (+ `--sheet`): 34 rows 12 in, Inter 12/500, lifted `--kol-fg-16`, the rule and label, the kbd cap, `.kol-menu-row--danger` (the error ink, any panel), the fused float list (no hairline, all corners), `.kol-dd-trigger--float` (the well, the float heights restated over the trigger's rung rules, round while open), `.kol-menu-trigger--float` (+ `--mono`).

## 0.211.0: 2026-11-04

Float, all of it: W0 + W1 (plan-2026-11-04-float-everything; the gap map in kol-float--style). The float style's foundations, from the exploration's own values:
- **`--kol-font-family-float`** = Inter, and **twelve `kol-float-*` type roles** in the new `kol-type-float-classes.css` (display 116, editorial 76, sheet 38, section 24, window 18, body-lg 16, body 14, panel 13, hint 12, label 11, timecode 12 mono, ruler 10 mono). Every `variant="float"` control now sets Inter at weight 500: Button, Input, Tooltip, SegmentedToggle, TabsRow. They rendered the component's mono before.
- **Float radii** (W0.1): `--kol-float-list-r` 8 (touch 10) new, `--kol-float-menu-r` 26 → **20** (30 → 24), `--kol-float-window-r` 28 (32) new. The More sheet is 20 now.
- **Float focus** (W0.2): `--kol-float-focus`, a 2px ring of the ink on `:focus-visible` of every float control; round 3 had none. Disabled float controls are 40%.
- **Float selection** (W0.3): `--kol-fg-16`, not `--kol-oq-16`, on the TabsRow float pressed chip and the More sheet's current row, translucent, so glass shows through.
- Figma (library n48kE…): `radius/float/list · sheet · window`, `type/font/float` = Inter, text styles `float/<role>` ×12.

## 0.210.4: 2026-11-04

- **Inter is loaded**: `@font-face` for Inter (variable, normal + italic, 100–900) from `/fonts/inter/`, served like Right Grotesk. `font-inter` now renders Inter, not the system font.

## 0.210.3: 2026-11-04

- **`font-inter`** (his ruling 2026-11-04): `--font-inter: 'Inter', system-ui, sans-serif` in the Tailwind contract, for the Avatar initial. Not loaded by kol-theme: the app adds the Google Fonts link, like Public Sans.

## 0.210.2: 2026-11-03

- **Prose wraps an unbroken string** (ProseWrapsLongStrings, kol-website): `.kol-prose` and every `.kol-prose-*` class take `overflow-wrap: anywhere` from one rule (`[class^="kol-prose"], [class*=" kol-prose"]`), so a path or URL in a lede breaks at the column's edge instead of scrolling a phone page sideways. Only a word that cannot fit breaks; ordinary text is unchanged. `anywhere` rather than the asked `break-word`: break-word keeps the min-content width, so a lede in a flex row (PageHero) still widened the page.

## 0.210.1: 2026-11-03

- **The touch rung skips a bare Button** (BareButtonTouchRung, kol-website metric): `:not(.kol-menu-btn--bare)` joins the rung's `:where()`, so `Button variant="bare"` keeps the type its className gives it on a coarse pointer; MenuItem's rows still type 16 / 22. Specificity unchanged.

## 0.210.0: 2026-10-31

- **`kol-tone-faint`**: the tone one step under grey: oq-06 ground, oq-12 press. Dropdown's `kol-dd-trigger--raised` / `--panel--raised` are its alias (on the retirement ledger).
- **Grey restored**: `.kol-tone-grey` had been caught on the raised block's selector list and painted the raised ground; it is grey (oq-12) again.
- **One menu panel**: `.kol-menu-panel` takes `--kol-tone-panel-bg` (oq-08 untoned); `.kol-menu-panel--fused` is the select's list (was `.kol-dd-panel`, kept as an alias on the rule).
## 0.209.0: 2026-10-31

- `.kol-dd-trigger--raised` / `.kol-dd-panel--raised`: the raised select tone bundle (oq-08 ground, emphasis ink) for Dropdown `variant="raised"`.

## 0.208.0: 2026-10-31

- **The select Dropdown is one tone, closed or open** (user: *"how are you using one tone for default, but another for list open?"*). The panel is the trigger tone's floating surface again (`--kol-tone-panel-bg`, untoned → `surface-secondary`, primary's), and the open trigger no longer switches to oq-08; the float shadow is what lifts the panel off the page. Replaces 0.206.0's oq-08 panel + open-trigger rule.

## 0.207.0: 2026-10-31

- **`--kol-shadow-rail-up`** (PhoneTwoFloatLayout, kol-fxr 2026-10-31): `0 -8px 40px rgba(0, 0, 0, 0.45)`, the upward lift of a Rail rising from the bottom edge (fxr's Labs on a phone). With it the Rail has no top rule. One value in both themes. Additive.

## 0.206.0: 2026-10-31

- `.kol-menu-trigger`: every menu trigger rests at fg-80, not the tab's fg-48.

- `.kol-menu-trigger--quiet`: the labelled menu trigger's hover wash is off.

- **The open select is one block**: `.kol-dd-trigger--open` takes the raised panel's oq-08, so the trigger and its list share one ground (user 2026-10-31: *"why are there two TONEs in one component here?"*).

- `.dash-tooltip` keeps only its placement; the box is `.kol-tooltip` (DashTooltip).

- **Select `Dropdown` panel is raised** (metric Round 3, 2026-10-31): `.kol-dd-panel` takes `.kol-menu-panel`'s `oq-08` ground and `--kol-shadow-float` on every tone (was the trigger tone's floating surface, no shadow). Visible on every select Dropdown.
- **`.kol-menu-panel`**: `Menu`'s panel (the Menu\* family, 2026-10-31): `oq-08` ground, 8px radius, 4px inset, `--kol-shadow-float`; **`.kol-menu-row`** (38 tall, 12px sides, 6px radius, fg-88 → oq-16 + fg-96 on hover, `--current` and an open flyout), **`.kol-menu-rule`** (oq-16, through the inset), **`.kol-menu-label`** (uppercase helper in fg-48), **`.kol-menu-kbd`** (outlined cap, no fill). The oq ramp makes it light and dark. **`.kol-dd-menu`** stays as a deprecated alias of the panel (30-day ledger).

## 0.205.0: 2026-10-31

- **The quiet tab gets a hover chip** (user 2026-10-31: *"the unselected doesnt have a hover state like the IconFrame"*). `.kol-btn-tab` (TabsRow `variant="chip"`) hovers to an `oq-04` chip, one step under the selected `oq-08`: the filled tab's ladder, as IconFrame's hover. Reverses 2026-10-02's ink-only hover.

## 0.204.0: 2026-10-31

- **`06`, a whole step** (MetricDashboardUpstream, user ruling: *if it is added, it is added everywhere*): a resting chip fill between `oq-04`, which vanishes on a card, and `oq-08`. Every ladder takes it: `--kol-fg-06`, `fg-inverse`, `fg-ab`, `fg-ab-inverse`, `fg-absolute`, `fg-absolute-inverse`, `--kol-oq-06`, `oq-inverse`, `oq-ab`, `oq-ab-inverse`, `oq-absolute`, `oq-absolute-inverse`, in every theme block (the `ab` flips included, and kol-color's on-inverse redeclare), with the same `bg-` / `text-` / `border-` / `hover:` / `group-hover:` utilities each family's `04` has. Additive; nothing existing moves.

## 0.203.0: 2026-10-31

- **Round 3's float, accepted** (W16, 2026-10-31: *"accept the style, both glass styles"*; https://claude.ai/artifact/VMiZCd6QZm5PRaWc4Yy4yF). The provisional values of 0.201.0 are replaced. **The glass tokens**: `--kol-glass-dark-*` (fill rgb 26 at 62%, blur 6 / 16, the rim, shadow `0 8px 15px` 4% / `0 8px 48px` 45%) and `--kol-glass-light-*` (rgb 236 236 232 at 10%, blur 6 / 6, the four-part rim, shadow `0 8px 15px` 4%). **The surfaces**: `.kol-float-solid` (surface-secondary + `--kol-shadow-float`), `.kol-float-glass-dark`, `.kol-float-glass-light`, `.kol-float-m` for a menu or a box (the medium blur and shadow); saturate 1.8; `prefers-reduced-transparency` → solid. **The float sizes**: `--kol-float-h-*` 28, 36, 44, `-t-*` 12, 13, 14, `-ic` 18, `-row` 40, `-menu-r` 26, `-inset` 6, `-tip-h` 24, `-tip-t` 11, on `pointer: coarse` 36, 44, 52, 13, 15, 16, 20, 48, 30, 28, 12; `--kol-float-well` (the field's well, light .06 / dark .35).
- **⚠ `.kol-btn-float`, `.kol-control--float` are capsules now** (999, not 18) at the float heights and type, the field on `--kol-float-well`; `.kol-more-sheet-float` is r 26 (30), 6 in, rows 40 (48) 12 in, the current row oq-16. New: `.kol-tooltip-float` (an inverted pill), `.kol-seg--float` (a 6-in capsule track, the selected pill filled with the ink), `.kol-tabs-float` (pills, the selected one oq-16).

## 0.202.0: 2026-10-31

- **The neutral ramp: every surface reads a base** (W9 of the Figma library plan). The surface tiers held their greys as raw hex in each theme block; the twelve greys are now defined once as `--kol-neutral-<HSL lightness ×10>` (`--kol-neutral-980` = `#fafafa` … `--kol-neutral-045` = `#0b0b0c`) and every `--kol-surface-*` reads either one of them or a pole (`--kol-color-ab-white`, `-ab-black`, `--kol-color-white`, `-black`). **No computed colour changes**: all 248 `--kol-*` / `--ui-*` colour properties measured identical before and after in light, dark and both system-follow modes. The Figma library mirrors the ramp as its `primitives` collection.

## 0.201.0: 2026-10-30

- **The floating style B** (FloatingStyleAndSignInDemos, kol-fxr: *"we are actually introducing a new style"*). **`--kol-shadow-float`**: the raised shadow that lifts a floating nav or menu off a clashing canvas (fxr's local value, now a token). **`.kol-btn-float`, `.kol-control--float`**, Button and Input `variant="float"` (kol-component 0.318.0): a 44 control (44×44 icon-only), an 18 radius, the field on the page's ground. **`.kol-more-sheet-float`**, the float menu: a 6 inset, rows flush, 14 in.
- **⚠ `.kol-more-sheet` is borderless by default**; `.kol-more-sheet-bordered` draws the old `1px solid var(--kol-oq-08)` (kol-shell's `menuBorder`).
- **The float values are provisional**: shadow, radius, inset and heights will change in later releases as the research lands, under the same names; consumers change nothing.

## 0.200.6: 2026-10-30

- `.kol-toc-child`: DocsToc's rail children (kol-component 0.317.7): a 3px graduation stretched across the rail as its hit area, its label overflowing the row without growing it and shown only near the lens's peak (`(--m − 0.96) × 25`), the active child's stroke at the active ink and a graduation's length; hidden at rest and under reduced motion, shown on keyboard focus.

## 0.200.5: 2026-10-30

- `.kol-column-browser-strip--dock`: ColumnBrowser's docked preview (kol-component 0.317.5): the last column's grab pill sits inside its line, so the strip scrolls no further than the last column's edge and that edge meets the pane's divider as one line.

## 0.200.4: 2026-10-30

- `.kol-tab-mono-light`: the sans tab row's face rule on the mono (`--kol-font-family-mono`), for TabsRow `type="mono-light"` (kol-component 0.317.4).

## 0.200.3: 2026-10-30

- **`group-hover:text-oq-*`** exists (kol-opaque.css): the fifteen oq text steps lit by a `.group` ancestor, beside the `hover:` set that was already there. TabsRow's underline glyph passed the class since 0.317.1 and nothing answered it, Tailwind writes no variant for a colour it does not own, so a tab's label brightened under the pointer and its icon did not (the user, 2026-10-30).
- **`--kol-font-family-sans-neutral`** is Public Sans, worn by `.kol-tab-sans` (TabsRow `type="sans"` (was `size="md"`, renamed on his word 2026-10-30)) on the user's word (*"try public sans?"*). **No files, no `@font-face`**: the face is loaded by the Google Fonts css2 link in the app that renders it, as the document body already is (PublicSansByLink, his ruling 2026-10-28). The four hosted cuts this entry first shipped with were wrong and are retired to `_tmp/`.

## 0.200.2: 2026-10-29

- `.kol-tab-sans` (was `.kol-tab-md`, renamed 2026-10-30) sets the face only; the 2-stroke glyph rule of 0.200.2 is gone: the glyph keeps the set's 1.5 stroke (his word, 2026-10-30).

## 0.200.1: 2026-10-29

- `.kol-lab-drop`: the checker on its own `::before` plane, faded in over 160ms (a gradient cannot tween).

## 0.200.0: 2026-10-29

- `.kol-lab-drop`: the Color Lab's image drop zone, a faint ground, the opaque checker under the pointer or a drag.
- `.kol-lab-window--max`: the maximized lab window, fixed 16px off every edge.
- `.kol-btn-tab-filled`: the tab bundle with its chip showing at rest (Button `tab-filled`).
- `.kol-tabs-scroll` gives the text tabs room (4px block padding, given back by margin): TabsRow's scroller was clipping ascenders.
- `.kol-lab-rail-*` drag tokens (snap, step) for the lab rail's grab.
- `.kol-lab-window`, `.kol-lab-rail`, `.kol-lab-stage`: the lab window on QuickLookFrame (fills its column, capped to the viewport, one `--kol-lab-pad`), BrandLabToolWindow.

## 0.199.0: 2026-10-29

- `.kol-scroll-fade--x` (the sideways fade, by `data-fade-left` / `data-fade-right`) and `.kol-tabs-scroll` (TabsRow's scroller): TabsRowOverflow.

## 0.198.0: 2026-10-29

- `.kol-kanban` (columns, cards, drop states) and `.kol-sortable-grid` (auto-fill tracks, `is-dragging`, `is-drop-target`) for kol-component's `Kanban` and `SortableGrid` (DocumentLibraryAndBoardParts).

## 0.197.0: 2026-10-29

- **`kol-components-time.css`**: kol-atlas's timeline CSS, verbatim, with its `--tl-*` tokens mapped to KOL's (three milestone steps: the accent, 64 % ink, 14 % ink; Today on `--kol-status-danger`), and the Day view's rules.
- **`.kol-scroll-fade`**: one rule for every box that scrolls vertically and clips. The head fades once scrolled and the foot while more lies below (`useScrollFade` sets them). The app rail's and the workshop rail's foot-only masks are this rule now.

## 0.196.0: 2026-10-28

- **`.kol-a4-sheet`, `.kol-a4-clip`, `.kol-a4-measure`** and their print rules (kol-styleguide's `A4Pages`; kol-website apps/record's kit CSS, the generic half carried: the kit's own rules stay in record).

## 0.195.0: 2026-10-28

- **Public Sans is loaded by link, not declared** (PublicSansByLink, kol-fxr, user: *"its only used in apps/document … we should just import it via link, not via. actual fonts"*). The four `@font-face` rules at `/fonts/public-sans/` (0.194.0) are gone from `kol-typography.css`, so `core` no longer declares a face most apps never serve. The document sheet's `--body` still names `'Public Sans'`; an app that renders one (`MarkdownPage`) adds the Google Fonts css2 link (variable weight, italic) and without it the body falls back to the sans. README says so. kol-ds-ui's `public/fonts/public-sans/` retired to `_tmp/`; apps/document and the showcase load the link.

## 0.194.0: 2026-10-28

- **The document body is Public Sans**: his ruling on Round 23 (*"I already said Public Sans!!! like the fucking reference"*): `.kol-sheet`'s `--body` is `'Public Sans'` with the DS sans behind it, the headings stay on the display face. The face is declared here, the variable cut in four `@font-face`s (latin, latin-ext, upright, italic; fontsource's unicode ranges) from `/fonts/public-sans/`, hosted by the consumer as the other faces are: kol-ds-ui's `public/fonts/public-sans/` holds the four woff2 and the OFL licence; a consumer copies that folder. No other rule changed.

## 0.193.0: 2026-10-28

- **`.kol-sheet` for the document page** (plan-2026-10-28-document W5.1, kol-website's MarkdownPage ticket). The sheet's accent is kol-atlas's own: `--kol-color-orange-300`, `--kol-color-yellow-300` in the dark (its `index.css`), not the DS ink, which left every number and quote mark unmarked; the ramps come from kol-framework's `kol-brand-color.css`, which a sheet consumer loads. A figure in `.media` fills its frame (`object-fit: cover`; user 2026-10-28: *"should SHIP scale to fill, no margins, empty space"*), `.media[data-fit="contain"]` shows the whole image and `--media-ratio` sets the frame, the page's `fit` and `ratio` props. The two rules the port missed: `ol.fns a` plain (the note's text is the link, the address a span), `ol.fns.src` a step larger.

## 0.192.0: 2026-10-28

- **`kol-sources.css` is standalone-repo only** (KolSourcesManifestDeadInWorkspace, kol-website 2026-10-28). Its paths resolve from the theme's own folder; in a pnpm workspace that folder is alone in the store and the workspace root has no `node_modules/@kolkrabbi`, so every line misses and Tailwind scans no package, with no warning (record.kolkrabbi.io: 56 of kol-framework's 90 rail utilities). The file and the README now say so; the way to wire an app is explicit `@source "../node_modules/@kolkrabbi/<pkg>/src"` lines in the app's own CSS. No rule changed.

## 0.191.0: 2026-10-26

- **Every app has a ground and clears the status bar on the home screen** (StandaloneSafeAreaAndPageGround, kol-mirror 2026-10-26: Mirror's title sat under the iOS status bar and a white strip showed below the shell, standalone). `kol-base-tokens.css`, so `core` and the umbrella both carry it: `html` paints `--kol-surface-primary` (kol-framework did, so apps without it showed the bare canvas), and `@media (display-mode: standalone)` pads `body` by `env(safe-area-inset-top)`, the overflow that padding makes covers the bottom, on purpose. A browser tab is unchanged.

## 0.190.0: 2026-10-25

- **The rail's inset is 16 on every rail; the nav rail opens to 380** (his second review, 2026-10-25: *"the entire padding on the bottom rail and side rail is completely different then the navrail? why dont we unify?"*, *"MAKE 16!!!"*, *"navrail expanded also gets the same width as we just set"*): `--kol-pad-rail-app` is `--kol-spacing-4` (16) on every width; it was the overlay inset (20, 24 from 768). `--kol-shell-rail-open` is 380 flat (was 264, 320 from 1536). **`.kol-control--rail`**: the Input's rail preset, `padding-inline: 8px`. **`.kol-rail-grab--top`, `--bottom`** (kol-animation.css): the grab pill on a horizontal edge, travelling on x, for `Rail resizable` on a bottom or top rail.
- **The app rail tier is 380** (round 18 answered, user 2026-10-25: *"why is settings now less wide? it was fine before?"*): `--kol-rail-w-app` 320 → 380, the settings rail as locked 2026-08-27; the site tier was 380 already. One width, two padding tokens.

## 0.189.0: 2026-10-24

- **The rail tiers' tokens** (RailKit, kol-monitor 2026-10-24, *"currently settings is showing 380 wide and padding is totally different in the rail and the settings"*): `--kol-rail-w-app` 320, `--kol-rail-w-site` 380, `--kol-pad-rail-app`, `--kol-pad-rail-site` (both the overlay inset). `Rail variant` and `SettingsPanel tier` (kol-component 0.301.0) read them, so the settings rail and a page rail of one app are one size.
- **The card's back: the whole card turns, hover opt-in** (AppCardWholeFlip, kol-monitor 2026-10-24; kol-animation.css). The `[data-back]` rules moved off `.kol-card` so `flip-card`'s turner around the root carries them; the hover (and focus) reveal needs `data-back-hover`, `data-flipped` turns the card on the consumer's word; 450ms ease. Pairs with kol-component 0.301.0.

## 0.188.0: 2026-10-24

- **The site rail's active dot is the row's ink, not the accent** (SiteRailDotNoAccent, kol-studio 2026-10-24, user: *"the dot is not supposed to be accented. remove the accent!"*). `.kol-sidenav-link.is-active::before` paints `currentColor`, on-primary with the active row, in both themes. Its position is 0.298.0's ruling (the chrome inset plus the depth indent, site-hub's) and does not move.
- **`.kol-table-cell-text--wrap`** (TableWrapTextCell, kol-studio 2026-10-24): the body cell that wraps: the `cell-text` face and size with `white-space: normal` inside a 12–32rem measure, for a long free-text column that must not push the table sideways. `Table` puts it on a column's `wrap: true` (kol-component).
- **The TOC rail's long labels stay in the column** (TocRailLongLabels, kol-studio 2026-10-24: a doc's own title ran left out of the aside and over the page's table at 1440). `.kol-toc` is capped at the frame's TOC column (kol-framework's `--kol-shell-toc-w`, 256, padding included: it was fixed and content-sized, so a long label grew the whole rail leftwards), its rows are bounded by it, and `.kol-toc-label` is capped at the row's width over the lens's largest scale (1.2) and ellipsizes past it, so even the lit row ends inside the column.

## 0.187.0: 2026-10-24

- **`.kol-card[data-back]`: the card's second cover** (AppCardBackCover, kol-monitor 2026-10-24; kol-animation.css). The three reveal treatments of `ContentCard back` keyed off the root's `data-back`: `flip-image` and `flip-card` on the print flip's turn (0.4s ease-out, preserve-3d, perspective 1000, `backface-visibility: hidden` faces), `hover` an opacity cut with no transition. Hover under `(hover: hover)` and `:focus-visible`; reduced motion drops the turn's transition so both flips become the cut.

## 0.186.0: 2026-10-24

- **`.kol-sheet`: the document voice** (site-hub W4, user 2026-10-24: *"I would like to use kol-atlas styles at least in part"*). kol-atlas's Research-Spec carried class for class into `kol-typography.css` beside `.kol-prose`: 15/1.6 on a 724 edge, h1 36, h2 24, h3 18 with hairlines and the `why` aside, `when` / `dw` meta lines, `note`, `tb`, footnotes, `term`s, the `media` figure grid, `tablewrap` plain and `kv`, `totalbar`, the `ol` outline, `proj`, the numbered margin. Its four tokens map onto KOL's (ink, fg-64, fg-12, fg-04, accent-primary, ui-error); the sub-class names stay the spec's so an atlas document renders unchanged.
- **The site rail's row eases its box**: `.kol-sidenav-hop`'s transition list carries `padding` and `gap` beside colour, so the rail's collapse is one motion (kol-framework 0.54.0's clip model); this rule outranks the framework's and a shorthand here would have dropped the easing.

## 0.185.0: 2026-10-24

- **`.kol-detail-preview`**: StudioDetail's preview veil (kol-shell 0.78.0): "Click to expand" over the image on hover only.

## 0.184.0: 2026-10-23

- `.kol-media-picker` on a phone has no bottom pad (user 2026-10-23): the card's body scrolls to the edge now, and the pad read as a clipped last row.

- **`.kol-ink-step`**: a bare control with no wash steps its ink: oq-80 at rest, oq-96 on hover, on the control or on a row of them (user 2026-10-23).

- **An inline control takes a 32px tap target on touch** (HubHomeContract's mobile pass, kol-fxr: the `app` card's cog and trash measured 16 × 16 on a phone, under the ladder's touch rung). `.kol-inline-control` under `pointer: coarse` carries an invisible 8px reach past each edge; the glyph and the box it reserves on the card's plate are unchanged, at every width.
- **`PageShell` holds the visible viewport** (studio-hub review 2, § 7.4: *"home b on mobile does not do what it describes, only on desktop"*). `.kol-shell-page` and `.kol-shell-page--fixed` size by `100dvh`, with the `100vh` line kept above as the fallback: on iOS Safari `100vh` is taller than what shows under the browser chrome, so a fixed page's foot sat under it and the page scrolled.

## 0.183.0: 2026-10-22

- **A selected card has no ring.** The 2px inset ring on `.kol-card[data-selected]` is gone; the card's select checkbox is the mark. `data-selected` stays as the hook. Keyboard focus keeps its ring.

## 0.182.0: 2026-10-22

- **`.kol-media-control` hover has no accent**: the glyph keeps its ink (was the brand yellow); the plate stepping up and the glyph growing are the hover.

## 0.181.0: 2026-10-22

- **Fix: a dropdown inside a popover panel opened under it.** 0.180.0 stepped a nested float by 1 (211), but a chromed panel (`.kol-popover`) sits on the 300 tier, so the list still went under the panel. Every float tier now adds `--kol-float-depth × 100` (`.kol-popover-float`, `.kol-popover`, the tooltip): one level in clears every tier.

## 0.180.0: 2026-10-22

- **`html { overscroll-behavior: none }`** (OverscrollNone, kol-monitor) in `kol-base-tokens.css`, which `core` and the umbrella both load, the page no longer rubber-bands on Safari / iPhone. Apps can drop their local copy.
- **`.kol-popover-float` reads `--kol-float-depth`**: `z-index: calc(210 + depth)`, so a float opened inside a float stacks above it (kol-component ≥0.285.0 sets it).

## 0.179.0: 2026-10-22

- **`--kol-shell-rail-open`**: the nav rail's own open width, 264, 320 from 1536. Every app rail opens to the same width whether or not it loads kol-framework.css.
- **The active sidebar icon is ink**, not accent: `var(--kol-sidenav-active-icon, var(--kol-surface-on-primary))`, set `--kol-sidenav-active-icon` on `:root` to change it per repo.
- **`.kol-media-picker` has no border** (2026-10-21).

## 0.178.0: 2026-10-19

- **Quick Look fill width** (QuickLookFit, kol-atlas): `img.kol-quicklook-media` takes a `zoom-in` cursor; `.kol-quicklook-media--fill` sets the window's width and scrolls the body from the top, `zoom-out` cursor.

## 0.177.0: 2026-10-18

- **New: `.kol-header-lede-app`**: PageHeader's `app` level lede, between page and section: Right Grotesk Light 19/26 +0.3px, 72% ink (PageHeaderAppLevelDisplay, kol-monitor).

## 0.175.0: 2026-10-18

- **New: `.kol-header-lede`, `.kol-header-lede-section`**: the header's description (Round 11, approved): Right Grotesk Light, 22/28 +0.01em on a page, 16/24 +0.5px on a section, the mono body's 72% ink. Sizes after Material 3's title large and body large.

## 0.174.0: 2026-10-15

- **New: `.kol-icon-toggle`**: kol-component's `IconToggle` (kol-mirror). No ground, no border; ink on the oq ladder by `aria-pressed`, `-danger` on `--ui-error`, the KOL focus ring, squares on `--kol-ctl-{xs,sm,md}`.

## 0.173.0: 2026-10-10

- **Fixed: primary hover vanished in dark** (kol-fxr, PrimaryHoverIsTheWell). Rest 25 minus 8 was 17 on an 18 rail. New per-theme surface tokens `--kol-surface-secondary-hover` / `-press`: dark goes to the well (10) and one past it (2); light keeps 242 → 234 → 226 (the well is the white pole there, lighter than rest). The primary tone reads them.

## 0.172.0: 2026-10-09

- **`.dash-grid` rows size to content below md** (`@container (max-width: 767px)`): the 240px floor stays at desk, where it is the viewport-fit grid; on a phone it left stat cards two-thirds empty.

## 0.167.0: 2026-10-08

- **New: `.kol-media-tiles`**: MediaTileGallery's grid: `--kol-media-tiles-cols` from `sm` up, two across below 640 (rule 6). Found on `apps/media/viewer` at 390: four 75px tiles.
- **New: the modal library's phone cut** (`kol-components-organisms.css`, with kol-component's modal work of 2026-10-07). Under 768 `.kol-media-picker` is a full-height sheet: the overlay's 24px lane goes (`.kol-overlay:has(> .kol-overlay-sheet > .kol-media-picker)`), the border and radius go, `--kol-media-tile-min` drops to 8rem so tiles pack two across at 390. It had no phone layout at all.

## 0.166.0: 2026-10-05

- **New: `hover:text-oq-*`** (+ `-inverse`) in `kol-opaque.css`, the opaque ladder's text hover, all fifteen stops. The file's header promised "+ hover" and only `bg-oq-*` had it, so every icon wrapper moved off `fg` by the icon-ink law (`text-fg-32 hover:text-fg-96` → `text-oq-32 hover:text-oq-96`) lost its hover colour: nine files already used the class and it matched nothing.

## 0.165.0: 2026-10-02

**The phone pass** (2026-10-02: the user's review of the showcase at 390px, ruled and built).

- **A floating panel is never wider than the window.** `.kol-popover-float` caps at `100vw − 16px`. A panel sizes to its content and `shift` can only slide it, so one wider than a phone hung off the edge and, parked off-screen with its reference, stretched the page sideways.
- **An unbroken run wraps in doc body text.** `.kol-doc-body` takes `overflow-wrap: anywhere`: a row of code chips or a long path breaks instead of pushing the page past the screen. A line that fits is unchanged.
- **New: the `tab` bundle** (`.kol-btn-tab`): quiet text at rest, ink on hover with no wash, a soft `08` chip in full ink while pressed. A variant like `nav`, not an eighth tone. Read by kol-component 0.239.0's `Button variant="tab"` and `TabChips`.
- **New: `.shell-tree`, `.shell-tree-space`**: the workshop shell's whole-tree sheet (`T`, kol-workshop 0.38.0).
- **New: `.kol-shell-rail-list` (+ `--fade`)**: the app rail's list region and its foot fade, the mask `.shell-rail` wears (kol-shell 0.61.0).

## 0.164.1: 2026-10-02

- **Fixed: a `PageSection` inside the workshop shell was inset twice on x.** `ShellLayout`'s main pads `--kol-pad-section-x` from the rail (0.155.0) and `.kol-page` padded it again: 96px off the rail at 1440, 44px in at 390; kol-workshop's `ExhibitPage` and `ExhibitOverview` are built from it. `.shell-main .kol-page` now drops its x padding, and its `--kol-container-max` cap and auto margin with it: inside the shell the width is the page's call, made once in `MainColumn`. A `.kol-page` outside the shell is unchanged. A consumer carrying a wrapper for this (kol-website's `[&_.kol-page]:px-0`) can delete it.

## 0.164.0: 2026-10-02

- **A hardware panel keeps its desk sizes on touch.** The touch rung (2026-09-29) grows every control on a coarse pointer (`xs` 22 → 32, type to 16 / 22) and it reached into module plates, where `xs` is the panel rung: kol-monitor's Patch dropdown rendered 32px with 16px type on a 96px plate. `.kol-hw-panel` (kol-hardware's `ModuleFrame`, and a `Dropdown` list portalled out of one) pins `--kol-ctl-*` back to the desk values (`kol-components-controls.css`) and the rung's type rule skips it (`kol-components-atoms.css`, specificity unchanged).
- **A dropdown's rows sit on its trigger's text edge.** `.kol-dd-list` pads inline by 4px + the trigger's 1px border − the panel's own border, so a filled panel (no border) no longer stands 1px left of an outlined one. The tone bundles write `--kol-tone-panel-border-w: 0px` (was a unitless `0`).
- **A module's plate is the ground for its dropdowns.** `.kol-hw-panel.bg-surface-secondary` sets `--kol-tone-ground` to `surface-secondary`, so an outline or ghost dropdown on a module opens in the plate's colour, not the page's.

## 0.163.0: 2026-10-02

- **Changed:** `.kol-playback-scrub` takes the theme's ink at rest and reads `--kol-slider-track`; only a bar floating over media paints it white. Docked and floating bars are pixel-identical.
- **New:** the rail's icon state: `.shell-rail--icons` (+ `.is-peek`) and `.shell-rail-icons`.
- **Changed:** the font viewer's range rules are gone; its sliders are `Slider`, bound to the viewer's own `--fv-*` scheme.

**The question round** (2026-10-01: the review's open calls, ruled and built).

- **`.bg-surface-sunken`**: the sunken surface had a token and no class.

## 0.162.0: 2026-10-01

**Review round two** (plan-2026-10-01-showcase-review-round-2).

- **`.kol-badge`** gets a 6px gap: an icon and its label were flush.
- **`.kol-table--simple`** draws no rule under its last row unless `.kol-table--last-rule` (Table's `lastRule`).
- **`.kol-rail-grab--line`** (`kol-animation.css`): the line resize handle.
- **`.shell-rail`** fades out over its last 3rem (`mask-image`).

## 0.161.0: 2026-10-01

**The showcase review** (plan-2026-09-30-showcase-review).

- **`.shell-nav-nest`** (`kol-components-workshop.css`): one rail indent per nested group level; `.shell-nav-group-header` gets a gap so a long label never touches its count.
- **`.kol-tag--hue`** (`kol-components-molecules.css`): a primary Tag mixed from `--kol-tag-hue`: fill, hover and active are the primary chip's own steps, so a colored chip keeps its states.

## 0.160.0: 2026-09-30

**One name style for a file browser's items.**

- **New role `.kol-item-name`** (`kol-type-roles.css`): mono 12/16: a file or folder's name, the same in the columns, the rows and the grid, whatever the size setting.
- `.kol-media-tile-name` no longer sets its own font; the tile's name wears `.kol-item-name`. Same pixels.

## 0.159.0: 2026-09-30

**`.kol-rail-grab--right`** (the reuse pass: UI built fresh last night swapped for what the DS already ships).

- A right-hand rail's grab pill sits on its LEFT edge, facing the page. The modifier EditorShell has stamped since it shipped had no rule, so a right rail's pill sat on its outer edge.

## 0.158.0: 2026-09-30

**Touch floor on doc chrome** (the names audit built: plan-2026-09-29-phase-log-and-showcase-review, second goal).

- `@media (pointer: coarse)`: the frontmatter panel's tag chips and its Expand toggle take the control ladder's `sm` rung (`--kol-ctl-sm`, 32 on touch). They were 14–24px tall. Desktop is unchanged.

## 0.157.0: 2026-09-30

**The names audit** (plan-2026-09-29-phase-log-and-showcase-review: the names audit + W3–W6).

- **⚠ New rule: an actionable IconFrame wears the KOL ring.** `a.kol-icon-frame:focus-visible` / `button.kol-icon-frame:focus-visible` → `outline: 2px solid var(--kol-focus-ring)`; mouse focus draws none. It had no focus rule, so the browser drew its blue ring on every icon button in a header.
- Comments: one spelling, `color`.

## 0.156.0: 2026-09-29

- **The phone bar** (kol-shell `AppShell touch="bar"`): `.kol-phone-nav-more` (the More sheet above the bar) and `.kol-phone-nav-scrim`.
- `.kol-shell-page` / `--fixed` subtract `--kol-shell-bar-h` from the window height: a full-height page ends above the phone bar, not under it.
- **The touch rung** (ruling D5): the control ladder as tokens (`--kol-ctl-xs · sm · md · lg` (22, 26, 32, 40), **32, 32, 36, 40 under `pointer: coarse`**) read by every pinned height (icon squares, IconFrame, dropdown triggers, segmented strips); on touch every text control types 16 / 22, so a row stays one height and iOS never zooms into a field.

## 0.155.0: 2026-09-28

**The workshop shell, refined** (plan-2026-09-28-showcase-refinement).

- **One scroll region, edge to edge**: `.shell-scroll` (a size container) holds the whole area
  under the header; `.shell-rail` makes each rail sticky and exactly one region tall
  (`100cqh`), still scrolling its own overflow. The page scrollbar sits at the window edge: it
  sat 24px inside the frame, beside the TOC.
- **One space between a rail and the page**: `.shell-content-grid` has no gap (it was 32/48px,
  and pages padded themselves too). `.shell-rail--nav` / `--toc` end in an opaque 08 seam with the
  chrome inset inside it. **BREAKING for a page that padded itself on x inside the shell**: the
  shell owns that space now.
- **`.kol-overlay-panel` lifts off the page**: `oq-04` ground and `oq-96` ink (it painted the
  page surface and read as a hole over a dark page); a bare query field inside it reads at full
  ink, its placeholder at 48. Reaches `ShellSearchOverlay` and `SettingsPanel`.
- **`.shell-wordmark-label`**: the shell's typed second wordmark in the Tight cut, caps as tall as
  the drawn mark beside it.

## 0.154.0: 2026-09-27

**The editor inspector rebuild** (plan-2026-09-27-editor-inspector-rebuild: Affinity as the guide).

- **`.kol-tool-palette`: the tool row's own states.** The armed tool was the generic pressed toggle
  (an inverted white tile) and the rest ink was ghost's `oq-48` dimmed again by `quiet`'s opacity, so
  the row read washed out and shouted when armed. Inside a `ToolPalette`: rest ink `oq-64`, hover
  a faint `oq-08` tile with emphasis ink, armed = a sunken tile (`--kol-surface-sunken`, 1px `oq-16` edge) that stays under the cursor,
  a press scales to 0.92.
  Disabled keeps the dim. Scoped to the palette: the system-wide pressed law is unchanged.
- **`.kol-inspector-pane*`**: `InspectorSection pane`'s chrome: a titled header strip (mono 14,
  emphasis), a padded body, and full-width `oq-08` rules between panes.

## 0.153.0: 2026-09-27

- `.kol-menu-btn:focus-visible`: the menu buttons take the Button focus ring.
- `.kol-section--divided` hairline on `oq-08` (the stroke law).


## 0.152.0: 2026-09-27

- `kol-sources.css` lists `@kolkrabbi/kol-hardware` (the renamed kol-controls). The manifest had
  never listed kol-controls, so a consumer only got the rack's utility classes when something else
  happened to generate them.

## 0.151.0: 2026-09-27

- ViewToggle's selected segment under a tone is `fg-08` (inverted keeps its own).
- Tooltip chrome: ambient tone, oq-08 border, no shadow.

## 0.150.0: 2026-09-26

- **BREAKING: the four elder display classes are gone** (retirements R3: 30 days, nobody imports
  them): `kol-display-lg`, `kol-display-section`, `kol-display-section-sm`,
  `kol-display-subsection`. Use `kol-sans-display-01` / `-02` / `-03` + `uppercase`. The block is
  quarantined to `_tmp/2026-09-26-elder-display-classes/`.

## 0.149.0: 2026-09-25

- **The stack disclosure's tap target is 38 × 60, not 14 wide.** `.kol-column-browser-disclose::after`
  reaches into the row's left padding and the gap; the chevron column stays 14, so zone 3 keeps
  its 74px edge and the icon keeps opening the folder.
- **Quick Look on a phone**: the window's side cap is `100vw - 3rem` below `md` (it meets
  `.kol-overlay`'s own 24px padding and stays centred), `100vw - 4rem` from `md` up as before.

## 0.146.0: 2026-09-21

- **`.kol-tooltip`**: padding `4px 4px 4px 8px` → `4px 8px`. The asymmetry left room for a
  shortcut chip; most tooltips have none, so the label sat 4px off the centre of a centred box.
  Border added at `oq-04`, matching `.kol-popover`.
- **Column preview document**: the forced `aspect-ratio: 3 / 5` is gone; bounded by
  `max-height: 100%` instead. A preview is the file at its own shape, bounded by the pane. The
  overlay keeps 3:5; that one is a sheet you read.
- **`.kol-media-thumb`**: a document page scaled to tile size for the file wall.
- **Drop targets**: `.kol-column-browser-row[data-drop-over]` (fill, outranks selection),
  `.kol-column-browser-column[data-drop-over]` and `.kol-row-browser[data-drop-over]` (inset ring).

## 0.139.0: 2026-09-03

- **The segmented strip takes the sunken tone** (segmented-toggle-sunken-tone,
  kol-client-olina; user, on kol-fxr's labs rail: *"is this a variant? its
  not what you have"*). It was fxr's local CSS, and olina's inspector carried
  the same three lines. Promoted verbatim: `.kol-seg` under `kol-tone-sunken`,
  on the element or inherited, drops its ring and the selected cell takes
  `--kol-surface-sunken` / `fg-96`; rest cells as the default paints them;
  `filled` / `tonal` untouched.

## 0.138.0: 2026-09-03

- **⚠️ 0.137.0 is deprecated: one column in Firefox.** It computed the
  catalog track count in CSS with `round(down, (100cqw + 24px) / (min + 24px), 1)`;
  Chromium resolves a length ÷ length to a number, Firefox does not, the
  declaration went invalid and `repeat(var(--n))` fell to `none`: every
  catalog rendered a single ~1500px card (kol-client-olina, the moment it
  pinned). The count is `--kol-catalog-n` now, MEASURED by `CatalogPage`
  (shell 0.48.0) and published on the page; `.kol-catalog-grid` and
  `.kol-filters-first` read it with a fallback of 6: one division by a
  number, Level 3, everywhere. Pair with shell ≥0.48.0.
- **`secondary` paints the page surface; `inverted` is the fill it used to mean**
  (tone-secondary-is-inverse, kol-client-olina; user, on `kol-tone-secondary`
  rendering `#fafafa`-on-dark: *"this is not secondary this is inverted … I
  told you I wanted primary surface as a tone … that tone should be called
  secondary"*). 0.134.0 lifted the name from Button's `secondary` VARIANT,
  which was already an inverse, and the page's own colour had no tone. Now
  `.kol-tone-secondary` = `surface-primary` / `surface-on-primary` with
  primary's rungs, and `.kol-tone-inverted` = `surface-on-primary` /
  `surface-primary`: Button's, IconFrame's and the panel's `secondary`
  variant classes alias `inverted`, so their pixels do not move. Seven tones.
  `inverse` is NOT `inverted`: it stays sunken's alias while one kol-website
  call passes it.

## 0.137.0: 2026-09-03

- **The filter row's first group is one track of the grid the page actually
  renders** (CatalogFilterFirstGroupTrackCount, kol-client-olina). It was
  `(100cqw − 120px) / 6` while the catalog grid asks how many tracks fit
  (ceiling 6, floor 160): on a capped page at 1280 the grid renders five at
  165 and the group measured 133, its right edge mid-card. One count now:
  `--_kol-catalog-n = min(cols, floor((W + 24) / (min + 24)))`, computed on
  `.kol-filters-first` and the new `.kol-catalog-grid` (`repeat(n, minmax(0, 1fr))`,
  gap 24; `--kol-catalog-min` / `--kol-catalog-cols` are its floor and
  ceiling). Six-track pages are pixel-identical; narrower ones agree at last.
  Needs `round()`: Firefox 118, Chrome 125, Safari 15.4.

## 0.136.0: 2026-09-03

- `.kol-shell-page--capped` pads `64px` block: `.kol-page`'s vertical rung,
  so a capped catalog page sits level with the `PageSection` pages beside it
  (it sat 16px higher on the 48 gutter; kol-client-olina, on the link). The
  app tier (`bleed`) keeps its 48.

## 0.135.0: 2026-09-03

- **One page gutter, and PageShell's geometry is a class** (two-page-scaffolds-one-job,
  kol-client-olina). `--kol-shell-page-pad` is `var(--kol-pad-section-x, …)` now,
  the page-content ladder every `.kol-page` wears (20, 32, 48), with the old
  clamp as the fallback for a theme-only consumer; the two ladders had agreed
  only at 48. `.kol-shell-page` (+ `--fixed`, `--capped`) and `.kol-shell-page-bleed`
  carry what PageShell's inline style object carried, so a consumer has a
  selector to reach. **`--kol-shell-page-wash` means what is LEFT to paint**: a
  frame that already painted the wash hands down `transparent` (framework
  0.41.0's PageLayout does), so a nested PageShell paints nothing over it,
  the double paint that made olina's /slide-deck darker than its siblings.

## 0.134.0: 2026-09-03

- **The tone axis: six tones, one mechanism, and the ground variants are
  aliases of them** (tone-is-the-ground-axis, kol-client-olina; user, on fxr's
  /settings: *"it would be best to not have to set every component but rather
  get a set with it already set"*, and on Button's variants, *"that is 6 tones
  right?"*). `toneClass` returned a class for `sunken` and nothing for anything
  else, so `tone` had one value; the real ground vocabulary was five of
  Button's eight variants, on Button alone, re-invented by `.kol-control`
  (`--filled` / `--outline`) and `.kol-dd-panel` (`--primary` / `--grey` /
  `--outline`) with paints that had drifted.
  - **`.kol-tone-{primary,secondary,outline,ghost,grey,sunken}`**: each a
    bundle of `--kol-tone-*` custom properties: rest, hover, press, pressed,
    and what a floating surface of that tone paints. Every control reads its
    paint from those properties with its own old literal as the fallback:
    `.kol-btn` / the dropdown trigger / `.kol-control` / `.kol-dd-panel` fall
    back to primary, `.kol-icon-frame` to secondary, the theme-toggle
    variants, the view-toggle well and the open search shell to their own.
    Values are the variants' verbatim; nothing moves without a tone.
  - **Descendant scoping for free (ask 3):** custom properties inherit, so one
    `kol-tone-grey` on a wrapper tones every control inside that carries no
    tone of its own. A control handed a variant or tone sets the properties on
    itself and wins. The ground variant classes are the SAME bundles under
    `:where()` (specificity 0), so an explicit `tone` beats a variant on one
    element regardless of order. `danger` and `accent` carry their own bundles
    and stay variants. **`nav` stays**: the ticket read it as ghost, but it is
    `oq-80` ink against ghost's `oq-48`; folding it would have dimmed every
    close button and rail row in the estate. It is ghost's chrome rung.
  - **The floating surface paints the ground (ask 2):** `--kol-tone-panel-bg`.
    Outline and ghost panels paint `--kol-tone-ground`, `surface-primary`
    unless a page sets it at its root, instead of hardcoding
    `surface-primary`, so opening a dropdown over another ground changes
    nothing under it. (The panel is portalled; kol-component copies the
    trigger's resolved properties onto it: component 0.176.0.)
  - **Eight Button hover rules and seven `:active` rules became one each**,
    reading the tone's rungs. The dropdown trigger stays excluded at the
    source (rest and open). Sunken's pressed-over-hover precedence is kept by
    one explicit rule.
  - `.kol-control--plain`: the bare shell (ViewToggle's inactive text chip),
    named so the base can carry the filled fallback.
  - Correction to the ticket: `grey` already had its `oq-12` rest fill; nothing
    changed there.
  - Verified: a computed-style matrix of 63 class combinations × rest / hover /
    active, before and after, on the showcase build, no regressions, and three
    sunken states the old element-scoped rules got wrong now follow the ladder:
    a sunken button's PRESS shows `+fg-08` (its hover rule used to out-rank it),
    a sunken outline no longer grows a border on hover, and the control shell
    takes sunken's `fg-96` ink like the rest of the set.

## 0.133.0: 2026-09-03

- **The content widths and the z ladder are Tailwind classes now**
  (kol-client-olina, off the brand app's full-consumption pass). Two of the six
  consumption checks say reach these by class (check 2 flags `var(--kol-*)` in
  JSX, check 5 flags a raw `z-[…]`) and neither namespace was registered, so the
  only way to use a content width or a z rung from JSX was
  `max-w-[var(--kol-content-measure)]` / `z-[var(--kol-z-modal)]`: exactly the
  forms those checks fail. Consumers were hand-binding the same nine lines in
  their own `@theme` to escape it. Worse, the failure is SILENT: a `z-modal`
  against an unregistered namespace emits nothing, which is how a consumer's
  skip link shipped with no stacking for a month.
  `--container-{canvas,shell,panel,column,measure}` → `max-w-*`, and
  `--z-index-{base…nav}` → `z-*`. They ALIAS the `--kol-*` tokens, so there is
  one value with two spellings. Verified emitting: `max-w-measure` 578.4px,
  `max-w-panel` 960px, `z-modal` 100, `z-nav` 1000.

## 0.132.1: 2026-09-03

- **`--kol-fg-body` was resolving to 72, not 64.** The role block set it twice:
  `var(--kol-fg-64)` and then `var(--kol-fg-72)` on the very next line, same
  rule, so the second won. `body` and `lede` have therefore been the SAME stop
  since 72 was added, and every `text-body` / `--kol-fg-body` in the estate has
  rendered one step brighter than the ladder documents. The stray line is gone;
  `body` is 64 again and `lede` keeps 72. Found by generating the ink-role table
  out of the CSS instead of reading the prose that described it.
## 0.132.0: 2026-09-03

- **One height per size, across every family** (user ruling: *"xs sm md and lg
  all have height in pixels that has to match"*, *"so button and dropdown can
  align and input and whatever else"*). Only `md` had lined up. Icon squares
  (`.kol-btn-icon`, `.kol-icon-frame-*`) read 20/28/32/36 and the Dropdown
  trigger 28/32/36, while every padding-driven family (`.kol-control`, the text
  Button, `SegmentedToggle`, the ToggleSwitch shells) measured **22/26/32/40**
  from padding + the size's mono line-height + the 1px ring. So an icon button
  stood 2px TALLER than the Input beside it at `sm`, 4px SHORTER at `lg`, 2px
  shorter at `xs`. The pinned boxes are conformed to the derived heights, three
  families against two. The trigger also gains the `xs` pin it never had (it was
  falling through to the button padding, which landed on 22 by accident). Glyphs
  do not move: `SOLO` still resolves 16/20/24. Measured in a real render: all
  five families now return the same number at all four sizes.

- **One scrim tint** (user: *"makes sense to me they are the same no?"*).
  `.kol-overlay-scrim` was a raw `#000` at 60 % (a literal in a token system,
  and 60 is not a ladder stop) while `.kol-shell-drawer-scrim` was already
  `var(--kol-color-ab-black)` at 48. The same gesture dimmed to 60 in the site
  shell and 48 in the app shell. Both are 48 % of the token now.

- **The ColumnBrowser grab pill follows the pointer, on kol-r2b2's own feel**
  (BrowsePageRulingsAndSeams). Corrected from 0.131.0, which took the rail's
  fade curve and dwell: these handles are not the sidenav's, so the curve is
  r2b2's ease-out `cubic-bezier(0.22, 1, 0.36, 1)` and the travel is
  `GRAB_COLUMN`, a 2.8s chase on a 30px retarget, the pill tracking the pointer
  rather than landing and holding on the rail's 90px dwell.
## 0.131.0: 2026-09-02

- **The ColumnBrowser's grab pill follows the pointer** (BrowsePageRulingsAndSeams,
  kol-r2b2 2026-09-02, user ruling). This file carried *"pointer-following was
  built and rejected"* since 2026-08-28, and the DS contradicted itself the
  same day: the rail's grab (`kol-animation.css` § THE GRAB PILL,
  RailFlatGrabOpen) shipped the pointer-follow, the `0.125rem × 4.5rem`
  geometry and the slow proximity fade, from the user's *"make it like it is in
  kol-r2b2"*. One gesture now, two shapes; `useGrabEdge` drives both.
  **These handles are not the rail's**, and the differences are deliberate: the
  rail's strip straddles its line, so a strip-centred pill IS the line, while
  these strips sit INSIDE the border they grab, the far edge plus half the 1px
  border is the line, `calc(100% + 0.5px)`. Two axes, so the x handle reads
  `--kol-rail-grab-y` and the y handle the new `--kol-rail-grab-x`. Hidden at
  rest rather than dim, because N handles standing at rest is noise where the
  rail has one. Shared with the rail: the geometry, the 1800ms fade with its
  400ms rest / 40ms engaged delays, the symmetric in-out curve and the `GRAB`
  travel, **not** kol-r2b2's filed ease-out and 2.8s/30px deadband, which are
  the tuning the rail was ruled OFF the same week (the ease-out *"popped the
  first 20 % and crawled the rest"*; the deadband became dwell). One gesture
  cannot carry two feels. Reduced-motion cut lives in the motion sheet.

## 0.130.0: 2026-09-02

- **The ColumnBrowser row is a pill, and only ONE fill means selected**
  (BrowsePageRulingsAndSeams, kol-r2b2 2026-09-02; user rulings 2026-08-27
  *"dont make selected state move the layout"* and 2026-08-28). Three parts,
  one shape. Row dividers are gone (ColumnBrowser stops emitting `border-b`);
  every row carries a constant `margin-inline: 4px` and the column pads
  `4px` block to match, so the fill appears inside a gutter that was already
  there instead of the row changing size; the fill takes `--kol-radius-sm`.
  And hover / the bare keyboard cursor now paint **nothing**, with
  `autoFocus` on there is always a cursor row, so the 08-28 `fg-04` sat on the
  list permanently, moved with every click, and drowned the selection at
  `fg-02`. A selected row that is also the cursor keeps its fill on source
  order alone (`:hover` and `.is-cursor` are (0,2,0), `.is-selected` is (0,2,0)
  and comes later): do not reorder those three rules. The VALUES did not
  move: the trail is still `fg-02`, the deepest column's selection still
  `fg-04`. A precedence fix, not a palette one.

- **3:5 is the tallest a document page may be** (same ticket; user 2026-08-28:
  *"this is not an approved ratio"*). `.kol-doc-page` was A-series (1:√2) in
  the overlay and had **no bound at all** in the column preview, so the file
  decided the height: a 7 KB JSON drew a pane taller than the browser. Both
  presentations now take `aspect-ratio: 3 / 5`, the portrait rung on the
  export-specs ladder below 4:5: content scrolls inside the box, the box never
  grows to the file. Measured with 400 paragraphs appended: the box does not
  move and scrolls.

- **The overlay close out-stacks the sheet's own content** (same ticket; user
  2026-08-28: *"doesnt work clicking close"*). `.kol-overlay-close` sat at a
  bare `10`, the dropdown rung, and it is the FIRST child of the sheet, so
  any consumer content after it at 10 or above covered the corner and the
  click landed on the panel behind. Now `var(--kol-z-overlay)` (50), on the
  ladder, **not** the reported 60: a hand-typed number here is the thing the
  z-contract exists to stop. A Dropdown opened from the sheet still covers it:
  that portals to `<body>` at 210, outside this stacking context, correctly.

## 0.129.0: 2026-09-02

- **An icon-only button is a fixed square, `.kol-btn-icon { flex: none }`**
  (IconButtonNoFlexShrink, kol-monitor 2026-09-02; user: *"the buttons are a
  mess, not the same size"*). In a shrink-to-fit flex row WebKit measured the
  icon-only button's contribution as its glyph (22px), not the 32px rule, so
  the row came out short and squeezed the square to 22×32 beside a 32px
  Dropdown. `flex: none` fixes the measurement and the shrink together;
  `flex-shrink: 0` alone fixed only the shrink. Chrome never showed it; the
  phone did.

## 0.128.0: 2026-09-02

- **The rail's touch opener is the line, thicker** (RailGrabTapIsALine,
  kol-monitor 2026-09-02; pairs with kol-shell 0.39.0). `.kol-rail-grab-tap`
  and its disc are gone. Under `(pointer: coarse)` the strip widens to a 24px
  hit and its pill sits at rest at `0.25rem` (twice the fine-pointer pill,
  no proximity fade) the same affordance a fine pointer drags. Off a coarse
  pointer nothing changes.

## 0.127.0: 2026-09-01

- **`xs` on every family that steps the ladder** (user ruling 2026-09-01:
  *"what kind of half ass DS ships partial sizes haphazardly throughout its
  system? obviously we apply xs as an option"*). 0.126.0 gave xs to the control
  and button shells only; the rest of the ladder now has the rung at the same
  density (8px mono, line 12): `.kol-icon-frame-xs` 20px square;
  `.kol-tag--xs` 1×8 pad, 8px; `.kol-seg--xs` 22px, cells 4×8;
  `.kol-badge-xs` 16px, 0×4 pad, 8px; `.toggle-switch--xs` 4×8 pad with a
  12×8 track and a 4px thumb. Opt-in by prop everywhere; no default moves.

## 0.126.0: 2026-09-01

- **The `xs` rung on the shell ladder** (ControlsXsRung, kol-monitor 2026-09-01;
  user: *"DS should ship xs size — I actually often find situations where xs
  would be helpful"*). `.kol-control-xs` and `.kol-btn-xs`: `kol-mono-8` (line
  12) + 4px vertical + the 1px ring = a 22px shell, 8px sides, `--kol-radius-xs`;
  the icon-only square is 20. The rung an instrument panel runs at, and the one reason the
  rack's field / select / stepper could not collapse onto the app atoms.
  Opt-in by prop only: the 2026-07-28 "dropdowns are sm at every viewport" law
  is untouched, nothing ramps to xs by viewport.

## 0.125.0: 2026-09-01

- **The prose display steps ride the display ladder** (ProseTitleFixedSize,
  kol-website 2026-09-01). `.kol-prose-title` was a fixed 56px at every
  viewport, a real article title set to four lines at 390 and spent the fold
  before the first word of body, and its two siblings, `.kol-prose-display`
  (80) and `.kol-prose-display-md` (64), were fixed the same way: the only
  display steps in the theme with no rung. Each now reads the display token
  whose desktop value it already was, display-01, display-tight-01,
  display-02, capped at that value with `min()`: below 768 they take the
  ladder's mobile step (56, 48, 44), from 768 up they are pixel-identical to
  before (the ladder's 1280 rung, 96, 72, 64, is deliberately not taken; a
  prose title at 64 was never the design). Line-heights became ratios (1,
  1.0625, 1.07) so the leading follows. `.kol-prose-lede` (24/28) is unchanged: it is
  not a display step and 24 is a phone lede; say the word if it should rung.

## 0.124.0: 2026-09-01

- **`kol-components-controls.css`: the token layer for `@kolkrabbi/kol-controls`**
  (KolControlsPackage, kol-monitor 2026-09-01). In the umbrella after the shell
  pack; a `core` consumer imports it as a domain pack. kol-monitor's
  `monitor-overrides.css` values renamed `--monitor-*` → `--kol-ctl-*`, values as
  ruled: theme-invariant hardware caps derived from `--kol-color-ab-black` /
  `-white` (the `oq-ab` tiers flip and cannot carry them), the set's own LED
  emitters (deliberately not `--kol-palette-*`), the two jack roles as HEX
  (`JackSocket` appends a hex alpha). Nothing else in the theme moves.

## 0.123.0: 2026-09-01

- **`.kol-rail-grab-tap`: the rail's tap opener on a coarse pointer**
  (ShellRailCollapsedWithTapOpen, kol-mirror 2026-09-01; pairs with kol-shell
  0.38.0). Under `(pointer: coarse)` the grab strip widens to 24px and shows a
  24px disc on the line (`surface-secondary`, `fg-16` ring, `oq-96` glyph); the
  proximity pill is hidden there, since nothing hovers. Off a coarse pointer
  the rule is `display: none` and the ruled grab is untouched. Also resets the
  strip's button chrome (it is a `<button>` from 0.38.0). Geometry here, the
  pill's motion stays in `kol-animation.css`.

## 0.122.0: 2026-09-01

- **The fader works inside a scrolling sheet, and is a 44px target on a phone**
  (SliderCoarsePointerHeight, kol-mirror 2026-09-01). `.slider-black` gets
  `touch-action: pan-y`: `auto` let a scrolling container claim any drag a
  few degrees off horizontal, so the thumb never moved and the sheet scrolled;
  `pan-y` not `none`, so the vertical gesture still reaches the scroller. And
  under `(pointer: coarse)` the input AND its row lift 24 → 44 by the 24px
  rule's own argument: the 2px track is a pseudo the UA centres in the box, the
  thumb stays pinned to it, the drawing does not change. The row lifts with
  the input because `.control-slider` is a fixed 24px and a 44px input inside
  it would overflow; a consumer's `rowHeight` inline style still wins. Desk
  untouched. Not touched: `RotaryDial`, the dual-thumb rail (their own
  hit-testing stories, say the word).

## 0.121.0: 2026-09-01

- **The rail drawer opens from the LEFT again**: off-canvas is `-100%`,
  reverting 0.120.0's `+100%`. The trigger stays fixed top-right in both states:
  the panel's side was never the complaint, the trigger travelling to mid-screen
  was, and a far-corner trigger has nothing to collide with on either side.
  (ShellDrawerSideCorrection, kol-chess; pairs with kol-shell 0.35.0)

## 0.120.1: 2026-09-01

- **Fixes 0.120.0: the wrapping card lede is `.dash-lede`, not `.dash-subtitle`.**
  0.120.0 minted its new class over a name that already existed, the 16 → 22
  medium sub-heading, and the later duplicate downgraded three live call
  sites (stacked-bar values, alert titles) to 10px. The original
  `.dash-subtitle` is untouched again; the new voice is `.dash-lede`, same
  values as intended (dash-detail's 10 → 12 ramp, weight 400, line-height
  1.5). 0.120.0 is deprecated. Caught by kol-chess verifying the receipt
  against the shipped CSS. (DashDetailWrapsWithoutLeading follow-up)

## 0.120.0: 2026-09-01

- **`.dash-subtitle`: the dashboards' WRAPPING secondary line.** `.dash-detail`
  is line-height 1, single-line chrome by the type protocol's fault line, and
  CardHeader was handing it full sentences that wrapped to three leading-less
  lines at 390. Same ramp and container step, `line-height: 1.5`; footers and
  labels keep `.dash-detail`. (DashDetailWrapsWithoutLeading, kol-chess;
  pairs with kol-dashboards 0.4.0)
- **`.kol-overlay-close` sits on the sheet's content edge** (`right: 0`): the
  sheet hugs the consumer's panel, so the old spacing-3 inset floated the X
  12px inside the column's right edge, aligned with nothing the fields below
  establish. (FullscreenOverlayCloseIdiom, kol-chess)
- **The rail drawer opens from the RIGHT**: off-canvas +100%, trigger fixed
  top-right in both states, and the 2026-08-31 travel rule is gone: it was the
  cure for the left side, where the open X landed 65% of the way across the
  screen. (ShellDrawerOnRight, kol-chess; pairs with kol-shell 0.34.0)

## 0.119.0: 2026-09-01

- **The chess pack stops referencing `--kol-font-family-heading`**: all 10
  heading rules speak `--kol-font-family-sans-narrow` by name. `heading` is a
  framework-tier brand seam (`kol-brand-color.css`) the theme never ships, so
  an app-shell consumer resolved it to nothing and every hero metric,
  board-playback title, analysis result and chart heading fell to the
  inherited body font. sans-narrow is the face the brand seam bound it to,
  same face where it worked, fixed where it did not. The framework seam itself
  is untouched. (ChessHeadingFontVarUndefined, kol-chess)


## 0.118.0: 2026-09-01

- **`--kol-shell-page-pad` is responsive: `clamp(20px, 5vw, 48px)`.** Fixed 48
  put 96px of gutter on a 390 phone, 24.6% of the viewport, and set the
  Settings h1 ~35pt from the edge while every `.kol-page` sibling sat ~15pt.
  The floor is 20, the estate's `px-5` mobile floor; desktop does not move (5vw
  reaches 48 at 960). PageBleed's negative margin reads the same token, so the
  pair cannot drift. (ShellPagePadFixedOnMobile, kol-chess)


## 0.117.0: 2026-09-01

- **The overlay scrim drops its 1px backdrop blur**: user ruling, and the class's
  own comment already argued the 60% tint is the separation; the blur bought a
  compositing layer on every overlay open, on a phone, for almost nothing on
  screen. All three scrim call sites wear the one class, so all three lose it
  together. (OverlayScrimBlur, kol-website)
- **The coarse-pointer 16px floor covers the chrome-less field.** `.kol-control--bare`
  is a MARKER class, no chrome of its own: SearchInput's `bare` body plan, the
  overlay palette's field, sat in a plain label outside both shells, computed
  14px on a phone, and iOS Safari zoomed the page on focus and never zoomed back;
  the first tap of a mobile review poisoned every width read after it. The floor
  now keys on every body plan the DS ships. (OverlaySearchFieldZoomsIOS, kol-website)
- **`.kol-row--fixed-sm`: a rung that is FIXED below the md container and the
  floor above it.** The showcase row's height is a function of the image (user
  ruling): thumb + padding, content fits inside. `overflow: hidden` here is the
  design, not silent loss: text truncates by ramp and the tags line goes
  single-row below md so the cut lands on the chips.
  (ContentRowShowcaseImageDrivenHeight, kol-website; pairs with kol-component 0.150.0)


## 0.116.0: 2026-09-01

- The feature card's zoom fires on `[data-attention]` as well as `:hover`: one
  rule, not two parallel sets. On a phone the card is an anchor, so hover was
  never reachable and the zoom simply never fired. Reduced-motion opts out of
  both. (CardSetInViewAttention, kol-website)

## 0.115.0: 2026-08-31

- **The drawer trigger rides the drawer's trailing edge when open.** Fixed at
  12/12 it sat INSIDE the drawer it opens: the drawer spans 0–240 from the same
  edge, so the close × was drawn on top of the rail's own logomark, both in the
  same 32px. Found on a physical iPhone by kol-chess (user: "menu is on the wrong
  side it overlaps close button when open"); it stayed clickable and the scrim and
  Escape both closed, so it read as "the close button is gone" rather than as a
  trap. One transform, no new markup, and the control stays where the thumb last
  touched it. (ShellRailNoDrawerOnMobile follow-up, kol-chess)

## 0.114.0: 2026-08-31

- **The feature card's hover zoom reads `--kol-card-feature-zoom`**, falling back
  to the shipped `1.03`. It was hardcoded in `kol-animation.css` with no prop and
  no token, which made it unreachable for artwork that needs more.
  (CardFeatureZoomScale, kol-website)

## 0.113.0: 2026-08-31

- **`.kol-row--fixed`**: `height` AND `min-height` from `--kol-row-h`, for
  `ContentRow variant="roster"`. Both properties on purpose: `height` alone loses
  to `.kol-row`'s `min-height` whenever the content is taller, which is exactly
  the case a fixed rung exists to stop. (ContentRowRosterVariant, kol-chess)

## 0.112.0: 2026-08-31

- **Coarse pointers get a 16px text floor.** iOS Safari zooms the page whenever
  a focused text field computes under 16px and does not zoom back out on blur;
  the DS's `sm` (12) and `md` (14) rungs both trip it and `md` is the default,
  so every consumer with an input had it on every iPhone. `.kol-control input` /
  `textarea` and `.kol-expand input` take 16px under `(pointer: coarse)` only:
  pointer devices do not move. NOT a re-litigation of MobileTouchFloor: that
  ruling is about legibility, this is a platform behaviour keyed on the computed
  size of the focused field. (InputTypeScaleZoomsIOS, kol-website)
- **`AppShell touch="drawer"` chrome**: the off-canvas transform, the trigger
  and the scrim, keyed on `data-rail-drawer` rather than a media query: the fold
  width is a prop, so a query here would be a second source of truth for it.
  (ShellRailNoDrawerOnMobile, kol-chess)

## 0.52.1: 2026-08-26

- `.kol-sidenav-group { padding: 4px 0 }` **retired** from kol-components-atoms.css
  (sidenav-nested-groups). The elder's group wrapper, dead since the 2026-08-09
  SideNav port stopped rendering groups; kol-framework 0.24.0 renders them
  again and owns the box in its own rule beside `.kol-sidenav-hop` /
  `.kol-sidenav-list`. Two rules on one name in two packages is the §5 failure:
  the showcase nests the framework import under the theme's `components` layer,
  so this rule outranked the framework's and the group sat at 0 indent there.

## 0.52.0: 2026-08-26

**`data-theme` works on a subtree** (nested-theme-scope, from kol-studio). Every
token derived from a themed surface token is now declared on the theme
selectors (`:root, :is([data-theme="light"], .light), :is([data-theme="dark"], .dark)`)
not `:root` alone. A custom property resolves its `var()` where it is declared
and descendants inherit the frozen result, so a `<div data-theme="light">` in a
dark app flipped nothing at all (the light surfaces were `:root`-only) and a
dark pane in a light app flipped the surface but kept the root's ink: every
`--kol-fg-*` rung, every text role, the `oq` scale and `--kol-border-default`
stayed at the root's colour. No token value changes; four files, selector lists
only:

- `kol-base-tokens.css`: the light surface block: `:root, :is([data-theme="light"], .light)`
- `kol-opacity.css`: the fg ramp (all three tiers) and the eight roles
- `kol-opaque.css`: the oq ramp (both tiers)
- `kol-color.css`: `--kol-border-default`, `--kol-border-focus`,
  `--kol-focus-ring-quiet` moved out of the `:root` block into a themed one.
  **The accent family stays `:root`-only on purpose**: kol-brand-color.css
  rebinds it at `:root`, and a themed re-declaration would hand a branded app's
  nested pane the neutral ink accent instead of the brand.

Measured headless against the raw theme: dark root → light pane renders
`.text-emphasis` `#121215` on `#fafafa` (was `#fafafa` on `#121215`); light
root → dark pane the reverse; `.light` as a class flips the same way. Root-level
theming and the `prefers-color-scheme` mirror are untouched (`:root` still
matches). Known and unchanged: `.bg-surface-inverse` re-declares fg-01…96 but
not fg-72 or the roles, so `.text-body` inside an inverse panel is still root
ink.

## 0.51.0: 2026-08-26

**The touch floor** (MobileTouchFloor, user ruling 2026-08-26): every pressable
control clears a **24px hit box** (WCAG 2.5.8 AA) and the drawn size never
moves; there is **no type floor**, `kol-helper-10` / `kol-mono-10` stay the
chrome voice at every width. Two controls sat under 24 and are lifted here,
nothing else changes:

- `ToggleSwitch` bare: a `::before` extent 24px tall, centred on the button
  (the box itself is a 12px track in a 1px border, 14px). Shells were already
  26/32/40.
- `Slider`: the range input is 24px tall instead of 2px; the 2px track
  centres inside it (UA `align-self: center` on the runnable track), the thumb
  stays pinned to the track, and the row was already 24px.

Law recorded in `03-components/05-control-chrome.md` § Touch floor.

## 0.50.2: 2026-08-26

- **CodeBlock: the copy control gets a lane on chipless blocks**
  (CodeBlockMobileOverflow, kol-website's mobile audit). A block with no
  filename/language chip starts its code on the row the corner control
  occupies, and under ~600px the first line ran underneath the button. The
  first line now reserves the control's column
  (`.kol-codeblock:not(:has(.kol-codeblock-filename)) .kol-codeblock-line:first-child`);
  chipped blocks and every other line are untouched. Pairs with
  kol-component 0.68.1, which stamps `.kol-codeblock-line` and restores the
  wrap the code surface law already promised.

## 0.50.1: 2026-08-15

- The segmented cell's hover moves ONE rung (`oq-48` → `oq-64`) instead of
  jumping to full ink. A 48 → 100 step read as the cell selecting itself under
  the cursor.

## 0.50.0: 2026-08-15

**The segmented strip's two states are SWAPPED** (user ruling 2026-08-15:
"same exactly like before, just swapping stages"). Both treatments are
unchanged; which state wears which is inverted.

| | background | ink |
|---|---|---|
| rest | `surface-secondary`: the raised tile | `oq-48` |
| selected | `transparent`: the bare ground | `fg-emphasis` |

The selected cell is the bare ground because it is already where you are; the
rest cells are the tiles you can press. This reverses the 2026-08-12 reading
("selected = dark tile") on every strip in the estate.

## 0.49.0: 2026-08-15

- **The segmented strip's SELECTED cell is the inverse tile**: `fg-96` fill
  with `surface-primary` ink, the same pair `/work`'s sliding pill uses. It was
  `surface-secondary`: in dark theme a tile only a shade off the strip it sits
  in, so the selected cell was the QUIETEST thing in the control and the
  unselected cells read as the raised ones.
- **`.kol-row` thumbs fill the row's height**, width following the ratio.
  `--kol-row-thumb` is a MIN-HEIGHT now, not a fixed width: a thumb sized off
  its own width floated at the top-left of a tall row with the row empty beside
  it, which is what `work` at 160 looked like.

## 0.48.0: 2026-08-15

**The display rungs are 500 with 0.04em tracking** (user ruling 2026-08-15).
`kol-sans-display-01/02/03` were all weight **600**, a full step above the
`kol-sans-heading-*` family they open, and carried no tracking at all.

- **600 → 500.** Right Grotesk Narrow at 600 is PP's *Dark* cut; at display
  size its counters are the first thing to close and the line reads as a slab.
  500 (*Medium*) is what every heading rung already uses, so the two families
  now read as one voice at two volumes.
- **`letter-spacing: 0.04em`.** A narrow face set large has almost no
  sidebearing left and the letters run together into a texture. The tracking is
  what lets a display line be read as words.

**This changes every display-scale heading in the estate**: the work card's
title, PageHeader's `md`/`lg` sizes, and any consumer on `kol-sans-display-*`.

## 0.47.0: 2026-08-15

- **`--kol-gap-wall-grid` (24px) / `--kol-gap-wall-list` (8px)**: the wall
  gaps get the same treatment `--kol-pad-card-*` got, for the same reason: the
  two numbers were re-typed as a ternary at NINE call sites (kol-monitor
  HomePage ×2 and LibraryPage ×2, MediaLibrary, kol-website Work, both foundry
  grids, StackLatest), and a value repeated nine times has already drifted
  somewhere.

  Two rungs because a wall of CARDS and a stack of ROWS want different air:
  cards are objects with their own edges and need separating; rows are lines in
  a table and 24px between them reads as a broken list. PX, not rem: a gap is
  a layout measure, not type.

## 0.46.1: 2026-08-15

- **`.kol-row` / `.kol-card-plate` step on a CONTAINER query, not the viewport.**
  Same reasoning the card-wall law already gives: the shell rails eat width that
  viewport breakpoints cannot see, so a row inside a 700px panel on a 1600px
  screen was taking the desktop step and overflowing. `768` is still the ruled
  `md` rung, only what it measures changed. `.kol-collection-item` is the query
  container.

## 0.46.0: 2026-08-15

- **`.kol-media-zoom`**: the hover zoom, a state the house serves on
  image-led cards: the artwork creeps to 1.06 inside its own frame over 600ms
  while the frame holds still. Keyed off the CARD's hover, not the media's,
  because the whole tile is the affordance. Transform only: the one property
  that scales without relayout, so a wall of these cannot thrash the grid.
  Reduced motion switches it off entirely.
- **`.kol-row--divided`** and a `transparent` fallback on `--kol-row-border`.
  A variant with no frame published no border variable, and
  `border-color: var(--undefined)` is invalid at computed-value time: it
  resolves to `unset`, which INHERITS, which is currentColor. That is how the
  `default` row's hairline divider rendered as a solid white rule.

## 0.45.0: 2026-08-15

- **`.kol-expand` / `.kol-expand-content`**: the house expand, as chrome. A
  collapsed control opening to its field (the search glyph widening into an
  input) was hand-written inline in TWO components with the same three
  declarations, which is how the curve came to be hardcoded in seven places.
  The staggered durations ARE the character of the move: the box travels
  longest (600ms), its fill settles sooner (400ms), the content inside arrives
  last and quickest (300ms) so it does not smear across the widening box. The
  width VALUE stays inline: that is per-instance data, not chrome.

## 0.44.0: 2026-08-15

**The house curve is no longer expo.** `--kol-ease-house` was
`cubic-bezier(0.16, 1, 0.3, 1)`: easeOutExpo, which spends ~90% of its
distance in the first fifth of the duration, so every motion in the system read
as instant regardless of the duration it carried. It is now
`cubic-bezier(0.4, 0, 0.2, 1)`, balanced. **This changes the feel of every
animation reading the token.**

- **`.kol-inline-control`**: ONE rest tone for every inline control
  (`oq-64`). They part on HOVER: a neutral control lifts to `oq-96`, and yellow
  belongs to the accent alone (`--accent`), on hover and on its on-state.
  Spending the accent on every hover left the on-state nothing of its own.
- **The star's two states are TWO GLYPHS**, not one glyph and a fill. `star`
  stays stroke-only and `star-solid` is its filled twin; a control with an
  on-state names both. Filling the shared `star.svg` and unfilling it in CSS was
  tried and reverted: a glyph that ships filled renders filled in every
  consumer that never asked for a state, and the DS cannot see those.
- **`.kol-content-hover` / `.kol-content-hover-frame`**: the content family's
  hover step, driven by per-variant custom properties. Border is its own class,
  not a fallback off the background one: an undefined var in a `border-color`
  declaration resolves to `unset`, which inherits and quietly repaints a border
  nobody asked to move.
- **`.kol-card-drawer`**: the work card's caption plate.
- **`.kol-row` / `.kol-card-plate`**: box values as custom properties with one
  `md` media query, so a per-variant responsive step exists at all (Tailwind
  cannot generate an `md:` variant from package source).

> **Gap:** 0.6.0 → 0.40.0 shipped without entries (that history lives in the repo's
> session logs). Resumed 2026-08-14, from here every publish adds an entry, and
> breaking or global-surface changes (token renames, default flips, new bare-element
> rules) are flagged **BREAKING**.

## 0.43.1: 2026-08-15

### Patch Changes

- **`.kol-section--divided` pads in px, not rem.** It shipped reading
  `var(--kol-spacing-5)`, and that scale is defined in rem. Spacing in the
  component sheets is px (`.kol-tag--sm`, `.kol-sidenav-group` and every
  `.kol-control-*` size set it directly) so the token was the outlier here.
  Now `padding-top: 20px`. Same rendering at the default root size; no rem
  scaling under a user font-size change.

## 0.43.0: 2026-08-15

### Minor Changes

- **Card padding tokens**: `--kol-pad-card-{sm,md,lg}` (12/16/24), flat,
  stepped by the card's `size` prop, never by breakpoint (content-card ruling).
- **The house curve is a token**: `--kol-ease-house:
  cubic-bezier(0.16, 1, 0.3, 1)`; it was hardcoded in 5 files and is the curve
  the cards actually use. Curve only, pairs with any duration.
- **`.kol-sans-display-03` ships**: the deferred class found its consumer:
  ContentText's `work` row title (the ruled size-only step from display-02).
- **`.kol-collection-item`** + `kol-collection-in` keyframes: the enter
  stagger owned by `ContentCollection` (organisms sheet).

**Also in this version: the kol-fxr ticket batch** (separate work riding the
same unpublished bump):

- **`--kol-focus-ring-quiet`**: the focus system had a token that only half
  the rules read. `.kol-btn` / `.toggle-switch` / `.focus-visible:ring-focus`
  read `--kol-focus-ring`; the nav rails and the segmented cell hardcoded their
  colours. So a consumer setting `--kol-focus-ring: transparent` lost button
  rings and kept rail rings: a half-working off switch, which is why kol-fxr
  wrote local CSS (`FocusRingsInConsumers`).

  Now the pair is the switch: `--kol-focus-ring` is the loud 2px ring,
  `--kol-focus-ring-quiet` the 1px inset one for dense rows. Set both to
  transparent and the system is genuinely off, with no `outline: none` in
  consumer CSS. **Every focus rule in the theme now reads one of the two, no
  hardcoded focus colours remain.**

  Defaults reproduce today's values exactly, so **nothing moves visually**.
  Both rings are white: `--kol-accent-primary` resolves to
  `--kol-surface-on-primary`, so the two differ in weight, not hue.

- **`.kol-sidenav-link:focus-visible`**: the rail leaf had no focus treatment
  at all, only `.is-active` and its dot, so it fell through to the browser's
  default ring (reported as "a weird highlight bug"). Now 1px inset, matching
  its sibling `.shell-nav-item` rather than `.kol-btn`'s offset ring, which
  blooms outside a dense nav row.

- **`.kol-section--divided`**: the between-siblings hairline for stacked
  inspector sections; pairs with `Section`'s new `divided` prop. `+` cannot be
  expressed as a utility class, which is precisely why every consumer had to
  invent a hook class and retype the rule.

- **`.kol-placeholder`**: the suppression half of the placeholder gate, in
  utilities rather than a component sheet because a consumer puts it on its own
  prose. Written as `:root:not([data-kol-placeholders])` so the element keeps
  whatever display it had instead of being forced back to `block` on reveal.

## 0.42.2: 2026-08-15

### Patch Changes

- **`kol-sources.css` works under pnpm.** Every `@source` path in the manifest,
  not just the missing kol-shell line 0.42.1 added, resolved to nothing under
  pnpm, silently: Tailwind resolves the file to its `.pnpm` store realpath, where
  only kol-theme's own dependencies are siblings, and kol-theme depends on none
  of the packages it sources. The docstring's "sibling package paths work from
  inside node_modules" claim was true only for npm/yarn's flat tree. Found by
  kol-mirror's kol-shell adoption (ShortcutsOverlay labels glued to keys:
  `contents` never emitted).

  Every package now carries **two** lines: the flat-tree path (npm/yarn) and a
  five-up store walk to the consumer's `node_modules/@kolkrabbi/*` (pnpm,
  verified against a live store). A path that doesn't exist matches nothing, so
  one of each pair is inert on any layout and npm/yarn consumers are unregressed.
  kol-mirror can delete its local `@source` workaround on bump; other pnpm
  consumers get the other eleven packages' utilities back without knowing they
  were gone.

## 0.42.1: 2026-08-15

### Patch Changes

- **`kol-sources.css` gains `@source "../kol-shell/src"`.** kol-shell 0.1.0
  shipped (2026-08-14) without its manifest line: the exact silent footgun the
  manifest exists to prevent, and its header even says new raw-JSX packages get
  their line added DS-side. Every kol-shell adopter hit unstyled chrome (Tailwind
  silently skips the package's utilities); kol-monitor found it as a
  shortcuts-overlay with labels glued to keys and worked around it with a local
  `@source` line. Delete that consumer line on bump: the manifest carries it now.

## 0.42.0: 2026-08-15

### Minor Changes

- **`.kol-feature-split-visual.is-hoverable`**: the media zoom for FeatureSplit's
  visual column, opt-in via the component's new `mediaHover` prop. Same 1.03 /
  300ms / `prefers-reduced-motion` treatment as the CardFeatureItem zoom
  (CardFeatureHoverZoom, 2026-08-12), so the estate has ONE motion vocabulary
  rather than a per-section re-decision, which is how kol-website's HomeFoundry
  hover stayed silently broken for months. Motion chrome is DS CSS, never a JSX
  utility (the ComponentTailwindSourceTrap law).

## 0.41.0: 2026-08-14

- **BREAKING:** `@font-face` URLs moved `/fonts/Right-Grotesk/` → `/fonts/right-grotesk/`
  (all 98 static srcs in `kol-typography.css`). Consumers must rename their
  `public/fonts/Right-Grotesk/` folder to `right-grotesk/` on this bump: one
  coordinated wave, no fallback at the old path.
- Dropped the two `"Right Grotesk Text"` `@font-face` declarations, no token, no rule,
  nothing ever set the family, so browsers never downloaded the files. Re-add the day
  something renders with it.
- New `kol-components-shell.css`: chrome for `@kolkrabbi/kol-shell` (the app-shell set):
  `--kol-shell-rail-width` / `--kol-shell-page-pad` tokens, `.kol-shell-rail` geometry
  at the sticky z-tier, and the rail-scoped active-state ruling (2026-08-12): ink
  `--kol-oq-96` every state, `aria-current="page"` = the `--kol-oq-04` hover wash held
  on. Scoped to `.kol-shell-rail`: the global `.kol-btn-nav[aria-current]`
  brightness-only rule (site navs, 0.11.7 ruling) is untouched. Plus
  `.kol-shell-card-preview--{natural|compact|cover}` fits from monitor's local CSS.

## 0.6.0

### Minor Changes

- 8b4c850: Chrome law: every control references the Button, two variants (primary; outline = always secondary), button size scale (26/32/40). Old variant names are aliased, nothing breaks.

  - **Dropdown**: trigger now emits `kol-btn kol-btn-{primary|outline} kol-btn-{size}` (fills/hover/active/focus come from the button rules; inline-style chrome removed per the theme-CSS rule). Open state is fused: primary panel continues the trigger fill (no border, no gap, hairline divider inside), outline panel carries the trigger's border. Big per-size radii (14/22/24) replaced by `--kol-radius-sm`; type pairing corrected to mono 12/14/16; chevron sizes aligned to button icon sizes. Variant aliases: `default`→primary, `subtle`→primary, `minimal`→outline.
  - **Input**: `ghost` folds into `outline` (alias kept): one secondary treatment. `.kol-control--ghost` CSS retained but deprecated.
  - **Textarea**: resize is real now: the `resize-grip` icon (kol-icon-set-v1) is the actual drag handle (JS corner drag, both axes, min 120×40). Native `resize` stays off: Firefox's built-in grip can't be hidden any other way, so this is the only route to one identical grip in every browser. Previously a decorative icon sat over `resize: none`: an affordance that didn't exist.
  - **Input/control**: `.kol-control--outline` border moves `fg-16` → `oq-16` (opaque), matching the button outline.
  - **ToggleSwitch**: rewritten: **bare by default** (label + track, no box); `primary`/`outline` shell variants at exact button geometry; new `size` prop (sm/md/lg) scales shell and track; on-state = inverted ink (matches `.kol-btn-pressed`); focus ring added; the auto-uppercase label removed (no-auto-casing rule). Aliases: `plain`→bare, `default`→outline.

### Patch Changes

- 8b4c850: Button states rebuilt on the opaque (`oq`) tier, interactive fills never go see-through over content again. The reported bug: every filled `.kol-btn` variant swapped its solid fill for a translucent `fg-*` wash on hover (primary 92% transparent, secondary 80% + an ink swap, accent 20% via the `--kol-accent-primary-strong` token), so buttons over images vanished on plain desktop hover.

  - Hover fills swapped to married opaque stops: primary `oq-08`, outline `oq-02` (border `oq-16`), ghost `oq-04` (label `oq-48`); secondary hovers on the inverse tier (`oq-inverse-40`, label stays light, no ink swap); `--kol-accent-primary-strong` is now an accent-based opaque mix.
  - New `:focus-visible` ring (2px `--kol-focus-ring`, offset 2): previously no focus style existed.
  - New `:active` press states: one stop past hover per variant (primary `oq-16`, secondary `oq-inverse-48`, accent 70% mix, outline/ghost `oq-08`).
  - `.kol-btn-pressed` (toggle-on) is now solid inverted ink instead of a faint translucent wash.
  - Same opaque treatment for sibling chrome that shared the translucent-fill idiom: `.tag-control` hover/active (`oq-12`), `.toggle-switch-indicator` track (`oq-16`), `.kol-control--ghost` resting fill (4% black baked onto the surface).
  - The `@media (hover: hover)` touch guards from the earlier cut of this changeset remain.

- 8b4c850: Slider collapsed to one bare row, the `minimal` look is now the only slider. The component mapped `variant="minimal"` (the dominant real usage) to `.control-slider-minimal`, a class no CSS defined, so those call sites rendered with no container layout and leaned on their parent to compensate. The `variant` prop is gone; every Slider now resolves to the bare `.control-slider` inline row (label, track, editable readout) and finally gets its intended layout. Bordered `default` and chip `subtle` variants removed. Passing a `variant` is a harmless no-op for back-compat.

## 0.5.0

### Minor Changes

- d194686: `SegmentedToggle` sizes now mirror `Button` exactly. Each size shares the matching `.kol-btn-{sm,md,lg}` cell padding and mono type, so a segmented strip lines up with a Button of the same size:

  - `sm`: 26px, mono-12 (was 16px with no type, the old icon-only variant)
  - `md`: 32px, mono-14 (was 26px, mono-12, the wrong-looking text)
  - `lg`: 40px, mono-16 (new)

  The fixed-height model is replaced by padding-driven height in kol-theme (`.kol-seg` hugs content; `.kol-seg--sm/--lg` set cell padding). Existing `sm`/`md` consumers will see the taller, correctly-typed sizes.

## 0.4.0

### Minor Changes

- 8448e47: All KOL-shipped rule CSS now lives in the `components` cascade layer (theme barrel imports via `layer(components)`, `kol-framework.css` wrapped in `@layer components`). Under Tailwind v4's layer order (`theme, base, components, utilities`) consumer utility classes can now always override KOL chrome: previously every kol-\* rule silently beat every utility because unlayered CSS wins over all layered CSS. Tokens-only files (`kol-brand-color.css`) and `@theme` blocks are unaffected. No import-order changes required in consumers.

## 0.3.0

### Minor Changes

- d3b4398: Monorepo-batch P0, shared primitives: `EmptyState`, `OverlayGlassPanel`, `Figure` atoms; `MediaViewer` organism (the one fullscreen paged viewer, composed on FullscreenOverlay); hooks `usePrefersReducedMotion` (DS-wide motion gate) and `useTilt` (the one tilt hook); `resolveCssVar`/`resolveCssColor`/`isLight` color utils. New peer deps on kol-component: `framer-motion`, `gsap`, `hls.js`. Theme: Figure caption chrome (`kol-prose-figure`, `kol-caption-*`).
- d3b4398: Monorepo-batch P1, clean singles: atoms `AssetGrid`, `CurveOverlay`, `DocsToc`, `HlsVideo`, `PriceDisplay` (fixes the source's ignored-currency bug), `ProsePreview`, `RotaryDial`, `TypeSample`, `TypeSpecCard`; molecules `ShapeDropdown`, `SpecList`, `TabsRow`; organisms `ErrorBoundary`, `FeatureSplit`. Button gains additive `iconComponent` (icon-registry seam) and `pressed` (aria-pressed toggle) props. Theme: `.kol-btn-pressed`, type-kit sample/spec chrome, `.kol-feature-split-*`.
- d3b4398: Monorepo-batch P2, shell set + framework reconciles: new `SearchInput` atom, `ShellDrawer` + `ShellSearchOverlay` molecules, `ShellHeader` framework chrome. Additive merges into existing framework components: `PortalFooter` (brand/columns/socials/note slots), `AppShell` (header/footer slots + `ShellTocContext`/`ShellTocCollapsedContext` + xl TOC rail), `SideNav` (onNavigate/controlled-collapse/collapsibleSections/isActive seams). `PageSection` verified already-equivalent, no change.
- d3b4398: Monorepo-batch P3, layout/marketing organisms: `FullBleedHero` (hero-family base; StudioHero folded in as the video capability), `FramedMediaBand`, `CardFeatureItem` + `FeaturesCardSection`, `CtaGlobal`, `NewsletterBand`, `BentoCard` (useTilt + media sniffer), `FeaturedCarousel`.
- d3b4398: Monorepo-batch P4, effects (all prefers-reduced-motion gated): `TiltCard`, `AnimatedTitle` (gsap ScrollTrigger), `TextPressure` (variable-font), `AsciiCursor`, `ColorLoader` + `LoaderOverlay`.
- d3b4398: Monorepo-batch P5 (color kit: `SpectrumControls` (HSV picker family) HueStrip/SBSquare/WheelTriangle + composed, useId'd SVG ids), `SwatchControls` (+ EyeDropper), `ColorInputRow` (merges ColorField + SwatchRow), `ColorRamp` (merges Ramp), `SpectrumGrid`. All color-doc widgets share the `resolveCssVar`/`isLight` utils.
- d3b4398: Monorepo-batch P6–P10, five full-apparatus SETS + their member components (each set is a live page under `/sets/*` in the showcase):

  - **P6 stack (blog/CMS):** `ArticleCard` (default/hero/mini, 6 dupes → 1), `ArticleHeader`, `ImageBlock` + `VideoBlock` (on the Figure atom), `PortableTextRenderer`, `StackHero` (on FullBleedHero).
  - **P7 work (portfolio):** `WorkCard` (on TiltCard), `WorkListItem`, `WorkViewToggle`, `GalleryCarousel` (Carousel + MediaViewer), `ParallaxShelf`.
  - **P8 prints (store):** `ProductDetailLayout` (slot skeleton), `DiagonalMarqueeRiver`, `ScrollDriftGallery` (gsap, reduced-motion gated).
  - **P9 foundry (type specimen):** isolated under the new `@kolkrabbi/kol-component/foundry` subpath: `SpecimenSectionHeader`, `GlyphMetricsGrid` (opentype.js metrics), `VariableFontSection`, `TypefaceHero`, `TypefaceStyleSection`, `FontPreviewSection`, `FoundryCharacterSets` + `useAxisAnimation` hook. `opentype.js` added as an optional peer dep.
  - **P10 editor:** `Canvas` (1080-virtual coordinate contract), `SelectionOverlay`, `EditorShell`, `AlignmentGrid`.

## 0.2.0

### Minor Changes

- fa8ce05: New `CopyButton` atom, the copy-to-clipboard chip (clipboard icon + Copy/Copied swap, 1.8s reset, silent on blocked clipboard) extracted from CodeBlock's inline button so it's a logged atom before being lifted into composites. `CodeBlock` now nests it. Chip look lives in kol-theme (`.kol-copy-btn`); kol-framework's `.kol-codeblock-copy` slims to positioning only. Props: `text` (string or thunk), `label` (false = icon-only).
- fa8ce05: `SegmentedToggle` renders its real chrome again in every consumer. The container/cell look moved out of Tailwind utility classes (which never generate from package sources: consumers saw jammed labels with no border) into `.kol-seg` / `.kol-seg-cell` in kol-theme's molecule CSS, including padded cells. A11y upgrade rides along: `radiogroup`/`radio` semantics with a roving tabindex, ←→/↑↓ arrow-key selection, and a `:focus-visible` outline; new optional `ariaLabel` prop names the group. `aria-pressed` is replaced by `aria-checked`.

## 0.1.1

### Patch Changes

- fcfa14c: Fix `repository.url` to `github.com/Tor-Grimsson/kol-ds` (and the component README usage link). Corrects the npm "Repository" link that pointed at a nonexistent repo in 0.1.0.

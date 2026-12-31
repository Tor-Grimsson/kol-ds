---
title: Retirements
type: reference
status: active
created: 2026-08-26
updated: 2026-12-31
audience: internal
description: Every shipped alias and when it drops
tags:
  - domain/release
  - audience/agency-internal
  - provider/npm
related:
  - "[[../../documentation/00-overview/09-what-checks-see|what checks see]]"
  - "[[INDEX|release pipeline]]"
  - "[[02-shipped-packages|shipped packages]]"
  - "[[05-button-move|button move]]"
  - "[[../10-figma/15-sync-table|sync table]]"
  - "[[../../documentation/03-components/06-content-card-system|content card system]]"
  - "[[../../documentation/04-compositions/16-app-anatomy|app anatomy]]"
---

# Retirements

Every alias the packages ship: an old name kept so a consumer's next bump does not break, with its replacement and the date it was deprecated. **This table is enforced, not remembered:** `pnpm validate:retirements` reads the barrels, and `pnpm retirements` prints who in the estate still imports each one.

**kol-atlas is off the consumer list** (2026-12-25, his ruling in that repo): it is frozen on the versions it has pinned and follows no release. No release or rename ticket goes to it, and no alias waits on it before it drops. The scripts skip it (`FROZEN` in `scripts/lib/consumer-roots.mjs`).

## Rules

- **R1**: every alias the barrels ship has a row here, and every row names an alias the barrels still ship. No unlisted alias, no ghost row.
- **R2**: an alias is **dropped when no repo imports it**, decided by grepping the estate (`~/dev/projects/kol-*` + this repo's apps), never by waiting for a major.
- **R3**: an alias older than **30 days** that nobody imports is drop-ready, and the gate **fails** until it is removed: drop the export, quarantine the file, BREAKING-flag the changelog, delete the row.
- **R4**: **an alias may not gain behaviour.** A changelog entry dated after the alias's `since` that names it and is not its drop fails the gate: features go on the replacement, the alias only ever drops. (2026-08-27: three tickets shipped features on `ListingCard` (frame, zoom, a hero rung) because nothing connected "on the ledger" to "being worked on". Enforced for entries from 2026-08-28.)
- **R5**: **a kol-theme class never leaves without an alias.** A `kol-*` class on `scripts/theme-classes-baseline.json` that is gone from the theme fails the gate, unless it was an alias there (that is its drop). A rename keeps the old name for the window, as `/* @deprecated YYYY-MM-DD → new */` over its own rule or `/* alias */` beside the new selector, with its row here. `node scripts/validate-retirements.mjs --write-classes` rewrites the baseline after a release or a drop. (2026-12-04, ContentCardClassRenameAnnounced: the 11-29 rename took `kol-content-card--kolbox` out with a row and a BREAKING line but no alias, and kol-fxr's file cards lost their corners, line and type with nothing failing.)

What counts as an alias is detected from source: a barrel line exporting one default under two names, an export whose file (or whose own JSDoc) opens with `@deprecated`, or a kol-theme CSS class whose rule sits directly under a `/* @deprecated YYYY-MM-DD → replacement */` line, so nothing already shipped is missed. A CSS alias counts as used wherever the class string appears in a code file.

## Aliases

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `OutputFrame` | shell | `<Output floating aspect="auto" ground="black">` (kol-component): `onGo` is `onClick`, `label` is the whole name, and `corner`, `storageKey`, `resize`, `handles` and the resize's `aspect` go in `floating` (plan-2026-12-31-fills-effects-tuner 7.3). kol-monitor imports it | 2026-12-31 |
| `GrowthLineStage` | component | `LoaderGrowth`, the same props: it is the app loader's growing line, and the name says so. `apps/layouts` moved; kol-atlas names it in a comment only and is frozen | 2026-12-31 |
| `FileTable` | component | `FilesList`, the same props: it is the file list beside `Files`, not a table (plan-2026-12-30 7.2). kol-fxr and kol-monitor import it | 2026-12-30 |
| `CollectionTable` | component | `CmsCollection`, the same props: it is the whole set, the table and the editor at its side (plan-2026-12-30 8.3) | 2026-12-30 |
| `CatalogHome` | shell | `ChassisHome`, the same props: the Chassis's two parts say Chassis (plan-2026-12-30 8.2). kol-fxr, kol-monitor and every Chassis app import it | 2026-12-30 |
| `EditorShell` | component | `ChassisEditor`, the same props (plan-2026-12-30 8.2) | 2026-12-30 |
| `AppShell` | shell | `<AppClassic step="frame">`, the same props (plan-2026-12-29-everything-left 3.1) | 2026-12-29 |
| `AppHub` | shell | `<AppClassic step="pages">`, the same props (plan-2026-12-29-everything-left 3.1) | 2026-12-29 |
| `AppStudio` | shell | `<AppClassic step="studio">`, the same props (plan-2026-12-29-everything-left 3.1) | 2026-12-29 |
| ControlKnob's `variant="dial"` | hardware | `variant="flat"`, which it draws, warning once; a number for `size` takes the nearest of `xs`, `md`, `lg` (plan-2026-12-20-finish-page-and-sync 8.3) | 2026-12-20 |
| ControlSlider's `variant="range"` and `variant="single"` | component | `knobs={2}` and `variant="simple"`, warning once (8.3) | 2026-12-20 |
| `kol-control-gradient-dot` | theme | `kol-overlay-mark` (drawn by `OverlayMark`) | 2026-12-31 |
| `kol-mesh-point` | theme | `kol-overlay-mark` (drawn by `OverlayMark`) | 2026-12-31 |
| `kol-expand` | theme | `kol-motion-open` | 2026-12-21 |
| `kol-expand--open` | theme | `kol-motion-open` | 2026-12-21 |
| `kol-expand-trigger` | theme | `kol-open-trigger` | 2026-12-21 |
| FieldPair's `fields` | component | `<InputGroup variant="linked" link={false}>` with two Inputs | 2026-12-20 |
| `kol-copy-btn` | theme | nothing; a Button at `xs` is 24 in an Input | 2026-12-21 |
| `kol-inline-control` | theme | `<Button variant="ghost">` | 2026-12-21 |
| `kol-inline-control--on` | theme | Toggle with a `color` | 2026-12-21 |
| `kol-media-control--pressed` | theme | `[data-confirmed]`, which Button sets while its tick shows | 2026-12-21 |
| `home-nav`, `file-nav`, `folder-nav` and their `-solid` icons | icons | `home`, `file`, `folder`: the same drawing, one name (plan-2026-12-30 8.1). kol-fxr and kol-monitor name them | 2026-12-30 |
| `preview`, `preview-pause` and their `-solid` icons | icons | `<IconLoader name="play" scale="large">`, `pause` the same; never released | 2026-12-20 |
| `kol-btn-quiet` | theme | `kol-tone-ghost`: a quiet button is a ghost one (plan-2026-12-19-button-seven-looks 2.2) | 2026-12-19 |
| Button's looks `nav`, `control` | component | `variant="ghost"` (plan-2026-12-19-button-seven-looks 1.4, 1.6); `.kol-btn-nav` stays in the theme until they drop | 2026-12-19 |
| Button's looks `link`, `disclosure` | component | `variant="text"` (1.1) | 2026-12-19 |
| Button's look `destructive` | component | `variant="danger"` | 2026-12-19 |
| Button's look `field`, with `muted` | component | `RailFieldButton` (1.2) | 2026-12-19 |
| Button's looks `tab`, `tab-filled` | component | Toggle, ToggleGroup, TabsRow or MenuTrigger (1.3) | 2026-12-19 |
| Button's looks `bare`, `plain` | component | `ButtonBase` (1.6) | 2026-12-19 |
| Button's `tone`, ButtonSplit's `tone` | component | `variant`: `primary`, `secondary`, `sunken`, `inverse` are `primary`; `inverted` is `inverse`; the rest by name (1.5, 6.2) | 2026-12-19 |
| Toggle's `filled`, `plain` | component | `variant="primary"`, `variant="plain"` (6.7) | 2026-12-19 |
| Button's `pressed`, `selected` | component | `Toggle`; `aria-expanded` on a button that opens something (2.4, 2.5) | 2026-12-19 |
| Button's `quiet`, `narrow` | component | `variant="ghost"`; the size's own space at the sides (2.2) | 2026-12-19 |
| ButtonSplit's `variant="joined"`, `joined` | component | nothing: `onMenu` alone says the menu is yours (5.2) | 2026-12-19 |
| ButtonSplit's `icon` | component | `iconLeft`, as on Button | 2026-12-20 |
| ButtonSplit's `iconOnly`, with `filled`, `pressed`, `variant="tool"` and `"action"` | component | `ToolSplit` (5.2) | 2026-12-19 |
| ButtonGroup's `layout` | component | `direction`, `wrap`, `columns` or `variant="icons"`; with a `value`, ToggleGroup (5.2) | 2026-12-19 |
| ButtonGroup's `tone="sunken"` | component | ToggleGroup (5.2) | 2026-12-19 |
| Dropdown's `tone="primary"` with `fused={false}` | component | `variant="primary"` (7.5) | 2026-12-20 |
| ToolRail's `variant="dock"` | shell | `variant="tools"`, the default (7.6, 8.4) | 2026-12-20 |
| ToolRail's `labels` | shell | `variant="labels"` (8.4) | 2026-12-20 |
| ToolRail's `size` | shell | nothing: each variant has one size (8.4) | 2026-12-20 |
| Stepper's `layout="inline"` | component | nothing: it is the only Stepper (8.3) | 2026-12-20 |
| Stepper's `layout="stacked"` | component | `<Input stepper>`, with `min`, `max`, `step` and `options` (8.3) | 2026-12-20 |
| ToggleGroup's `track`, `icons`, `multiple` | component | nothing for `track`; `variant="icons"`; `variant="multiple"` | 2026-12-19 |
| classes `kol-color-row-field`, `kol-color-row-hex`, `kol-color-row-rule`, `kol-color-row-unit` | theme | `kol-input-group`, `kol-input` and `kol-input-suffix`: the row is an `InputGroup` (8.3); the published rules are kept for markup of your own | 2026-12-20 |
| `--kol-radius-13` | theme | `--kol-radius-12` | 2026-12-16 |
| `--kol-font-family-sans-narrow` | theme | `--kol-font-family-sans-semicondensed` | 2026-12-16 |
| `--kol-font-family-sans-compact` | theme | `--kol-font-family-sans-set` | 2026-12-16 |
| `--kol-font-family-sans-tight` | theme | `--kol-font-family-sans-condensed` | 2026-12-16 |
| `PageHeader` from `@kolkrabbi/kol-shell` | 2026-09-03 | import it from `@kolkrabbi/kol-component`, same component, same props, plus `register` | moved, not aliased: shell peers on component so every consumer already has it (page-header-one-masthead) |
| Folio `dashboard` prop and `/dashboard` | folio | `workbox` and `/workbox`: the to-do and planning place is the Workbox; the old prop still mounts it and the old route redirects (plan-2026-12-13-component-families 5.3), unless a page of the host's is at `/dashboard` (kol-folio 0.9.0) | 2026-12-13 |
| LabeledControl `inline` | component | `horizontal`, the same boolean, the same render: true, the label beside the control; false, above it (plan-2026-11-12-float-rails-figma W7.1, *"this is obviously horizontal and this vertical"*) | 2026-11-12 |
| Dropdown `variant="raised"` | component | `tone="primary"`: it pointed at `tone="faint"`, which drew primary and dropped 2026-12-28; the variant only ever differed by colour | 2026-10-31 |
| `kol-component/utilities/FullscreenOverlay` (deep path) | component | `kol-component/molecules/FullscreenOverlay` or the barrel: moved with CloseButton (it composes one; a utility may not import a molecule); kol-website and media-fixture import the old path | 2026-11-07 |
| `kol-component/utilities/LoaderOverlay` (deep path) | component | `kol-component/molecules/LoaderOverlay` or the barrel: moved with FullscreenOverlay, which it wraps | 2026-11-07 |
| `MediaPicker` (the alias) | component | `MediaLibrary variant="modal"`; dropped 2026-12-06, nothing imported it, and the name went to fxr's Media window (`organisms/MediaPicker.jsx`) | 2026-08-01 |
| Input's and Textarea's `filled` | component | `variant="primary"` | 2026-12-20 |
| Dropdown's `iconOnly` | component | nothing: an icon that opens a list is a Button with a Menu. It warns and draws the word | 2026-12-20 |
| Dropdown's `multiple` and `label` | component | `MenuSelect` with checkbox rows: a menu button whose rows stay open. It warns and still works | 2026-12-20 |

## Dropped

On 2026-12-20 every old component name left at once, on his word ("we are REMOVING"). The files are in `_local/retired/305-old-names/`. A repo that still uses one switches when it takes the release; the replacement is beside the name.

| Package | Name | Replacement |
|---|---|---|
| component | `ProsePreview` | nothing: `MarkdownBody` on the Rich text page shows the same blocks. Dropped 2026-12-30 with no window, nothing imported it (plan-2026-12-30 5.2); `_local/retired/425-three-unused-parts/` |
| component | `SectionCardItem` | nothing: `Card` and `CardSection`. Dropped 2026-12-30, the same |
| framework | `WebsiteFooter` | nothing: `WebsiteLayout` draws its own foot; a Banner part is to take the one-row job. Dropped 2026-12-30, the same |
| component | `Knob` | `ControlKnob` (kol-hardware), same props |
| hardware | `IconButton` | `LedKey`, same props |
| hardware | `IconButtonSelect` | a css grid around `LedKey` |
| hardware | `Toggle` | `LedToggle`, same props |
| workshop | `RailRow` | `NavRow` (kol-component): `to` is `href` with a router `linkComponent`, `active` is `selected`, the children are `label` |
| workshop | `RailSection` | `NavRow` with its rows as children: `level={1}` is `heading`, `collapsed` is `open` turned round |
| component | `Field` | `<LabeledControl size="md">` with `label`, `description` and `error` |
| component | `FieldLabel` | LabeledControl's `label` |
| component | `FieldDescription` | LabeledControl's `description` |
| component | `FieldError` | LabeledControl's `error`, or Input's |
| component | `FieldContent` | LabeledControl with `controlFirst`, or `align="end"` |
| component | `SettingsRow` | `<LabeledControl align="end">`, or `align="fill"`; `stack` is `horizontal={false}` |
| component | `SettingsSwitch` | `<Switch size="sm">`; `on` is `checked`, `label` is `aria-label` |
| component | `SettingsChoice` | `<MenuDropdown className="w-full">` |
| component | `SearchInput` | `<Input type="search">`; `shortcutHint` is `shortcut`, `expandedWidth` is `width` |
| component | `PasswordInput` | `<Input type="password">` |
| component | `InputMode` | `<InputGroup>` with an Input and a Menu |
| component | `DropdownStepper` | `<InputGroup>` with a Button, a MenuDropdown and a Button |
| component | `RailField` | `<Input scrub onCommit={onSum(fn)}>` |
| component | `RailFieldMode` | `<InputGroup>` with an Input and a Menu |
| component | `CopyButton` | `<Button iconOnly="copy" confirmIcon="check" onClick={() => copyText(text)}>` |
| component | `CloseButton` | `<Button variant="ghost" iconOnly="x" aria-label="Close">`; with no fill on hover, `variant="text"` |
| component | `ActionButton` | `<Button iconOnly confirmIcon>`; one that stays on is a Toggle; over a photo it is `variant="primary" size="md"`, in a row `variant="ghost"` |
| component | `RowMenuButton` | `<Button iconOnly="more">` where `useCoarsePointer()` is true |
| component | `MobileActionsPill` | two Buttons in a ButtonGroup; the second opens the menu |
| content | `WorkViewToggle` | ToggleGroup, with a search Input beside it |
| component | `QuantityInput` | `<Stepper icons={['minus', 'plus']}>`, which it draws; its pills are gone |
| component | `ButtonDisclosure` | `<Button variant="text" iconLeft="chevron-down" aria-expanded={open}>`, which it draws (plan-2026-12-19-button-seven-looks 1.1) |
| component | `Link` | `<Button variant="text">`, which it draws (1.7) |
| component | `ColorSwatch` | `Swatch`: the same component, same props; the short name (plan-2026-12-16-small-kol-code 2.16) |
| component | `EyedropPick` | `Eyedropper`: the same component, same props; the short name (2.16) |
| component | `PaletteBody` | `PaletteGenerator`: the same component, same props; the short name (2.16) |
| component | `MenuDatePicker` | `DatePicker`: the same component, same props; the short name (2.16) |
| component | `ToggleCheckbox` | `Checkbox`, the same component, same props (2.9: *"make it short, Checkbox, Switch, Progress yes"*) |
| component | `ToggleSwitch` | `Switch`: the same component, same props (2.9) |
| component | `ProgressBar` | `Progress`: the same component, same props (2.9) |
| component | `Pill` | `Badge`, draws a Badge: `primary` is `secondary`, `secondary` is `outline`, `inverse` is `default` |
| component | `InTooltipKolbox` | `InTooltip`: the same context, the one Tooltip's (plan-2026-11-29-one-set-fold 1.1) |
| component | `MenuKolbox` | `Menu`: kolbox's menu is the one Menu (`groups`, check, shortcut, tag, flyouts, typeahead are every menu's) and its look the theme's (`--kol-menu-*`) (plan-2026-11-29-one-set-fold W3) |
| component | `MenuFolio` | `Menu`: Folio wears the kolbox theme, and the one Menu draws it (W3) |
| component | `KolboxShell` | `ModalShell` with a `title`: the same shell, same props; the one panel shell under PopoverPanel, ModalShell, ModalDialog and useModal (plan-2026-11-29-one-set-fold 1.3) |
| workshop | `ShellSidebar` | `ShellRail`, the same component, same props (a rail is a rail: "if it comes to view form the sides ITS RAIL") |
| icons | `Icon` | `IconLoader`: the same component, same props; kol-component re-exports both names Still imported 2026-12-13 by kol-atlas, kol-fxr, kol-hq, kol-mirror, kol-monitor, kol-website and kol-chess (tickets `OldNamesIconMenuRow`); iMac-only repos unchecked. |
| component | `Dialog` | `ModalDialog`, the same component, same props (a family leads with its word: Modal) |
| component | `ControlSection` | `LabeledControlSection`, the same component, same props and fold; named `ControlSection` on 2026-12-13 (component-families 5.1) and named back the same day on his word: *"I only know it as LabeledControlSection"* (plan-2026-12-13-chess-ui-match 2.1) |
| component | `RecordManager` | `CollectionTable`: the same component, same props; a table after Framer's CMS with its edit panel (plan-2026-12-13-component-families 6.2) |
| component | `InspectorSection` | `LabeledControlSection variant="inspector"`: the same render (`actions` reads as `end`, both work) (5.1) |
| component | `RailSection` | `LabeledControlSection`: the same component, same props (it has nothing to do with a Rail; "I never approved the rename"). kol-workshop's own `RailSection` is a different, nav component and keeps its name |
| component | `RailRow` | `SettingsRow`: the same component, same props. kol-workshop's own `RailRow` is a different, nav component and keeps its name |
| component | `MenuDropdownItem` | `MenuRow`, same component, same props (the Menu* family, metric Round 4) Still imported 2026-12-13 by kol-fxr and kol-monitor (tickets `OldNamesIconMenuRow`); iMac-only repos unchecked. |
| component | `MenuDropdownDivider` | `<Divider ink="oq" className="my-1">` |
| component | `MenuDropdownNest` | `MenuFlyout`, same component, same props |
| component | `SegmentedToggle` | `TabsRow variant="track" choice` (`options` become `tabs`; `fill={false}` where it hugs its labels). Until callers move it is `ButtonGroup layout="joined"`, which draws that track since 2026-12-15 |
| component | `kol-component/atoms/CloseButton` (deep path) | `kol-component/molecules/CloseButton` or the barrel: the file moved to `molecules/` (it composes Button and IconFrame); the old path is an `exports` alias |
| component | `PageHeader` | `SectionText` with `level` (page, app, section, content): `title` → `headline`, `subtitle` → `body`, `titleClass` → `headlineClass` |
| framework | `SideNav` | `NavRail variant="site"` from kol-component (same props; kol-framework's `SideNav` keeps the react-router read and the ThemeToggle) |
| framework | `SubPageHero` | `PageHero` (`backTo` / `backLabel` kept) |
| framework | `PageLayout` | `SiteLayout`: the same frame, named for the rail variant it frames (`variant="site"`); `AppShell` now aliases `SiteLayout` too |
| component | `TabChips` | `TabsRow variant="chip"` (same props) |
| shell | `TabStrip` | kol-component's `TabsRow variant="text"` (`options` → `tabs`) |
| component | `ShellDrawer` | `Rail` (same props, plus `side="top"`, `mode="push"`, `resizable`) |
| component | `ShellSearchOverlay` | `CommandOverlay` (same props, plus `mode`, `shortcuts`, `currentPath`) |
| hardware | `Fader` | `ControlSlider variant="panel"` (kol-component) |
| hardware | `PanelLabel` | `LabeledControl variant="panel"` (kol-component), same props; `horizontal` is `labelPosition="right"` |
| component | `Canvas` | `CanvasEditor`, same component, same props; the artboard of the canvas family (`CanvasStudio` is the dotted surface, both on `useCanvasViewport`) |
| component | `PanZoomViewport` | `CanvasEditor panEnabled`: the pan and zoom are `useCanvasViewport`'s, shared with `CanvasStudio`; same props on the editor |
| component | `FullBleedHero` | `SectionHero` |
| component | `FeatureSplit` | `SectionSplit` (`flip` → `align="left"`) |
| component | `FeaturesCardSection` | `ContentCollection` |
| component | `CtaGlobal` | `SectionText` with Buttons |
| component | `FeaturedCarousel` | `SectionHero media={[…]}` |
| component | `Section` | `LabeledControlSection variant="inspector"` (was `InspectorSection`) |
| component | `NewsletterBand` | `InputGroup` under a `SectionText` |
| dashboards | `SegmentBar` | `ProportionBar` |
| component | `ControlGradient` | `ObjectControlGradient`, the same props; it also takes `mesh` and `freeform`. Left 2026-12-21 with `Combobox` and `MultiSelect`; their files are in `_local/retired/313-old-names/` |
| component | `Combobox` | `InputSuggest`, the same props |
| component | `MultiSelect` | `MenuSelect` with a radio group per setting |
| component | `VariantsControl` | ToggleGroup rows at the top of the page. Left 2026-12-25 with the four under it (plan-2026-12-25-held-masters, his word: *"it cant be a solution to maintain outdated components because of 2 repos outside of here"*); no window. Files in `_local/retired/318-variants-control/` and `319-float-menu-and-nav/` |
| component, shell | `MenuFloat` | `MenuList`, in a `MenuPanel` or a `Menu`: `sub` is `items`, `title` a `{ heading }` row, `beside={false}` opens a level in place |
| component, shell | `MenuFloatRows` | `MenuList`: `actions` and `items` are `items`, `onPress` is `onClick`. The 44 high rows come from `data-density="phone"` |
| shell | `AppFloatNav`, `APP_FLOAT_NAV_VARIANTS` | `variant="phone" labels` is `PhoneNav`, same props; `transport` and `toolbar` are `Transport`; `dock`, `panel` and `mobile` have none. kol-fxr has a ticket (`AppFloatNavToPhoneNav`) |
| shell | AppShell's `touch="floats"`, `floats`, `navVariant`, `moreItems` | nothing: a phone draws `PhoneNav` |
| component | TabsRow's `variant="stacked"`, `placement`, `shape`, `collapsed`, `onExpand`, `trailing` and the phone pill's props; the `TABBAR_*`, `tabbarPillWidth` and `tabbarPillSlot` exports | kol-shell's `PhoneNav` for a phone's places. Left 2026-12-25 with the three under it (plan-2026-12-25-held-masters 4.2, 4.5, 5.1, 5.2), no window; the files as they were are in `_local/retired/320-hub-and-tabs-code/`. kol-monitor has a ticket (`TabsRowStackedLeaves`) |
| shell | AccountForm's `variant="box"` and `surface` | the form in your own box, as HubLanding draws it on `kol-overlay-surface` |
| shell | HubHome's `signedOut`, `stage`, `chromes`, `signInAction`, `signedOutActions`, `signInForm`, `dockMore` and `surface` | `HubLanding`, the same props without `signedOut` and `surface`. AppHub's `home` is unchanged |
| shell | CatalogPage's `browser`, `sidebar` and `home`, and its `variant="kolbox"` and `"folio"` names | `CatalogFrame`, the same `sidebar` and `home`. kol-fxr has a ticket (`CatalogPageBrowserToCatalogFrame`) |

On 2026-12-25 68 parts left at once, on his go (plan-2026-12-25-library-code-sync 1.3, first batch): unused parts, old names, and parts another one already draws. No alias and no window. The files are in `_local/retired/323-parts-cut/`, and their CSS in its `removed.css`.

| Package | Name | Replacement |
|---|---|---|
| component | `Chip` | `ContentCard` |
| component | `CompareGrid` | nothing |
| component | `CurveOverlay` | `Bezier` |
| component | `Dropdown` | `MenuDropdown`, the same props; the `./molecules/Dropdown` path left too |
| component | `ErrorBoundary` | nothing |
| component | `ExitPreview` | nothing; only Layout drew it |
| component | `FileQuickLook` | `<MediaViewer variant="window">`, the same props |
| component | `GalleryCarousel` | `Carousel` with a `MediaViewer` |
| component | `Graphic` | `Image`; `GRAPHICS` and `GRAPHIC_RAW` left with it |
| component | `IconToggle` | `Toggle` |
| component | `Label` | `LabeledControl`'s `label` |
| component | `LiveDot` | `StatTiles` (kol-dashboards) |
| component | `MediaTileGallery` | a grid of `MediaTile` |
| component | `PopoverStroke` | `<Stroke variant="settings">` |
| component | `ResizeHandle` | `ResizableHandle` |
| component | `SectionCards` | `ContentCollection` |
| component | `SectionCta` | `SectionText` with Buttons |
| component | `SectionFaq` | `Accordion` under a `SectionText` |
| component | `SectionHeader` | `SectionText` |
| component | `SectionNewsletter` | `InputGroup` under a `SectionText` |
| component | `Slider` | `ControlSlider`; its value is a `ControlGroup` around it, its `label` a `LabeledControl` around that. `minimal` is `simple`, `dual` is `knobs={2}` with `value={[low, high]}`, `size` and `height` are `length`, `displayWidth` is `chars`, `readoutPreset` is `preset`, `readout="value"` is `readout="text"`; `fontSize` is gone |
| component | `SpectrumControls` | `PickerColor`; `HueStrip`, `SBSquare`, `WheelTriangle` and `AlphaStrip` stay |
| component | `SpectrumGrid` | `PickerColor` |
| component | `StrokePanel` | `<Stroke variant="nib">` |
| component | `ToolRailSlot` | `ToolSplit` with no menu; `active` is `pressed`, `kbd` is `shortcut` |
| component | `TunerScreenChrome` | nothing; the tuner screen is gone |
| component | `ViewToggle` | `ToggleGroup` |
| shell | `DocumentCapsule` | `RailHeader`; its menu is a Menu with a MenuTrigger as the `title` |
| shell | `FooterStrip` | `StatusBar variant="page"` (kol-component) |
| shell | `PanelsRestore` | `Menu` under a `Button` (kol-component) |
| shell | `PeriodNav` | nothing; `Schedule` (kol-component) has its own |
| shell | `RailFlyout` | `Rail` (kol-component) |
| shell | `SceneBreadcrumb` | `Breadcrumb` |
| shell | `TopControlsBar` | `RailHeader`, `TabsRow` and Buttons in a row, as FolioDashboard draws them |
| shell | `ZoomReadout` | `ZoomBar` (kol-component) |
| dashboards | `CalendarIcon` | `IconLoader` with `calendar`; DatePicker draws it by default |
| dashboards | `Candlestick` | nothing; no repo plots one |
| dashboards | `CaptureCard` | `MediaTile` (kol-component) |
| dashboards | `ContinueCard` | `Card` |
| dashboards | `DashAlertCard` | `Alert` (kol-component) |
| dashboards | `DashSlotCard` | `DashChartCard`, the same children |
| dashboards | `LiveCard` | `StatTiles` |
| dashboards | `MetricsDashboard` | nothing; apps/metric has its own file |
| dashboards | `SectionHead` | `Card`, whose head it was |
| dashboards | `SourceCard` | `Card` |
| content | `ArticleHeader` | `PageHero` (kol-framework) |
| content | `AuthorLine` | nothing; only ArticleHeader drew it |
| content | `ParallaxShelf` | nothing |
| content | `PortableTextRenderer` | `MarkdownBody` (kol-framework); `slugify` left with it |
| content | `ShareButtons` | `ButtonGroup` (kol-component) |
| content | `SourcesReferences` | `SpecList` (kol-component) |
| content | `StackHero` | `SectionHero` with a preset (kol-component) |
| framework | `Layout` | `SiteLayout` |
| framework | `PortalFooter` | `WebsiteFooter` |
| framework | `ScrollToTop` | nothing; only Layout drew it |
| hardware | `ChannelStrip` | nothing |
| hardware | `FlipCard` | `FlipCard` (kol-component), the same part |
| hardware | `Knob` | `ControlKnob`, the same props |
| hardware | `LedKeyGrid` | a css grid around `LedKey`, `active` on the picked one |
| workshop | `DocFigure` | `Figure` |
| workshop | `DocsArticle` | `MarkdownBody` (kol-framework), or an `<article className="docs-article">` |
| workshop | `DocsFrontmatter` | `DocFrontmatter` (kol-component); it takes no `fields`, so DocumentationReader's `fields` left too |
| workshop | `DocsHeader` | `DocHeader`; `subtitle` is `lede` |
| workshop | `DocTable` | `Table` (kol-component) |
| workshop | `ExhibitCard` | nothing; the exhibit pages are retired |
| workshop | `ExhibitLinkCard` | nothing; the exhibit pages are retired |
| workshop | `ExhibitSidebar` | nothing; the exhibit pages are retired; `useExhibitToc` left with it |
| workshop | `TagModeGate` | nothing; ShellLayout draws the tag results |

On 2026-12-25 42 parts merged into another part, which took a prop, a variant or a slot for them (plan-2026-12-25-library-code-sync 1.3, second batch). No alias and no window. The files are in `_local/retired/325-parts-merged/`. `KanbanColumn` stays: Kanban is a board with its own dragging and card, KanbanColumn a plain lane for any children.

| Package | Name | Write instead |
|---|---|---|
| component | `CalendarDay`, `CalendarWeek`, `CalendarMonth`, `CalendarTimeline` | `<Schedule views={['day']} view="day">`, and `week`, `month`, `timeline` the same way. The day's `allDay` items go in `events`; `week`, `month` and `year` are `date`; the timeline's `rows` are `events` |
| component | `ColorPickerPopover` | `<PickerFill variant="hex">`, the colour in and out as one hex; `variant="swatches"` is the same; `variant="panel"` is a plain `PickerFill` |
| component | `PopoverPaint` | `<PickerFill kinds="all">`, the same props |
| component | `PopoverSolid` | `PickerFill`, the same props |
| component | `ConstructionGuide` | `<ConstructionFrameLine guide>`, the same props |
| component | `EmblaNav` | `Carousel`'s `nav`, `({ prev, next, canPrev, canNext }) => node` |
| component | `Header` | `<ModalHeader variant="settings">`; `end` is `actions`. The `property`, `nav` and `modal` looks and the collapse, expand and minimise buttons left |
| component | `ImageBlock` | `Figure` around an `Image` |
| component | `VideoBlock` | `<Figure media={{ url, file, poster, autoplay, muted, controls, loop }}>`; `getEmbedUrl` stays |
| component | `MenuDivider` | `<Divider ink="oq" className="my-1">` |
| component | `MobileEmptyState` | `<EmptyState size="phone">`; `compact` is `size="phone-sm"`, `lines` is `description` |
| component | `MobileFileCard` | `<MobileFileRow variant="card">`, the same props |
| component | `OverlayGradientHandles` | `<OverlayShapeHandles lines>`; `points` is `dots` |
| component | `PanelShell` | `ModalShell` with a `title`, the same props |
| component | `RailActions` | `<ButtonGroup columns={1}>`; `row` is `wrap` |
| component | `RailHeadAct` | `<RailAct size="xs">`, the same props |
| component | `RailTabs` | `<ToggleGroup size="xs" className="w-full">`; `tabs` is `options` |
| component | `SettingsChipRow` | `<SettingsMulti variant="chips">`, the same props |
| component | `SettingsDisclosure` | `<Collapsible size="sm">`, the same props |
| component | `SwatchControls` | `SwatchStack` with an `Eyedropper` inside it; `eyedropDisabled` is the Eyedropper's `disabled` |
| component | `TooltipMobile` | `<Button variant="accent" radius="full" className="[--kol-btn-h:44px] [--kol-btn-size:11px] [--kol-btn-lh:13px]">` |
| component | `VideoTile` | `<AudioTile media="video">`, the same props |
| component | `WindowPane` | `<PopoverPanel variant="window">`, the same props |
| dashboards | `ChangeBadge` | `DeltaBadge`, the same props; one decimal, in `kol-helper-12` |
| dashboards | `ChartWithLegend` | the chart with a `<Legend variant="dots">` under it |
| dashboards | `ColorKey` | `<Legend variant="dots" items={[{ color, label, value }]}>` |
| dashboards | `DashFeaturedCard` | `<DashChartCard metricLabel currentValue>`; `metricValue` is `currentValue`, `description` is `subtitle`, `chart` is the children |
| dashboards | `DashListCard` | `<DashChartCard items>`, the same props |
| dashboards | `DashTableCard` | `DashChartCard` with a `Table` (kol-component) inside it |
| dashboards | `GoalsTable` | `<RankedList columns={[{ label, value: (row) => node }]}>`; `goals` is `rows`, each with a `value` for its bar |
| dashboards | `MetricTiles` | `<StatTiles variant="metric">`, the same props |
| dashboards | `ProjectCard` | `Card` (kol-component): `status` a `Tag` in `action`, `progress` a `Progress` in the children, the button in `footer` |
| dashboards | `RecordsTable` | `<Table variant="simple" width="column" compact empty="No data yet">` (kol-component) |
| dashboards | `WeeklyBars` | `<Histogram current>`; `weeks` is `data`, `label` is `range`, the week with `current` is named in the prop |
| hardware | `SliderCv` | `<KnobCv control="slider">`, the same props |
| hardware | `ModuleLineGen` | `<ModuleWaveform ports={['freq', 'dens', 'spd']} columns={3}>`, the same props |
| hardware | `ModuleRamp` | `<ModuleLFO shapes columns={3} clkPort="rst" knobs>`; the rate is a knob with `port: 'rateCV'`, `syncRef` is `syncInRef`, `words.rst` is `words.clk` |
| hardware | `ModuleScaleOffset` | `<ModuleQuantizer knobs>`, the scale and the offset as two knobs |
| hardware | `ModuleScope` | `<ModuleMonitor variant="scope">`, the same props |

On 2026-12-25 22 inner parts lost their export and kept their code (plan-2026-12-25-library-code-sync 1.3, third batch): one part draws each of them, from the same package. No alias and no window. Their Code Connect files are in `_local/trash/324-inner-parts/`.

| Package | Name | Write instead |
|---|---|---|
| component | `FieldRow` | `CollectionTable`, which draws it from `fields`; `StatusChip` stays |
| component | `MediaLibraryExplorer` | `<MediaLibrary variant="explorer">` |
| component | `MenuHead` | `Menu`'s `head`, a node of your own; HomeRail draws the avatar and label |
| component | `MenuLabel` | a `{ heading }` row in `Menu`'s or `MenuList`'s `items` |
| component | `MenuScroll` | `Menu`, which draws it when the rows are taller than the window |
| component | `SearchPopover` | `HomeRail` with `recent` |
| shell | `AppCarousel` | nothing; it left with `ScreenLanding` on 2026-12-29 |
| shell | `HubHome` | `<AppClassic step="pages">`, its props in `home` |
| shell | `HubLanding` | `<AppClassic step="pages">` with `home.signedOut` |
| shell | `RailTrigger` | AppClassic's `railTrigger` |
| shell | `ShellNavColumn` | `ShellLayout` |
| shell | `ShellRail` | `ShellLayout`'s `routes`, or `<NavRail preset="workshop">`; `ShellRailModeContext` stays |
| shell | `TouchDeviceOverlay` | `<AppClassic touch="overlay">`; `useTouchPrimary` stays |
| framework | `IndexCard` | `DocumentIndex` |
| hardware | `ModuleHeader` | `ModuleFrame`, the same props |
| workshop | `ResultRow` | `SearchPage` |
| folio | `CommandPalette` | `Folio` |
| folio | `Rich` | `Folio`; the text helpers beside it stay |
| folio | `ToolRow` | `Folio`; `menuItems`, `barMenus` and `mainMenus` stay |
| notes | `NoteEditor` | `Notes` |
| notes | `NotesCatalog` | `Notes` |
| notes | `NoteThumb` | `Notes` |

On 2026-12-25 one kol-theme colour name changed, so the dashboards card's ground sits with the other `ui` grounds. No alias and no window: take kol-theme 0.306.2 and kol-dashboards 0.28.1 together, as kol-dashboards 0.28.0 on the new theme draws its Card on `--kol-surface-secondary`.

| Package | Name | Write instead |
|---|---|---|
| theme | `--kol-dash-card-bg` | `--kol-ui-card`, the same values |

On 2026-12-25 the charts' own hover label left (plan-2026-12-25-chess-board-rail 17.1), and nothing in the estate imports it. No alias and no window. The files are in `_local/retired/350-chart-tooltip/`.

| Package | Name | Write instead |
|---|---|---|
| dashboards | `DashTooltip`, `useChartTooltip` | `<Tooltip asChild label delay={0} placement="top">` (kol-component) on each mark |
| theme | `dash-tooltip`, `dash-chart-element--active` | nothing; the first was DashTooltip's placing, the second is `hover:brightness-120` on the mark |
| hardware | `Bezel`, `BezelClock` | nothing; kol-monitor, which they were built for, draws its Stage in a plain `ModuleFrame` |
| theme | `kol-bezel` and its parts, `--kol-hw-shadow-clock`, `--kol-hw-glow-clock` | nothing; they drew `Bezel` |

On 2026-12-28 the tones `grey` and `faint` and the `site` text style left (plan-2026-12-27-next-chess-move-side-rail-folders 6.3), and nothing in the estate writes them (kol-atlas is frozen; repos that are only on the iMac are unchecked). The files are in `_local/retired/389-old-tones-and-site-text-style/`.

| Package | Name | Write instead |
|---|---|---|
| component | `tone="grey"`, `tone="faint"` | `tone="primary"`, which they drew; on a Button, `variant="primary"` |
| component | IconFrame's `variant="grey"` | `variant="primary"` |
| theme | `kol-tone-grey`, `kol-tone-faint`, `kol-icon-frame-grey` | `kol-tone-primary`; `kol-tone-grey` and `kol-icon-frame-grey` were one or two steps stronger |
| framework | `MarkdownPage variant="site"` | `variant="article"`, or `PageHero` and `PageSection` with `MarkdownBody` |
| theme | `data-markdown="site"` and its roles `kol-md-hero-title`, `-hero-label`, `-section-title`, `-section-label`, `-section-lede`, `-chapter-card-14`, `-12`, `-10` | `data-markdown="article"`, which has the same text styles |

On 2026-12-28 21 kol-theme classes nothing used left, BREAKING (`theme-unused`, once the old showcase was gone). They were not aliases. The rules are in `_local/trash/391-unused-theme-names/`; kol-atlas is frozen and repos that are only on the iMac are unchecked.

| Package | Name | Write instead |
|---|---|---|
| theme | `kol-badge-destructive`, `kol-badge-critical` | `kol-badge-error`, which Badge draws for both variants |
| theme | `kol-codeblock-copy` | `kol-frame-control` |
| theme | `kol-table-pill-muted` | `kol-table-pill-light` or `kol-table-pill-dark` |
| theme | `kol-table-cell-meta-strong` | `kol-table-cell-meta`, with the ink on the element |
| theme | `shell-nav-item-title` | nothing; it only set `min-width: 0` |
| theme | `kol-app-display`, `kol-app-editorial`, `kol-app-section`, `kol-app-window`, `kol-app-body-lg` | nothing; their old names `kol-float-*` keep working until 2027-01-03 |
| theme | `kol-doc-footer` | nothing; `.kol-prose footer` stays |
| theme | `kol-card-title`, `kol-card-meta`, `kol-card-excerpt`, `kol-card-value`, `kol-card-tag` | nothing; `kol-eyebrow` stays |
| theme | `kol-icon-swap-container`, `kol-icon-default`, `kol-icon-hover` | nothing |
| theme | `kol-reveal-group` | `reveal-group`, the same rule |

`PhoneNav` was AppFloatNav's old name until kol-shell 0.143.0, when that alias dropped. Since 0.179.0 it is a component of its own, the phone bar, and no alias.

On 2026-12-29 four of the old mobile screens left (second round, P31 and P36): no app draws them. The code is in `_local/retired/395-screen-log-in/` and `_local/retired/396-old-mobile-screens/`.

| Package | Name | Write instead |
|---|---|---|
| component | `MobileAnnouncementCard` | nothing; `Card` with `media` for a picture and words |
| shell | `ScreenLanding` | `AppLanding` |
| shell | `ScreenLogIn` | `WindowSignIn` |
| shell | `ScreenSettings` | `HubSettingsRail frame="window"`, a page in the rail on mobile |

## kol-foundry leaves

2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires W1 (his word: *"foundry is owned by website so we can retire foundry as a package right?"*): `@kolkrabbi/kol-foundry` left this repo whole at 0.17.0, its last version. Nothing in the estate imported it: kol-website copied the files it uses at 0.12.0 into `apps/web/src/components/foundry/`, and the showcase, `apps/layouts` and the workbench were its only users here. Its six aliases left with it, never dropped one by one: `TypeSample`, `TypeSpecCard`, `TypeSpecimenLive` and `SpecimenSectionHeader` (their replacements are kol-styleguide's `SpecimenSample`, `SpecimenSample meta`, `SpecimenRamp rows` and `SpecimenHeader`, which ship unchanged), and `ColorLoader` and `IntroLoader` (aliases of `LoaderIntro`, which retired with the package: no KOL package and no consumer imports it, and kol-website runs its own `WebsiteIntroLoader`). The package, the showcase's foundry set, 20 previews and 26 usage pages, two workbench stories, the four font files in `public/fonts/` only its `typefaceConfig` loaded (`SpecialGothic-Regular.ttf`, `TGDylgjur-Regular.otf`, `TGGullhamrarVF.ttf`, `TGTrollatunga-Regular.otf`) and `04-compositions/05-foundry-system.md` are in `_local/retired/140-foundry-package/`, every edited file as it was in `before/`. kol-theme keeps `kol-components-foundry.css`: the website's copy still wears its classes.

## Brand side

The brand side leaves for kol-branding.

2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires W4 (his word: *"we should for sure have the atomic bases and all that, but we dont need letter layouts, brand guide sets styleguide set and all that. I'd much rather give that to its own repo"*): six packages left this repo whole, each published from kol-branding under the same name the same day, so no consumer edits an import: `@kolkrabbi/kol-styleguide` 0.32.1, `kol-brand-template` 0.5.2, `kol-brand` 0.2.2, `kol-print` 0.1.2, `kol-deck` 0.4.3 and `kol-resume` 0.2.2. Their 24 alias rows left with them, never dropped one by one, all kol-styleguide's: the eight Specimen-fold names (`SpecimenWeights`, `SpecimenWeightsSection`, `SpecimenWeightsRow`, `SpecimenLive`, `SpecimenSpec`, `SpecimenSampleGroup`, `SpecimenNote`, `SpecimenFontFace`), `LabWindow`, the `/kol-vector/form-*.svg` public path, the lab family's old names (`TypeScaleLab`, `typeScale`, `typeScaleCss`, `DEFAULT_TYPE_SCALE`, `deriveColorLab`, `DEFAULT_PALETTE`, `generatePalette`, `LockupBuilder`), the group-word-first names (`TypeBlock`, `Swatch`, `LogoCard`, `BrandGuide`), `DocumentIndex` (kol-framework's, which ships unchanged) and `ProfileAvatar`. kol-branding's ledger carries them from here. The showcase keeps an unpublished copy of the ten Specimen components with their eight aliases (retired with the old showcase 2026-12-28; his word: *"leave them in kol-styleguide, and just have a unpublished copy in showcase"*), so the type pages read their own copy. One staying package reads a moved one from npm: kol-workshop's `ShellLayout` imports `Asset` from `@kolkrabbi/kol-brand/svg` (`^0.2.2`) until the bases take the mark as a slot (W5, done 2026-12-05; the read and the dependency left in kol-workshop 0.52.0 the same day, see The identity marks leave for kol-branding). The packages, the showcase's styleguide set, 62 previews and the presentation tool one of them mounted, 14 usage pages, the resume fixture, four package-about pages, the four `public/samples/shapes/form-*.svg` files only `ColorLab` loaded, and the docs `05-brand/` and `04-compositions/10-styleguide-system.md`, `20-document.md`, `21-print.md`, `22-resume.md` (kol-branding holds copies under `docs/documentation/03-brand-kit/` and `04-brand-compositions/`) are in `_local/retired/141-brand-packages/`, every edited file as it was in `before/`. kol-theme keeps `kol-components-styleguide.css` and the `kol-brand` and `kol-styleguide` lines of `kol-sources.css`: the packages' consumers still wear those classes. `pnpm validate:no-middots`, which only read kol-styleguide, now reads the showcase's Specimen copy.

## Identity marks

The identity marks leave for kol-branding.

2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires W5 (his word: *"we could also use the opertunity and remove identity to kol-branding?"*): the identity marks moved to `@kolkrabbi/kol-identity` 0.1.0, published from kol-branding the same day, holding every file of kol-icons' `src/kol-icon-set-identity/` byte for byte in the same 13 folders (`apps`, `brand`, `foundry`, `fxr`, `kol-ds`, `kolkrabbi`, `metric`, `mirror`, `monitor`, `r2b2`, `record`, `studio`, `workshop`: 99 SVGs, 77 PNGs, 11 ICOs) and the tags. `<IconLoader name="fxr" />` becomes `<IconIdentity name="fxr" />` (same props, same markup), and `@kolkrabbi/kol-icons/identity/<id>/<file>` becomes `@kolkrabbi/kol-identity/svg/<id>/<file>`. The bases take a mark as a node instead of looking one up (`RailSwitcher mark`, `mark.icon` as a node, `ShellLayout siteMark` and `mark`, `PortalFooter mark`). `apps/identity`, the set reviewed whole, is kol-branding's: it is in `_local/retired/145-identity-app/`. kol-fxr, kol-website, kol-monitor and kol-mirror were each told through the lobby (`IdentityMarksMoveToKolIdentity`, receipts in `lobby/outbox/`); kol-atlas reads no mark. This repo moved first: `apps/` and `showcase/` read their own marks from kol-identity (exact 0.1.0, a dependency of the apps, the showcase, the workbench and the root's scripts, never of a package).

**Dropped the same day, not windowed** (his word, 2026-12-05: *"ok do it then? whats the blocker"*, finished now as the styleguide and foundry CSS were). Nobody in the estate imported `@kolkrabbi/kol-icons/identity/`; kol-fxr reads `fxr` by name in three places (`src/editor/ui/HomeRail.jsx:140` and `:144`, `src/editor/pages/Home.jsx:619`) and was told on its ticket before its next kol-icons bump. What left, each flagged BREAKING in its changelog:

- kol-icons 0.81.0: `src/kol-icon-set-identity/` and `src/sets/identity.js`; the `identity` set chunk in `IconLoader`; `user-interface` and `metrics` from `RENAMED_ICONS` (kol-identity carries them as `RENAMED_IDENTITY`); `IDENTITY_NAMES` and the `identity` branch of `setOf`; `KOL_ICON_SET_IDENTITY`, `KOL_ICON_SET_IDENTITY_NAMES`, `KOL_ICON_SET_IDENTITY_META` and its spread in `KOL_ICON_META`; the 84 identity entries of `tags.json`; the `./identity/*` export.
- kol-workshop 0.52.0: `ShellLayout`'s built-in KOLKRABBI and WORKSHOP wordmarks and the `@kolkrabbi/kol-brand` dependency; `siteMark` and `mark` not passed draw nothing.
- kol-framework 0.78.0: `PortalFooter`'s `/identity/kolkrabbi/kolkrabbi-favicon.svg` fallback; `mark` not passed leaves the link empty.
- kol-component 0.410.0 (comments only): `RailSwitcher markIcon` and a string `mark.icon` keep naming your icons; an identity mark's name there stops resolving.
- Scripts: the render left for kol-branding the same day (`scripts/render-identity.mjs` there, beside the marks; here `pnpm identity:copy` copies the head files out of the installed package, and the old script is in `_local/trash/150-identity-render/`). `copy-identity.mjs` and `validate-public.mjs` read `node_modules/@kolkrabbi/kol-identity/src/kol-icon-set-identity` (`@kolkrabbi/kol-identity` 0.1.0 a root devDependency); `validate-icon-tags.mjs` and `icon-set.mjs` list four sets.
- Docs: the inventory's Identity set section, `02-icons/05-app-icons.md` and the icons INDEX's owner line (kol-branding holds the owner's copy); `07-apps-tier/10-save-to-home-screen.md` points at kol-identity.
- Showcase: the `kol-icon-set-identity` entry of `nav/icon-sets.js` and `nav/icon-categories.js`, and the gallery's alias line. The workbench's minimal `PortalFooter` story passes kol-identity's favicon as `mark`.

Everything that left, and every edited file as it was in `before/`, is in `_local/trash/149-identity-set/`.

## Docs shell

2026-12-20, plan-2026-12-19-button-seven-looks 12.3: the docs shell moved from kol-workshop to kol-shell under the same names (`ShellLayout`, `ShellNavColumn`, `ShellRail`, `RightRail`, their contexts, `usePageMeta`, `usePageMetaValue`, `openShellSearch`, `SHELL_SCROLL_ROOT`). Import them from kol-shell; kol-workshop passes nothing on.

## Styleguide CSS

2026-12-05, plan-2026-12-05-brand-side-leaves-foundry-retires (the brand CSS, the last parked item; his word: finished now, not windowed): `kol-components-styleguide.css` (484 lines, 51 classes; the mood tiles, the combo lab, the anatomy samples, the lab window) left kol-theme in 0.256.0, flagged BREAKING. `@kolkrabbi/kol-styleguide` 0.33.0, published from kol-branding, ships the same rules in its own `src/kol-styleguide.css`, imported by its components, so a consumer adds nothing but bumps both together. `kol-sources.css` lost its `kol-brand` and `kol-styleguide` `@source` pairs. No base, showcase page or app here used one of its classes outside those parts. The file is in `_local/trash/147-styleguide-css-from-retired/`. Done the same day, so there is no drop date and no alias. kol-website and kol-atlas are ticketed (`StyleguideCssInItsPackage`).

**`kol-components-foundry.css` left too** (304 lines, the type specimen rows and the font viewer), in kol-theme 0.257.0, flagged BREAKING, once kol-website's `FoundryCssComesHome` closed: kol-website holds the rules as `apps/web/src/components/foundry/kol-foundry.css`. Nothing in kol-ds-ui used the file; the showcase's Specimen copy carries its three rules itself (the old showcase's `index.css`). The file is in `_local/trash/148-foundry-css/`. Done, no drop date.

## Props

Aliases the gate cannot see: a prop value is not an export. Same lifetime, kept by hand.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `ModalDialog variant="lift"` and `variant="bordered"` | component | nothing: one window, its look the theme's; `settings` stays its own variant (1.3) | 2026-11-29 |
| `ModalProvider variant` and a call's `variant` (`bordered`, `lift`) | component | nothing: one view in PanelShell, its look the theme's (1.3) | 2026-11-29 |
| `useKolboxField` (from `@kolkrabbi/kol-component/atoms/Input`) | component | `useFieldCommit`: the same hook, same arguments; every field's commit (plan-2026-11-29-one-set-fold W2) | 2026-11-29 |
| classes `kol-dd--kolbox`, `kol-dd-caret--kolbox` and `kol-menu-row--kolbox` | component | `kol-dd-field`, `kol-dd-field-caret` and `kol-menu-row`: no rule of KOL's reads the old names, they ride along on the same elements as hooks for kol-fxr's own CSS (W3) | 2026-11-29 |
| `ButtonGroup layout="joined" variant="track"` | component | `TabsRow variant="track" choice` (`options` become `tabs`): a pick-one is a segmented control, and ButtonGroup's track was a second copy of TabsRow's sm track that drifted. Draws through TabsRow's track until callers move (kol-fxr, kol-website) | 2026-12-06 |
| `ButtonGroup layout="joined"` as a horizontal pick-one, no `variant` or `tone` | component | `TabsRow variant="track" choice`; it draws that track until callers move. Vertical, action strips (`value` null) and a set `tone` stay (plan-2026-12-15-showcase-noticed 2.1) | 2026-12-15 |
| `Table variant="catalog"` | component | `Table variant="list"` with `sortKey` columns, `sort`, `dir`, `onSort`, and `rowHref` with `linkComponent` (one list anatomy, kolbox's file table look; never published) | 2026-12-06 |
| `TabsRow look` | component | `variant`, the same values; `variant` wins when both are passed (the user, 2026-10-30: *"USE VARIANT"*). Its `@deprecated` tag in TabsRow's doc block read as the whole component's, so the gate took `TabsRow` and its nine phone-bar constants for aliases; the tag is plain words now (2026-12-06) | 2026-10-30 |
| class `kol-tabs--kolbox-sm` | component | `kol-tabs-track--sm`: no rule of KOL's reads the old name, it rides along on TabsRow's and ButtonGroup `track`'s sm box as the hook kol-fxr's touch height reads (W3 run 2) | 2026-11-29 |
| `CommandOverlay anchor` | component | none: the window is centred; no caller in the estate passed it, and it went with the build that read it (plan-2026-12-08-default-on-roles 9.1) | 2026-12-08 |
| class `kol-command--kolbox` | component | `kol-command-panel`, its width `--kol-command-w` (W3 run 3) | 2026-11-29 |
| class `kol-modal-dim--folio` | theme | nothing: the search modal and the shortcuts list ride PopoverLayer's dim (W3 run 3) | 2026-11-29 |
| class `kol-rail--kolbox` | theme | `kol-rail--docked` (W4 run 1) | 2026-11-29 |
| class `kol-rail-header--kolbox` | theme | `kol-rail-header--docked` (W4 run 1) | 2026-11-29 |
| classes `kol-section--kolbox` and `kol-section-title--kolbox` | theme | `kol-section--rail` and `kol-section-title--rail`; KOL's rules still read the old names as kol-fxr's hooks (its own rail section carries them) (W4 run 1) | 2026-11-29 |
| classes `kol-status-bar--kolbox`, `kol-status-bar--folio` and `kol-section--folio` | theme | `kol-status-bar`; the folio ones nothing (W4 run 1) | 2026-11-29 |
| classes `kol-tool-rail--kolbox`, `kol-tool-slot--kolbox` and `kol-tool-rail--folio` | theme | `kol-tool-rail--dock` and `kol-tool-slot`; the folio one nothing (W4 run 1) | 2026-11-29 |
| classes `kol-editor-shell--kolbox` and `kol-editor-canvas--kolbox` | theme | `kol-editor-shell--docked` and `kol-editor-canvas--docked` (W4 run 2) | 2026-11-29 |
| classes `kol-transport--kolbox`, `kol-phone-nav--kolbox` and `kol-transport--folio` | theme | `kol-transport--toolbar` and `kol-phone-nav`; the folio one nothing (W4 run 2) | 2026-11-29 |
| class `kol-document-title--kolbox` | theme | `kol-document-title--breadcrumb` (W4 run 2) | 2026-11-29 |
| class `kol-catalog-page--kolbox` | theme | `kol-catalog-page--browser` (W4 run 2) | 2026-11-29 |
| classes `kol-timeline--kolbox` and `kol-timeline--folio` | theme | `kol-timeline--layers`; the folio one nothing (W4 run 2) | 2026-11-29 |
| class `kol-tree-row--kolbox` | component | `kol-tree-row--list`: no rule of KOL's reads the old name, it rides along on the same row as a hook for kol-fxr's own CSS (W5) | 2026-11-29 |
| classes `kol-tree-row--kolbox-{xs,sm,md,lg}`, `kol-tree-row-count--kolbox`, `kol-tree-row--folio`, `kol-tree-row--folio-shelf` | theme | `kol-tree-row--list-{size}`, `kol-tree-row-count--list`; the folio ones are apps/folio's own (W5) | 2026-11-29 |
| class `kol-content-card--kolbox`, `kol-content-card--folio` | theme | `kol-content-card--record`; the folio one is apps/folio's own (W5) | 2026-11-29 |
| classes `kol-section-text--kolbox`, `kol-section-text--folio` | theme | `kol-section-text--page-header`; the folio one is apps/folio's own (W5) | 2026-11-29 |
| class `kol-codeblock--folio` | theme | `kol-codeblock--header` (W5) | 2026-11-29 |
| class `kol-figure--folio` | theme | `kol-figure--image` (W5) | 2026-11-29 |
| classes `kol-color-popover-rule--kolbox`, `kol-color-picker--folio`, `kol-table--kolbox`, `kol-table--folio` | theme | `kol-color-popover-rule`, `kol-color-picker--swatches`, `kol-table--list`; the folio table is apps/folio's own (W5) | 2026-11-29 |
| `Button variant="primary" · "outline" · "ghost" · "grey"` | component | `tone` of the same name | 2026-10-01 |
| `Button variant="secondary"` | component | `tone="inverted"`: `secondary` painted the inverted fill; tone `secondary` is the page surface | 2026-10-01 |
| `Button variant="control"` | component | `tone="ghost"` | 2026-10-01 |
| `SectionText level`, `PageHeader level` | component | `variant`, same values (page, app, section, content, document); `variant` is the only word for a variant (user 2026-10-31). Still read by kol-shell (CatalogPage, AppStudio, HubDev, StudioDetail) and kol-framework (DocumentIndex) until their next release | 2026-10-31 |
| `ModalHeader` window row (`onMinimise`, `onClose`) | component | `Header variant="modal"`: the same row; `actions` → `end`. ModalHeader's menu row and default window row stay | 2026-11-12 |
| `foldable`, `folded`, `defaultFolded`, `onFold` on `RailFloat`, `NavRail`, `PropertyRail` | component, shell | `collapsibleV`, `collapsedV`, `defaultCollapsedV`, `onCollapseV`, collapse-v, the Rail collapses up to its header bar (plan-2026-11-12-one-header W2.1: *"we dont say 'folded'… we say EXPAND COLLAPSE"*) | 2026-11-12 |
| `PropertyRail onCollapse` | shell | `onCollapseH`, collapse-h, the panel button: the Rail collapses sideways out of view | 2026-11-12 |
| ToggleSwitch `label`, `hint` | component | a `LabeledControl` (`horizontal`) around the bare switch, a control never carries its own label (LAW 17, P8: *"illegal toggleswitch that has LABEL!!"*). Still drawn, warns once in dev | 2026-11-12 |
| `folded`, `onFold`, `defaultFolded` on `Card`, `SectionHead` | dashboards | `collapsedV`, `onCollapseV`, `defaultCollapsedV`: collapse-v, as the Rails (plan-2026-11-12-one-header W2.1) | 2026-11-12 |
| `ReadingPanel onFold` | component | `onCollapseV`: the same ⌃ | 2026-11-12 |
| `--kol-float-fold-h` (token) | theme | `--kol-float-collapsed-h`: the same 40 (48 on touch); the old name is `var(--kol-float-collapsed-h)` | 2026-11-12 |
| `--kol-radius-none` (token) | theme | `--kol-radius-0`: the same 0px; the old name is `var(--kol-radius-0)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-xs` (token) | theme | `--kol-radius-2`: the same 2px; the old name is `var(--kol-radius-2)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-sm` (token) | theme | `--kol-radius-4`: the same 4px; the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-md` (token) | theme | `--kol-radius-4`: the same 4px (collapsed from 8 by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-lg` (token) | theme | `--kol-radius-4`: the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-xl` (token) | theme | `--kol-radius-4`: the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `--kol-radius-2xl` (token) | theme | `--kol-radius-4`: the same 4px (collapsed by the 2026-08-09 ruling); the old name is `var(--kol-radius-4)`. Radius is named by its number (plan-2026-11-18-kolbox-system W1.2); `packages/` moved off it the same day | 2026-11-18 |
| `accent` prop (`"primary"`, `"secondary"`) on Button, ButtonSplit, Menu, MenuRow, Dropdown, Slider, TabsRow, TabsDocument, ToggleSwitch, ToggleCheckbox, IconToggle, IconFrame, Kbd, Link, AccountMenu, TreeRow, ColorInputRow, ParamBindDot, SwatchControls, StepList, OriginPicker, BezierPathEditor, FunctionPlot, ContentCard | component | nothing: every part draws the theme's one accent; the prop is dropped, and no caller in the estate passed it (plan-2026-12-16-colour-tokens 1.1) | 2026-12-16 |
| `--kol-accent-secondary` | theme | `--kol-accent-primary`: one accent per theme; the old name reads the new in every theme (plan-2026-12-16-colour-tokens 1.1) | 2026-12-16 |
| `--kol-accent-on-secondary` | theme | `--kol-accent-on-primary`: one accent per theme; the old name reads the new in every theme (plan-2026-12-16-colour-tokens 1.1) | 2026-12-16 |
| `--kol-color-absolute-black` | theme | `--kol-color-black`: one name per meaning; the old name reads the new in every theme, kept while kol-fxr and kol-branding read it (plan-2026-12-16-colour-cut W2) | 2026-12-16 |
| `--kol-color-absolute-white` | theme | `--kol-color-white`: one name per meaning; the old name reads the new in every theme, kept while kol-fxr, kol-branding and kol-website read it (plan-2026-12-16-colour-cut W2) | 2026-12-16 |
| brand ramps `--kol-color-yellow-*`, `-red-*`, `-blue-*`, `-orange-*`, `-teal-*`, `-green-*`, `-purple-*`, `-cream-*` (100 to 500), `--grey-50` to `--grey-900`, and their Tailwind `--color-kol-<hue>-<n>` (kol-theme `kol-color-ramps.css`) | theme | kol-branding's `kol-brand`, which takes them as its own CSS (ticket `BrandColoursHome-branding`). KOL reads none of them (plan-2026-12-16-colour-tokens 4.1); kol-fxr's palette and pattern modes and deck, and kol-website's `web-cli` versions and `record` brand page, still read them (tickets `ColourOwnSwatches-fxr`, `ColourOwnValues-website`). KOL's copies retire when the three tickets close **Removed 2026-12-16** (kol-theme 0.294.0, kol-framework 0.88.0) when the three tickets closed; files in `_local/retired/234-brand-colour-files/`. kol-atlas and kol-foundry's typelab pin kol-framework 0.74.1 and load it from there until they bump onto kol-brand's copy. | 2026-12-16 |
| `kol-brand-color.css` (kol-framework: the palette on the brand ramps, the heading font on sans-narrow, the Tailwind `--color-kol-accent-*`) | framework | kol-branding's `kol-brand`, as the ramps (`BrandColoursHome-branding`). Imported 2026-12-16 by kol-fxr (`src/index.lib.css`); retires with the ramps (4.2) **Removed 2026-12-16** (kol-theme 0.294.0, kol-framework 0.88.0) when the three tickets closed; files in `_local/retired/234-brand-colour-files/`. kol-atlas and kol-foundry's typelab pin kol-framework 0.74.1 and load it from there until they bump onto kol-brand's copy. | 2026-12-16 |

`variant` keeps `accent · danger · nav`. The six still render as they did and warn once in dev; `pnpm validate:variants` (V3) keeps this repo off them.

## CSS classes

Type and chrome classes retire the same way: the marker line above the rule is the detection, the row here is the record, `uppercase` at the call site replaces the transform the elder classes baked in.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `kol-media-ring` | theme | nothing: `ContentMedia` draws its hairline with `Output`'s `line` (plan-2026-12-31-fills-effects-tuner 7.2); the rule stays for the window | 2026-12-31 |
| `kol-card-feature-visual` | theme | nothing: `SectionCardItem` was its one user and is retired (plan-2026-12-30 5.2); the rule stays for the window | 2026-12-30 |
| `kol-card-feature--text` | theme | nothing: `SectionCardItem` was its one user and is retired (plan-2026-12-30 5.2); the rule stays for the window | 2026-12-30 |
| `kol-doc-code` | theme | `kol-doc-code-inline`: `ProsePreview` was its one user and is retired (plan-2026-12-30 5.2); the rule stays for the window | 2026-12-30 |
| `kol-database-type` | theme | nothing: the grid's head is the column's name, and the type is in a Tooltip on it (plan-2026-12-30 7.6). Database no longer writes the class; the rule stays for the window | 2026-12-30 |
| class `kol-dd-panel` | theme | `kol-menu-panel kol-menu-panel--fused`: the list under a MenuDropdown; the old name stays beside the rule. The `kol-dd-panel--` looks are not aliases, MenuDropdown stamps them | 2026-12-25 |
| `kol-column-browser-resize-x`, `kol-column-browser-resize-y` | theme | `kol-resizable-handle-x`, `kol-resizable-handle-y`: the edge line of ResizableHandle, which ColumnBrowser now uses; the old names stay beside the new rules (plan-2026-12-21-resizable 1.3) | 2026-12-21 |
| `kol-swatch-grid-cell` | theme | `kol-color-swatch`: SwatchGrid draws Swatches, whose corner follows their size; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-swatch-none-marker` | theme | `kol-color-swatch` with `showTransparent`: the red line on white; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-swatch-stack--compact` | theme | `kol-color-swatch`: SwatchStack's compact chips and none marker are round Swatches; it still stamps the class, and its none marker rule is kept for markup of your own | 2026-12-21 |
| `kol-swatch-stack-chip--fill` | theme | `kol-swatch-stack-chip`: the square fill chip is a Swatch; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-swatch-stack-chip--stroke` | theme | `kol-swatch-stack-chip`: the square stroke chip is a Swatch with a 4 px ring; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-swatch-stack-none` | theme | `kol-color-swatch` with `showTransparent`: SwatchStack's none marker is a Swatch; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-content-card--kolbox` | theme | `kol-content-card--record`: the same record card, every rule; restored as an alias 2026-12-04 because the W5 rename (2026-11-29) shipped the old name removed and kol-fxr's own file cards, which wear KOL's classes, lost their corners, line and type with no error (ContentCardClassRenameAnnounced) | 2026-12-04 |
| `kol-color-popover-rule--kolbox` | theme | `kol-color-popover-rule`: the same rule between the picker and the swatches, its kolbox line too; restored as an alias 2026-12-05 because the W5 rename (2026-11-29) shipped the old name removed while kol-fxr's `PopoverPaint` still draws its rule with it (plan-2026-12-05-closing-type-float-tickets W4.1). The other six names that rename shipped with no alias (`kol-tree-row--kolbox-{xs,sm,md,lg}`, `kol-tree-row-count--kolbox`, `kol-table--kolbox`, `kol-section-text--kolbox`, `kol-codeblock--folio`, `kol-figure--folio`, `kol-color-picker--folio`) have 0 consumer uses and stay gone | 2026-12-05 |
| `kol-codeblock--header` | theme | `kol-codeblock`: CodeBlock draws one build; the `header` build is retired and the component stamps this class no more | 2026-12-09 |
| `kol-codeblock-head` | theme | `kol-codeblock-filename`: the one build's own head | 2026-12-09 |
| `kol-codeblock-language` | theme | `kol-codeblock-filename`: the language is the head's text | 2026-12-09 |
| `kol-codeblock-action` | theme | `kol-frame-control`: the copy key in the frame | 2026-12-09 |
| `kol-layer-stack-row` | theme | `kol-tree-row`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-line` | theme | `kol-tree-row-line`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-tool-rail` | theme | `kol-tool-rail--dock`: ToolRail's round column is gone; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-tool-chevron` | theme | `kol-btn-split-menu`: ToolSplit's chevron; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-tool-search` | theme | `kol-btn`: the column's search button is gone; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-transport--toolbar` | theme | `kol-tool-rail--dock`: Transport is a ToolRail; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-dash-wall-nav` | theme | nothing: the wall has no buttons; the published rule is kept for markup of your own | 2026-12-29 |
| `kol-dash-wall-status` | theme | nothing: the wall has no status line; the published rule is kept for markup of your own | 2026-12-29 |
| `kol-rail-grab--line` | theme | `kol-rail-grab`: one grip on every rail since 2026-12-29 and no part stamps this class | 2026-12-29 |
| `kol-phone-nav-scrim` | theme | `kol-menu-panel`: More opens the small menu, with no layer behind it; the published rule is kept for markup of your own | 2026-12-29 |
| `kol-transport-time` | theme | `kol-input`: Transport's time is an Input; the published rule is kept for markup of your own | 2026-12-21 |
| `kol-row-hit` | theme | nothing: no part draws it; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-color-picker-panel` | theme | nothing: no part draws it; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-search-popover` | theme | nothing: no part draws it; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-collapse` | theme | `kol-tree-row-toggle`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-nest` | theme | `kol-tree`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-main` | theme | `kol-tree-row`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-icon` | theme | `kol-tree-row-type`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-toggle` | theme | `kol-tree-row-toggle`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-toggle--eye` | theme | `kol-tree-row-toggle`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-layer-stack-toggle--lock` | theme | `kol-tree-row-toggle`: LayerStack draws Tree rows since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| `kol-tree-row-icon--muted` | theme | `kol-tree-row-type`: the tree row has one rule set since 2026-12-17 and stamps this class no more; the published rule is kept for markup of your own | 2026-12-17 |
| classes `kol-tabs-vertical-tab`, `kol-tabs-vertical-bar`, `kol-tabs-vertical-label`, `kol-tabs-vertical-note` | theme | `kol-window-step`, `kol-window-step-bar`, `kol-window-step-label`, `kol-window-step-note`: the same rules, each old name beside the new | 2026-12-17 |
| classes `kol-tree-row--list-xs`, `kol-tree-row--list-sm`, `kol-tree-row--list-md`, `kol-tree-row--type-xs`, `kol-tree-row--type-sm`, `kol-tree-row--type-md`, `kol-tree-row--type-lg` | theme | `kol-tree-row`: the tree row has one rule set; the size classes read it, the type classes keep their published rule for markup of your own | 2026-12-17 |
| classes `kol-codeblock--md`, `kol-tabs-document-label`, `kol-search-input-glyph`, `kol-slider-range--in`, `kol-slider-range--out`, and the layer row states `is-tinted`, `is-drop-above`, `is-drop-below` | theme | `kol-codeblock`, `kol-tabs-document-tab`, `kol-search-field` (the search field is Input's) and `kol-slider-range`; the published rules are kept for markup of your own | 2026-12-17 |
| classes `kol-feature-split`, `kol-feature-split-kicker`, `kol-feature-split-body`, `kol-feature-split-meta`, `kol-feature-split-meta-num`, `kol-feature-split-meta-label`, `kol-feature-split-visual`, `kol-feature-split-visual-veil`, `kol-feature-split-visual-caption` | theme | `kol-section-split` and its parts, beside which each stands: FeatureSplit is SectionSplit; the published rules are kept for markup of your own | 2026-12-21 |
| classes `kol-more-sheet`, `kol-more-sheet-bordered`, `kol-more-sheet-float`, `kol-phone-nav`, `kol-phone-nav-pill`, `kol-phone-nav-slot`, `kol-phone-nav-more`, `kol-btn-float` | theme | `kol-menu-panel` and `kol-menu-row` for the sheets and their rows, PhoneNav's own bar for the pill, `kol-btn` for the button: the parts that stamped them left (plan-2026-12-25-held-masters W3); the published rules are kept for markup of your own | 2026-12-25 |
| classes `kol-dd-trigger--icon`, `kol-input-mode`, `kol-slider-number`, and the deprecated swatch grid cell's state `is-current` | theme | nothing: MenuDropdown's `iconOnly` is a Button with a Menu, InputMode left with the old names, Slider's readout is a ControlGroup's, and SwatchGrid draws Swatches; the published rules are kept for markup of your own | 2026-12-21 |

## Theme names

2026-11-29.

plan-2026-11-29-one-set-fold W6: the theme words leave the names. Each old name keeps working until **2026-12-29**: the properties in a block marked `retirement aliases` in each kol-theme file, the old classes as second selectors marked `alias`, the old attributes still stamped beside the new. Full table for consumers: `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/101-one-set-fold/w6-renames.md`. kol-fxr sets two old names on its own elements (`--kol-kolbox-ctl` on body, `--kol-folio-*` on `.write-type`): those overrides still land for the window, and a host moving them should move to the new name only after the drop or set both.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| property `--kol-kolbox-ctl` | theme | `--kol-ctl`, the one control height (24); during the window `--kol-ctl` is read from the old name at every element, so an override of the old name lands as before | 2026-11-29 |
| properties `--kol-kolbox-text`, `-text-lh`, `-text-ls` | theme | `--kol-ui-text`, `--kol-ui-text-lh`, `--kol-ui-text-ls` (11 / 16 / 0.005em) | 2026-11-29 |
| properties `--kol-kolbox-label-weight`, `-row-weight`, `-title-weight` | theme | `--kol-ui-label-weight`, `--kol-ui-list-row-weight` (was `--kol-ui-row-weight` until 2026-12-05, see Row weight below), `--kol-ui-title-weight` | 2026-11-29 |
| properties `--kol-kolbox-field`, `-line`, `-canvas`, `-track`, `-ruler-ink` | theme | `--kol-ui-field`, `--kol-ui-line`, `--kol-ui-canvas`, `--kol-ui-track`, `--kol-ui-ruler-ink` (`-field-strong`, `-track-active` and `-tooltip` left 2026-12-16, read by nothing) | 2026-11-29 |
| properties `--kol-kolbox-popover-w`, `-modal-w` | theme | `--kol-popover-w`, `--kol-modal-w`, already the panel shell's (the kolbox theme sets 240 and 480) | 2026-11-29 |
| properties `--kol-kolbox-rail-w`, `-rail-w-collapsed`, `-timeline-h`, `-timeline-h-expanded` | theme | `--kol-rail-docked-w`, `--kol-rail-docked-w-collapsed`, `--kol-timeline-h`, `--kol-timeline-h-expanded`, already there since W4 | 2026-11-29 |
| property `--kol-kolbox-search-w` | theme | `--kol-command-w` (576), now set on `:root` | 2026-11-29 |
| property `--kol-kolbox-row-cols` | component | `--kol-field-pair-cols`; FieldPair still reads the old name first, so a host's own section setting it lands | 2026-11-29 |
| properties `--kol-folio-*` (paper, ink, muted, rule, kol-light, kol-dark, kol-surface, prose-size) | theme | `--kol-reader-*`, the same suffixes (surface, mint, green, accent, accent-soft, page and page-ink left 2026-12-16, read by nothing, with `data-folio-accent`'s rules, which set only those); the parts read the old name first, so a host setting it on its own element lands | 2026-11-29 |
| attributes `data-folio-theme`, `data-folio-palette`, `data-folio-accent` | theme | `data-reader-theme`, `data-reader-palette`, `data-reader-accent`; the old switches keep their rules | 2026-11-29 |
| theme variant `data-theme-variant="folio"` | theme | `data-theme-variant="kolbox"` (P3, folio wears the kolbox theme); its three blocks kept unchanged in kol-color.css's alias block | 2026-11-29 |
| attribute `data-kolbox-overlay` | component | `data-overlay`; every layer stamps both, and the layer stack still counts a host layer that carries only the old one | 2026-11-29 |
| attribute `data-kolbox-popover` | component | `data-panel-shell` (PanelShell stamps both) | 2026-11-29 |
| attribute `data-kolbox-menu` | component | `data-menu-panel`, already on the same panel (Menu stamps both) | 2026-11-29 |
| attribute `data-kolbox-search` | component | `data-search-panel` (CommandOverlay's grouped panel stamps both) | 2026-11-29 |
| classes `kol-kolbox-{title,rail-title,body,document,brand,section,label,row,help,value,meta}` | theme | `kol-ui-*`, the same roles (kol-type-ui-classes.css) | 2026-11-29 |
| classes `kol-folio-{wordmark,title,figure,chapter,section,book,shelf,row,glyph,nav,body,control,meta,meta-sm,label,prose}` | theme | `kol-reader-*`, the same roles (kol-type-reader-classes.css) | 2026-11-29 |
| files `kol-type-kolbox-classes.css`, `kol-type-folio-classes.css` | theme | `kol-type-ui-classes.css`, `kol-type-reader-classes.css`; the old files import the new | 2026-11-29 |
| class `kol-kolbox-surface` | theme | `kol-overlay-surface`, the one floating surface | 2026-11-29 |
| class `kol-kolbox-icon` | theme | `kol-icon-hairline`, a glyph on a 1px unscaled line | 2026-11-29 |
| class `kol-kolbox-chevron` | theme | `kol-chevron`, the 12 box with the 8 glyph | 2026-11-29 |
| module `utilities/kolboxGlyph` (`KolboxGlyph`) | component | `utilities/IconGlyph` (`IconGlyph`), the same component; the old module re-exports it | 2026-11-29 |
| ladder `fg-inverse`: `--kol-fg-inverse-80` and its classes (kol-website reads `text-fg-inverse-80`), and the classes `text-fg-inverse-48`, `-64` and `-88` with no token (kol-website `ContentText.jsx`, kol-monitor `MagnetoModule.jsx`); the other 15 tokens and their classes left 2026-12-16; kol-theme `kol-inverse-aliases.css` | theme | the plain `fg` ladder on a part that sets its own mode (`.light`, `.dark`, `data-theme`); a part that flips by itself reads `--kol-surface-on-inverse` (plan-2026-12-03-color-styles-and-ladders W1.3; kol-fxr and kol-monitor still use them) | 2026-12-03 |
| ladder `oq-inverse`: `--kol-oq-inverse-48` and its classes (kol-website `apps/foundry/src-a/pages/FontsInUse.jsx` reads the token); the other 15 tokens and their classes left 2026-12-16; kol-theme `kol-inverse-aliases.css` | theme | the plain `oq` ladder on a part that sets its own mode; a part that flips by itself mixes `--kol-surface-on-inverse` into `--kol-surface-inverse` (plan-2026-12-03-color-styles-and-ladders W1.3; kol-fxr and kol-monitor still use them) | 2026-12-03 |
| font mode `data-font="jetbrains-mono"` and JetBrains Mono's `@font-face` in kol-theme; JetBrains as the mono's second choice | theme | none; the mono stack is `'TG Rot Mono', ui-monospace, monospace`, and an app that wants JetBrains loads it itself (fxr and kol-website's foundry already do) | 2026-12-15 |
| faces `Right Grotesk`, `Right Grotesk Compact`, `-Narrow`, `-Tall`, `-Wide`, `-Spatial` and `-Tight` (98 `@font-face` blocks) and the old values of `--kol-font-family-sans-narrow`, `-compact`, `-tight`, `-neutral`, the Tailwind `--font-display`, `-text`, `-serif`, `-narrow` and the `kol-sans-display-01` and `.shell-wordmark-label` sizes; kol-theme `kol-typography-right-grotesk.css`, opt-in, imported by nothing; out early on 2026-12-15 on his word, with `public/fonts/right-grotesk/` (`_local/trash/222-right-grotesk/`) | theme | Special Gothic: the same token names, now `'Special Gothic Narrow'` (75%), `'Special Gothic Compact'` (81.7%), `'Special Gothic Tight'` (75%), and Inter for `-neutral` (kol-theme 0.250.0, plan-2026-12-03-special-gothic-replaces-right-grotesk W2.1). A consumer that needs time imports the file after kol-theme and serves `/fonts/right-grotesk/` itself; this repo's copies are in `_local/trash/_fonts/128-right-grotesk-fonts/` | 2026-12-03 |

## Float names

2026-12-04, plan-2026-12-03-util-off-kolbox W4.1, the float fold (his go, *"retire float yes"*; ships in kol-theme 0.252.0, kol-component 0.405.0, kol-shell 0.141.0, kol-dashboards 0.19.0 and kol-styleguide 0.32.0): the float STYLE's words leave the names; the values stay, under `app`. No component had a `variant="float"` branch left (they went on 2026-11-27), so no prop changes. Each old name keeps working until **2027-01-03**: the old classes as second selectors marked `alias`, the old properties in a block marked `retirement aliases` (read only: an override set on an old name no longer reaches the parts). Float the BEHAVIOUR keeps its names: `RailFloat` and `FloatModule`, `MenuFloat`, `AppFloatNav`, `FloatActionMenu`, `floatSurfaceClass`, `floatMotion`, `useFloatPresence`, the motion, surface and Rail module classes and tokens. Before and after copies: `_local/retired/132-float-fold/`. kol-fxr reads `kol-float-label`, `-ruler`, `-panel`, `--kol-float-well`, `-menu-r`, `-label-w`, `-h-sm` and `--kol-font-family-float` (`src/editor/params/Timeline.jsx`, `src/editor/generate/settingsParts.jsx`, `src/editor/kolbox.css`); kol-website's apps/record reads `--kol-font-family-float` (`src/index.css`). All resolve through the aliases.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| classes `kol-float-{display,editorial,sheet,section,window,body-lg,body,panel,hint,label,timecode,ruler}` | theme | `kol-app-*`, the same roles and values, on the sans (kol-type-app-classes.css); `display`, `editorial`, `section`, `window` and `body-lg` have no replacement since 2026-12-28, when their unused `kol-app-*` names left | 2026-12-04 |
| file `kol-type-float-classes.css` | theme | `kol-type-app-classes.css`; the old file imports the new | 2026-12-04 |
| property `--kol-font-family-float` | theme | `--kol-font-family-sans` (Inter by default, as float's was); the app and reader roles read the sans, so a font mode now reaches them | 2026-12-04 |
| properties `--kol-float-{h-sm,h-md,h-lg,t-sm,t-md,t-lg,ic,px-sm,px-md,px-lg,row,gap-ic,menu-r,list-r,window-r,inset,chev-sm,chev-md,label-w,focus,well,hover-opacity,press-scale}` | theme | `--kol-app-*`, the same suffixes and values, touch step and per-theme well included | 2026-12-04 |
| module `cards/_shared/float.js` | dashboards | `cards/_shared/card.js`, the same three exports; package-internal, no alias kept | 2026-12-04 |

## Row weight

2026-12-05, his ruling, the ui type set with no exception to its pattern (ships in kol-theme 0.252.0, BREAKING; kol-fxr told in its lobby, `RowWeightRenameListRow`): `--kol-ui-row-weight` is now the `kol-ui-row` ROLE's weight (400 in every theme). The components' list row weight it carried until now (OptionRow, TreeRow `list`, Breadcrumb; 450 in kolbox dark) is `--kol-ui-list-row-weight`, its readers and kolbox's dark blocks moved in the same change, nothing changed on screen here. **No alias is possible**, because the old name is reused: BREAKING for a consumer that reads or sets `--kol-ui-row-weight` for the component rows. kol-fxr reads it in four places to set a TreeRow's title weight (`src/typelab/LayersPanel.jsx:34`, `src/editor/ui/RailInserts.jsx:22`, `src/editor/shell/layers/LayersList.jsx:116`, `src/deck/RailDeckInserts.jsx:40`): after the bump those rows draw 400 in kolbox dark instead of 450 until they read `--kol-ui-list-row-weight`. `--kol-kolbox-row-weight` (above) still means the list row weight.

## Sans set

plan-2026-12-05-closing-type-float-tickets W1.2 (ships in kol-theme 0.252.0): the library's sans set was named for Special Gothic, and follows the font mode since 2026-12-04 (TG Rot by default). Its family token and its file take the set's name; the classes (`.kol-sans-d1` to `.kol-sans-l12`) never carried the old word and keep theirs. Each old name keeps working until **2027-01-04**: the token as `var()` of the new one, the file as an import of the new one.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| `--kol-font-family-sans-gothic` | theme | `--kol-font-family-sans-set`: the same value in every font mode (TG Rot, Special Gothic, Inter, JetBrains Mono, TG Malromur); the old name reads the new one at the root | 2026-12-05 |
| `--kol-rung-xs` | theme | `--kol-size-xs`, the same value in every skin; the old name reads the new (plan-2026-12-08-rename-rung 2.1: one word for a step of a scale) | 2026-12-08 |
| `--kol-rung-sm` | theme | `--kol-size-sm`, the same value in every skin; the old name reads the new (plan-2026-12-08-rename-rung 2.1: one word for a step of a scale) | 2026-12-08 |
| `--kol-rung-md` | theme | `--kol-size-md`, the same value in every skin; the old name reads the new (plan-2026-12-08-rename-rung 2.1: one word for a step of a scale) | 2026-12-08 |
| `--kol-rung-lg` | theme | `--kol-size-lg`, the same value in every skin; the old name reads the new (plan-2026-12-08-rename-rung 2.1: one word for a step of a scale) | 2026-12-08 |
| classes `kol-float-glass-dark` and `kol-float-glass-light` | theme | `kol-float-glass`, which follows the page's mode; media glass adds `.dark`. kol-component's `surface="glass-dark"` writes `kol-float-glass dark`, `"glass-light"` writes `kol-float-glass`; the old names stay `/* alias */` in the glass rules for a kol-component that still writes them (plan-2026-12-13-shadows-and-effects W3) | 2026-12-13 |
| `--kol-shadow-sm` | theme | `--kol-shadow-float`, or the shadow named for the part (`--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`); the old name reads the float shadow, so its white glow in dark is gone (plan-2026-12-13-shadows-and-effects W1) | 2026-12-13 |
| `--kol-shadow-md` | theme | `--kol-shadow-float`, or the shadow named for the part (`--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`); the old name reads the float shadow, so its white glow in dark is gone (plan-2026-12-13-shadows-and-effects W1) | 2026-12-13 |
| `--kol-shadow-lg` | theme | `--kol-shadow-float`, or the shadow named for the part (`--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`); the old name reads the float shadow, so its white glow in dark is gone (plan-2026-12-13-shadows-and-effects W1) | 2026-12-13 |
| `--kol-shadow-xl` | theme | `--kol-shadow-float`, or the shadow named for the part (`--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`); the old name reads the float shadow, so its white glow in dark is gone (plan-2026-12-13-shadows-and-effects W1) | 2026-12-13 |
| `--kol-shadow-inner` | theme | `--kol-shadow-float`, or the shadow named for the part (`--kol-menu-shadow`, `--kol-modal-shadow`, `--kol-tooltip-shadow`, `--kol-shadow-rail-up`); the old name reads the float shadow, so its white glow in dark is gone (plan-2026-12-13-shadows-and-effects W1) | 2026-12-13 |
| `--kol-media-tile-lit`, `--kol-media-tile-pill`, `--kol-media-tile-pill-ink` | theme | `--kol-ui-selected`: a picked tile's thumb and name wear the selected role in every theme; no reader was left, so no alias (plan-2026-12-08-default-on-roles 12.4) | 2026-12-08 |
| `kol-type-sans-gothic-classes.css` | theme | `kol-type-sans-classes.css`: the same 48 `.kol-sans-*` classes; the old file imports the new | 2026-12-05 |

## Icon names

2026-11-28.

kol-icons, interface set (plan-2026-11-23-icons-to-code W16.5). The iconset file's Interface page is the set; these names left it with no successor drawing. Their files are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/003-icons/icons-interface/retired/`, out of the tree since 2026-11-28 and not yet published. The rule is the ledger's: they drop from a release only after the estate scan on the iMac (`pnpm retirements`) shows who still names them; this gate reads barrel exports, and an icon name is not one, so the lists are kept here by hand and come off when that release ships.

- **Outlines, 107:** `app-squares`, `archive`, `bell-ringing`, `blinds`, `bolt-zigzag`, `book-copy`, `book-dashed`, `book-pen`, `brain-circuit`, `brain-gear`, `buildings`, `cake`, `camera-off`, `camera-scan`, `candy-cane`, `captions`, `cash`, `chart-bars-baseline`, `chart-bars-growth`, `chart-bars-growth-arrow`, `chart-bars-line`, `chart-donut`, `chart-dot-plot-dip`, `chart-dot-plot-rising`, `chart-line-jagged`, `check-circle`, `checkbox`, `circle-arrow-out-up-right`, `circles-grid-small`, `circles-pair`, `clipboard-pen-line`, `cloud-apps`, `cloud-download`, `cloud-monitor`, `cloud-rain`, `cloud-sun`, `compass-drafting`, `component-quartered`, `cone`, `constrain`, `courthouse`, `database-cycle`, `database-globe`, `database-network`, `database-refresh`, `design-file`, `disaster-recovery`, `disc`, `exchange`, `face-scan`, `face-smile`, `film`, `fish`, `gamepad`, `gauge-timer`, `gear-network`, `gift`, `globe-search`, `hand-gear`, `head-gear`, `hourglass-round`, `id-card`, `idea-bulb`, `images`, `layout-freeform`, `layout-sidebar-dots`, `lightbulb`, `location-arrow`, `manual-warning`, `map`, `map-route`, `monitor-pulse`, `page-two-lines`, `phone-chart`, `printer`, `radar-sweep`, `report-gear`, `robot-head`, `rocket`, `rotate-out`, `route-flag-pin`, `route-pins`, `scale-down`, `scissors`, `section`, `server`, `shape-union`, `shapes`, `shapes-on-image`, `shapes-stack`, `shapes-triangle`, `siren`, `skull`, `squares-linked`, `squares-linked-overlap`, `support`, `sword`, `terminal`, `time-zones`, `timer-reset`, `toggle-square`, `trend-search`, `utensils-crossed`, `venn-circles`, `video-film`, `watch`, `workflow-circle`.
- **Solids, 187:** the `-solid` cuts the page does not draw. The plain name keeps working: `variant="solid"` falls back to the outline. `alarm-smoke-solid`, `archive-solid`, `atomic-atoms-solid`, `atomic-molecule-circle-solid`, `atomic-molecule-cluster-solid`, `atomic-organism-blocks-solid`, `atomic-organism-ring-solid`, `atomic-organism-triangle-solid`, `bank-solid`, `bento-grid-solid`, `bento-header-solid`, `bento-solid`, `bin-lid-solid`, `block-diagram-solid`, `blocks-solid`, `blocks-steps-solid`, `bolt-zigzag-solid`, `bookmark-solid`, `brain-gear-solid`, `brain-solid`, `browser-check-solid`, `browser-code-solid`, `browser-solid`, `bucket-solid`, `buildings-solid`, `camera-solid`, `car-solid`, `cart-solid`, `cassette-tape-solid`, `chart-bars-baseline-solid`, `chart-bars-line-solid`, `chart-candlestick-solid`, `chart-candlestick-three-solid`, `chart-donut-ring-solid`, `chart-dot-plot-dip-solid`, `chart-dot-plot-rising-solid`, `chart-pie-slice-solid`, `chart-pie-solid`, `chart-pie-split-solid`, `chess-bishop-solid`, `chess-king-solid`, `chess-knight-solid`, `chess-pawn-solid`, `chess-queen-solid`, `chess-rook-solid`, `circle-user-solid`, `circles-grid-small-solid`, `circles-pair-solid`, `circles-three-solid`, `circuit-board-solid`, `clipboard-check-solid`, `clipboard-list-solid`, `cloud-apps-solid`, `cloud-rain-solid`, `cloud-solid`, `cloud-storm-solid`, `coffee-solid`, `coins-solid`, `columns-two-solid`, `compass-solid`, `component-solid`, `contract-corners-solid`, `courthouse-solid`, `cut-solid`, `database-cycle-solid`, `database-globe-solid`, `database-refresh-solid`, `database-server-solid`, `database-solid`, `desktop-camera-solid`, `desktop-code-solid`, `desktop-play-solid`, `desktop-solid`, `diamond-solid`, `disc-solid`, `dollar-solid`, `drop-solid`, `edit-solid`, `edit-square-solid`, `euro-solid`, `exchange-solid`, `expand-corners-solid`, `face-scan-solid`, `face-smile-solid`, `factory-solid`, `filter-solid`, `fire-solid`, `flag-solid`, `flow-tree-solid`, `folder-git-solid`, `folder-solid`, `folder-tree-solid`, `foundation-solid`, `gamepad-solid`, `gantt-solid`, `gear-network-solid`, `gear-solid`, `gem-solid`, `gift-solid`, `git-branch-down-solid`, `git-branch-solid`, `git-branch-straight-solid`, `git-commit-solid`, `git-compare-curved-solid`, `git-fork-solid`, `git-merge-solid`, `git-pull-request-solid`, `graduation-cap-solid`, `grid-solid`, `heart-solid`, `hierarchy-boxes-solid`, `hierarchy-four-solid`, `hierarchy-org-chart-solid`, `hierarchy-solid`, `home-solid`, `iceland-solid`, `image-solid`, `kanban-solid`, `key-solid`, `laptop-solid`, `layout-carousel-solid`, `layout-dashboard-solid`, `layout-freeform-solid`, `layout-template-solid`, `lifebuoy-solid`, `location-solid`, `manual-solid`, `manual-warning-solid`, `map-pin-solid`, `map-route-solid`, `medal-solid`, `microphone-solid`, `monitor-circle-solid`, `mouse-solid`, `music-note-solid`, `network-branch-solid`, `network-solid`, `network-star-solid`, `nodes-graph-solid`, `octagon-solid`, `package-open-solid`, `package-solid`, `podium-02-solid`, `podium-solid`, `polygon-solid`, `pound-solid`, `printer-solid`, `puzzle-solid`, `radio-solid`, `rectangle-solid`, `roadmap-solid`, `robot-head-solid`, `rocket-solid`, `route-flag-pin-solid`, `rows-stacked-solid`, `scale-solid`, `scan-solid`, `sd-card-solid`, `section-solid`, `server-solid`, `share-solid`, `shield-badge-solid`, `shield-solid`, `shop-solid`, `shopping-bag-solid`, `skull-solid`, `speaker-solid`, `spy-solid`, `stack-hang-solid`, `support-solid`, `tag-arrow-solid`, `toggle-off-solid`, `toggle-on-solid`, `traffic-light-solid`, `train-solid`, `tree-solid`, `tree-three-solid`, `trophy-solid`, `user-circle-solid`, `user-group-solid`, `user-solid`, `user-target-solid`, `users-solid`, `video-solid`, `vr-headset-solid`, `webcam-solid`, `yen-solid`.
- **Aliases, 60:** second names whose icon retired, out of `aliases.json`: `audit` (was `trend-search`), `barrel-solid` (was `database-solid`), `bars-baseline` (was `chart-bars-baseline`), `bars-baseline-solid` (was `chart-bars-baseline-solid`), `bars-line` (was `chart-bars-line`), `bars-line-solid` (was `chart-bars-line-solid`), `brain-cog` (was `brain-gear`), `chess-bishop-black` (was `chess-bishop-solid`), `chess-king-black` (was `chess-king-solid`), `chess-knight-black` (was `chess-knight-solid`), `chess-pawn-black` (was `chess-pawn-solid`), `chess-queen-black` (was `chess-queen-solid`), `chess-rook-black` (was `chess-rook-solid`), `circles-grid-02` (was `circles-grid-small`), `compass-02` (was `compass-drafting`), `compliance-roadmap-01` (was `route-flag-pin`), `component-01-solid` (was `component-solid`), `component-02` (was `component-quartered`), `donut-chart` (was `chart-donut`), `donut-ring-solid` (was `chart-donut-ring-solid`), `dot-plot-03` (was `chart-dot-plot-dip`), `dot-plot-04` (was `chart-dot-plot-rising`), `dot-plot-dip` (was `chart-dot-plot-dip`), `dot-plot-dip-solid` (was `chart-dot-plot-dip-solid`), `dot-plot-rising` (was `chart-dot-plot-rising`), `dot-plot-rising-solid` (was `chart-dot-plot-rising-solid`), `git-branch-up-solid` (was `git-merge-solid`), `growth-bars` (was `chart-bars-growth`), `growth-bars-arrow` (was `chart-bars-growth-arrow`), `heart-half-solid` (was `heart-solid`), `hierarchy-bracket-solid` (was `hierarchy-solid`), `idea-bulb-02` (was `idea-bulb`), `idea-bulb-rays` (was `idea-bulb`), `incident-report` (was `siren`), `line-chart-02` (was `chart-line-jagged`), `line-chart-jagged` (was `chart-line-jagged`), `navigation-home-solid` (was `home-solid`), `pencil-solid` (was `edit-solid`), `pennant-solid` (was `flag-solid`), `restore-01` (was `timer-reset`), `robot-solid` (was `robot-head-solid`), `scale-up-and-down-02` (was `scale-down`), `send-02` (was `location-arrow`), `send-pointer` (was `location-arrow`), `shapes-02` (was `shapes-triangle`), `shield-notch-solid` (was `shield-solid`), `shield-round-solid` (was `shield-solid`), `shield-wave-solid` (was `shield-solid`), `skull-02` (was `skull`), `skull-jaw` (was `skull`), `squares-linked-02` (was `squares-linked-overlap`), `toggle-left-solid` (was `toggle-off-solid`), `toggle-oval-solid` (was `toggle-off-solid`), `toggle-right-solid` (was `toggle-on-solid`), `toggle-square-02` (was `toggle-square`), `two-weeks-free-01` (was `gift`), `uptime-03` (was `monitor-pulse`), `watch-24` (was `watch`), `weather-and-science-01` (was `cloud-rain`), `weather-and-science-04` (was `cloud-sun`).
- **The 21 held, settled the same day (round 2):** back on the page and drawn from it: `check`, `gear`, `maximize`, `rectangle`, `sync`, `circles-three`, `rabbit`, `view-list`, `line`, `star-solid`. Aliases now, their tags on the target, files in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/003-icons/icons-interface/retired/held/`: `checklist` to `list-checks`, `drag-handle` to `grip-vertical`, `journal` to `notebook`, `more-circle` to `more-horizontal`, `stopwatch-solid` to `stopwatch`, `toggle-square-solid` to `toggle-on`, `chart-line-simple` to `chart-line`, `cloud-gear` to `cloud`, `folder-tree` to `tree`, `grid-horizontal` to `grip-horizontal`. `alert-triangle` was an alias of `triangle` for an hour; since W17.1 it is his own drawing on the page, a real file again with its `-solid`. No `held` folder is left.
- **Round 2, also:** `folder-gear` left the page and is an alias of `folder`. `user-circle` drew the same as `circle-user` and is its alias, file in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/003-icons/icons-interface/retired/circle/`. Signal's plain shapes resolve to Interface, the base set: `ascii-backslash` to `backslash`, `ascii-pipe` to `pipe`, `ascii-dot` to `dot`, `ascii-block` to `rectangle`, `ascii-block-solid` to `square-solid`, `dither-diamond` to `instance-inset`, `dither-diamond-solid` to `instance-inset-solid`; files in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/003-icons/icons-interface/retired/signal/`. These are permanent aliases in `aliases.json`, not drops, so no consumer breaks.

## Icon renames

2026-12-05.

kol-icons, editor set (plan-2026-12-05-closing-type-float-tickets W3.1; ships in kol-icons 0.78.0). The `kolbox` folder of `kol-icon-set-editor` is gone; he crossed out 22 of its 32 drawings. Every old name still loads. These are permanent aliases in `packages/icons/src/aliases.json`, not drops, so no consumer breaks; the files are in `_local/trash/135-kolbox-icon-folder/`. Each target was picked by looking at the drawings across all the sets (`_local/trash/_media/022-closing-plan-pictures/003-kolbox-icons-replacements.png`), and is his to rule on.

| Alias | Package | Replacement | Since |
|---|---|---|---|
| icon `adjust` | icons | `settings-sliders-vertical` (interface), the vertical sliders | 2026-12-05 |
| icon `drop-shadow` | icons | `shadow-drop` (editor) | 2026-12-05 |
| icon `fill-style` | icons | `circles-grid` (interface), the four circles | 2026-12-05 |
| icon `inner-shadow` | icons | `shadow-inner` (editor) | 2026-12-05 |
| icon `keyframe-add` | icons | `keyframe` (editor) | 2026-12-05 |
| icon `layer-image` | icons | `image` (interface) | 2026-12-05 |
| icon `layer-rectangle` | icons | `rectangle` (interface) | 2026-12-05 |
| icon `layer-slot` | icons | `plus-square` (interface) | 2026-12-05 |
| icon `layout-vertical` | icons | `rows-stacked` (interface), two stacked rows | 2026-12-05 |
| icon `paint-image` | icons | `image` (interface) | 2026-12-05 |
| icon `pen-tool` | icons | `bezier-pen-handles` (editor), the same pen with its handles | 2026-12-05 |
| icon `tool-crop` | icons | `crop` (editor) | 2026-12-05 |
| icon `tool-frame` | icons | `frame` (editor); `layer-frame`, its alias since 2026-11-28, now points at `frame` too | 2026-12-05 |
| icon `tool-hand` | icons | `hand` (interface) | 2026-12-05 |
| icon `tool-image` | icons | `image` (interface) | 2026-12-05 |
| icon `tool-pattern` | icons | `pattern-tool` (editor) | 2026-12-05 |
| icon `tool-pen` | icons | `pen-nib` (editor) | 2026-12-05 |
| icon `tool-select` | icons | `pointer` (editor) | 2026-12-05 |
| icon `tool-text` | icons | `font` (editor); `layer-text` until 2026-12-20 | 2026-12-05 |
| icon `layer-text` | icons | `font` (editor), the same T at full size | 2026-12-20 |

No twin in the sets, held on the old drawing in `design` until he rules: `layer-autolayout`, `layer-section`, `no-paint`. The ten kept (`background-blur`, `brand-flow`, `collapse-all`, `export`, `flatten`, `layer-absolute`, `layer-blur`, `layer-text`, `paint-gradient`, `paint-video`) moved to `design` under their own names (`layer-text` retired into `font` 2026-12-20); a name is flat, so nothing that loads them changes.

## Markdown modes

plan-2026-12-06-folio-home W3.1 (kol-theme 0.262.0, kol-framework 0.80.0): the five markdown text-style sets are one sheet and five modes, `kol-markdown.css` and `data-markdown` (docs `01-foundations/03-typography.md` § Markdown modes). The older classes are not aliased onto it yet: their rules stay as they were, so kol-website, kol-atlas, kol-branding and kol-workshop draw as before, and they retire one by one as each consumer moves its markup to `data-markdown`. A `MarkdownPage` root carries both (the old class for layout, the mode for type; the mode is later in the cascade). No date set; each drops when the estate grep finds no user.

| Old | Where | Replacement | Since |
|---|---|---|---|
| `.kol-prose h1` to `h6`, `p`, `li`, `blockquote`, `code`, `pre`, `table`, `figure`, `footer` (the element type; `.kol-prose-display`, `-title`, `-lede`, `-label`, `-tagline` too) | kol-typography.css, kol-type-roles.css | `data-markdown="article"`, `.kol-md-<role>` | 2026-12-06 |
| `.kol-sheet` element type (h1 to h4, p, li, th, td, footnotes); its layout (number gutter, notes, outline) stays its own | kol-typography.css | `data-markdown="research"` | 2026-12-06 |
| `.kol-reader-prose` and its element rules, `.kol-reader-title`, `-chapter`, `-section` and the other reader roles (and their `.kol-folio-*` aliases) | kol-type-reader-classes.css | `data-markdown="folio"`, `.kol-md-<role>`; W3.2 moves folio | 2026-12-06 |
| `.kol-doc-*` (eyebrow, heading, section-title, lede, body, code, code-inline, table, figure, caption, footer) | kol-type-roles.css | `data-markdown="docs"` (was `workshop` until 2026-12-09); `data-doc-roles="docs"` types the classes meanwhile | 2026-12-06 |
| `data-markdown="workshop"` and `variant="workshop"` (the text style; plan-2026-12-08-ds-owns-the-ui 3.1) | kol-markdown.css, kol-framework `markdownVariants.js` | `docs`; `markdownSet` reads the old name as `docs`, the CSS block is in `_local/trash/188-workshop-text-style/` | 2026-12-09 |

## Incidents

Old names that gained a feature while already on the ledger. The rule (R4) is that an old name only waits to be removed. These six are past and cannot be undone, and each name is still imported, so it cannot drop yet. The gate skips an incident listed here by name and version; a new one still fails.

| Old name | Package version | Date |
|---|---|---|
| `PageHeader` | 0.324.0 | 2026-10-31 |
| `SideNav` | 0.54.0 | 2026-10-24 |
| `TabChips` | 0.317.3 | 2026-10-30 |
| `ShellDrawer` | 0.333.1 | 2026-11-03 |
| `Fader` | 0.8.0 | 2026-10-28 |
| `Knob` | 0.8.0 | 2026-10-28 |

## History

- 2026-12-28: **21 kol-theme classes nothing used dropped, BREAKING**: the rows are under Dropped, and `scripts/theme-classes-baseline.json` leaves them out. `kol-app-sheet`, `kol-app-body`, `--kol-radius-5` and `--kol-radius-14` stay, each with its reason in `KEEP` of `scripts/scan-theme-unused.mjs`.
- 2026-12-28: **the tones `grey` and `faint`, their classes and the `site` text style dropped, BREAKING** (plan-2026-12-27-next-chess-move-side-rail-folders 6.3): the rows are under Dropped, and `scripts/theme-classes-baseline.json` leaves out their eleven classes.
- 2026-12-27: **`Bezel` and `BezelClock` dropped, BREAKING** (kol-hardware 0.17.0, kol-theme 0.308.0): Monitor draws its Stage in a plain `ModuleFrame`; the rows are under Dropped.
- 2026-12-25: **`DashTooltip` and `useChartTooltip` dropped, BREAKING** (plan-2026-12-25-chess-board-rail 17.1): the charts carry kol-component's `Tooltip`; the rows are under Dropped.
- 2026-12-25: **42 parts merged into the part that draws them, BREAKING** (plan-2026-12-25-library-code-sync 1.3): the rows are under Dropped, each with what to write instead.
- 2026-12-25: **22 inner parts lose their export, BREAKING** (plan-2026-12-25-library-code-sync 1.3): the rows are under Dropped; the code stays and the parent draws it. `DocFrontmatter` keeps its export, as kol-workshop's DocumentationReader draws it without DocPage's plate.
- 2026-12-25: **68 parts dropped in one batch, BREAKING** (plan-2026-12-25-library-code-sync 1.3): the rows are under Dropped. The alias rows of `Slider`, `Knob`, `Dropdown` and `ToolRailSlot` left the table above with them. Nine kol-theme classes went too: `kol-view-toggle`, `kol-control--plain`, `kol-spectrum-grid`, `kol-media-tiles`, `kol-rail-flyout` and the four `kol-document-title-*`; from kol-framework's sheet `kol-exit-preview`, `kol-portal-footer` and `kol-graphic`. In `_local/retired/323-parts-cut/`.
- 2026-12-17: **`CardFeatureItem` dropped, R3: 113 days old, nobody in the estate imports it.** kol-component drops the export, BREAKING; `SectionCardItem` stays. The rows of `DropdownTagFilter` and `BentoCard` leave too: their exports had already gone with the 26 parts nothing imported (kol-component 0.456.0).
- 2026-12-16: **`--kol-neutral-980`, `--kol-neutral-076` and `--kol-float-well` removed** (kol-theme 0.296.0, BREAKING): kol-website and kol-fxr moved off them (tickets `OldColourNames-website`, `-fxr`), so nothing reads them; use `--kol-base-default-grey-985`, `--kol-base-default-grey-184` and `--kol-app-well`. Kept in `_local/trash/238-last-colour-aliases/`.
- 2026-12-16: **63 colour names that only repeated another, removed; 12 greys merged** (plan-2026-12-16-colour-cut W2 and the grey merge, kol-theme Unreleased, BREAKING): their readers read the name they repeated, equal in the six scenes; no alias, as no other repo reads them. `--kol-color-absolute-black`, `--kol-color-absolute-white` and `--kol-float-well` become aliases with rows above. Originals in `_local/retired/236-colour-cut-w2/`.
- 2026-12-16: **201 colour names nothing draws, removed** (plan-2026-12-16-colour-cut W1, kol-theme Unreleased, BREAKING): 675 colour names to 474. Ladder steps (152) with the `text-`, `bg-`, `border-` and hover classes no source reads: every `fg-ab-inverse`, `oq-ab-inverse`, `fg-absolute-inverse` and `oq-absolute-inverse` step but `oq-absolute-inverse-96`; `fg-ab` but 08, 12, 24 and 48; `oq-ab` but 96; `fg-absolute` but 80; `oq-absolute` but 96; `fg-inverse` but 80; `oq-inverse` but 48. Aliases with no reader in any repo, so no alias left: `--kol-neutral-973`, `-949`, `-933`, `-878`, `-839`, `-259`, `-129`, `-137`, `-106`, `-045`; `--kol-accent-secondary-strong`, `-secondary-tint`, `-secondary-tint-soft`; `--kol-palette-blue-ink`, `-yellow-ink`, `-orange-ink`, `-magenta-ink`, `-light-gray-ink` and `--kol-palette-ink`; `--kol-kolbox-track-active`, `-field-strong`, `-tooltip`; `--kol-folio-surface`, `-mint`, `-green`, `-accent`, `-accent-soft`, `-page`, `-page-ink`. The rest: `--kol-surface-secondary-hover`, `-secondary-press`, `-secondary-inverse`, `-tertiary-inverse`, `-support-split`, `-support-split-inverse`, `-ab-split-inverse`, `-absolute-split-inverse`; `--kol-reader-page`, `-page-ink`; `--color-ui-warning`, `-info`, `-success` (the Tailwind `text-` and `bg-` utilities of those three, which nothing used); `--kol-btn-group-line`; `--kol-surface-sunken` in light reads `--kol-surface-ab-split` (was `--kol-oq-ab-100`, the same colour in every theme and mode); and the six bases only they read (`--kol-base-default-grey-949`, `-907`, `-871`, `-379`, `-248`, `-246`). Aliases kept, each with its reader: `--kol-neutral-980` and `-076` (kol-website `apps/web-cli` a, b, d and e css), `--kol-accent-secondary` and `-on-secondary` (kol-branding `kol-brand` and `kol-brand-template`), `--kol-fg-inverse-80` (kol-website `ContentText.jsx`), `--kol-oq-inverse-48` (kol-website `FontsInUse.jsx`). Divider's `inverse` prop draws no rule now (its `bg-fg-inverse-NN` and `bg-oq-inverse-NN` classes left; nothing in the estate passes it). Files as they were: `_local/retired/235-colour-cut-w1/`.
- 2026-12-16: **Three float tokens retired** (kol-theme 0.291.0): `--kol-float-module-w`, `--kol-float-module-gap`, `--kol-float-collapsed-h`, read by nothing once `RailFloat` went; kept in `_local/trash/230-float-module-tokens/`.
- 2026-12-16: **`RailFloat` retired** (plan-2026-12-16-minimized-ui 3.1): kol-component drops the export and kol-shell the re-export, BREAKING (`RailHeader` stays). Against R2, on his ruling 2026-12-16: kol-foundry's typelab (`tg-tools/kol-typelab/src/pages/Workspace.jsx`) still imports it and stays pinned to kol-component 0.378.0, and no ticket goes there. Not an alias, so no row above. In `_local/retired/229-railfloat/`.
- 2026-12-13: **173 kol-theme names nothing used, removed** (plan-2026-12-13-shadows-and-effects W0): 69 old chess classes, the workshop `shell-*` and `docs-*` classes, the float and crumb tokens left from removed parts, the `.elevation-*` classes and the rest listed in `_local/retired/211-theme-unused/README.md`. No repo on the MBP read any of them (`pnpm validate:theme-unused`, which now keeps it that way). Not aliases, so no rows above; the class baseline was rewritten.
- 2026-12-13: **The Minimal Style removed** (plan-2026-12-13-status-colours-one-set W2): kol-theme's three `data-theme-variant="minimal"` blocks left `kol-color.css`; nothing in any repo set the Style. In `_local/retired/209-minimal-style/`. Not an alias, so no row above. Slider's `variant="minimal"` is a different thing and stays.
- 2026-12-13: **`variant="kolbox"` and `variant="folio"` dropped** (kol-fxr plan 99 W2, ticket NoVariantKolbox): kol-fxr's 315 uses moved to the job names, so no component checks either word: kol-component 0.442.0 and kol-shell 0.163.0, BREAKING. Their 48 prop rows left the table above; the pre-drop files are in `_local/retired/208-theme-word-alias/`. kol-website's foundry page (12 uses) moves by ticket before it bumps.
- 2026-12-13: **No variant names a Style** (plan-2026-12-13-no-variant-names-a-style 1.2): every `variant="kolbox"` inside KOL (258) now says its job; new job names ButtonSplit `joined`, RailHint `docked`, StepList `rail`, Table `files`, DropdownStepper `fused`. The word stays accepted.
- 2026-12-13: **LabeledControlSection is the name again** (plan-2026-12-13-chess-ui-match 2.1): the rename below is reversed on his word, *"I only know it as LabeledControlSection"*; `ControlSection` is the alias now, kol-fxr's 24 files keep working on it.
- 2026-12-13: **ControlSection** (plan-2026-12-13-component-families 5.1): `LabeledControlSection` is renamed `ControlSection` with its fold, and `InspectorSection` folds in as `variant="inspector"`; both old names, and `Section`, are aliases. KOL's own uses moved; kol-fxr's 21 files keep working on the alias.
- 2026-12-13: **41 unused components removed, not aliased** (plan-2026-12-13-component-families W4, his rulings on `docs/documentation/00-overview/07-unused-components.md`). Each had 0 apps, 0 apps reached through a host and 0 internal uses on the corrected counter, and a source search of kol-fxr, kol-website, kol-chess, kol-mirror and kol-foundry found none. kol-component 0.438.0 (19), kol-dashboards 0.21.0 (6), kol-shell 0.158.0 (9), kol-workshop 0.56.0 (4), kol-store 0.5.0 (2), kol-content 0.19.0 (1), each BREAKING. Files, previews, pages and pictures in `_local/retired/206-unused-components/`.
- 2026-12-21: **kol-resume came back as kol-folio's resume builder** (FolioResumeToggleCheckbox, his word: *"resume as in a blank resume builder should live here and ship with folio"*): kol-resume 0.3.0's source copied from kol-branding to `packages/folio/src/resume/`, exported as `@kolkrabbi/kol-folio/resume` in 0.18.0; kol-folio drops its kol-resume dependency. kol-branding's `apps/brand` switches and retires its copy (ticket filed there).
- 2026-12-12: **9 aliases dropped, R3: past 30 days, nobody in the estate imports them** (plan-2026-12-12-two-simple-tickets W3, his "sure"). kol-component 0.436.0 `FloatModule`, `SettingsGroup`, `SettingsCell`, `SettingsSlider`, `SettingsRange`, `SettingsSelect`, `SettingsSegmented`, `SettingsToggle` and `SettingsText`; kol-shell 0.156.0 the `FloatModule` re-export. Each BREAKING in its changelog; the originals in `_local/retired/200-nine-aliases-dropped/`.
- 2026-12-06: **19 aliases dropped, R3: past 30 days, nobody in the estate imports them** (plan-2026-12-06-validate-green 3.1). Each export left its barrel, flagged BREAKING in its changelog, its row left the table above: kol-component 0.412.0 `AudioPlayer`, `AudioPreview` and `AudioSheet` (use `MediaPlayer variant="audio"`, `frame` for the window, `onDuration(s)` is `onMeta({ len })`), `VideoSheet` (`MediaPlayer variant="video" frame`), `HlsVideo` (`BackgroundVideo`), `Logomark` (`VectorLoader`), `MobileTabBar` (`TabsRow variant="stacked" placement="phone"`), `PAGE_HEADER_ROLES` (`SECTION_TEXT_LEVELS`), `PanViewport` (`CanvasEditor panEnabled`) and `RotaryDial` (`Knob`, with its `./atoms/RotaryDial` deep path); kol-framework 0.79.0 `AppShell` (`SiteLayout`, or `PageLayout`; kol-shell's `AppShell` is a different component and stays) and `BrandHero` (`PageHero`); kol-shell 0.143.0 `PhoneNav` (`AppFloatNav`, `nav` is `mobile`), `PHONE_NAV_VARIANTS` (`APP_FLOAT_NAV_VARIANTS`), `TransportPill` (`AppFloatNav variant="transport"`) and its `Logomark` re-export; kol-icons 0.82.0 `KOL_ICON_SET_V1`, `KOL_ICON_SET_V1_NAMES` and `KOL_ICON_SET_V1_META` (the `KOL_ICON_SET_INTERFACE` names); kol-theme 0.258.0 the class `kol-dd-menu` (`kol-menu-panel`), the class baseline rewritten. Nothing in this repo imported or rendered any of them (only comments named them). `MobileTabBar.jsx`, `PhoneNav.jsx`, `TransportPill.jsx`, the showcase's `BrandHero.mdx`, and every edited file as it was (`before/`) are in `_local/retired/152-aliases-dropped/`. Two ghost rows left the tables the same day (3.2): `GeneratorRail` (kol-design-editor's, which no barrel here ships: the editor left this repo) and `RailHeader` (a live component, never marked as an alias; the row, which mapped it onto `Header variant="property"`, is in `before/`). The ten R1 lines on `TabsRow`, its seven `TABBAR_*` constants and `tabbarPillWidth` and `tabbarPillSlot` were not aliases: see the `TabsRow look` row under Props.
- 2026-12-05: **the identity set dropped from kol-icons, not windowed** (his word: *"ok do it then? whats the blocker"*): kol-icons 0.81.0, kol-workshop 0.52.0 (no kol-brand dependency), kol-framework 0.78.0 and kol-component 0.410.0, each BREAKING; the four Props rows are gone; the section The identity marks leave for kol-branding says what left. Everything is in `_local/trash/149-identity-set/`.
- 2026-12-05: **the foundry CSS left kol-theme** (0.257.0, BREAKING): kol-website holds it (`FoundryCssComesHome`, closed); nothing in kol-ds-ui used it.
- 2026-12-05: **the styleguide CSS left kol-theme** (0.256.0, BREAKING): kol-styleguide 0.33.0 ships it; the kol-brand and kol-styleguide `@source` pairs are out of `kol-sources.css`; `kol-components-foundry.css` stays until kol-website's `FoundryCssComesHome` closes.
- 2026-12-05: **the identity marks left for kol-branding** (plan-2026-12-05-brand-side-leaves-foundry-retires W5): `@kolkrabbi/kol-identity` 0.1.0 holds them; kol-icons' identity set is an alias until 2027-01-04; four bases take the mark as a node (`RailSwitcher mark`, `mark.icon` as a node, `ShellLayout siteMark` and `mark`, `PortalFooter mark`), their by-name reads four Props rows; `apps/identity` to `_local/retired/145-identity-app/`. The section The identity marks leave for kol-branding above has the drop's steps.
- 2026-12-05: **the brand side left for kol-branding** (plan-2026-12-05-brand-side-leaves-foundry-retires W4): `kol-styleguide`, `kol-brand-template`, `kol-brand`, `kol-print`, `kol-deck` and `kol-resume`, published from kol-branding from today, and kol-styleguide's 24 alias rows; the section The brand side leaves for kol-branding above says where everything went.
- 2026-12-05: **kol-foundry retired from this repo** (plan-2026-12-05-brand-side-leaves-foundry-retires W1): the package at 0.17.0, its six alias rows (`TypeSample`, `TypeSpecCard`, `TypeSpecimenLive`, `SpecimenSectionHeader`, `ColorLoader`, `IntroLoader`) and `LoaderIntro` left together; the section kol-foundry leaves above says where everything went. The foundry system is kol-website's.

- 2026-12-05: **The editor set's `kolbox` folder is gone** (plan-2026-12-05-closing-type-float-tickets W3.1): 19 names are aliases (above), three held, ten moved. The same day (W3.1b, W4.2) `collapse-all` and `collapse-layers` were redrawn as one pair, the transport row took play's footprint and the carets play's triangle; every file redrawn is in `_local/trash/136-closing-icons-redrawn/before/`.

- 2026-12-03: **Right Grotesk leaves kol-theme** (plan-2026-12-03-special-gothic-replaces-right-grotesk W2.1, kol-theme 0.250.0): the family tokens take Special Gothic, the faces and old values go to the opt-in `kol-typography-right-grotesk.css` until 2027-01-02, the files in `public/fonts/right-grotesk/` to `_local/trash/_fonts/128-right-grotesk-fonts/`, and the 0.249.0 test file `kol-typography-gothic-test.css` to `_local/trash/129-special-gothic-test/`. `PublicSansByLink` and the Public Sans links stay: `.kol-sheet`'s `--body` still names Public Sans.
- 2026-11-29: **The theme words leave the names** (plan-2026-11-29-one-set-fold W6): 23 `--kol-kolbox-*` and 15 `--kol-folio-*` properties, 4 `data-kolbox-*` and 3 `data-folio-*` attributes, 30 classes, 2 theme files and `KolboxGlyph` take plain names (the Theme names table above); the `folio` theme variant is kept in the alias block. Nothing renders differently. Drop after 2026-12-29.

- 2026-11-29: **CommandOverlay, ShortcutsOverlay, SelectionOverlay and ReadingContents are one set; W3 is closed** (plan-2026-11-29-one-set-fold W3 run 3): no export renamed. Their theme words are accepted and draw the plain builds above (`groups`, `mode="commands"`, `variant="search"`, `variant="corners"`) or nothing; the grouped search modal's width is `--kol-command-w`. Toast had no branch and is unchanged. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/` (`*.pre-w3c.*`, `kol-components-w3c-removed-selectors.css`).
- 2026-11-29: **ButtonGroup, ButtonSplit, AccountMenu, TabsRow, TabsDocument, FindBar and MenuBar are one set** (plan-2026-11-29-one-set-fold W3 run 2): no export renamed. Their theme words are accepted and draw the plain builds above (`icons`, `track`, `compact`, `rail`, the `onMenu` shape) or nothing; the look is the theme's `--kol-btn-group-*`, `--kol-btn-split-fill`, `--kol-account-chip-fill`, `--kol-tabs-track-*`, `--kol-doctabs-*`, `--kol-find-bar-line` and `--kol-menubar-*`. AlignmentGrid's strips name `variant="icons"`. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/` (`*.pre-w3b.*`, `*.w3b-removed-selectors.css`).
- 2026-11-29: **ColorInputRow, ColorSwatch, SwatchGrid, SwatchControls, AlignmentGrid, ParamBindDot and the spectrum controls are one set** (plan-2026-11-29-one-set-fold W2 runs 3 and 4): no export renamed, so no new rows. Their `variant="kolbox"` and `variant="folio"` are accepted: ColorInputRow's draw `joined` and `variant="readonly"`, SwatchStack's `variant="compact"`, AlignmentGrid's `layout="strips"`, the rest do nothing. The look is the theme's `--kol-color-row-*`, `--kol-swatch-*`, `--kol-swatch-stack-line`, `--kol-bind-*`, `--kol-spectrum-*` and `--kol-wheel-*`. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/`.
- 2026-11-29: **Slider, QuantityInput, ToggleSwitch, ToggleCheckbox and XYPad are one set** (plan-2026-11-29-one-set-fold W2 run 2): their `variant="kolbox"` and `variant="folio"` are accepted (QuantityInput's draw `controls="field"`); the look is the theme's `--kol-slider-*`, `--kol-switch-*`, `--kol-check-*` and `--kol-xy-*`. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/`.
- 2026-11-29: **Input, Textarea, FieldPair, LabeledControl and Kbd are one set** (plan-2026-11-29-one-set-fold W2 run 1): `useKolboxField` is an alias of `useFieldCommit`; their `variant="kolbox"` and `variant="folio"` are accepted and do nothing; the look is the theme's `--kol-input-*`, `--kol-textarea-*`, `--kol-label-*` and `--kol-kbd-*`. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/`.
- 2026-11-29: **Button is one set** (plan-2026-11-29-one-set-fold 1.4): `variant="kolbox"` and `variant="folio"` are accepted and do nothing; the look is the theme's `--kol-btn-*`. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/`.
- 2026-11-29: **Tooltip and the panel shell are one set** (plan-2026-11-29-one-set-fold 1.1, 1.3): `InTooltipKolbox` and `KolboxShell` are aliases; the `variant` looks of Tooltip, PopoverPanel, ModalShell, ModalDialog and ModalProvider are accepted and do nothing. The removed paths and selectors are in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/084-one-set-fold-retired/`.
- 2026-11-29: **`LogoSystem`, `LogoTuner` and `logoInks` dropped, not aged out** (plan-2026-11-29-editor-leaves-the-ds 5.1, on his word: *"fxr has disconnected tuner, so you dont really need it either"*). Never aliases, so never rows: the exports left `kol-component` 0.383.0 with the `@kolkrabbi/kol-tuner` dependency, the board rules left `kol-theme` 0.229.0, BREAKING in both changelogs; sources in `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/020-editor/editor-leaves/`. `@kolkrabbi/kol-tuner` 0.1.0 is deprecated on the registry. kol-fxr, their one consumer, had already disconnected them.

- 2026-11-28: **Interface icon names off the page** (W16.5): 107 outlines, 187 solids and 60 aliases retired to `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/003-icons/icons-interface/retired/`; the 21 held in code were settled the same day (10 back on the page, 11 aliases); listed above under Icon names. Renamed and merged names are permanent aliases in `aliases.json`, not ledger rows.

- 2026-11-18: **Radius named by its number** (plan-2026-11-18-kolbox-system W1.2): `--kol-radius-0`, `-2`, `-4`, `-6`, `-8`, `-12`, `-16` and `-full`. The seven size names are token aliases, each the px it was, so no consumer moves. This gate reads barrels and classes, not tokens, so the rows above come off when a human decides, as `--kol-float-fold-h`.

- 2026-11-07: **Three deep-path aliases** (`atoms/CloseButton`, `utilities/FullscreenOverlay`, `utilities/LoaderOverlay`) on the ledger: the files moved to `molecules/`, the old subpaths stay in kol-component's `exports`. ⚠️ This gate reads barrel exports, not the `exports` map, so it cannot age these out; drop them by hand once no repo imports the old path (kol-website `apps/media/src/KindOverview.jsx` and media-fixture did on the day).

- 2026-11-07: **`MenuPopover` dropped** (R3: deprecated 2026-07-02, no importer in the estate; plan-2026-11-07-menu-system 1.2). Export removed from `kol-component` 0.348.0, source and its workbench story quarantined to `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/057-menupopover/`, BREAKING in the changelog. Use `MenuItem`, same props.

- 2026-09-26: **The four elder display classes dropped** (R3: 30 days, nobody imports them): `kol-display-lg`, `kol-display-section`, `kol-display-section-sm`, `kol-display-subsection`. Rules removed from `kol-theme/kol-typography.css`, the block quarantined to `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/005-elder-display-classes/`, BREAKING in the theme changelog. Use `kol-sans-display-01` / `-02` / `-03` + `uppercase`.

- 2026-09-25: **`FoundryCTA` dropped** (R3: 30 days, no importer in the estate). Export removed from `kol-component`, source quarantined to `kol-ds-ui-retired-001-122-2026-12-03.zip/retired/004-foundry-cta/`, BREAKING in the changelog. It never had a showcase page, an alias does not get one, which is how the user found it: searching the site for a component the gate was talking about.

- 2026-08-30: **ContentSetRetirement step 3: the nine Content Set rows are gone, dropped not aged out.** `ArticleCard`, `ListingCard`, `MediaCard`, `MediaRow`, `GridCard` (shell), `PrintGridCard`, `WorkCard`, `WorkListItem`, `TypefaceLibraryItem` removed from five barrels; sources quarantined to `_tmp/2026-08-30-content-set-exports/`, never deleted. R3 never fired on them: the estate sweep showed no consumer outside this repo, so the user ruled the drop early rather than waiting 30 days. The showcase's four live compositions (article-grid, work-grid, stack-blog, work-portfolio), the typeface demo and kol-store's own `PrintsGrid` were migrated onto ContentCard/ContentRow in the same pass; the dead `content-card-comparison` set was quarantined whole. kol-dashboards' `GridCard` is a different component and stays (ruled 2026-08-27).

  ⚠️ The same day, four VARIANT names were renamed with prop-value aliases (`default`→`file`, `print`→`catalog`, `work`→`showcase`, `typeface`→`showcase layout="canvas"`). **This gate cannot see those**: it reads barrel exports, and a prop value is not one. Nothing will age them out; they come off when a human decides.

- 2026-09-03: the tone axis (tone-is-the-ground-axis): Button's `primary`, `secondary`, `outline`, `ghost`, `grey` are PROP-VALUE aliases of `tone="…"` now, and the CSS classes `.kol-btn-{those}`, `.kol-control--filled` / `--outline`, `.kol-icon-frame-{primary,secondary,accent,outline,ghost,nav,grey,danger}`, `.kol-dd-trigger--grey` and `.kol-dd-panel--{primary,grey,outline}` are CLASS aliases of `.kol-tone-*` (the same bundle under `:where()`). Neither kind is visible to this gate (a prop value is not an export, and the class aliases are selector lists, not `@deprecated` rules) so they are recorded here and come off when a human decides; the estate hand-stamps `kol-btn-*` in eight files, so the classes stay until those are swept. `tone="default"` is not an alias of `primary`: it means inherit. Same day, later: `tone="secondary"` changed MEANING (the page surface; theme 0.138.0) and `inverted` took the fill it used to mean, Button's `secondary` variant now aliases `inverted`, pixels unchanged. `tone="inverse"` stays sunken's prop-value alias (one kol-website call, `LibraryLocal.jsx`); it drops when that moves, and does not become `inverted`.

- 2026-08-27: R4 written after the ListingCard incident: an alias may not gain behaviour. Same day: CSS classes join the system (DisplayTightRamp): the elder display voice's four classes are the first rows, the display ramp itself moved to the Tight cut.

- 2026-08-26: the system written. Before it an alias had no lifetime: "removed at the next major" was on every one, nothing scheduled a major, and the older aliases were on no list at all (user: *"is there any system behind it"*). First sweep found 20.

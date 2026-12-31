# Owed to the showcase

A list of what the showcase and its docs still lack. Kept with each release; worked when he says.

- 2026-12-31: `FilesList` has no example with a starred row, so the boxed star (`Toggle variant="boxed"`, kol-component 0.487.0) shows only on the `toggle` page.
- 2026-12-31: the generated family pages and usage data are not rebuilt for `Rating`, `RatingFlag`, `ColorLabel`, `LightPad`, `RowPickGroup`, `MediaFeature` and the icon `flag-x`.
- 2026-12-31: no doc says that button, split button, menu trigger and dropdown chevrons are 6 at desk and 12 on a phone (kol-theme 0.320.0). `docs/documentation/01-foundations/09-sizes.md` is the place.
- 2026-12-31: the `left-rail` page has no example with `onPlace`; the chip shows only on the `rail` page, example `file`.
- 2026-12-31: `SignInPage` was not seen under Kolbox; the `sign-in-page` page is in the default style.
- 2026-12-31: the section "A row that is picked and put in order" on the `swatch` and `input-group` pages was not opened in a browser.
- 2026-12-31: `board-solid` still has square corners; `board` has 2 px ones (kol-icons 0.91.0).
- 2026-12-31: the generated family pages are not rebuilt for `OverlayName` and `SignInPage`'s new look.
- 2026-12-31: the paint row (`ColorInputRow` with `paint`) was not tried in fxr on the local packages; fxr's Fill and Labs rows are unseen.
- 2026-12-31: `OverlayTag` (kol-component 0.491.0) has no example; the generated family pages are not rebuilt for it, `PointReadout`, `OptionRow` and `FieldError`.
- 2026-12-31: no example shows `insertLabel` or a `HomeRail` row with `count` and `action`.
- 2026-12-31: no example draws a grid of 200 cards or more, so the near-the-screen drawing (kol-shell 0.198.0) shows on no page. It was measured on `_local/tmp/629-last-nine-checks/plan-check.jsx`.
- 2026-12-31: the parts of kol-component 0.491.0 and kol-shell 0.198.0 were seen in dark under Kolbox on a check page only; not tried in kol-fxr or kol-phrm.

## Built, not seen running

A part or a state that shipped and that nobody has seen on screen. A row goes in with the release that ships it, whichever repo's session built it, and leaves when it is seen in the showcase. Kept since 2026-12-31 (kol-fxr plan 126 W3): before that such parts were written only in the app's own session log.

| KOL part and state | Release | Showcase page and example | Where an app uses it | Seen |
|---|---|---|---|---|
| `OptionRow as="button"` with `icon` and `trailing` | kol-component 0.491.0 | `option-row`, `basic` | kol-fxr, Labs start picker | no |
| `PointReadout` | 0.491.0 | `point-readout`, `basic` | kol-fxr, values over a finger on the phone stage | no |
| `OverlayMark label` | 0.491.0 | `selection-overlay`, `mark-label` | kol-fxr, a handle's name in Tune | no |
| `Tooltip asChild` on a `label` | 0.491.0 | `tooltip`, `file` | kol-fxr, the logo board | no |
| `RailTweaks line={false}` | 0.491.0 | `rail-tweaks`, `no-line` | kol-fxr, the Tune popover in Type | no |
| `LabeledControl readout` | 0.487.0 | `labeled-control`, `readout` | kol-fxr, the read-out rows | no |
| `LabeledControl sentence` | 0.487.0 | `labeled-control`, `sentence` | kol-fxr, the Locks row | no |
| `RowPickGroup` round a `FileRow flush` | 0.487.0 | `input-group`, `row-pick-reference` | kol-fxr, the Reference row (a plain `FileRow flush` there) | no |
| `RowPickGroup` round a picked row | 0.487.0 | `input-group`, `row-pick-group` | kol-fxr, a picked Export row | no |
| `LightPad` | 0.487.0 | `light-pad`, `basic` | kol-fxr, the glass filter's light angle | no |
| `Input` holding an applied text style | 0.488.0 | `input`, `text-style` | kol-fxr, the text style field | no |
| `FieldError` | 0.488.0 | `field-error`, `basic` | kol-fxr, the clip export error | no |
| `ConstructionFrameLine label` and `anchor="start"` | 0.492.0 | `construction-frame-line`, `label` | kol-fxr, the type lab's line names | in kol-fxr, the end anchor, 2026-12-31 |
| `OverlayCaret`, and `variant="type"` | 0.493.0 | `selection-overlay`, `caret` | kol-fxr, the type lab's caret (not swapped yet) | no |
| `OverlayRegions` | 0.493.0 | `selection-overlay`, `regions` | kol-fxr, the Shape builder (not swapped yet) | no |
| `SelectionOverlay diagonal` | 0.493.0 | none yet | kol-fxr, Shift while a shape is drawn (not swapped yet) | no |
| `OverlayMark labelSide="left"` | 0.493.0 | none yet | kol-fxr, Morfx's percents (not swapped yet) | no |
| `FieldPair align="start"` | 0.493.0 | none yet, a sentence on `input-group` | kol-fxr, the auto layout row (not swapped yet) | no |
| `pickImage({ file: true })` | 0.493.0 | no page | kol-fxr, photo upload and Insert image (not swapped yet) | no |
| `FilesList hold`, and the Media right click and Columns double click | 0.493.0 | none yet | kol-phrm, Media and Home's list | no |
| `EffectSourceCard` hidden under `MediaPicker` | kol-theme 0.324.0 | none | kol-fxr, Labs | no |
| `MobilePicker` | kol-shell 0.199.0 | `mobile-picker`: `basic`, `icon`, `groups` | kol-chess, three pickers (not swapped yet) | no |
| `ToggleGroup columns`, `groups` | 0.493.0 | `toggle-group`, `tiles` | kol-chess, the time controls (not swapped yet) | no |
| `useLoadMore` | 0.493.0 | no page | kol-shell `CatalogSearch` | no |
| `TransformationsPanel`, the rail's fields | 0.493.0 | `transformations-panel` | kol-fxr, the type lab's right rail | measured in a scratch bundle, not on the page |
| `TypeInfoLetter` kern row, both boxes 60 high | 0.493.0 | `type-info-letter`, `kern` | kol-fxr, the boxes over the dock | measured in a scratch bundle, not on the page |
| `ButtonGroup columns` with icons, `Badge dot` and `iconOnly`, `AccountMenu phone`, `LeftRail file` | 0.493.0 | `button-group` `columns-icons`, `badge` `dot` and `icon-only`, `avatar` `phone-menu`, `left-rail` `file` | kol-chess (not swapped yet) | on a static check page only |
| `SpecList onPress` | 0.493.0 | no page: `SpecList` has none | kol-chess, Home's Stats card | no |
| `HomeSections` card `media`, `PHONE_TYPE` | kol-shell 0.199.0 | a sentence on `mobile-home`; `phone-screen` | kol-chess | no |
| `ProportionBar joined` | kol-dashboards 0.35.0 | `chart`, `proportion` | kol-chess, apps/metric | no |
| `MarkdownBody linkComponent` | kol-framework 0.100.0 | `rich-text`, `links-and-blocks` | kol-chess, kol-monitor | no |

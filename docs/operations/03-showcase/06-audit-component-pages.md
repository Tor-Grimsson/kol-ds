---
title: Component pages audit
type: audit
status: draft
created: 2026-12-09
updated: 2026-12-12
description: Component pages against the review rules
tags:
  - domain/showcase
  - audience/agency-internal
related:
  - "[[07-component-pages|Component pages]]"
  - "[[INDEX|Showcase]]"
  - "[[05-audit-names-and-homes|Names and homes audit]]"
---

# Component pages audit

> **Parked, unfinished (2026-12-09).** The audit ran; the retire list has not moved and waits on his yes. The fixes are W1 to W9 of the plan, none built.

| | |
|---|---|
| Pages read | 660 on ui.kolkrabbi.io, Default and Kolbox |
| Keep | 568 (something imports it) |
| Retire | 81 (nothing imports it), list below, **not moved yet** |
| Check | 11 (not a package export: the showcase's own specimen parts, or a page) |
| Contact sheets | `_local/trash/_media/screenshots/001-before-888/112` to `122`, Default left, Kolbox right |
| Every row | `.kol/llm-context/audit-2026-12-09-component-pages.md` |
| Evidence per candidate | `.kol/llm-context/audit-2026-12-09-retire-evidence.md` |
| Plan | `.kol/llm-context/plan-2026-12-09-showcase-one-style-switch.md`, W0 |
| Scripts | `_local/trash/413-notes-and-plan-drafts/234-page-audit/` (audit, fill, evidence, report) |

## Rules

| Rule | Pages |
|---|---|
| mono text drawn in Default | 484 |
| mono text drawn in Kolbox | 357 |
| missing from the usage index | 210 |
| mono classes in component source | 162 |
| several instances in the preview source | 159 |
| no preview file | 153 |
| used only inside KOL | 118 |
| nothing uses it | 81 |
| mono set by hand in preview | 73 |
| own &lt;button> not KOL Button | 69 |
| used by name, not as a tag | 48 |
| no Kolbox choice | 23 |
| one-choice picker | 19 |
| not a package export | 11 |
| own line not KOL Divider | 8 |
| "MISSING" placeholders | 7 |

## Retire

- **kol-component** (35): CalendarDay, CalendarMonth, CalendarTimeline, CalendarWeek, CurveOverlay, FlyoutRow, FramedMediaBand, FunctionPlot, KeyframeEditor, LiveDot, MediaGalleryModes, MediaLibraryProvider, NavDrawer, NoticeBanner, PanelsMenu, PasswordInput, ProsePreview, QuadrantSync, ReadingActions, ReadingColumn, ReadingContents, ReadingContinue, ReadingOverview, ReadingPanel, RecordManager, SectionFooter, SizeChip, SummaryLine, TaskRow, TextFold, Toast, ToggleBracket, ToolPalette, ValueField, WorkspaceSwitcher
- **kol-dashboards** (17): AssetRow, Candlestick, CoverTile, DashSlotCard, FoldedHead, Histogram, KanbanColumn, Legend, LinkCard, LiveCard, NoteCard, PositionBlock, ProjectCard, ProportionBar, ScatterPlot, TaskCard, WeeklyBars
- **kol-shell** (15): AccountFooter, CanvasHint, DataStatus, DocsSearchField, FooterStrip, GlobalActions, PeriodNav, ProgressDock, PropertyRail, RailDisplayControls, RailFlyout, ReaderBar, SelectionMeasure, StatusStrip, TopControlsBar
- **kol-workshop** (4): ExhibitOverview, ExhibitPage, WorkshopDefaultRail, WorkshopRail
- **kol-chess** (3): ChessBoardWithSidebar, ChessHero, VariationTree
- **kol-framework** (3): PortalFooter, WebsiteFooter, WebsiteNavbar
- **kol-store** (2): PrintGridCardGsap, ProductDetailLayout
- **kol-content** (1): ScrollDriftGallery
- **kol-hardware** (1): TimeStrip

Open before the move: Toast, PasswordInput and NoticeBanner are basics a design system carries without a current user; CoverTile was named for the Folio set.

## Method

- **Pages:** every `/components/<slug>` link on `/components`. The live `<html>` pins `data-theme-variant="kolbox"`, so the card's "Default" is Kolbox; Default was measured with the pin taken off, Kolbox through the card's own picker.
- **Drawn rules:** mono is any text in the preview whose computed font is mono, outside code; empty is a preview with no visible text, picture or filled box.
- **Source rules:** mono classes, one-choice pickers and stacked instances read from the preview file; own `<button>` or line from the component file; tier and package from the usage index.
- **Uses:** the usage index skips folio, markdown, print and others, so 210 components were counted from source. A retire candidate was then searched for any import or re-export of its name: from `@kolkrabbi/*` in the ten consumer repos, from anywhere in kol-ds-ui's packages, `apps/` and the showcase's own pages. That kept 48 the first pass missed (fxr imports its windows as `WindowColor as KolWindowColor`). Showcase sets, workbench stories, docs and comments are not uses.

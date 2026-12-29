---
title: Audit — every component page against the raised rules
date: 2026-12-09
plan: plan-2026-12-09-showcase-one-style-switch.md (W0)
---

# Audit — every component page against the raised rules

660 pages on ui.kolkrabbi.io, read 2026-12-09. Default is measured with the page's Kolbox pin taken off; Kolbox through the card's own picker. Contact sheets: `_local/trash/_media/screenshots/001-before-888/112` to `122`. Script: `_local/retired/413-notes-and-plan-drafts/234-page-audit/`.

Keep 568, retire 81, check 11 (not a package export). Uses for components missing from the usage index were counted here from the ten consumer repos and kol-ds-ui's packages.

## Pages per rule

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
| no preview card | 71 |
| own <button> not KOL Button | 69 |
| used by name, not as a tag | 48 |
| no Kolbox choice | 23 |
| one-choice picker | 19 |
| not a package export | 11 |
| own line not KOL Divider | 8 |
| "MISSING" placeholders | 7 |
| page failed to load (page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "https://ui) | 1 |

## Retire (0 app uses, 0 KOL uses) — moves on his yes per batch

| Page | Package | Tier |
|---|---|---|
| account-footer | kol-shell | molecules |
| asset-row | kol-dashboards | molecules |
| calendar-day | kol-component | organisms |
| calendar-month | kol-component | organisms |
| calendar-timeline | kol-component | organisms |
| calendar-week | kol-component | organisms |
| candlestick | kol-dashboards | molecules |
| canvas-hint | kol-shell | atoms |
| chess-board-with-sidebar | kol-chess | organisms |
| chess-hero | kol-chess | organisms |
| cover-tile | kol-dashboards | molecules |
| curve-overlay | kol-component | utilities |
| dash-slot-card | kol-dashboards | molecules |
| data-status | kol-shell | molecules |
| docs-search-field | kol-shell |  |
| exhibit-overview | kol-workshop | organisms |
| exhibit-page | kol-workshop | organisms |
| flyout-row | kol-component | molecules |
| folded-head | kol-dashboards | molecules |
| footer-strip | kol-shell | molecules |
| framed-media-band | kol-component | organisms |
| function-plot | kol-component | atoms |
| global-actions | kol-shell | molecules |
| histogram | kol-dashboards | molecules |
| kanban-column | kol-dashboards | molecules |
| keyframe-editor | kol-component | organisms |
| legend | kol-dashboards | atoms |
| link-card | kol-dashboards | molecules |
| live-card | kol-dashboards | molecules |
| live-dot | kol-component | atoms |
| media-gallery-modes | kol-component | organisms |
| media-library-provider | kol-component | organisms |
| nav-drawer | kol-component | organisms |
| note-card | kol-dashboards | molecules |
| notice-banner | kol-component | molecules |
| panels-menu | kol-component | molecules |
| password-input | kol-component | molecules |
| period-nav | kol-shell | molecules |
| portal-footer | kol-framework | organisms |
| position-block | kol-dashboards | molecules |
| print-grid-card-gsap | kol-store | atoms |
| product-detail-layout | kol-store | organisms |
| progress-dock | kol-shell | molecules |
| project-card | kol-dashboards | molecules |
| property-rail | kol-shell | organisms |
| proportion-bar | kol-dashboards | atoms |
| prose-preview | kol-component | utilities |
| quadrant-sync | kol-component | utilities |
| rail-display-controls | kol-shell | molecules |
| rail-flyout | kol-shell | molecules |
| reader-bar | kol-shell | molecules |
| reading-actions | kol-component | molecules |
| reading-column | kol-component | organisms |
| reading-contents | kol-component | organisms |
| reading-continue | kol-component | molecules |
| reading-overview | kol-component | organisms |
| reading-panel | kol-component | organisms |
| record-manager | kol-component | organisms |
| scatter-plot | kol-dashboards | molecules |
| scroll-drift-gallery | kol-content | organisms |
| section-footer | kol-component | atoms |
| selection-measure | kol-shell | atoms |
| size-chip | kol-component | atoms |
| status-strip | kol-shell | atoms |
| summary-line | kol-component | molecules |
| task-card | kol-dashboards | molecules |
| task-row | kol-component | molecules |
| text-fold | kol-component | molecules |
| time-strip | kol-hardware | organisms |
| toast | kol-component | molecules |
| toggle-bracket | kol-component | atoms |
| tool-palette | kol-component | organisms |
| top-controls-bar | kol-shell | organisms |
| value-field | kol-component | atoms |
| variation-tree | kol-chess | molecules |
| website-footer | kol-framework | organisms |
| website-navbar | kol-framework | organisms |
| weekly-bars | kol-dashboards | atoms |
| workshop-default-rail | kol-workshop | molecules |
| workshop-rail | kol-workshop | molecules |
| workspace-switcher | kol-component | molecules |

## Check (not a package export)

- group-by
- specimen-display
- specimen-font-card
- specimen-font-sheet
- specimen-footer-group
- specimen-header
- specimen-ramp
- specimen-ramp-row
- specimen-ramp-section
- specimen-sample
- specimen-sheet

## Every page

| Page | Tier | Package | App uses | KOL uses | Verdict | Rules broken |
|---|---|---|---|---|---|---|
| accordion | molecules | kol-component | 1 | 6 | keep | own <button> not KOL Button; mono classes in component source (4); mono text drawn in Default (9); mono text drawn in Kolbox (9: OVERVIEW, 01, −, MATERIALS) |
| account-footer | molecules | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it |
| account-form | molecules | kol-shell | 0 | 7 | keep | 2 instances in the preview source; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (6: Sign in, Don't have an account? S, Sign up, Sign in) |
| account-menu | molecules | kol-component | 4 | 3 | keep | 5 instances in the preview source; own <button> not KOL Button |
| action-button | molecules | kol-component | 4 | 41 | keep | 2 instances in the preview source; own <button> not KOL Button |
| add-layer-button | organisms | kol-component | 0 | 3 | keep | no preview file; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (8: Layers, Canvas, Penrose, Headline) |
| alignment-grid | molecules | kol-component | 1 | 3 | keep | 2 instances in the preview source |
| alternative-controls-mock | organisms | kol-chess | 0 | 3 | keep | mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (35); mono text drawn in Kolbox (16: SETUP POSITION, PIECE SET, BOARD THEME, MATERIAL) |
| animated-title | atoms | kol-component | 1 | 0 | keep | mono text drawn in Default (1) |
| app-carousel | organisms | kol-shell | 0 | 1 | keep | used only inside KOL (a part); missing from the usage index |
| app-float-nav | organisms | kol-shell | 4 | 9 | keep | mono set by hand in preview (2); 10 instances in the preview source; mono text drawn in Default (60); mono text drawn in Kolbox (60: mobile · solid, Labs Randomiser Morph, mobile · glass-dark, Labs Randomiser Morph) |
| app-hub | modules | kol-shell | 4 | 3 | keep | mono text drawn in Default (29); no Kolbox choice |
| app-item-menu-provider |  | kol-component | 0 | 6 | keep | no preview file; mono classes in component source (3); used only inside KOL (a part); no preview card |
| app-landing | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (9); mono text drawn in Kolbox (6: Home, Labs, Monitor, Type) |
| app-studio | modules | kol-shell | 2 | 3 | keep | no Kolbox choice |
| article-header | organisms | kol-content | 0 | 3 | keep | mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (8: Design systems, Typography, Long read, Thordur Grimsson) |
| ascii-cursor | utilities | kol-component | 1 | 3 | keep | mono set by hand in preview (1); mono text drawn in Default (2); mono text drawn in Kolbox (1: Click = firework · right) |
| asset-grid | utilities | kol-component | 0 | 0 | keep | 2 instances in the preview source; used by name, not as a tag (see retire evidence); mono text drawn in Default (20); mono text drawn in Kolbox (20: tile, asset · photo-01, tile, asset · photo-02) |
| asset-placeholder | utilities | kol-component | 4 | 27 | keep | 2 instances in the preview source; mono classes in component source (2); mono text drawn in Default (4); mono text drawn in Kolbox (4: MISSING, photo · hero-01, NOT FOUND, icon · logo-mark); "MISSING" placeholders |
| asset-row | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (3: 1200 × 1500 · PNG, 4000 × 3000 · JPG, 512 × 128 · SVG) |
| author-line | molecules | kol-content | 1 | 3 | keep | 3 instances in the preview source; mono classes in component source (2); mono text drawn in Default (5); mono text drawn in Kolbox (5: Thordur Grimsson, Principal design enginee, Anna Sigridardottir, Photography) |
| avatar | atoms | kol-component | 13 | 28 | keep | 5 instances in the preview source; own <button> not KOL Button; mono classes in component source (6) |
| background-video |  | kol-component | 3 | 12 | keep | page failed to load (page.goto: Timeout 30000ms exceeded.
Call log:
[2m  - navigating to "https://ui) |
| badge | atoms | kol-component | 23 | 35 | keep | 3 instances in the preview source; mono text drawn in Default (3); mono text drawn in Kolbox (3: Badge, With icon, 12) |
| behaviours | organisms | kol-dashboards | 0 | 0 | keep | used by name, not as a tag (see retire evidence); mono text drawn in Default (20); mono text drawn in Kolbox (20: Goals, Properties, Funnels, Explore) |
| bezier-path-editor | atoms | kol-component | 3 | 0 | keep | 2 instances in the preview source |
| breadcrumb | molecules | kol-component | 4 | 9 | keep | own <button> not KOL Button; mono text drawn in Default (5) |
| button | atoms | kol-component | 796 | 653 | keep | 8 instances in the preview source; mono classes in component source (1); mono text drawn in Default (6) |
| button-grip | atoms | kol-component | 1 | 3 | keep | mono set by hand in preview (1); mono text drawn in Default (3); mono text drawn in Kolbox (3: Scanline, Halftone, Spaced drift) |
| button-group | molecules | kol-component | 48 | 49 | keep | 6 instances in the preview source; mono classes in component source (4); mono text drawn in Default (10) |
| button-split | molecules | kol-component | 9 | 12 | keep | 8 instances in the preview source; mono classes in component source (2); mono text drawn in Default (2) |
| calendar-day | organisms | kol-component | 0 | 0 | retire | own line not KOL Divider; nothing uses it; mono text drawn in Default (13); mono text drawn in Kolbox (13: 07:00, 08:00, 09:00, 10:00) |
| calendar-heatmap | molecules | kol-dashboards | 1 | 0 | keep | mono classes in component source (4); mono text drawn in Default (15); mono text drawn in Kolbox (15: Mon, Wed, Fri, Nov) |
| calendar-icon | atoms | kol-dashboards | 2 | 0 | keep | 2 instances in the preview source |
| calendar-month | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (49); mono text drawn in Kolbox (49: Mon, Tue, Wed, Thu) |
| calendar-scale | atoms | kol-dashboards | 2 | 0 | keep | mono set by hand in preview (1); mono classes in component source (4); mono text drawn in Default (1); mono text drawn in Kolbox (1: LessMore) |
| calendar-timeline | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: Phase) |
| calendar-week | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (10); mono text drawn in Kolbox (10: Mon, Tue, Wed, Thu) |
| candlestick | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it |
| canvas-editor | organisms | kol-component | 0 | 0 | keep | mono set by hand in preview (1); mono classes in component source (1); used by name, not as a tag (see retire evidence); mono text drawn in Default (4); mono text drawn in Kolbox (3: 1:1, 420 × 420, Space+drag pans, ⌘ wheel) |
| canvas-guides | organisms | kol-component | 2 | 3 | keep | no preview file; mono classes in component source (1); mono text drawn in Default (4); mono text drawn in Kolbox (3: 1:1, 420 × 420, Space+drag pans, ⌘ wheel) |
| canvas-hint | atoms | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: Drag to move · Shift to ) |
| canvas-ruler | organisms | kol-component | 5 | 3 | keep | no preview file; mono classes in component source (1); mono text drawn in Default (4); mono text drawn in Kolbox (3: 1:1, 420 × 420, Space+drag pans, ⌘ wheel) |
| canvas-studio | organisms | kol-component | 0 | 3 | keep | mono set by hand in preview (2); used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: Clock, LFO, Mixer, Zoom 100%, grid on, unlo) |
| canvas-zoom-context | organisms | kol-component | 0 | 3 | keep | no preview file; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (3: 1:1, 420 × 420, Space+drag pans, ⌘ wheel) |
| capture-card | molecules | kol-dashboards | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: 124d) |
| card | molecules | kol-dashboards | 45 | 9 | keep | mono classes in component source (2); mono text drawn in Default (13); mono text drawn in Kolbox (13: Open tasks, Project, Tasks, Website) |
| carousel | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (5: Slide 01, Slide 02, Slide 03, Slide 04) |
| catalog-file | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (11); mono text drawn in Kolbox (8: Steps: 2, From: Ring, three circle, To: Ring, bold, 1Ring, three circles) |
| catalog-grid |  | kol-shell | 3 | 0 | keep | no preview file; no preview card |
| catalog-home | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (20) |
| catalog-library | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (21) |
| catalog-page | organisms | kol-shell | 6 | 9 | keep | 4 instances in the preview source; mono text drawn in Default (13); mono text drawn in Kolbox (11: All Chromes, RECENT, SAVED, LIST) |
| category-page | organisms | kol-framework | 2 | 0 | keep | mono classes in component source (1); mono text drawn in Default (9); mono text drawn in Kolbox (9: Compare, Three ramps on one stop , 3 ramps, Document) |
| category-screen |  | kol-component | 1 | 1 | keep | no preview file; missing from the usage index; no preview card |
| change-badge | atoms | kol-dashboards | 0 | 9 | keep | 4 instances in the preview source; mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: 20%, 20%, 0%, 5%) |
| channel-strip | organisms | kol-hardware | 0 | 7 | keep | used only inside KOL (a part); mono text drawn in Default (6); mono text drawn in Kolbox (5: INT, 60%, HUE, 30%) |
| chart-head | molecules | kol-dashboards | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (1: Unique visitors) |
| chart-with-legend | molecules | kol-dashboards | 0 | 0 | keep | 2 instances in the preview source; mono classes in component source (2); used by name, not as a tag (see retire evidence); mono text drawn in Default (2); mono text drawn in Kolbox (2: Visitors 12.9k, Pageviews 41.8k) |
| chess-analysis-layout | organisms | kol-chess | 0 | 6 | keep | used only inside KOL (a part) |
| chess-board | molecules | kol-chess | 3 | 9 | keep | mono classes in component source (2); mono text drawn in Default (16); mono text drawn in Kolbox (16: 8, 7, 6, 5) |
| chess-board-fullscreen | organisms | kol-chess | 0 | 0 | keep | used by name, not as a tag (see retire evidence); mono text drawn in Default (23); mono text drawn in Kolbox (22: 8, 7, 6, 5) |
| chess-board-with-controls | organisms | kol-chess | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (51); mono text drawn in Kolbox (32: 8, 7, 6, 5) |
| chess-board-with-sidebar | organisms | kol-chess | 0 | 0 | retire | nothing uses it; mono text drawn in Default (23); mono text drawn in Kolbox (22: 8, 7, 6, 5) |
| chess-hero | organisms | kol-chess | 0 | 0 | retire | nothing uses it; mono text drawn in Default (31); mono text drawn in Kolbox (29: Total games, 106 months, Win rate, 12903 wins) |
| chess-piece | atoms | kol-chess | 0 | 12 | keep | used only inside KOL (a part) |
| chess-sidebar | organisms | kol-chess | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (7); mono text drawn in Kolbox (6: {} Setup Position, blitz · 600 · move 0, ♜, ♘) |
| chip | molecules | kol-component | 6 | 13 | keep | 2 instances in the preview source |
| close-button | molecules | kol-component | 12 | 21 | keep | 2 instances in the preview source |
| code-block | molecules | kol-component | 22 | 27 | keep | own <button> not KOL Button; mono text drawn in Default (1); mono text drawn in Kolbox (1: jsx) |
| color-field | molecules | kol-component | 41 | 0 | keep | 2 instances in the preview source; mono text drawn in Default (2); mono text drawn in Kolbox (2: #0b0b0b, #3740d3) |
| color-input-row | molecules | kol-component | 22 | 12 | keep | 10 instances in the preview source; mono classes in component source (6); mono text drawn in Default (17); mono text drawn in Kolbox (9: Fill, Accent, Stroke, Paint) |
| color-key | atoms | kol-dashboards | 0 | 0 | keep | mono set by hand in preview (1); 3 instances in the preview source; used by name, not as a tag (see retire evidence); mono text drawn in Default (5); mono text drawn in Kolbox (5: video4.2 GB, 4.2 GB, images1.1 GB, 1.1 GB) |
| color-picker-popover | organisms | kol-component | 12 | 3 | keep | mono set by hand in preview (1); 4 instances in the preview source; own <button> not KOL Button; mono classes in component source (2); mono text drawn in Default (3); mono text drawn in Kolbox (3: #E74C3C, #3C8CE780, transparent) |
| color-ramp | molecules | kol-component | 1 | 4 | keep | 5 instances in the preview source; mono classes in component source (2); mono text drawn in Default (63); mono text drawn in Kolbox (63: kol-color-yellow, Pure-yellow lock — ancho, kol-color-yellow-100, #ffea57) |
| color-swatch | molecules | kol-component | 7 | 33 | keep | 3 instances in the preview source; own <button> not KOL Button |
| column-browser | organisms | kol-component | 0 | 0 | keep | mono set by hand in preview (3); own <button> not KOL Button; mono classes in component source (11); used by name, not as a tag (see retire evidence); mono text drawn in Default (15); mono text drawn in Kolbox (10: labs, type, video, README.md) |
| combobox | molecules | kol-component | 0 | 3 | keep | mono classes in component source (1); used only inside KOL (a part) |
| command-overlay | organisms | kol-component | 10 | 18 | keep | mono set by hand in preview (2); 4 instances in the preview source; own <button> not KOL Button; own line not KOL Divider; mono classes in component source (1); mono text drawn in Default (2); mono text drawn in Kolbox (1: Arrows move · Enter sele) |
| command-palette |  | kol-folio | 1 | 1 | keep | no preview file; missing from the usage index; no preview card |
| compare-grid | organisms | kol-component | 0 | 3 | keep | 2 instances in the preview source; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (25); mono text drawn in Kolbox (25: 24, 48, 96, 128) |
| construction-form | atoms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (2); mono text drawn in Kolbox (2: 40, 120) |
| construction-scale | atoms | kol-component | 2 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (2); mono text drawn in Kolbox (2: 40, 120) |
| content-card | molecules | kol-component | 13 | 44 | keep | mono set by hand in preview (4); 22 instances in the preview source; mono classes in component source (2); mono text drawn in Default (18); mono text drawn in Kolbox (18: MISSING, 15 Aug 2026, 2.4 MB, MISSING); "MISSING" placeholders |
| content-collection | organisms | kol-component | 17 | 9 | keep | mono text drawn in Default (20); mono text drawn in Kolbox (20: GRID, LIST, MISSING, 15 Aug 2026); "MISSING" placeholders |
| content-filters | organisms | kol-component | 4 | 9 | keep | mono set by hand in preview (1); one-choice picker (variants); mono classes in component source (11); mono text drawn in Default (9); mono text drawn in Kolbox (9: Catalogue, Kolkrabbi Grotesk, Typeface · Regular, Kolkrabbi Mono) |
| content-item | molecules | kol-component | 0 | 6 | keep | 3 instances in the preview source; used only inside KOL (a part); mono text drawn in Default (11); mono text drawn in Kolbox (11: GRID, LIST, MISSING, 15 Aug 2026); "MISSING" placeholders |
| content-media | molecules | kol-component | 8 | 10 | keep | mono set by hand in preview (3); 2 instances in the preview source; mono text drawn in Default (12); mono text drawn in Kolbox (12: 1 / 1, MISSING, 16 / 9, MISSING); "MISSING" placeholders |
| content-row | molecules | kol-component | 7 | 34 | keep | 8 instances in the preview source; mono classes in component source (1); mono text drawn in Default (3); mono text drawn in Kolbox (3: MISSING, 15 Aug 2026, 2.4 MB); "MISSING" placeholders |
| content-text | molecules | kol-component | 6 | 14 | keep | mono set by hand in preview (2); 2 instances in the preview source; mono classes in component source (46); mono text drawn in Default (6); mono text drawn in Kolbox (6: card, 15 Aug 2026, 2.4 MB, row) |
| context-menu | molecules | kol-component | 3 | 12 | keep | mono set by hand in preview (2); one-choice picker (variants); mono text drawn in Default (4); mono text drawn in Kolbox (4: brand-guide.pdf, cover.jpg, notes.md, Right-click a row.) |
| continue-card | molecules | kol-dashboards | 3 | 0 | keep | mono text drawn in Default (4); mono text drawn in Kolbox (3: The third interlude, 42%, Last read 2 hours ago) |
| copy-button | molecules | kol-component | 14 | 3 | keep | none |
| cover-tile | molecules | kol-dashboards | 0 | 0 | retire | 2 instances in the preview source; nothing uses it |
| crop-overlay |  | kol-component | 1 | 0 | keep | no preview file; no preview card |
| cursor-overlay | utilities | kol-framework | 1 | 3 | keep | mono set by hand in preview (1); mono text drawn in Default (1); no Kolbox choice |
| cursor-trail | utilities | kol-framework | 1 | 0 | keep | mono set by hand in preview (1); mono text drawn in Default (1); no Kolbox choice |
| curve-editor | organisms | kol-component | 0 | 3 | keep | mono set by hand in preview (1); mono classes in component source (6); used only inside KOL (a part); mono text drawn in Default (7); mono text drawn in Kolbox (3: Curve, Editing “Mandala” forks , stock clip — first edit ) |
| curve-overlay | utilities | kol-component | 0 | 0 | retire | 2 instances in the preview source; nothing uses it |
| dash-alert-card | molecules | kol-dashboards | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (10); mono text drawn in Kolbox (10: B2 storage, 18.4 GB, 4,312 objects, website) |
| dash-chart-card | molecules | kol-dashboards | 3 | 9 | keep | mono text drawn in Default (7); mono text drawn in Kolbox (7: Devices, Sessions by device, 2,777, Desktop) |
| dash-featured-card | molecules | kol-dashboards | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (11); mono text drawn in Kolbox (11: Last 14 days, Site Traffic, New visitors, returning , Total visits) |
| dash-list-card | molecules | kol-dashboards | 4 | 7 | keep | 2 instances in the preview source; mono text drawn in Default (22); mono text drawn in Kolbox (22: Top pages, By pageviews, /stack/design-systems, 1,204) |
| dash-metric-card | molecules | kol-dashboards | 6 | 15 | keep | 2 instances in the preview source; mono text drawn in Default (6); mono text drawn in Kolbox (6: Visitors (30d), 1,284, +12% vs prev period, Avg session) |
| dash-slot-card | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (12); mono text drawn in Kolbox (12: Build performance, Last 10 deploys, Avg build, 42s) |
| dash-stacked-bar-card | molecules | kol-dashboards | 1 | 6 | keep | mono text drawn in Default (4); mono text drawn in Kolbox (4: Traffic mix, 9,412, Per day, new / returning / bounce) |
| dash-table-card | molecules | kol-dashboards | 5 | 7 | keep | mono text drawn in Default (31); mono text drawn in Kolbox (31: Recent deploys, Vercel deployment histor, Status, Time) |
| dash-tooltip | molecules | kol-dashboards | 0 | 15 | keep | used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: hover the bars) |
| dashboard-grid | utilities | kol-dashboards | 1 | 0 | keep | mono text drawn in Default (24); mono text drawn in Kolbox (24: Visitors (30d), 1,284, +12% vs prev period, Pageviews) |
| data-status | molecules | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: Demo data, UPDATED 14:32 UTC) |
| deck-screen-chrome |  | kol-shell | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| deck-sections |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| delta | atoms | kol-component | 1 | 4 | keep | 3 instances in the preview source; mono text drawn in Default (3); mono text drawn in Kolbox (3: 19.8%, 4.2%, 0) |
| delta-badge | atoms | kol-dashboards | 0 | 4 | keep | 3 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (3: 19.8%, 6s, 3 pts) |
| demo-bar |  | kol-shell | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| details-overlay | organisms | kol-dashboards | 1 | 0 | keep | mono classes in component source (2) |
| diagonal-marquee-river | organisms | kol-store | 0 | 3 | keep | used only inside KOL (a part) |
| divider | atoms | kol-component | 156 | 82 | keep | 4 instances in the preview source |
| divider-label | molecules | kol-component | 9 | 0 | keep | 2 instances in the preview source |
| doc-figure | molecules | kol-workshop | 0 | 0 | keep | mono set by hand in preview (1); used by name, not as a tag (see retire evidence); mono text drawn in Default (1); mono text drawn in Kolbox (1: content) |
| doc-header | molecules | kol-workshop | 2 | 125 | keep | mono text drawn in Default (1); mono text drawn in Kolbox (1: Components / Atoms) |
| doc-page | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (16); mono text drawn in Kolbox (14: Frontmatter, Title, Field notes, Type) |
| doc-section | molecules | kol-workshop | 3 | 160 | keep | none |
| doc-table | molecules | kol-workshop | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (5: Props, Prop, Type, Default) |
| docs-cards | molecules | kol-shell | 0 | 1 | keep | used only inside KOL (a part); missing from the usage index |
| docs-copy-page |  | kol-shell | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| docs-home | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (2); mono text drawn in Kolbox (1: Docs) |
| docs-rail | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (7); mono text drawn in Kolbox (2: 2, 1) |
| docs-search-field |  | kol-shell | 0 | 0 | retire | no preview file; nothing uses it; missing from the usage index; no preview card |
| docs-toc | molecules | kol-component | 6 | 6 | keep | mono set by hand in preview (2); mono classes in component source (7); mono text drawn in Default (9); mono text drawn in Kolbox (9: On this page, Overview, Anatomy, Props) |
| docs-top-rail |  | kol-shell | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| document-capsule | molecules | kol-shell | 1 | 3 | keep | 4 instances in the preview source; mono text drawn in Default (3) |
| document-editor | organisms | kol-component | 0 | 6 | keep | mono set by hand in preview (1); 2 instances in the preview source; mono classes in component source (4); used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (1: last: —) |
| document-header | organisms | kol-framework | 1 | 0 | keep | mono text drawn in Default (7); mono text drawn in Kolbox (4: Overview, Project, Plan, Client quote) |
| document-index | organisms | kol-framework | 4 | 0 | keep | mono text drawn in Default (35); mono text drawn in Kolbox (35: Pages, Overview, Client brief, Brand summary) |
| documentation-reader | organisms | kol-workshop | 2 | 15 | keep | mono classes in component source (1); mono text drawn in Default (18); mono text drawn in Kolbox (14: Frontmatter, Title, Lookup, Type) |
| donut-chart | molecules | kol-dashboards | 3 | 12 | keep | mono text drawn in Default (4); mono text drawn in Kolbox (4: 2,777, New, Returning, Bounced) |
| dropdown | molecules | kol-component | 180 | 115 | keep | 4 instances in the preview source; own <button> not KOL Button; mono classes in component source (11); mono text drawn in Default (1) |
| dropdown-stepper | molecules | kol-component | 6 | 0 | keep | mono text drawn in Default (1) |
| edit-bar |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| editor-right-rail | organisms | kol-shell | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (4) |
| editor-shell | utilities | kol-component | 8 | 0 | keep | mono set by hand in preview (6); 2 instances in the preview source; mono text drawn in Default (11); mono text drawn in Kolbox (10: Untitled composition, Layers, LAYERS, Move) |
| effect-body |  | kol-component | 2 | 0 | keep | no preview file; missing from the usage index; no preview card |
| effect-chips |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| effect-screen |  | kol-component | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| effect-source-card |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| embla-nav | molecules | kol-component | 0 | 6 | keep | mono set by hand in preview (1); own <button> not KOL Button; used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: 1 / 5) |
| empty-state | molecules | kol-component | 0 | 9 | keep | one-choice picker (variants); 2 instances in the preview source; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (5: Phase 2, Layer inspector, Blend modes and effects , Empty) |
| end-point-select |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| entry-screen | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| envelope-generator | organisms | kol-hardware | 1 | 3 | keep | mono text drawn in Default (60); mono text drawn in Kolbox (8: Equation, ADSR, X, Y) |
| envelope-mode-toggle | molecules | kol-hardware | 1 | 3 | keep | no preview file; mono text drawn in Default (60); mono text drawn in Kolbox (8: Equation, ADSR, X, Y) |
| error-boundary | utilities | kol-component | 1 | 12 | keep | mono classes in component source (3); mono text drawn in Default (1) |
| exhibit-card | atoms | kol-workshop | 0 | 3 | keep | mono classes in component source (5); used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (3: Default state, The resting look, before, variant='primary' · .kol) |
| exhibit-link-card | molecules | kol-workshop | 1 | 3 | keep | mono classes in component source (1); mono text drawn in Default (3); mono text drawn in Kolbox (3: Setup, Install and wire the dat, Four steps) |
| exhibit-overview | organisms | kol-workshop | 0 | 0 | retire | nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (8: Scope: Dashboard — Overv, Pages, Setup, Install and wire the dat) |
| exhibit-page | organisms | kol-workshop | 0 | 0 | retire | nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (8: Badges, Specimens, Success, A finished state.) |
| exhibit-sidebar | molecules | kol-workshop | 0 | 0 | keep | own <button> not KOL Button; mono classes in component source (4); used by name, not as a tag (see retire evidence); mono text drawn in Default (9); mono text drawn in Kolbox (4: Back, All documentation, Workshop home, Copy path) |
| exit-preview | utilities | kol-component | 1 | 3 | keep | mono set by hand in preview (1); mono text drawn in Default (2); mono text drawn in Kolbox (2: ×, Router-agnostic · floats) |
| field-pair | molecules | kol-component | 48 | 9 | keep | 2 instances in the preview source; mono text drawn in Default (2) |
| field-row | molecules | kol-component | 0 | 3 | keep | 5 instances in the preview source; own <button> not KOL Button; mono classes in component source (6); used only inside KOL (a part); mono text drawn in Default (9); mono text drawn in Kolbox (7: Title, prints/blue-print-no-4, Status, Live) |
| figure | atoms | kol-component | 6 | 12 | keep | 2 instances in the preview source; mono text drawn in Default (2); mono text drawn in Kolbox (1: Fig. 01) |
| file-icon | atoms | kol-component | 0 | 15 | keep | 4 instances in the preview source; used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (3: WAV, JSON, MD) |
| file-quick-look | organisms | kol-component | 4 | 3 | keep | mono text drawn in Default (6) |
| file-table | organisms | kol-component | 0 | 3 | keep | one-choice picker (variants); used only inside KOL (a part) |
| find-bar | organisms | kol-component | 2 | 0 | keep | mono text drawn in Default (4) |
| flip-card | utilities | kol-hardware | 4 | 6 | keep | mono set by hand in preview (1); mono text drawn in Default (3); mono text drawn in Kolbox (2: FRONT, BACK) |
| flip-toggle | atoms | kol-hardware | 37 | 3 | keep | 2 instances in the preview source; mono text drawn in Default (5) |
| float-action-menu | molecules | kol-shell | 0 | 6 | keep | used only inside KOL (a part) |
| flyout-row | molecules | kol-component | 0 | 0 | retire | 3 instances in the preview source; nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 5, 3) |
| folded-head | molecules | kol-dashboards | 0 | 0 | retire | 3 instances in the preview source; nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 1, 4) |
| folder-card | molecules | kol-component | 0 | 1 | keep | used only inside KOL (a part); missing from the usage index; mono text drawn in Default (2) |
| folio |  | kol-folio | 1 | 4 | keep | no preview file; missing from the usage index; no preview card |
| font-bar |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| font-window |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| footer-strip | molecules | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 5 open tasks, Briefs  /  Todos  /  Oth) |
| fps-chip | atoms | kol-component | 3 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| framed-media-band | organisms | kol-component | 0 | 0 | retire | 2 instances in the preview source; mono classes in component source (1); nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: Fig. 2 — 3/1 frame with ) |
| fullscreen-overlay | molecules | kol-component | 7 | 24 | keep | mono set by hand in preview (2); own <button> not KOL Button; mono text drawn in Default (3); mono text drawn in Kolbox (1: Esc or a backdrop click ) |
| function-plot | atoms | kol-component | 0 | 0 | retire | 2 instances in the preview source; mono classes in component source (2); nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 1.00, -1.00) |
| funnel-chart | molecules | kol-dashboards | 0 | 3 | keep | mono classes in component source (9); used only inside KOL (a part); mono text drawn in Default (17); mono text drawn in Kolbox (17: Home to a project, 3-step funnel, Sequential, Conversion rate: 17.14%) |
| gallery-carousel | organisms | kol-component | 1 | 6 | keep | none |
| game-archive-table | organisms | kol-chess | 2 | 3 | keep | mono classes in component source (5); mono text drawn in Default (9); mono text drawn in Kolbox (7: GAME ARCHIVE STATUS, 0 of 106 months loaded ·, All games, 27200 total) |
| game-picker | molecules | kol-chess | 1 | 3 | keep | mono classes in component source (13); mono text drawn in Default (1) |
| global-actions | molecules | kol-shell | 0 | 0 | retire | 2 instances in the preview source; own <button> not KOL Button; nothing uses it; mono text drawn in Default (2) |
| glyph-art |  | kol-component | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| glyph-cell |  | kol-component | 1 | 1 | keep | no preview file; missing from the usage index; no preview card |
| goals-table | molecules | kol-dashboards | 0 | 3 | keep | mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (16); mono text drawn in Kolbox (16: Goal, Uniques, Total, CR) |
| group-by |  |  |  |  | check | no preview file; not a package export (the showcase's own, or a page); no preview card |
| growth-line-stage | organisms | kol-component | 0 | 0 | keep | 4 instances in the preview source; used by name, not as a tag (see retire evidence) |
| header | molecules | kol-component | 7 | 12 | keep | none |
| heatmap | molecules | kol-dashboards | 2 | 3 | keep | mono classes in component source (4); mono text drawn in Default (13); mono text drawn in Kolbox (13: Sun, Mon, Tue, Wed) |
| histogram | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (10); mono text drawn in Kolbox (10: 341, 171, 0, 0–10s) |
| home-phone | organisms | kol-shell | 1 | 0 | keep | missing from the usage index |
| home-rail | organisms | kol-component | 1 | 3 | keep | mono text drawn in Default (7) |
| hub-dev | organisms | kol-shell | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (20); mono text drawn in Kolbox (18: 24, 48, 96, 128) |
| hub-home | organisms | kol-shell | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (11); mono text drawn in Kolbox (11: All Files, RECENT, SAVED, LIST) |
| hub-settings | organisms | kol-shell | 0 | 6 | keep | mono set by hand in preview (1); mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (16); mono text drawn in Kolbox (8: Preferences, SETTINGS, ABOUT, REPO) |
| hub-settings-rail | organisms | kol-shell | 2 | 6 | keep | mono text drawn in Default (1) |
| icon-button | atoms | kol-hardware | 30 | 10 | keep | 4 instances in the preview source; own <button> not KOL Button |
| icon-button-select | molecules | kol-hardware | 1 | 0 | keep | missing from the usage index |
| icon-frame | atoms | kol-component | 30 | 56 | keep | mono set by hand in preview (1); 3 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (8); mono text drawn in Kolbox (8: Design, Motion, Morph, Patch) |
| icon-plate | atoms | kol-component | 3 | 13 | keep | 2 instances in the preview source |
| icon-toggle | atoms | kol-component | 14 | 16 | keep | 4 instances in the preview source; own <button> not KOL Button |
| image | atoms | kol-component | 4 | 21 | keep | 2 instances in the preview source; mono text drawn in Default (2); mono text drawn in Kolbox (2: missing, photo · missing) |
| image-block | molecules | kol-component | 1 | 6 | keep | mono text drawn in Default (2); mono text drawn in Kolbox (1: Fig. 3) |
| in-tooltip | utilities | kol-component | 0 | 0 | keep | used by name, not as a tag (see retire evidence) |
| index-card | molecules | kol-framework | 0 | 3 | keep | 3 instances in the preview source; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (9); mono text drawn in Kolbox (9: 01, Logo system, Marks, lockups and clear, 02) |
| index-row | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: —, 2026-07-04) |
| inline-add-row | molecules | kol-component | 0 | 6 | keep | one-choice picker (variants); used only inside KOL (a part) |
| input | atoms | kol-component | 169 | 147 | keep | mono set by hand in preview (1); 11 instances in the preview source; own <button> not KOL Button; mono classes in component source (7); mono text drawn in Default (3); mono text drawn in Kolbox (1: scope-04) |
| input-mode | molecules | kol-component | 1 | 0 | keep | 3 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (3) |
| inspector-rail | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (3); used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (1: Layer inspector for a) |
| inspector-section | molecules | kol-component | 1 | 3 | keep | mono classes in component source (1); mono text drawn in Default (1); mono text drawn in Kolbox (1: ASPECT) |
| jack-socket | atoms | kol-hardware | 76 | 7 | keep | mono set by hand in preview (1); 7 instances in the preview source; mono text drawn in Default (8); mono text drawn in Kolbox (1: ring 16px) |
| journey-explorer | organisms | kol-dashboards | 0 | 3 | keep | mono classes in component source (6); used only inside KOL (a part); mono text drawn in Default (10); mono text drawn in Kolbox (9: Explore user journeys, /, 274, /work) |
| kanban | organisms | kol-component | 1 | 0 | keep | mono set by hand in preview (2); mono classes in component source (2); mono text drawn in Default (19); mono text drawn in Kolbox (18: Call the hut warden, Photos from the recce, Lobby, 1) |
| kanban-column | molecules | kol-dashboards | 0 | 0 | retire | 2 instances in the preview source; nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (3: 1, 124d, 0) |
| kbd | atoms | kol-component | 24 | 12 | keep | mono set by hand in preview (1); 3 instances in the preview source; mono text drawn in Default (1); mono text drawn in Kolbox (1: Go to page) |
| keyframe-editor | organisms | kol-component | 0 | 0 | retire | mono set by hand in preview (2); mono classes in component source (3); nothing uses it; mono text drawn in Default (20); mono text drawn in Kolbox (7: playhead 0.35, 0.35, Keyframes, 0%) |
| kind-preview | molecules | kol-component | 2 | 18 | keep | mono text drawn in Default (1); mono text drawn in Kolbox (1: TTF) |
| kinetic-panel | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (28); mono text drawn in Kolbox (3: 1, 2, KOLKRABBI REYKJAVIK) |
| knob | molecules | kol-hardware | 600 | 33 | keep | 6 instances in the preview source; mono text drawn in Default (4); mono text drawn in Kolbox (4: A, 65%, Drive, 20%) |
| knob-cv | molecules | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (3); mono text drawn in Kolbox (3: Rate, -/+, Amt) |
| label | atoms | kol-component | 102 | 6 | keep | none |
| labeled-control | molecules | kol-component | 217 | 70 | keep | 3 instances in the preview source; mono classes in component source (6); mono text drawn in Default (4) |
| labeled-jack | molecules | kol-hardware | 529 | 14 | keep | 7 instances in the preview source; mono text drawn in Default (6) |
| layer-row | molecules | kol-component | 1 | 6 | keep | 2 instances in the preview source |
| layer-stack | organisms | kol-component | 0 | 3 | keep | mono set by hand in preview (1); mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (8: Layers, Canvas, Penrose, Headline) |
| led | atoms | kol-hardware | 37 | 10 | keep | 3 instances in the preview source |
| left-rail |  | kol-component | 5 | 0 | keep | no preview file; missing from the usage index; no preview card |
| legend | atoms | kol-dashboards | 0 | 0 | retire | 2 instances in the preview source; nothing uses it; mono text drawn in Default (6); mono text drawn in Kolbox (6: This period, Previous period, Daily, Direct) |
| line-chart | molecules | kol-dashboards | 3 | 15 | keep | one-choice picker (variants); mono text drawn in Default (7); mono text drawn in Kolbox (7: 100, 50, 0, Wk 1) |
| line-swell-settings |  | kol-component | 2 | 0 | keep | no preview file; missing from the usage index; no preview card |
| link | atoms | kol-component | 160 | 122 | keep | own <button> not KOL Button; mono text drawn in Default (1) |
| link-add-row | molecules | kol-component | 0 | 3 | keep | one-choice picker (variants); used only inside KOL (a part); mono text drawn in Default (1) |
| link-card | molecules | kol-dashboards | 0 | 0 | retire | 3 instances in the preview source; nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (3: Studio site, Design system, library--kol-ds-ui) |
| link-preview | molecules | kol-framework | 2 | 0 | keep | mono classes in component source (3) |
| live-card | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (3: Right now, 8, 18 Oct · Traffic peak) |
| live-dot | atoms | kol-component | 0 | 0 | retire | 2 instances in the preview source; nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 8, 0) |
| loader-overlay | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (1) |
| markdown-body | organisms | kol-framework | 1 | 4 | keep | missing from the usage index; mono text drawn in Default (3); mono text drawn in Kolbox (3: js, Kind, Chapters) |
| markdown-page | organisms | kol-framework | 10 | 3 | keep | mono text drawn in Default (50); mono text drawn in Kolbox (50: 1.1.1, 1.1.2, 1.1.3, 1.1.4) |
| material-summary | molecules | kol-chess | 1 | 3 | keep | mono classes in component source (4); mono text drawn in Default (3); mono text drawn in Kolbox (3: MATERIAL, WHITE, BLACK) |
| media-gallery-modes | organisms | kol-component | 0 | 0 | retire | mono classes in component source (1); nothing uses it; mono text drawn in Default (4); mono text drawn in Kolbox (4: Plates, Carousel, Grid, Waterfall) |
| media-inspector | organisms | kol-component | 2 | 6 | keep | no preview file; mono classes in component source (22); no Kolbox choice |
| media-library | organisms | kol-component | 8 | 12 | keep | mono classes in component source (17); no Kolbox choice |
| media-library-explorer | organisms | kol-component | 0 | 3 | keep | no preview file; used only inside KOL (a part); no Kolbox choice |
| media-library-provider | organisms | kol-component | 0 | 0 | retire | no preview file; mono classes in component source (17); nothing uses it; no Kolbox choice |
| media-picker | organisms | kol-component | 0 | 3 | keep | mono set by hand in preview (1); one-choice picker (variants); used only inside KOL (a part); mono text drawn in Default (1) |
| media-player | molecules | kol-component | 2 | 9 | keep | 2 instances in the preview source; mono text drawn in Default (2) |
| media-tile | molecules | kol-component | 11 | 7 | keep | 6 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (6); mono text drawn in Kolbox (3: MD, JSON, WAV) |
| media-tile-gallery | organisms | kol-component | 0 | 6 | keep | own <button> not KOL Button; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (6); mono text drawn in Kolbox (6: Plate 01 — tt-01, Plate 02 — tt-02, Plate 03 — tt-03, Plate 04 — tt-04) |
| media-viewer | organisms | kol-component | 0 | 21 | keep | mono set by hand in preview (1); mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (1: Arrows / swipe page · Es) |
| menu | molecules | kol-component | 49 | 52 | keep | 6 instances in the preview source; mono classes in component source (1); mono text drawn in Default (1) |
| menu-bar | organisms | kol-shell | 1 | 0 | keep | 2 instances in the preview source; own <button> not KOL Button |
| menu-date-picker | molecules | kol-component | 2 | 3 | keep | one-choice picker (variants); 2 instances in the preview source; mono classes in component source (1); mono text drawn in Default (1) |
| menu-filter | molecules | kol-component | 0 | 3 | keep | one-choice picker (variants); 2 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (1) |
| menu-float | molecules | kol-component | 0 | 13 | keep | used only inside KOL (a part); mono text drawn in Default (3) |
| menu-float-rows | molecules | kol-component | 0 | 22 | keep | used only inside KOL (a part); mono text drawn in Default (3) |
| menu-item | molecules | kol-component | 0 | 18 | keep | 2 instances in the preview source; own <button> not KOL Button; mono classes in component source (10); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: File) |
| menu-list | molecules | kol-component | 0 | 46 | keep | mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (5: Graph interval, Hours, Days, Weeks) |
| menu-more | molecules | kol-component | 4 | 12 | keep | one-choice picker (variants); 2 instances in the preview source; mono classes in component source (1) |
| metric-tiles | molecules | kol-dashboards | 0 | 3 | keep | mono classes in component source (5); used only inside KOL (a part); mono text drawn in Default (36); mono text drawn in Kolbox (36: Unique visitors, 12.9k, 20%, 1 Oct - 28 Oct) |
| metrics-dashboard | organisms | kol-dashboards | 0 | 3 | keep | mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (132); mono text drawn in Kolbox (132: kolkrabbi.io / metrics, live, Site, Project) |
| mobile-actions-pill | molecules | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-announcement-card | molecules | kol-component | 1 | 2 | keep | missing from the usage index; mono text drawn in Default (1) |
| mobile-empty-state | atoms | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-file-card | molecules | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-file-row | molecules | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-large-title | molecules | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-nav-bar | molecules | kol-shell | 1 | 1 | keep | missing from the usage index; mono text drawn in Default (1) |
| mobile-notification | molecules | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-screen | organisms | kol-shell | 2 | 2 | keep | missing from the usage index |
| mobile-section-header | atoms | kol-component | 1 | 1 | keep | missing from the usage index |
| mobile-settings-row | molecules | kol-shell | 1 | 1 | keep | missing from the usage index |
| mobile-thumbnail | atoms | kol-component | 1 | 2 | keep | missing from the usage index |
| mobile-title-pill | atoms | kol-component | 1 | 1 | keep | missing from the usage index |
| modal-color-modes |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| modal-dialog | molecules | kol-component | 15 | 3 | keep | mono set by hand in preview (1); 2 instances in the preview source; mono text drawn in Default (1) |
| modal-header | molecules | kol-component | 0 | 12 | keep | one-choice picker (variants); 3 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (4: Workspace panels, 1 / 2, asmr-sharp.mp4, 1080 × 1920 · 12.4 MB) |
| modal-roll-scopes |  | kol-component | 1 | 1 | keep | no preview file; missing from the usage index; no preview card |
| modal-shell | molecules | kol-component | 7 | 18 | keep | mono set by hand in preview (1); 2 instances in the preview source; mono text drawn in Default (4); mono text drawn in Kolbox (2: Header, The body. Any overlay dr) |
| modulatable | utilities | kol-hardware | 35 | 0 | keep | 2 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (5); mono text drawn in Kolbox (1: 60) |
| module-attenuator | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-clock | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-clock-divider | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-colorizer | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-comparator | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-console | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-constant | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-delay | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-dither | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-envelope | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-expression | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-filter | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-frame | organisms | kol-hardware | 3 | 9 | keep | mono text drawn in Default (3); mono text drawn in Kolbox (1: rate) |
| module-gen-hifi | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-gen-lofi | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-header | molecules | kol-hardware | 2 | 7 | keep | 3 instances in the preview source; mono text drawn in Default (3) |
| module-joystick | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-kaleidoscope | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-layout | organisms | kol-hardware | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (6); mono text drawn in Kolbox (3: a, b, level) |
| module-lfo | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-life | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-line-gen | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-logic | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-magneto | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-maths | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-mixer | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-modulator-gen | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-monitor | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-mult | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-noise | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-oscilloscope | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-output | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-patch | organisms | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (8) |
| module-pen | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-perf | organisms | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (4) |
| module-power | organisms | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (5) |
| module-quad-vca | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-quantizer | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-radial-gen | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-ramp | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-raster | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-recorder | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-reverb | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-rgb-oscillator | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-ring-mod | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-rutt-etra | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-s2-v | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-sample-hold | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-scale-offset | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-scope | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-sequencer | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-slit-echo | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-smx3 | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-svg | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-switch | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-transform | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-v2-s | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-vca | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-waveform | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-waveshaper | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-window | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| module-wireframe | organisms | kol-hardware | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (92); mono text drawn in Kolbox (22: Control, Math, Generators, Display) |
| motion-window |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| multi-select | molecules | kol-component | 0 | 9 | keep | own <button> not KOL Button; mono classes in component source (8); used only inside KOL (a part); mono text drawn in Default (1) |
| nav-drawer | organisms | kol-component | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (1) |
| nav-rail | organisms | kol-component | 1 | 3 | keep | mono set by hand in preview (1); 4 instances in the preview source; mono classes in component source (2); mono text drawn in Default (1); no Kolbox choice |
| nav-row | molecules | kol-component | 23 | 3 | keep | 4 instances in the preview source; mono text drawn in Default (8); mono text drawn in Kolbox (4: 122, 1, 11, 28) |
| notation-panel | molecules | kol-chess | 3 | 3 | keep | mono classes in component source (4); mono text drawn in Default (20); mono text drawn in Kolbox (8: 1., 2., 3., 4.) |
| note-card | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: Reading note / Page 125) |
| note-editor | organisms | kol-notes | 0 | 3 | keep | no preview file; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (1); no Kolbox choice |
| note-thumb | molecules | kol-notes | 0 | 3 | keep | no preview file; used only inside KOL (a part); mono text drawn in Default (1); no Kolbox choice |
| notes | organisms | kol-notes | 3 | 9 | keep | mono classes in component source (1); mono text drawn in Default (1); no Kolbox choice |
| notes-catalog | organisms | kol-notes | 0 | 3 | keep | no preview file; used only inside KOL (a part); mono text drawn in Default (1); no Kolbox choice |
| notice-banner | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1) |
| option-row | molecules | kol-component | 9 | 10 | keep | 9 instances in the preview source; mono classes in component source (4); mono text drawn in Default (13) |
| origin-picker | atoms | kol-component | 3 | 0 | keep | 3 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (2) |
| overlay-crop-chip | utilities | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1); mono text drawn in Kolbox (1: Crop, drag to pan, scrol) |
| overlay-glass-panel | utilities | kol-component | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (1: Studio) |
| overlay-gradient-handles | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| overlay-kinetic-element | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| overlay-letter-tool | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| overlay-line-swell | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| overlay-shape-handles | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| overlay-softforms | utilities | kol-component | 1 | 0 | keep | missing from the usage index |
| page-controls | molecules | kol-component | 0 | 0 | keep | mono classes in component source (2); used by name, not as a tag (see retire evidence); mono text drawn in Default (13); mono text drawn in Kolbox (6: Every stop, Anchors only, 3 / 3, Greyscale) |
| page-header | molecules | kol-component | 36 | 39 | keep | 2 instances in the preview source; mono text drawn in Default (1); mono text drawn in Kolbox (1: Library) |
| page-hero | organisms | kol-framework | 8 | 6 | keep | mono classes in component source (1); mono text drawn in Default (2); mono text drawn in Kolbox (2: ← BACK, Kolkrabbi Vinnustofa) |
| page-section | organisms | kol-framework | 39 | 13 | keep | mono text drawn in Default (1); mono text drawn in Kolbox (1: 01 — Color) |
| page-shell | modules | kol-shell | 3 | 36 | keep | no Kolbox choice |
| palette-body |  | kol-component | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| palette-harmony-wheel | molecules | kol-component | 2 | 0 | keep | mono set by hand in preview (3); mono text drawn in Default (11); mono text drawn in Kolbox (11: Analogous, Complementary, Split complementary, Triadic) |
| panel-shell | utilities | kol-component | 0 | 9 | keep | used only inside KOL (a part); mono text drawn in Default (4) |
| panels-menu | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (1: Workspace panels) |
| panels-restore | molecules | kol-shell | 0 | 3 | keep | 3 instances in the preview source; used only inside KOL (a part); mono text drawn in Default (3) |
| parallax-shelf | organisms | kol-content | 1 | 3 | keep | mono text drawn in Default (6); mono text drawn in Kolbox (6: Kría · 2026, Typeface · 2025, Fjall · 2024, Stólpi · 2024) |
| param-bind-dot | molecules | kol-component | 1 | 0 | keep | mono set by hand in preview (1); 2 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (1); mono text drawn in Kolbox (1: Opacity) |
| param-sheet | organisms | kol-hardware | 4 | 6 | keep | mono text drawn in Default (2); mono text drawn in Kolbox (1: gain) |
| password-input | molecules | kol-component | 0 | 0 | retire | one-choice picker (variants); own <button> not KOL Button; nothing uses it; mono text drawn in Default (1) |
| patch-cable-overlay | organisms | kol-hardware | 4 | 0 | keep | missing from the usage index |
| path-node-overlay |  | kol-component | 1 | 0 | keep | no preview file; no preview card |
| period-nav | molecules | kol-shell | 0 | 0 | retire | 3 instances in the preview source; own <button> not KOL Button; nothing uses it |
| piece-palette | molecules | kol-chess | 1 | 3 | keep | mono classes in component source (1) |
| pill | atoms | kol-component | 18 | 9 | keep | 3 instances in the preview source; mono classes in component source (3); mono text drawn in Default (2); mono text drawn in Kolbox (2: Category, Status word) |
| playback-bar | molecules | kol-component | 0 | 6 | keep | mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (2) |
| playback-controls | molecules | kol-chess | 1 | 3 | keep | mono classes in component source (1); mono text drawn in Default (1); mono text drawn in Kolbox (1: MOVE 0/8) |
| popover-effect | organisms | kol-component | 2 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| popover-paint | organisms | kol-component | 3 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| popover-panel | utilities | kol-component | 3 | 29 | keep | mono set by hand in preview (1); missing from the usage index; mono text drawn in Default (1) |
| popover-solid | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| popover-stroke | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| popover-styles | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| popover-type-settings | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| portable-text-renderer | molecules | kol-content | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: js) |
| portal-footer | organisms | kol-framework | 0 | 0 | retire | 2 instances in the preview source; mono classes in component source (4); nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (8: Menu, Workshop, © 2026 Kolkrabbi, Instagram) |
| position-block | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: Your place, 42%) |
| present-chrome |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| present-frame | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| price-display | atoms | kol-store | 0 | 3 | keep | 3 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: (33.000 ISK), (€180 + €40 shipping)) |
| print-buy-button | molecules | kol-store | 1 | 0 | keep | mono set by hand in preview (3); 3 instances in the preview source; mono text drawn in Default (7); mono text drawn in Kolbox (3: buyUrl + printOnDemandUr, buyUrl only, ISK price, , no purchase path — safe ) |
| print-grid-card-gsap | atoms | kol-store | 0 | 0 | retire | mono set by hand in preview (1); nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: click a card — it report) |
| prints-grid | organisms | kol-store | 1 | 0 | keep | mono text drawn in Default (1); mono text drawn in Kolbox (1: All Prints) |
| product-detail-layout | organisms | kol-store | 0 | 0 | retire | mono set by hand in preview (1); own <button> not KOL Button; mono classes in component source (5); nothing uses it; mono text drawn in Default (21); mono text drawn in Kolbox (19: PLATE 01, PLATE 01, PLATE 02, PLATE 03) |
| profile-card | molecules | kol-component | 2 | 0 | keep | 3 instances in the preview source; mono classes in component source (4); mono text drawn in Default (6); mono text drawn in Kolbox (6: Tór Grímsson, hello@kolkrabbi.io, Tór Grímsson, hello@kolkrabbi.io) |
| progress-bar | atoms | kol-component | 1 | 12 | keep | one-choice picker (variants); 3 instances in the preview source; mono classes in component source (1); mono text drawn in Default (2); mono text drawn in Kolbox (2: 3/7 done, 7/7) |
| progress-dock | molecules | kol-shell | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: 42%) |
| project-card | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (4); mono text drawn in Kolbox (3: Repo, 50%, 1 / 2 done) |
| property-input | molecules | kol-component | 0 | 3 | keep | 2 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: X, Y) |
| property-rail | organisms | kol-shell | 0 | 0 | retire | nothing uses it; mono text drawn in Default (19); mono text drawn in Kolbox (3: Design, Animate, ◇) |
| proportion-bar | atoms | kol-dashboards | 0 | 0 | retire | 2 instances in the preview source; nothing uses it |
| prose-preview | utilities | kol-component | 0 | 0 | retire | mono classes in component source (1); nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: Pullout — A short emphat) |
| quadrant-sync | utilities | kol-component | 0 | 0 | retire | mono set by hand in preview (3); own <button> not KOL Button; mono classes in component source (22); nothing uses it; mono text drawn in Default (5); mono text drawn in Kolbox (4: Dev-only chrome — it ren, Intake, Assign, Ship) |
| quantity-input | molecules | kol-component | 2 | 6 | keep | 3 instances in the preview source; mono text drawn in Default (2); mono text drawn in Kolbox (2: −, +) |
| quick-look-frame | molecules | kol-component | 1 | 16 | keep | one-choice picker (variants); mono text drawn in Default (4); mono text drawn in Kolbox (1: TXT) |
| rack-case | organisms | kol-hardware | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (2: rate, rate) |
| rack-row | molecules | kol-hardware | 1 | 6 | keep | 2 instances in the preview source |
| rack-slot | utilities | kol-hardware | 0 | 4 | keep | used only inside KOL (a part); mono text drawn in Default (3) |
| rack-slot-arrows | molecules | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (3) |
| rail | organisms | kol-component | 29 | 27 | keep | mono set by hand in preview (6); 5 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (29); mono text drawn in Kolbox (14: the page, BOTTOM RAIL · drag its t, Docked, pushing the page, the kit, at the app tier) |
| rail-act | organisms | kol-component | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; mono text drawn in Default (5) |
| rail-alignment | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-appearance | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-camera-poses |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-dim | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-display-controls | molecules | kol-shell | 0 | 0 | retire | nothing uses it |
| rail-effect-row | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (2) |
| rail-field | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-field-mode | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-file | organisms | kol-component | 2 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| rail-find | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (3) |
| rail-float | molecules | kol-component | 2 | 9 | keep | 2 instances in the preview source; mono text drawn in Default (3) |
| rail-flyout | molecules | kol-shell | 0 | 0 | retire | nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: 5, 3) |
| rail-forms |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-head-act | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-head-split | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-header | molecules | kol-component | 16 | 12 | keep | 3 instances in the preview source; mono classes in component source (2); mono text drawn in Default (1) |
| rail-header-actions | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-layout | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-modules |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-paint-field | organisms | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; mono text drawn in Default (5) |
| rail-pill |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-pill-right |  | kol-shell | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-position | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-rack |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-randomiser |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rail-recipe | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (10); mono text drawn in Kolbox (10: h.recipe, 1, 2, 3) |
| rail-resize |  | kol-component | 5 | 1 | keep | no preview file; missing from the usage index; no preview card |
| rail-resize-split |  | kol-component | 1 | 2 | keep | no preview file; missing from the usage index; no preview card |
| rail-size-row | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-stroke-line | organisms | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (5) |
| rail-switcher | organisms | kol-component | 0 | 0 | keep | own <button> not KOL Button; own line not KOL Divider; used by name, not as a tag (see retire evidence) |
| rail-trigger | molecules | kol-shell | 0 | 3 | keep | used only inside KOL (a part) |
| rail-tweaks | organisms | kol-component | 3 | 0 | keep | missing from the usage index; mono text drawn in Default (11) |
| ranked-list | molecules | kol-dashboards | 9 | 6 | keep | mono classes in component source (4); mono text drawn in Default (12); mono text drawn in Kolbox (12: Link, Clicks, kolkrabbi.io/work, 44.3%412) |
| reader-bar | molecules | kol-shell | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3) |
| reader-page | organisms | kol-shell | 1 | 1 | keep | missing from the usage index; mono text drawn in Default (5); mono text drawn in Kolbox (2: Docs, Next) |
| reading-actions | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3) |
| reading-chapter-nav | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: Previous interlude, Next interlude) |
| reading-column | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (5); mono text drawn in Kolbox (5: The Waves / Interlude 03, 125 / 297, 03 / Sample reading text, Previous interlude) |
| reading-contents | organisms | kol-component | 0 | 0 | retire | 2 instances in the preview source; nothing uses it; mono text drawn in Default (11); mono text drawn in Kolbox (11: 9 interludes, 01, 02, 03) |
| reading-continue | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (7) |
| reading-highlight | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part) |
| reading-notes | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (6); mono text drawn in Kolbox (4: Selected highlight, Reading note, The intervals matter as , Note 1 / Page 125) |
| reading-overview | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (2: Your place, 42%) |
| reading-panel | organisms | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (6: Notes, Reading, Selected highlight, Reading note) |
| reading-settings | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (12); mono text drawn in Kolbox (2: Scroll, Pages) |
| record-manager | organisms | kol-component | 0 | 0 | retire | mono classes in component source (2); nothing uses it; mono text drawn in Default (10); mono text drawn in Kolbox (10: Title, Status, Blue print No. 4, Live) |
| records-table | molecules | kol-dashboards | 0 | 0 | keep | 2 instances in the preview source; mono classes in component source (1); used by name, not as a tag (see retire evidence); mono text drawn in Default (10); mono text drawn in Kolbox (10: File, Store, Size, cover.png) |
| resize-handle | organisms | kol-component | 1 | 4 | keep | own <button> not KOL Button; mono classes in component source (11) |
| result-row | molecules | kol-workshop | 0 | 7 | keep | mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: doc · Documentation · do) |
| rich |  | kol-folio | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| right-rail | molecules | kol-workshop | 16 | 9 | keep | mono text drawn in Default (21); mono text drawn in Kolbox (5: 2, 2, 1, 1) |
| right-rail-top |  | kol-shell | 7 | 0 | keep | no preview file; missing from the usage index; no preview card |
| rocker-switch | atoms | kol-hardware | 0 | 3 | keep | 2 instances in the preview source; used only inside KOL (a part); mono text drawn in Default (6) |
| row-menu-button |  | kol-component | 0 | 10 | keep | no preview file; used only inside KOL (a part); no preview card |
| scatter-plot | molecules | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (9); mono text drawn in Kolbox (9: 0, 1K, 2K, 3K) |
| scene-breadcrumb | atoms | kol-shell | 2 | 0 | keep | own <button> not KOL Button; mono text drawn in Default (1); mono text drawn in Kolbox (1: 1920 × 1080 · 30 fps · 1) |
| screen-activity | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (2) |
| screen-file | organisms | kol-shell | 1 | 0 | keep | missing from the usage index |
| screen-landing | organisms | kol-shell | 3 | 0 | keep | missing from the usage index; mono text drawn in Default (3); mono text drawn in Kolbox (3: Apps, /, Home) |
| screen-log-in | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| screen-mirror | organisms | kol-shell | 1 | 0 | keep | missing from the usage index |
| screen-search | organisms | kol-shell | 1 | 0 | keep | missing from the usage index |
| screen-settings | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (2) |
| scroll-drift-gallery | organisms | kol-content | 0 | 0 | retire | mono set by hand in preview (1); own line not KOL Divider; nothing uses it; mono text drawn in Default (6); mono text drawn in Kolbox (6: Drift 1, Drift 2, Drift 3, Drift 4) |
| scrubber | molecules | kol-hardware | 1 | 0 | keep | own <button> not KOL Button |
| search-input | molecules | kol-component | 4 | 30 | keep | 4 instances in the preview source; own <button> not KOL Button; mono classes in component source (4) |
| search-page | organisms | kol-workshop | 1 | 3 | keep | mono classes in component source (1); no Kolbox choice |
| search-popover | organisms | kol-component | 0 | 6 | keep | used only inside KOL (a part) |
| section-card-item | molecules | kol-component | 5 | 3 | keep | 5 instances in the preview source; mono classes in component source (6); mono text drawn in Default (10); mono text drawn in Kolbox (10: Ligatures, Contextual and discretio, Designer, Tor Grimsson) |
| section-cards | organisms | kol-component | 2 | 9 | keep | mono classes in component source (2); mono text drawn in Default (9); mono text drawn in Kolbox (7: A small studio building , Type foundry, Original typefaces, vari, Design systems) |
| section-cta | organisms | kol-component | 5 | 12 | keep | 3 instances in the preview source; own line not KOL Divider; mono classes in component source (1); mono text drawn in Default (2); mono text drawn in Kolbox (2: WORKING ON A PROJECT?, CONTACT) |
| section-faq | organisms | kol-component | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (7: FAQ, What does a design syste, −, Can I use the typefaces ) |
| section-footer | atoms | kol-component | 0 | 0 | retire | mono classes in component source (1); nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (1: Section) |
| section-head | molecules | kol-dashboards | 7 | 0 | keep | 3 instances in the preview source; mono text drawn in Default (1); mono text drawn in Kolbox (1: 1) |
| section-header | atoms | kol-component | 35 | 3 | keep | mono classes in component source (1); mono text drawn in Default (2); mono text drawn in Kolbox (1: Section) |
| section-hero | organisms | kol-component | 1 | 21 | keep | mono set by hand in preview (1); 6 instances in the preview source; mono text drawn in Default (3); mono text drawn in Kolbox (1: KOLKRABBI) |
| section-label | atoms | kol-component | 9 | 0 | keep | one-choice picker (variants); mono classes in component source (2); mono text drawn in Default (1); mono text drawn in Kolbox (1: COLLECTIONS) |
| section-newsletter | organisms | kol-component | 1 | 9 | keep | mono classes in component source (2); mono text drawn in Default (3); mono text drawn in Kolbox (1: NEWSLETTER) |
| section-split | organisms | kol-component | 3 | 21 | keep | mono text drawn in Default (5); mono text drawn in Kolbox (2: THE FLEET, FIG 01 — HARBOUR, REYKJA) |
| section-text | molecules | kol-component | 31 | 39 | keep | 4 instances in the preview source; mono classes in component source (8); mono text drawn in Default (4); mono text drawn in Kolbox (1: THE STUDIO) |
| segment-bar | atoms | kol-dashboards | 0 | 0 | keep | used by name, not as a tag (see retire evidence) |
| selection-measure | atoms | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: 754 × 771) |
| selection-overlay | utilities | kol-component | 8 | 9 | keep | mono text drawn in Default (1); mono text drawn in Kolbox (1: 220 × 150) |
| settings-account | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (14) |
| settings-colophon | molecules | kol-shell | 1 | 12 | keep | mono classes in component source (5); mono text drawn in Default (2); mono text drawn in Kolbox (2: Kolkrabbi Vinnustofa, 2026) |
| settings-field-map | molecules | kol-component | 1 | 0 | keep | none |
| settings-lights | molecules | kol-component | 1 | 0 | keep | mono text drawn in Default (1) |
| settings-links | molecules | kol-shell | 1 | 9 | keep | mono classes in component source (5); mono text drawn in Default (6); mono text drawn in Kolbox (6: GitHub, https://github.com/Tor-G, Kolkrabbi, https://kolkrabbi.io) |
| settings-multi | organisms | kol-component | 0 | 12 | keep | mono classes in component source (4); used only inside KOL (a part); mono text drawn in Default (1) |
| settings-panel | organisms | kol-component | 2 | 24 | keep | mono classes in component source (4); mono text drawn in Default (1) |
| settings-point | molecules | kol-component | 1 | 0 | keep | mono text drawn in Default (3) |
| settings-ramp | molecules | kol-component | 1 | 0 | keep | 2 instances in the preview source; mono text drawn in Default (4) |
| settings-scaffold | organisms | kol-shell | 1 | 6 | keep | mono text drawn in Default (3); no Kolbox choice |
| settings-sections | organisms | kol-component | 12 | 23 | keep | mono set by hand in preview (2); mono classes in component source (3); mono text drawn in Default (11); mono text drawn in Kolbox (2: ⌘Z, S) |
| settings-shortcuts | molecules | kol-shell | 0 | 6 | keep | mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (20); mono text drawn in Kolbox (12: Transport, Space, L, View) |
| setup-panel | molecules | kol-chess | 1 | 3 | keep | mono classes in component source (3); mono text drawn in Default (5); mono text drawn in Kolbox (3: SETUP POSITION, PIECE SET, BOARD THEME) |
| shape-dropdown | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: value: rectangle) |
| share-buttons | molecules | kol-content | 0 | 3 | keep | 3 instances in the preview source; mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (13); mono text drawn in Kolbox (2: Share, Share this work) |
| shell-header | organisms | kol-framework | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: Overview, Components, Icons, Tokens) |
| shell-layout |  | kol-workshop | 2 | 6 | keep | no preview file; no preview card |
| shell-nav-column |  | kol-workshop | 1 | 6 | keep | no preview file; no preview card |
| shell-rail | molecules | kol-workshop | 3 | 14 | keep | mono text drawn in Default (5); mono text drawn in Kolbox (2: 2, 1) |
| shortcuts-overlay | organisms | kol-component | 3 | 9 | keep | 2 instances in the preview source; mono classes in component source (1); mono text drawn in Default (4); no Kolbox choice |
| signal-reference | molecules | kol-hardware | 0 | 3 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (46); mono text drawn in Kolbox (4: Examples, Language, Usage, click a code) |
| signal-scope | molecules | kol-hardware | 1 | 0 | keep | none |
| site-hero | organisms | kol-framework | 2 | 0 | keep | mono text drawn in Default (1) |
| site-layout |  | kol-framework | 6 | 0 | keep | no preview file; no preview card |
| size-chip | atoms | kol-component | 0 | 0 | retire | 2 instances in the preview source; own <button> not KOL Button; nothing uses it; mono text drawn in Default (4); mono text drawn in Kolbox (4: S, M, B, M) |
| size-or-download | atoms | kol-component | 0 | 3 | keep | 2 instances in the preview source; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: 2.4 MB, Download, 48 MB, Download) |
| slider | molecules | kol-component | 68 | 78 | keep | 11 instances in the preview source; mono classes in component source (3); mono text drawn in Default (4); mono text drawn in Kolbox (3: Opacity, Gain, Send) |
| slider-cv | molecules | kol-hardware | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (4); mono text drawn in Kolbox (4: Int, 40, Frq, 70) |
| slider-stops | molecules | kol-component | 1 | 0 | keep | none |
| slot | atoms | kol-component | 0 | 3 | keep | mono set by hand in preview (2); 4 instances in the preview source; used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (1: 2 folders, 1 file, 9.3 M) |
| sort-controls | molecules | kol-component | 0 | 6 | keep | used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: NAME, DATE, SIZE, KIND) |
| sort-header | atoms | kol-component | 0 | 3 | keep | 2 instances in the preview source; own <button> not KOL Button; mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: NAME, DATE) |
| sortable-grid | organisms | kol-component | 1 | 0 | keep | mono text drawn in Default (16); mono text drawn in Kolbox (8: active, 5/14 done, blocked, 1/3 done) |
| source-card | molecules | kol-dashboards | 1 | 0 | keep | 2 instances in the preview source; mono text drawn in Default (3); mono text drawn in Kolbox (2: #KOL-OB, #KOL-GH) |
| source-screen |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| sources-references | atoms | kol-content | 3 | 3 | keep | mono classes in component source (4); mono text drawn in Default (11); mono text drawn in Kolbox (11: 01, Live, https://monitor.kolkrabb, ↗) |
| sparkline | atoms | kol-dashboards | 3 | 16 | keep | 3 instances in the preview source; mono text drawn in Default (3); mono text drawn in Kolbox (3: Visitors, Bounces, Sessions) |
| spec-list | molecules | kol-component | 0 | 3 | keep | one-choice picker (variants); mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (8); mono text drawn in Kolbox (8: Edition, Limited (30), Year, 2025) |
| specimen-display | molecules |  |  |  | check | not a package export (the showcase's own, or a page) |
| specimen-font-card | atoms |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (32); mono text drawn in Kolbox (32: Aa, Aa, Aa, Aa) |
| specimen-font-sheet | organisms |  |  |  | check | not a package export (the showcase's own, or a page) |
| specimen-footer-group | molecules |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (5); mono text drawn in Kolbox (5: Notes, NOTE 1, Guidelines, not rules: t, NOTE 2) |
| specimen-header | molecules |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (3); mono text drawn in Kolbox (1: Character Set) |
| specimen-ramp | organisms |  |  |  | check | mono set by hand in preview (1); not a package export (the showcase's own, or a page); mono text drawn in Default (12); mono text drawn in Kolbox (12: Display, Heading, Text, Utility) |
| specimen-ramp-row | atoms |  |  |  | check | not a package export (the showcase's own, or a page) |
| specimen-ramp-section | molecules |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (2); mono text drawn in Kolbox (2: Heading, Text) |
| specimen-sample | atoms |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (15); mono text drawn in Kolbox (15: Sans, 400, 32/38, Sans, 400, 32/38, Sans, 700, 24/30, Sans, 400 italic, 18) |
| specimen-sheet | organisms |  |  |  | check | not a package export (the showcase's own, or a page); mono text drawn in Default (3); mono text drawn in Kolbox (3: Notes, NOTE 1, Guidelines, not rules: t) |
| spectrum-controls | organisms | kol-component | 0 | 6 | keep | mono set by hand in preview (1); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: H 210° · S 72% · B 90%) |
| spectrum-grid | organisms | kol-component | 0 | 3 | keep | 2 instances in the preview source; mono classes in component source (4); used only inside KOL (a part); mono text drawn in Default (102); mono text drawn in Kolbox (102: 100, 200, 300, 400) |
| split-tool-button | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (1); 2 instances in the preview source; own <button> not KOL Button; mono classes in component source (2); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: tool: select · shape: re) |
| stack-cards |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| stack-hero | organisms | kol-content | 0 | 3 | keep | mono classes in component source (1); used only inside KOL (a part); mono text drawn in Default (1); mono text drawn in Kolbox (1: A running journal on typ) |
| stat-tiles | molecules | kol-dashboards | 4 | 6 | keep | one-choice picker (variants); 2 instances in the preview source; mono classes in component source (3); mono text drawn in Default (18); mono text drawn in Kolbox (18: Open tasks, 32, 8 due this week, Captures) |
| status-bar | organisms | kol-component | 3 | 0 | keep | mono text drawn in Default (2) |
| status-chip | molecules | kol-component | 2 | 12 | keep | 2 instances in the preview source; own <button> not KOL Button; mono classes in component source (6); mono text drawn in Default (2); mono text drawn in Kolbox (2: Live, Center) |
| status-strip | atoms | kol-shell | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: ALL SYSTEMS OBSERVING) |
| step-list | molecules | kol-component | 1 | 0 | keep | 3 instances in the preview source; own line not KOL Divider; mono classes in component source (4); mono text drawn in Default (8); mono text drawn in Kolbox (8: 1, Scanline, 2, Halftone) |
| step-picker |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| stepper | molecules | kol-component | 25 | 7 | keep | 3 instances in the preview source; own <button> not KOL Button; mono classes in component source (4); mono text drawn in Default (1); mono text drawn in Kolbox (1: tri) |
| sticky-nav-card | molecules | kol-content | 0 | 0 | keep | own <button> not KOL Button; mono classes in component source (4); used by name, not as a tag (see retire evidence); mono text drawn in Default (19); mono text drawn in Kolbox (19: The measure, #1, Line length decides more, •) |
| stroke-panel | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (10) |
| studio-create | organisms | kol-shell | 0 | 0 | keep | own <button> not KOL Button; mono classes in component source (5); used by name, not as a tag (see retire evidence); mono text drawn in Default (6); no Kolbox choice |
| studio-detail | organisms | kol-shell | 6 | 0 | keep | mono classes in component source (17); mono text drawn in Default (10); mono text drawn in Kolbox (9: Back, Description, The patch a Voyager team, Specifications) |
| summary-line | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: 18.4 MB) |
| swatch-caption | molecules | kol-component | 0 | 4 | keep | mono classes in component source (6); used only inside KOL (a part); mono text drawn in Default (3); mono text drawn in Kolbox (3: Yellow 300, #FFCF33, --kol-color-yellow-300) |
| swatch-controls | molecules | kol-component | 0 | 3 | keep | mono set by hand in preview (5); own <button> not KOL Button; used only inside KOL (a part); mono text drawn in Default (5); mono text drawn in Kolbox (5: active: fill — flip, SwatchStack, SwatchStack onPick, EyedropPick) |
| swatch-grid | molecules | kol-component | 5 | 3 | keep | 2 instances in the preview source; own <button> not KOL Button |
| swatch-tile | molecules | kol-component | 1 | 6 | keep | 4 instances in the preview source; mono text drawn in Default (9); mono text drawn in Kolbox (9: Yellow 300, #FFCF33, --kol-color-yellow-300, Red 200) |
| switcher-tools |  | kol-component | 0 | 3 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| table | organisms | kol-component | 36 | 82 | keep | 3 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (10); mono text drawn in Kolbox (10: Color tokens, Token, Value, Sample) |
| tabs-document | molecules | kol-component | 2 | 0 | keep | 2 instances in the preview source; own line not KOL Divider |
| tabs-row | molecules | kol-component | 73 | 76 | keep | mono set by hand in preview (5); 11 instances in the preview source; mono classes in component source (2); mono text drawn in Default (25); mono text drawn in Kolbox (25: Overview, Specimens, Downloads, type sans) |
| tag | atoms | kol-component | 33 | 78 | keep | 4 instances in the preview source; own <button> not KOL Button; mono text drawn in Default (4) |
| tag-mode-gate |  | kol-workshop | 1 | 3 | keep | no preview file; no preview card |
| tag-path | atoms | kol-workshop | 4 | 12 | keep | mono set by hand in preview (1); 3 instances in the preview source; mono text drawn in Default (5); mono text drawn in Kolbox (5: domain/components/atoms, domain/components/, pattern/action, pattern/) |
| takeover-menu | organisms | kol-framework | 2 | 3 | keep | mono classes in component source (2); mono text drawn in Default (3); no Kolbox choice |
| task-card | molecules | kol-dashboards | 0 | 0 | retire | 3 instances in the preview source; nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: 2026-07-01) |
| task-row | molecules | kol-component | 0 | 0 | retire | nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: 2026-07-01) |
| template-window |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| text-fold | molecules | kol-component | 0 | 0 | retire | mono set by hand in preview (1); nothing uses it; mono text drawn in Default (1); mono text drawn in Kolbox (1: A brand is the sum of wh) |
| textarea | atoms | kol-component | 17 | 12 | keep | 2 instances in the preview source; mono classes in component source (4) |
| theme-toggle | atoms | kol-framework | 11 | 30 | keep | 2 instances in the preview source; own <button> not KOL Button; mono classes in component source (7); mono text drawn in Default (1); mono text drawn in Kolbox (1: Light mode) |
| tilt-bento | molecules | kol-component | 7 | 5 | keep | 4 instances in the preview source; mono classes in component source (3); mono text drawn in Default (3); mono text drawn in Kolbox (1: MISSING); "MISSING" placeholders |
| tilt-card | utilities | kol-component | 1 | 0 | keep | mono set by hand in preview (1); mono text drawn in Default (1); mono text drawn in Kolbox (1: default) |
| time-set | organisms | kol-component | 1 | 0 | keep | none |
| time-strip | organisms | kol-hardware | 0 | 0 | retire | 2 instances in the preview source; own <button> not KOL Button; nothing uses it; mono text drawn in Default (22) |
| timecode | atoms | kol-shell | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (2: 00:04:12, / 00:12:00) |
| timeline-dock | organisms | kol-component | 2 | 3 | keep | mono set by hand in preview (2); 2 instances in the preview source; mono classes in component source (5); mono text drawn in Default (6); mono text drawn in Kolbox (6: pause, Circle · x = 58.89, Circle · opacity = 0.87, 0.71) |
| toast | molecules | kol-component | 0 | 0 | retire | nothing uses it |
| toc-row | molecules | kol-component | 0 | 4 | keep | used only inside KOL (a part); mono text drawn in Default (4); mono text drawn in Kolbox (4: 01, 02, 03, 04) |
| toggle | atoms | kol-hardware | 119 | 16 | keep | 5 instances in the preview source; mono text drawn in Default (5) |
| toggle-bracket | atoms | kol-component | 0 | 0 | retire | 3 instances in the preview source; own <button> not KOL Button; mono classes in component source (2); nothing uses it; mono text drawn in Default (4); mono text drawn in Kolbox (4: DEFAULT OFF, [OFF], DEFAULT ON, [ON]) |
| toggle-checkbox | atoms | kol-component | 13 | 27 | keep | 2 instances in the preview source; mono classes in component source (2); mono text drawn in Default (1); mono text drawn in Kolbox (1: ACCEPT) |
| toggle-switch | atoms | kol-component | 33 | 28 | keep | 3 instances in the preview source; own <button> not KOL Button; mono classes in component source (5); mono text drawn in Default (2) |
| tool-palette | organisms | kol-component | 0 | 0 | retire | mono set by hand in preview (1); nothing uses it; mono text drawn in Default (2); mono text drawn in Kolbox (2: tool: select · last acti, cycle) |
| tool-rail | molecules | kol-shell | 8 | 3 | keep | 4 instances in the preview source; mono classes in component source (1) |
| tool-rail-slot |  | kol-component | 19 | 11 | keep | no preview file; own <button> not KOL Button; no preview card |
| tool-row |  | kol-folio | 0 | 1 | keep | no preview file; used only inside KOL (a part); missing from the usage index; no preview card |
| tooltip | utilities | kol-component | 107 | 161 | keep | 2 instances in the preview source |
| tooltip-mobile | atoms | kol-component | 1 | 0 | keep | missing from the usage index |
| top-controls-bar | organisms | kol-shell | 0 | 0 | retire | nothing uses it; mono text drawn in Default (9); mono text drawn in Kolbox (6: Tasks, Capture, Projects, Calendar) |
| top-stats | organisms | kol-dashboards | 1 | 0 | keep | mono set by hand in preview (1); mono classes in component source (2); mono text drawn in Default (22); mono text drawn in Kolbox (20: Unique visitors, 12.9k, 20%, Total visits) |
| touch-device-overlay | molecules | kol-shell | 0 | 3 | keep | own <button> not KOL Button; mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (3); no Kolbox choice |
| transformations-panel | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| transparent-x | utilities | kol-component | 0 | 3 | keep | 2 instances in the preview source; used only inside KOL (a part) |
| tree-row | molecules | kol-component | 10 | 9 | keep | 16 instances in the preview source; mono text drawn in Default (1); mono text drawn in Kolbox (1: 5) |
| trend-chart | molecules | kol-dashboards | 0 | 0 | keep | mono classes in component source (8); used by name, not as a tag (see retire evidence); mono text drawn in Default (10); mono text drawn in Kolbox (10: 0, 100, 200, 300) |
| tuner-screen-chrome |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| type-info-letter | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence) |
| type-info-selection | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence) |
| type-screen-chrome |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| type-tester | molecules | kol-component | 1 | 0 | keep | mono text drawn in Default (4); mono text drawn in Kolbox (3: Size, Leading, Spacing) |
| value-field | atoms | kol-component | 0 | 0 | retire | 2 instances in the preview source; nothing uses it |
| variants-control | molecules | kol-component | 0 | 0 | keep | mono set by hand in preview (1); mono classes in component source (1); used by name, not as a tag (see retire evidence); mono text drawn in Default (1); no Kolbox choice |
| variation-tree | molecules | kol-chess | 0 | 0 | retire | mono classes in component source (5); nothing uses it; mono text drawn in Default (16); mono text drawn in Kolbox (16: 1. e4, 1... d5, 2. exd5, 2... c5) |
| vector-loader | atoms | kol-component | 0 | 9 | keep | 4 instances in the preview source; used only inside KOL (a part) |
| video-block | molecules | kol-component | 0 | 3 | keep | used only inside KOL (a part); mono text drawn in Default (2); mono text drawn in Kolbox (1: Reel 02) |
| view-toggle | atoms | kol-component | 8 | 30 | keep | mono set by hand in preview (1); 3 instances in the preview source; own <button> not KOL Button; mono classes in component source (2); mono text drawn in Default (6); mono text drawn in Kolbox (2: DEFAULT, SUNKEN) |
| walkthrough-panel | organisms | kol-shell | 0 | 6 | keep | mono classes in component source (3); used only inside KOL (a part); mono text drawn in Default (4); no Kolbox choice |
| website-footer | organisms | kol-framework | 0 | 0 | retire | own <button> not KOL Button; mono classes in component source (2); nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (3: © 2026 Voyager, ↑Back to top, ↑) |
| website-layout |  | kol-framework | 2 | 0 | keep | no preview file; mono classes in component source (1); no preview card |
| website-navbar | organisms | kol-framework | 0 | 0 | retire | own <button> not KOL Button; nothing uses it; no Kolbox choice |
| weekly-bars | atoms | kol-dashboards | 0 | 0 | retire | nothing uses it; mono text drawn in Default (8); mono text drawn in Kolbox (8: 13, 01–07, 19, 08–14) |
| window-assets | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (1) |
| window-baking | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| window-batch-export |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-color | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (1) |
| window-color-modes |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| window-export |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-export-frame |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| window-file |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-frame | organisms | kol-component | 0 | 5 | keep | used only inside KOL (a part); missing from the usage index; mono text drawn in Default (1) |
| window-generator | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| window-history |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-layer-effects |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-line-swell |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| window-navigator |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-new-slide |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| window-output |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-pane |  | kol-component | 1 | 8 | keep | no preview file; missing from the usage index; no preview card |
| window-save-as |  | kol-component | 1 | 0 | keep | no preview file; missing from the usage index; no preview card |
| window-sign-in | organisms | kol-shell | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| window-stroke |  | kol-component | 0 | 0 | keep | no preview file; missing from the usage index; used by name, not as a tag (see retire evidence); no preview card |
| window-swatches | organisms | kol-component | 0 | 0 | keep | missing from the usage index; used by name, not as a tag (see retire evidence); mono text drawn in Default (1) |
| window-versions | organisms | kol-component | 1 | 0 | keep | missing from the usage index; mono text drawn in Default (1) |
| work-view-toggle | molecules | kol-content | 2 | 9 | keep | mono set by hand in preview (1); own <button> not KOL Button; mono classes in component source (2); mono text drawn in Default (3); mono text drawn in Kolbox (3: Shelf, List, view: shelf) |
| workshop-default-rail | molecules | kol-workshop | 0 | 0 | retire | nothing uses it; mono text drawn in Default (3); mono text drawn in Kolbox (1: Quick actions) |
| workshop-rail | molecules | kol-workshop | 0 | 0 | retire | nothing uses it; mono text drawn in Default (6); mono text drawn in Kolbox (2: 2, 1) |
| workspace-switcher | molecules | kol-component | 0 | 0 | retire | one-choice picker (variants); nothing uses it; mono text drawn in Default (2) |
| world-map | molecules | kol-dashboards | 1 | 0 | keep | mono classes in component source (2) |
| xy-pad | atoms | kol-component | 3 | 6 | keep | mono set by hand in preview (1); own line not KOL Divider; mono text drawn in Default (3); mono text drawn in Kolbox (1: wdth 100 · wght 500) |
| zoom-readout | atoms | kol-shell | 2 | 0 | keep | own <button> not KOL Button; mono text drawn in Default (1); mono text drawn in Kolbox (1: 58.3%) |

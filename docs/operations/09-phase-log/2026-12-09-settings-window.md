---
title: Settings window
type: log
status: active
created: 2026-12-09
updated: 2026-12-09
description: Fxr's settings window moved into kol-shell
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[2026-12-08-size-tokens|Size tokens]]"
---

# Settings window

**Run:** 2026-12-08 to 2026-12-09. **Plans:** plan-2026-12-08-shortcuts-search and plan-2026-12-08-ds-owns-the-ui in `.kol/llm-context/`. **State:** built, not published.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| shortcuts 1.1 | CommandOverlay's shortcuts mode has its search field, matching on kol-search | 1 field in folio, AppHub and the workshop; panel 586, field 32, row 32, as ⌘K |
| shortcuts 2.1 | key hints draw as caps, word hints in the row's font | 0 word hints in another font |
| ds-owns 1.1 | the law: the DS owns the UI, an app owns its engines (ARCHITECTURE §10, the vault index) | written |
| ds-owns 1.3 | the list of what kol-fxr draws itself | 103 findings, 48 missing in the DS; awaiting his ruling (1.4) |
| ds-owns 2.1 | `HubSettingsRail frame="window"` | 480 by 656 on every tab; title, tabs, sections 16 in, both skins |
| ds-owns 2.2 | the Display section: Mode and Style | Style flips `data-theme-variant` and survives a reload |
| ds-owns 2.3 | media and folio open it; media's rail retired; folio's popover replaced | both apps, 0 console errors; folio on Default reads no unset variable of its own |
| ds-owns 2.4 | tickets to kol-fxr | ShortcutsSheetFromKol, DsOwnsTheUi, SettingsWindowFromKol filed |

## Decisions

| Who | What |
|---|---|
| him | The DS owns fxr's UI; fxr owns its engines. Written down |
| agent | Folio's selected tile reads KOL's `--kol-ui-selected`; its two duplicate tokens went |
| agent | 4 rail settings remain in apps/ (layouts' rail demo, metric demo 7): outside 2.3's two apps, left |

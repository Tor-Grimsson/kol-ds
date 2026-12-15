---
title: One search
type: log
status: active
created: 2026-12-15
updated: 2026-12-15
description: One search for every KOL app
tags:
  - domain/workflow
  - audience/agency-internal
related:
  - "[[INDEX|Phase log]]"
  - "[[../../documentation/04-compositions/30-search-system|Search system]]"
  - "[[../../documentation/09-apps/INDEX|Apps]]"
---

# One search

**Run:** 2026-12-15. **Plans:** `_files/plan-2026-12-15-one-search.md`, `_files/plan-2026-12-15-folio-switcher.md`, `_files/plan-2026-12-15-showcase-noticed.md`. **State:** published. **Shipped:** kol-theme 0.288.0, kol-search 0.5.0, kol-markdown 0.2.2, kol-component 0.450.0, kol-shell 0.168.0, kol-workshop 0.59.0, kol-folio 0.10.0.

## Phases

| Phase | What was done | Measured |
|---|---|---|
| Controls | A list's check and label on Figma's line, one chevron, KOL's cross in a search field, the field 32 high | check 6 to 7, label 24 |
| Search | `createSearch`, `useSearch`, the panel, `CatalogSearch`, a place's own field, ⌘K | every case at `/app/search` passes; 24 to 36 ms a key on 10 000 items |
| Apps | Folio, chess and the showcase on it | each walked; the old addresses open |
| Switcher | On every Folio screen but Home; the writer's menus in the mark | 14 hops, 0 page loads, 0 errors |
| Showcase | His twelve points, and the preview check that missed six | 457 previews, one thing in each |
| Docs | The Search system page, and Apps: 20 pages with one shape | a gate fails on a place with no page |
| Checks | One round, then the publish | 52 of 52 gates; the page check at its known 164, all chess |

## Decisions

| Who | What |
|---|---|
| Him | It is for the system, not only Folio, with the extreme cases |
| Him | One round of checks over the three plans, then publish |
| Him | Retaking the component pictures is his to run, never a step in a plan |

## Found

- The preview check read a helper and the default after it as one part, so 14 clean previews failed. Fixed.
- `pnpm lookups` fails: the brand ramps it reads left kol-framework. Not touched.
- ⌘K does nothing while a field has the focus in the docs shell. Not touched.

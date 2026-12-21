---
title: Apps
type: index
status: active
created: 2026-12-15
updated: 2026-12-15
description: A page for every app and feature
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[../INDEX|KOL documentation]]"
  - "[[../04-compositions/29-chassis|Chassis]]"
  - "[[../04-compositions/30-search-system|Search system]]"
---

# Apps

Every app that stands in the [[../04-compositions/29-chassis|Chassis]], a page for each feature. A page has the same parts in the same order, so a new one is filled in and not designed: the shape is `app page` in `.kol/docs-framework/02-archetypes.md`.

## Here

| App | Places | Page |
|---|---|---|
| Folio | Home | [[01-folio/01-library\|Library]] |
| Folio | none | [[01-folio/02-landing\|Landing]] |
| Folio | none | [[01-folio/03-reader\|Reader]] |
| Folio | none | [[01-folio/04-writer\|Writer]] |
| Folio | Resume | [[01-folio/05-resume\|Resume]] |
| Folio | Print | [[01-folio/06-print\|Print]] |
| Folio | Workbox | [[01-folio/07-workbox-place\|Workbox]] |
| Folio | Settings | [[01-folio/08-settings\|Settings]] |
| Folio | Dashboard, Studio, Prints, Records, Tools | [[01-folio/09-host-pages\|Host pages]] |
| Folio | none | [[01-folio/10-design-reference\|Design reference]] |
| Chess | Home | [[02-chess/01-chess-home\|Chess home]] |
| Chess | Games | [[02-chess/02-games\|Games]] |
| Chess | Board | [[02-chess/03-board\|Board]] |
| Chess | Play | [[02-chess/04-play\|Play]] |
| Chess | Database | [[02-chess/05-database\|Database]] |
| Chess | Statistics | [[02-chess/06-statistics\|Statistics]] |
| Chess | Insights | [[02-chess/07-insights\|Insights]] |
| Chess | The bot | [[02-chess/08-the-bot\|The bot]] |
| Dashboard | none | [[03-dashboard/01-building-one\|Building one]] |
| Media | none | [[04-media/01-media-library\|Media library]] |
| Tools | none | [[05-tools/01-tool-pages\|Tool pages]] |

Places are the tiles of the app's switcher, as it writes them. `pnpm validate` reads the switchers and fails on a tile with no row here.

## Elsewhere

| App | What | Page in its own repo |
|---|---|---|
| fxr | Home, folders, the library | `kol-fxr/docs/documentation/02-home-and-library/INDEX.md` |
| fxr | The frame: rails, dock, menus, search, windows | `kol-fxr/docs/documentation/01-frame/INDEX.md` |
| fxr | The editor | `kol-fxr/docs/documentation/04-editor/INDEX.md` |
| fxr | Files and accounts | `kol-fxr/docs/documentation/03-files-and-accounts/INDEX.md` |
| fxr | Everything else, Write and Morph included | `kol-fxr/docs/documentation/INDEX.md` |
| record | Its sections and how it runs | `kol-website/docs/documentation/05-record/INDEX.md` |
| metric | Its dashboard and endpoints | `kol-website/docs/documentation/07-metric/INDEX.md` |
| media | The live app and its buckets | `kol-website/docs/documentation/04-media/INDEX.md` |
| Resume | How a resume is drawn | `kol-branding/docs/documentation/04-brand-compositions/04-resume.md` |
| Print | How a sheet is drawn | `kol-branding/docs/documentation/04-brand-compositions/03-print.md` |

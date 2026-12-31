---
title: Apps
type: index
status: active
created: 2026-12-15
updated: 2026-12-31
description: The stations, and a page for every feature
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[../INDEX|KOL documentation]]"
  - "[[../04-compositions/29-chassis|Chassis]]"
  - "[[../04-compositions/30-search-system|Search system]]"
  - "[[../10-products/02-chassis/INDEX|Chassis product]]"
  - "[[../10-products/02-chassis/01-overview|Chassis overview]]"
  - "[[06-monitor/INDEX|Monitor]]"
  - "[[07-showcase/INDEX|Showcase]]"
  - "[[08-pulse/INDEX|Pulse page]]"
  - "[[09-vcap/INDEX|vcap page]]"
  - "[[../10-products/08-docs/01-overview|Docs overview]]"
  - "[[../../operations/07-apps-tier/01-tier-rules|Tier rules]]"
---

# Apps

An app here is a local dev station: the place where a part is tested as it is really used, and where other repos look to see where a thing lives. A part many repos use has a station here. A part one repo uses lives in that repo.

## Stations

| Station | What is tested there | Command | Port | Repos that use it |
|---|---|---|---|---|
| `apps/showcase` | Every part, with its code: [[07-showcase/01-showcase\|Showcase app]] | `pnpm showcase` | 5171 | Every KOL repo |
| `apps/media` | The media library: [[04-media/01-media-library\|Media library]] | `pnpm media` | 5218 | kol-website, kol-branding, kol-fxr, kol-monitor |
| `apps/layouts` | The app and site frames, `AppClassic`, `SiteLayout`, `ShellLayout` and `WebsiteLayout`, and the [[05-tools/01-tool-pages\|tool pages]] | `pnpm layouts` | 5212 | kol-branding, kol-mirror, kol-website |
| `apps/folio` | The [[../04-compositions/29-chassis\|Chassis]], through [[01-folio/INDEX\|Folio]], with Docs as one of its places | `pnpm folio` | 5217 | Folio: kol-website, kol-fxr (the writer). The Chassis: kol-fxr, kol-chess, kol-monitor. Docs in it: kol-chess |
| `apps/metric` | The dashboards: [[03-dashboard/01-building-one\|Building one]] | `pnpm metric` | 5173 | kol-website, kol-chess |
| `apps/docs` | Docs by itself, `DocsSite`: [[../04-compositions/27-docs-set\|Docs set]] | `pnpm docs:dev` | 5220 | None yet |
| `apps/pulse` | The page at pulse.kolkrabbi.io, with Pulse running in it: [[08-pulse/01-pulse\|Pulse app]] | `pnpm pulse` | 5199 | It is the site itself |
| `apps/vcap` | The vcap extension, its page at vcap.kolkrabbi.io and its options page: [[09-vcap/01-vcap\|vcap app]] | `pnpm vcap` | 5198 | It is the site itself |

A port that is taken moves to the next free one; the command prints it. The folders ending in `-fixture` hold made-up data for the stations and do not run. How an app is wired is on [[../../operations/07-apps-tier/01-tier-rules|Tier rules]].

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
| Folio | Media | [[01-folio/11-media-place\|Media in Folio]] |
| Folio | Settings | [[01-folio/08-settings\|Settings]] |
| Folio | Dashboard, Studio, Prints, Records, Tools, Docs | [[01-folio/09-host-pages\|Host pages]] |
| Folio | none | [[01-folio/10-design-reference\|Design reference]] |
| Dashboard | none | [[03-dashboard/01-building-one\|Building one]] |
| Media | none | [[04-media/01-media-library\|Media library]] |
| Tools | none | [[05-tools/01-tool-pages\|Tool pages]] |
| Showcase | none | [[07-showcase/01-showcase\|Showcase app]] |
| Pulse | none | [[08-pulse/01-pulse\|Pulse app]] |
| vcap | none | [[09-vcap/01-vcap\|vcap app]] |
| Monitor | Home, Library, Create, Rack, Stage, Field, Media, Settings | [[06-monitor/01-monitor\|Monitor app]] |

Places are the tiles of the app's switcher, as it writes them. `pnpm validate` reads the switchers and fails on a tile with no row here.

## Elsewhere

| App | What | Page in its own repo |
|---|---|---|
| chess | Home | `kol-chess/docs/documentation/05-app/01-chess-home.md` |
| chess | Games | `kol-chess/docs/documentation/05-app/02-games.md` |
| chess | Board | `kol-chess/docs/documentation/05-app/03-board.md` |
| chess | Play | `kol-chess/docs/documentation/05-app/04-play.md` |
| chess | Database | `kol-chess/docs/documentation/05-app/05-database.md` |
| chess | Statistics | `kol-chess/docs/documentation/05-app/06-statistics.md` |
| chess | Docs, Insights | `kol-chess/docs/documentation/05-app/07-insights.md` |
| chess | Docs, The bot | `kol-chess/docs/documentation/05-app/08-the-bot.md` |
| chess | The board and the parts round it | `kol-chess/docs/documentation/06-parts/INDEX.md` |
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

---
title: The vcap app
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: The vcap extension and its two pages
sources:
  - apps/vcap/src/App.jsx
  - apps/vcap/options/Options.jsx
  - apps/vcap/vite.config.js
  - apps/vcap/vite.options.config.js
  - apps/vcap/scripts/pack-extension.mjs
  - apps/vcap/extension/manifest.json
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|The vcap page]]"
  - "[[../INDEX|Apps]]"
  - "[[../08-pulse/01-pulse|Pulse app]]"
  - "[[../../04-compositions/33-landing-pages|Landing pages]]"
---

# vcap app

The vcap Chrome extension, its page and its options page, all in `apps/vcap`. Run the page with `pnpm vcap` (port 5198). Everything moved here from kol-chrome-vcap on 2026-12-29, and that repo is empty.

| Command | What it does |
|---|---|
| `pnpm vcap` | Runs the landing page |
| `pnpm --filter vcap build` | Builds the options page, packs the zip, then builds the landing page |
| `pnpm --filter vcap options` | Builds the options page into `extension/options/` |
| `pnpm --filter vcap zip` | Builds the options page and packs `extension/` into `public/vcap/vcap-<version>.zip` |

## Address

| What | Where |
|---|---|
| Live | `https://vcap.kolkrabbi.io` |
| The extension | `apps/vcap/extension/`: Load unpacked points at this folder, after `pnpm --filter vcap options` |

## Regions

Both pages are vcap's own page, as it looked before it came to this repo: a rail 200 wide at the left with the sections in groups, and a column 760 wide beside it. The whole page is 1080 wide at most, set in TG Rot Mono, in Classic's dark colours with vcap's own red.

| Region | What it holds |
|---|---|
| The rail | the red dot, the name and the version; Setup, Settings and Links; a red arrow at the section in view |
| The title | the name and one line, a rule under them |
| A section | a red dot and its name, then steps, dash lines, terms, code or a table |
| The console | a terminal window with vcap in Chrome's console, on the landing page only. A toggle over it picks still (all of it at once), typed (written out) or live (a prompt that answers vcap's calls; nothing is recorded) |
| The foot | the studio's mark and name |

The options page has one group, Settings, and adds four sections a live extension can fill: defaults, hotkey, capabilities and history. Its section names start with `> `.

## Host

| Its own | File |
|---|---|
| The frame and its parts, written here and not in KOL | `src/Page.jsx` |
| The sections both pages share | `src/sections.jsx` |
| The console's program and its stand-in for `vcap` | `src/console.js` |
| The landing page | `src/App.jsx` |
| The red, the step numbers and the dash lines | `src/index.css` |
| The options page | `options/` |
| The extension: its manifest, scripts, `lib/` and icons | `extension/` |
| The version the page names | `extension/manifest.json` |
| The zip it offers, built and not kept | `public/vcap/` at the repo root |
| Its icons and pictures | `public/vcap/` at the repo root |
| Its share picture, 1200 by 630, from the article on kolkrabbi.io | `public/og/vcap.png` at the repo root |
| The share tags and the canonical address | `index.html` |
| Its `robots.txt` and `sitemap.xml`, written at build over the showcase's | `vite.config.js` |

The options page reads the extension's defaults and storage keys from `extension/lib/config.js`. A zip of an older version is moved to `_local/tmp/592-vcap-zips/` when a new one is packed. How the extension works is in `apps/vcap/README.md`.

## Parts

| KOL part | Package | Where it draws |
|---|---|---|
| `CodeBlock` | kol-component | every block of code, with its copy button |
| `Kbd` | kol-component | keys |
| `Table` | kol-component | the api, the options, the notes, the source and the links, and the history on the options page |
| `SettingsSections`, `Button`, `Input` | kol-component | the options page's live sections |
| `TerminalWindow` | kol-terminal | the console |
| `TabsRow`, chip | kol-component | the console's three ways |

The console's lines are read from `help()` in `extension/content-main.js`, so the page prints what the extension prints.

## Keys

None.

## Search

None.

## Mobile

Under 768 wide the rail is hidden and the column has 16 at each side.

## States

Both pages are dark only.

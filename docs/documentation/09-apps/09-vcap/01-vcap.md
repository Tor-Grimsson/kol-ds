---
title: vcap app
type: reference
status: active
created: 2026-12-29
updated: 2026-12-29
description: The vcap extension, its page at vcap.kolkrabbi.io and its options page
sources:
  - apps/vcap/src/App.jsx
  - apps/vcap/options/Options.jsx
  - apps/vcap/vite.config.js
  - apps/vcap/vite.options.config.js
  - apps/vcap/scripts/pack-extension.mjs
  - apps/vcap/extension/manifest.json
tags:
  - domain/compositions
related:
  - "[[INDEX|vcap page]]"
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

The landing page is [[../../04-compositions/33-landing-pages|Landing pages]], Split (D): the mark, what it is, the download and a picture. Under it is the reference, drawn by `MarkdownBody` with a contents list.

The options page is a `ReaderPage` with the same reference, settings rows for the defaults, the hotkey, what the browser can record, and the history.

## Host

| Its own | File |
|---|---|
| The landing page's words | `src/App.jsx`, `src/landingText.js` |
| The reference, shared by both pages | `src/reference/` |
| The options page | `options/` |
| The extension: its manifest, scripts, `lib/` and icons | `extension/` |
| The version the page names | `extension/manifest.json` |
| The zip it offers, built and not kept | `public/vcap/` at the repo root |
| Its icons and pictures | `public/vcap/` at the repo root |

The options page reads the extension's defaults and storage keys from `extension/lib/config.js`. A zip of an older version is moved to `_local/tmp/592-vcap-zips/` when a new one is packed. How the extension works is in `apps/vcap/README.md`.

## Parts

| KOL part | Package | Where it draws |
|---|---|---|
| `AppLanding` | kol-shell | the landing page |
| `MarkdownBody` | kol-framework | the reference on both pages |
| `DocsToc` | kol-component | the contents list |
| `ReaderPage` | kol-shell | the options page |

## Keys

None.

## Search

None.

## Mobile

One column. The contents list is hidden.

## States

Both pages are dark only.

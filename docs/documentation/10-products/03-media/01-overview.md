---
title: Media overview
type: reference
status: active
created: 2026-12-26
updated: 2026-12-29
description: What Media is and where it is written
tags:
  - domain/compositions
  - domain/app-shell
  - domain/media
related:
  - "[[INDEX|Media]]"
  - "[[02-references|References]]"
  - "[[03-look|Look]]"
  - "[[../../09-apps/04-media/INDEX|Media app]]"
  - "[[../../09-apps/04-media/01-media-library|Media library]]"
  - "[[../../04-compositions/15-media-uploads|Media uploads]]"
---

# Media overview

## Parts

| Part | From | What it is |
|---|---|---|
| `MediaLibrary` | kol-component | The library; the app draws `variant="explorer"` |
| `MediaPicker` | kol-component | Picking one file from the library |
| `mediaSettingsSections` | kol-component, `organisms/MediaLibraryPages` | The library's rows in Settings |
| `prepareUpload`, `isOptimisable` | `@kolkrabbi/kol-media-client` | Converting a file before it goes up |
| `apps/media` | this repo | The app that wires them |
| `apps/media-fixture` | this repo | The data it runs on |

## Running it

From the repo root:

```sh
pnpm media
```

It opens at `http://localhost:5218`, on fixture files, not a live bucket.

## Rules

| Rule | Why |
|---|---|
| The library never uploads and never converts. Dropped files reach the app as `onDropFiles(files, folderPath)`, and the conversion is the app's | Every app's store and pipeline differ |
| Never embed write auth in a browser-shipped package | Whatever ships to a browser can be read there |
| A markdown file is drawn by `MarkdownBody` in the `docs` style, handed over when kol-framework or kol-shell loads | The app does nothing for it |
| `apps/media` is never published | It is where the parts are tried |

## Where

| What | Where |
|---|---|
| The app's page: regions, keys, mobile, states | [[../../09-apps/04-media/01-media-library\|Media library]] |
| The app section | [[../../09-apps/04-media/INDEX\|Media app]] |
| Converting on upload | [[../../04-compositions/15-media-uploads\|Media uploads]] |
| The app | `apps/media` |
| The parts | `MediaLibrary` and `MediaPicker` in kol-component |
| The bucket client | `@kolkrabbi/kol-media-client` |
| The live app | `media.kolkrabbi.io`, documented in `kol-website/docs/documentation/04-media/INDEX.md` |

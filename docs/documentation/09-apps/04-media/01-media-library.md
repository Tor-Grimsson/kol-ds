---
title: Media library
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: Looking through the files in a bucket
sources:
  - apps/media/src/App.jsx
  - packages/component/src/organisms/MediaLibrary.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/media
related:
  - "[[INDEX|Media]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../10-products/03-media/INDEX|Media product]]"
  - "[[../../10-products/03-media/01-overview|Media overview]]"
---

# Media library

Looking through the files in a bucket: find, preview, rename, upload, copy an address.

![[../_assets/media/media.png]]

## Address

`/` in `apps/media`, the folder in the hash: `/#prints/2026`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Top bar | the bucket, the folder's path, the views, sign in |
| Canvas | the folders and files, in four views |
| Right rail | what a file is |
| Windows | Settings, and What is in this bucket |
| Switcher | none, it is one screen |

## Host

`client` (list, upload, rename, remove, `publicUrl`), `bucket`, `folderTree`, `fileActions`. `apps/media/src/App.jsx` is the whole wiring.

## Parts

`MediaLibrary variant="explorer"`, `MediaPicker`. Uploads are on [[../../04-compositions/15-media-uploads|Media uploads]].

## Keys

`B` Browse, `F` Files, `R` Rows, `C` Columns, `G` Grid, `K` what is in the bucket, ⌘I info, ⌘, settings, `S` shortcuts.

## Search

Its own field, over the folder or the bucket. It does not use the shared search yet.

## Phone

One column; what a file is opens over the list.

## States

An empty folder says so. A bucket that needs a sign in is left out until you sign in.

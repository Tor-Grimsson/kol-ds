---
title: Media library
type: reference
status: active
created: 2026-12-15
updated: 2026-12-31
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
  - "[[../../10-products/03-media/04-three-forms|Three forms]]"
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

A host opens the settings window itself with `onOpenSettings`; without it `MediaLibrary` draws its own Display settings rail.

This is media as an app of its own. As a window, or as a place inside another app: [[../../10-products/03-media/04-three-forms|Three forms]].

## Keys

`B` Browse, `F` Files, `R` Rows, `C` Columns, `G` Grid, `K` what is in the bucket, ⌘I info, ⌘, settings, `S` shortcuts.

## Search

Its own field, over the folder or the bucket. It does not use the shared search yet. On mobile it has the width of the page.

## Mobile

Under 768 and on a tablet held upright (`useMobile`). `MobileBrowse` draws the head: the title in the condensed type, the buckets as a split button and Settings on one row, the search under it, then the list's own row. `MediaLibrary` hands it those parts through `mobilePage`, and `PhoneLayout` holds the frame. One column; what a file is opens over the list. The view and the sort are in the dots on the list's row. Settings and What is in the buckets open in the rail.

## States

An empty folder says so. A bucket that needs a sign in is left out until you sign in.

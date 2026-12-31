---
title: Media references
type: reference
status: active
created: 2026-12-26
updated: 2026-12-29
description: What Media follows
tags:
  - domain/compositions
  - domain/app-shell
  - domain/media
related:
  - "[[INDEX|Media]]"
  - "[[01-overview|Overview]]"
  - "[[04-three-forms|Three forms]]"
  - "[[03-look|Look]]"
---

# Media references

| Reference | What it gives | Written in |
|---|---|---|
| kol-r2b2's `FileList` | The library's page: breadcrumb, stats line, folder rows that enter, a bare toolbar, a 260px tile grid | `packages/component/src/organisms/MediaLibrary.jsx` |
| Finder | Columns in place of folder rows, its keyboard and Quick Look | `ColumnBrowser`, `MediaLibraryPages.jsx` |
| kol-fxr's Media window | The picker | `MediaPicker` |
| iOS Files | Media on a phone: the rows, an open folder, the menus, the search | `ColumnBrowser` (`stack`), `MediaLibraryPages.jsx` |

## iOS Files

His pictures, 2026-12-29.

| Picture | What it shows |
|---|---|
| ![[_assets/references/ios-files-list.png\|240]] | The list: chevron, folder, name over date and count, a line that starts at the name |
| ![[_assets/references/ios-files-open-folder.png\|240]] | An open folder: the chevron turns down and its files step in. No row is lit |
| ![[_assets/references/ios-files-view-menu.png\|240]] | The menu behind the three dots: actions, view, sort, with a line between groups |
| ![[_assets/references/ios-files-search.png\|240]] | Search: the field moves to the top and takes the whole row, with a close button beside it |
| ![[_assets/references/ios-files-folder-menu.png\|240]] | The menu behind the folder's name: the folder at the top, then its actions |

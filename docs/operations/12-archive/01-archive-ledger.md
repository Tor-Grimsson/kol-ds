---
title: Archive ledger
type: reference
status: active
created: 2026-12-03
updated: 2026-12-03
description: Every archive taken off this machine, with what is in it and where it is kept, plus where files that are not in git live.
aliases:
  - archive ledger
tags:
  - domain/workflow
related:
  - "[[INDEX|Archive]]"
---

# Archive ledger

| Date | Archive | Holds | Size | Kept on |
|---|---|---|---|---|
| 2026-12-03 | [[02-kol-ds-ui-retired-001-122-2026-12-03\|kol-ds-ui-retired-001-122-2026-12-03.zip]] | `_local/retired/` 001 to 122: code, old apps, icon drawings, fonts and notes taken out of the tree, Sep 22 to Dec 3, with its `INDEX.md` | 183 MB | iMac |

Add a row each time an archive leaves this machine, and beside it a copy of the archive's own `INDEX.md`, named after the zip. Number the next retired folder `123` or higher, so it never clashes with an archive.

## Where files outside git live

| Folder | Holds | Rule |
|---|---|---|
| `_local/retired/` | Code, assets and docs taken out of the tree. `INDEX.md` lists each folder. | The archive. Zipped and moved off the machine as a batch. |
| `_local/tmp/` | A task's scratch. | Purgatory. Nothing is emptied from here. What can go moves to `trash/` first. |
| `_local/trash/` | What can be deleted. | A thing goes in only on his word. Emptying it is his. |
| `_local/screenshots/` | Pictures shown to him. | His. |

`_local/SORTED.md` records where each folder of the old `_tmp/` went.

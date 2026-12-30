---
title: The reference file
type: reference
status: active
created: 2026-12-27
updated: 2026-12-29
description: His Figma file of UI references
aliases:
  - ref-des-tols
  - reference file
  - ui references
tags:
  - domain/research
  - domain/figma
  - domain/app-shell
related:
  - "[[INDEX|research]]"
  - "[[01-comparison|shadcn and KOL]]"
  - "[[../04-compositions/29-chassis|Chassis]]"
  - "[[../../operations/09-phase-log/2026-12-29-tables|Tables]]"
---

# The reference file

His Figma file `ref-des-tols` holds UI from several design systems: logins and signups, starting points, metrics, buttons, components, scroll areas. His words, 2026-12-27: "this file 'ref-des-tols' is goldmine for best practices." Open it before building a part it may already show.

| What | Link |
|---|---|
| The file | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=0-1 |
| shadcn, whole | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=24-44714 |
| shadcn: a sidebar that collapses to icons | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=24-49955 |
| shadcn: a sidebar with a collapsible file tree | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=24-50312 |
| The Claude app: main content beside a side rail | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=23-21415 |
| DesignHub, live | https://designhub-six.vercel.app/guidelines |
| shadcn: Table | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=25-58178 |
| shadcn: Data Table | https://www.figma.com/design/NzEN7gwu5UyjipXiItWzXs/ref-des-tols?node-id=25-73563 |

## Side rail

This is the classic side rail (the showcase's Blocks: Sidebar to icons, Sidebar with sections), not the Chassis. His words: "something like this is super similar to our old sidebar but something happened and its not great now."

What the references share, read from the pictures:

- A head with the mark and the name; folded, the mark alone.
- Section labels in quiet small text; rows of an icon and a word; a row that holds pages opens them indented under a thin line.
- One collapse control; folded, the rail is its icons.
- A foot with the account or settings.
- In the file tree: a Changes group with a status letter at the row's end, then Files as folders that open in place.

![[_assets/14-reference-file/designhub-side-rail.png|DesignHub's side rail]]

![[_assets/14-reference-file/shadcn-sidebar-collapses-to-icons.png|shadcn: a sidebar that collapses to icons]]

![[_assets/14-reference-file/shadcn-sidebar-in-frame.png|The same, in its frame]]

![[_assets/14-reference-file/shadcn-sidebar-file-tree.png|shadcn: a sidebar with a collapsible file tree]]

KOL's own, on the showcase, 2026-12-27:

![[_assets/14-reference-file/kol-sidebar-to-icons-folded.png|Sidebar to icons, folded]]

![[_assets/14-reference-file/kol-sidebar-to-icons-open.png|Sidebar to icons, open]]

![[_assets/14-reference-file/kol-navrail-with-pages.png|The same rail with pages under a row]]

**Measured, 2026-12-27, at 1440 wide.** Ours is `NavRail preset="app"` in the Block Sidebar to icons. shadcn is frames `24:49955` and `24:50312`, the Claude app `23:21419` (open) and `23:21426` (folded), DesignHub the live site. Text reads size over weight.

| Thing | Ours | shadcn | Claude app | DesignHub |
|---|---|---|---|---|
| Open width | 380 | 255 | 256 | 240 |
| Folded | 48, icons 4 left of centre | not drawn | 52, icon 20 in 36 | 56, icon 16 in 32 |
| Head | 24 high, mark 20, name 12 uppercase | 68: mark 32 at radius 10, name 14/500 over 12/400 | 68: wordmark 16 high | in a 56 top bar, not the rail |
| Section label | none | 12/500 at 70 percent ink, row 32 | 12/430, muted | 11/500 uppercase, 21 high, folds |
| Row | 24 high, 8 apart, icon 20, 12/500 uppercase | 32 high, 4 apart, icon 16, 14/400, radius 8 | 36 high, 0 apart, icon 20, 14/430, radius 8 | 32 high, 2 apart, icon 16, 14/400, radius 8 |
| Lit row | a 24 square behind the icon | none drawn | the whole row, radius 8 | the whole row, radius 8, icon in accent |
| Pages under a row | step 38, no line | row 28, 4 apart, a 1 wide line at 14 | none | none |
| Row chevron | 16, far right | 16, right end; before the folder in the tree | none | 12, on labels |
| Collapse control | an invisible 8 wide strip on the edge | a 32 icon button in the page header | a 20 icon at the head's right | the first row, with Cmd B |
| Foot | one 24 row under a line | 68: avatar 32, name 14/500, detail 12/400, chevron 16 | 69: avatar 28, 14 and 12, chevron 16 | two links, no account |
| File tree | none | row 32, icon 16, step 24 under a 1 wide line, a status letter 12/500 in a 22 badge | none | none |

![[_assets/14-reference-file/claude-rail-open.png|The Claude app's rail, open]]

![[_assets/14-reference-file/claude-rail-folded.png|The Claude app's rail, folded]]

![[_assets/14-reference-file/designhub-collapsed.png|DesignHub's rail, collapsed]]

**What changed ours.** Read from the changelogs of kol-shell, kol-component and kol-theme.

| Date | Change | What it cost |
|---|---|---|
| 2026-08-09 | The site rail's collapse button was removed; the grab edge became the one control | The visible collapse control |
| 2026-08-28 | kol-shell 0.13.0: the app rail was a collapsed site rail, with categories, pages and a footer | Nothing: the closest it came to the references |
| 2026-08-28 | kol-shell 0.16.0: one flat list, uppercase helper type, a grab pill | Sections and the foot; uppercase came in |
| 2026-10-23 | kol-component 0.296.0: pages under a row drawn full size, 38 a step | Quieter pages and their thin line |
| 2026-10-25 | kol-theme 0.190.0: open width 264 to 380 | A width near the references |
| 2026-11-27 | kol-component 0.380.0: the `float` rail removed whole | The one app rail with section labels, a tree and a footer |
| December 2026 | The row's icon button went from 32 to 24; the head stayed laid out for 32 | Alignment: the mark centres at 24, the icons at 20 |

The work that answers this is `plan-2026-12-27-next-chess-move-side-rail-folders.md`, W5.

## Main content

The Claude app's frames show how to lay out main content with a side rail. His note: relevant to the classic side rail and to the Chassis when a screen holds things that do not fit the Chassis's own places, such as a writer or the database.

Measured from the frames under `23:21415`, each 1440 wide:

| Thing | Number |
|---|---|
| The page | One inset panel, 12 from each edge |
| Panel width | 1160 beside the open rail, 1364 beside the folded one |
| Header | 64 high |
| Document column | 784 |
| Data column | 912, or 960 with its padding |
| Table column | 1100, or 1148 with its padding |
| Chat input | 752 by 56, centred, floating near the panel's foot |
| A second pane | None in any frame; messages float over the document, 752 wide |

No frame is narrower than 1440, so what happens on a narrow screen is not shown. DesignHub does show side panes: pages 304, canvas about 590, export about 383.

![[_assets/14-reference-file/claude-app-frames.png|The Claude app's frames]]

## DesignHub

The repo was `github.com/yakew7/DesignHub`; it answers 404 now. It was read on 2026-11-13 and planned as a port into kol-branding (`kol-branding/.kol/llm-plan/13-studio-port.md`; the review is `kol-atlas/.kol/llm-context/session-log/2026-11-13-designhub-review-and-studio-plan.md`). No copy of the source was found on this machine on 2026-12-27.

## Tables

shadcn draws two. The Table is frame `25:58178` on the page `shadcn`; its invoice example is `25:58258`. The Data Table is frame `25:73563` on the page beside it, `shadcn2`, so it is not under the "shadcn, whole" link. A second copy, `27:155005` on the page `design`, has the same layout and sizes.

Measured from the nodes, 2026-12-29, in px. Both are drawn dark, so the colours are the dark ones. Text is Inter and reads size over weight, then line height. The names in brackets are the file's colour variables.

| Thing | Table | Data Table |
|---|---|---|
| Head cell padding | 8 left and right, 0 top and bottom | The same |
| Body cell padding | 8 on all four sides | The same |
| Rule's left end to the first text | 8 | 8 to the checkbox, 40 to the first word |
| Last text to the rule's right end | 8 | 49.26 from Amount, because the empty menu column (41.26) follows it |
| Head row height | 40, its rule included | 40, its rule included |
| Body row height | 37, its rule included | 37, its rule included |
| Footer row height | 37 | No footer row |
| Head text | 14/500, line 20, `#fafafa` (foreground) | The same |
| Body text | 14/400, line 20, `#fafafa`; the first column is 14/500 | 14/400, line 20, `#fafafa`, every column |
| Footer text | 14/500, line 20, `#fafafa` | No footer row |
| Caption text | 14/400, line 20, `#a3a3a3` (muted-foreground) | No caption |
| Rule | 1 thick, `#404040` (border), full opacity | The same |
| Where the rules are | Under the head and under every body row, the one above the footer included. None under the footer, none at the sides. The Actions example has no footer, and its last row has no rule | Under the head and between rows, none under the last row; the box draws that edge |
| Head fill | None | None |
| Hovered fill | `#262626` (muted), full opacity, on the Hover variant of the head cell and the body cell. No example shows a hovered row | Not drawn |
| Selected row fill | Not drawn | Not drawn |
| Footer fill | `#262626` (muted), full opacity | No footer row |
| Caption | Under the table, centred, 16 below the last row | No caption |
| Right-aligned column | Amount: head, cells and total all end on the same x, 8 in from the table's right end | Amount: head and cells end on the same x, 8 in from the column's right end |
| Text in a row | Middle | Middle |
| Box | None. The 1 wide line at radius 18 is the example's frame, 40 out from the table | 1 wide line, `#404040`, radius 8, no fill |
| Toolbar row to the box | None | 16 |
| Box to the foot row | None | 16 |
| Toolbar height | None | 32, or 64 with 16 above and below; the field at the left end, the button at the right end |
| Filter field | None | 320 by 32, radius 10, padding 10 at the sides, 1 wide line `#404040`, text 14/400 in `#a3a3a3` |
| Columns button | None | 99 by 32, radius 10, padding 10 at the sides, 1 wide line `#404040`, text 14/500, a 16 chevron 4 after the word |
| Checkbox | None | 16 by 16, radius 4, 1 wide line `#404040`, in a column 32 wide |
| Sort in the head | None | A button 76 by 32, radius 10, no visible fill; a 16 icon 4 after the word. Its padding of 10 puts Email 10 to the right of the addresses under it |
| Three-dot button | 24 by 24, radius 6, a 12 icon, no fill, 8 in from the right end (the Actions example, `25:58289`) | Not drawn: the column is 41.26 wide and the button is switched off in every row |
| Foot row height | None | 28, or 60 with 16 above and below |
| Foot text | None | 14/400, line 20, `#a3a3a3` |
| Previous and Next | None | 70 by 28 and 47 by 28, 8 apart, radius 6, padding 10 at the sides, 1 wide line `#404040`, text 12/500, line 16; both at half opacity |

The body row is 37 because 8, a 20 line and 8 make 36, and the rule adds 1.

![[_assets/14-reference-file/shadcn-table.png|shadcn: Table, the invoice example]]

![[_assets/14-reference-file/shadcn-data-table.png|shadcn: Data Table]]

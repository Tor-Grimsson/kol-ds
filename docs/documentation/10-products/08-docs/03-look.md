---
title: Docs look
type: reference
status: active
created: 2026-12-27
updated: 2026-12-29
description: The measures of a page of Docs
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Docs]]"
  - "[[01-overview|Overview]]"
  - "[[02-references|References]]"
  - "[[../../04-compositions/27-docs-set|Docs set]]"
---

# Docs look

## Desk

At 1440 by 900. The title, the text column, the top bar and On this page are the same in Docs alone, whose left rail is `--kol-docs-rail-w` (264) wide.

| What | Measure |
|---|---|
| Switcher | x 0 to 49 |
| Left rail | x 49 to 289 |
| Top bar | x 289 to 1440, y 0 to 49: the breadcrumb at the left, the page's action at the right, 32 in |
| On this page | x 1200 to 1440, under the top bar. No line, no head, no ground of its own |
| Its title | 11 / 16, 32 under the top bar, level with the page's head |
| Its inset | 16, for the title and the links |
| Text column | 760 wide, centred in what the rail and On this page leave |
| Title | 32 / 36, the docs text style's h1 |

## Narrower

| Width | What changes |
|---|---|
| Under 1024, or a page with no chapters | No On this page. The chapters stay in the left rail. Docs alone lists them in one bar over the text |
| Under 768 (`phone`) | The page alone in one column, every page and the open one's chapters in a rail opened from a button at the title's right. No breadcrumb and no action |

The text's faces and sizes are the text style's: [[../../04-compositions/27-docs-set|Docs set]].

## Pictures

Chess's The bot, taken 2026-12-27. They show On this page as a right rail with a head, and the title in the article style; the measures above are the ones that hold.

![[_assets/docs-reader-1440-dark.png]]

![[_assets/docs-reader-1440-light.png]]

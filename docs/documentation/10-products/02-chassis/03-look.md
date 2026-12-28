---
title: Chassis look
type: reference
status: active
created: 2026-12-26
updated: 2026-12-26
description: How Chassis looks
tags:
  - domain/compositions
  - domain/app-shell
related:
  - "[[INDEX|Chassis]]"
  - "[[01-overview|Overview]]"
  - "[[02-references|References]]"
---

# Chassis look

| Part | Rule |
|---|---|
| Ground | One. Regions are parted by a 1px line, not a gap, a card or a second fill |
| Shadow | Only on what floats: the dock, a menu, a window |
| Rails | 240 wide, the switcher 49. Nothing in a rail has a fill at rest |
| Lit place | `--kol-ui-selected` |
| Menus | Open under their button, 4 below |
| Sides | Left is where you are, right is settings |

Colour, type and widths come from the Style, not the frame. The full rules and the pictures are on [[../../04-compositions/29-chassis|Chassis]].

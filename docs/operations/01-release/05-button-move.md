---
title: Button move
type: reference
status: active
created: 2026-12-19
updated: 2026-12-19
audience: internal
description: Button's old and new names by app
tags:
  - domain/release
  - audience/agency-internal
related:
  - "[[INDEX|release pipeline]]"
  - "[[02-shipped-packages|shipped packages]]"
  - "[[04-retirements|retirements]]"
---

# Button move

Where each app stands with Button's new names. The new meaning of `primary` and `secondary` is built here and **not published yet**.

## Apps

An app is moved when its ticket is closed. White and grey are the buttons that say `primary` and `secondary` today.

| App | Has kol-component | White | Grey | Ticket for the older names | Ticket for `primary` and `secondary` | Moved |
|---|---|---|---|---|---|---|
| website | 0.458.0 | 11 | 9 | open | at the publish | no |
| branding | 0.457.0 | 8 | 2 | open | at the publish | no |
| fxr | 0.459.0 | 1 | 27 | open | at the publish | no |
| chess | 0.152.0 | 7 | 6 | open | at the publish | no |
| hq | 0.366.0 | 0 | 0 | open | not needed | no |
| mirror | 0.311.0 | 0 | 0 | open | not needed | no |
| monitor | 0.261.0 and 0.308.0 | 0 | 0 | open | not needed | no |

## New meanings

**These give no warning.** Rename them in the same change as the update, in this order, so no button is renamed twice.

| Order | Before | Now | What it draws |
|---|---|---|---|
| 1 | `variant="primary"` | `variant="inverse"` | white in dark, black in light |
| 2 | `variant="secondary"` | `variant="primary"` | the normal grey |
| | none | `variant="secondary"` | a stronger grey, new |

It is the same for ButtonSplit. Badge, Tag, IconFrame and Dropdown keep their own `primary` and `secondary`.

## Old names

These still draw, and warn once in dev.

| Part | Before | Now |
|---|---|---|
| Button, ButtonSplit | `tone="primary"`, `grey`, `faint`, `secondary`, `sunken`, `inverse` | `variant="primary"` |
| Button, ButtonSplit | `tone="inverted"` | `variant="inverse"` |
| Button, ButtonSplit | `tone="accent"`, `outline`, `ghost`, `danger` | `variant` of the same name |
| Button | `nav`, `control`, `quiet` | `variant="ghost"` |
| Button | `link`, `disclosure`; the parts `Link` and `ButtonDisclosure` | `variant="text"` |
| Button | `destructive` | `variant="danger"` |
| Button | `field`, `muted` | `RailFieldButton` |
| Button | `tab`, `tab-filled` | Toggle, ToggleGroup, TabsRow or MenuTrigger |
| Button | `bare`, `plain` | `ButtonBase` |
| Button | `pressed`, `selected` | Toggle, or `aria-expanded` on a button that opens something |
| Button | `narrow` | nothing, the size sets the space at the sides |
| Toggle | `filled` | `variant="primary"` |
| Toggle | `plain` | `variant="plain"` |
| ButtonSplit | `joined`, `variant="joined"` | nothing, `onMenu` is enough |
| ButtonSplit | `iconOnly` | `ToolSplit` |
| ToolRailSlot | the part, with `active` and `kbd` | `ToolSplit` with `pressed` and `shortcut` |
| ButtonGroup | `layout` | `direction`, `wrap`, `columns` or `variant="icons"` |
| ButtonGroup | `tone="sunken"` | ToggleGroup |
| ToggleGroup | `track`, `icons` | nothing, a single choice has one look |
| ToggleGroup | `multiple` | `variant="multiple"` |

## Updating

1. At the publish, write the version at the top and file the second ticket for the four apps with white or grey buttons.
2. When an app's tickets close, put its new version in the table and `yes` under Moved.
3. When every app says `yes`, the old names can drop. [[04-retirements|Retirements]] has the rules.

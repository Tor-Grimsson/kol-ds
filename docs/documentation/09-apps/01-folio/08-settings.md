---
title: Settings
type: reference
status: active
created: 2026-12-15
updated: 2026-12-31
description: The choices that hold for the whole app
sources:
  - packages/folio/src/Chrome.jsx
  - packages/folio/src/settings.js
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
  - "[[11-media-place|Media]]"
---

# Settings

The choices that hold for the whole app: light or dark, the library's view and order, the editor's rails.

![[../_assets/folio/settings.png]]

## Address

None. Settings is a window over the screen you are on, so its row is never lit.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Windows | Settings, Shortcuts and About in one window; a Media section while [[11-media-place\|Media]] is on screen |
| Switcher | its foot opens it |
| Main menu | Settings… |

## Host

Nothing. They are kept in the browser.

## Parts

`HubSettingsRail frame="window"`. The rules are on [[../../04-compositions/17-settings|Settings]].

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None.

## Mobile

The same rows as a page in the rail from the foot, from More on Home.

## States

Reset puts every choice back. With storage blocked the choices last until a reload.

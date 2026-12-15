---
title: Workbox
type: reference
status: active
created: 2026-12-15
updated: 2026-12-15
description: A to-do and planning board
sources:
  - packages/folio/src/Folio.jsx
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
---

# Workbox

A to-do and planning board, as a place in the library. The picture is the demo's board, which it mounts as a page.

![[../_assets/folio/workbox.png]]

## Address

`/workbox`. `/dashboard` lands here when the host has no page of its own there.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Workbox lit |
| Left rail | none |
| Top bar | the path |
| Canvas | the host's board |

## Host

`workbox`, a component or a node. The host keeps its data. Without it there is no Workbox.

## Parts

The board's parts are in [[../../03-components/families/07-workbox|the Workbox family]].

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Phone

The library's rail stands over the page in place of the switcher, so every page is reached from every page.

## States

The host's.

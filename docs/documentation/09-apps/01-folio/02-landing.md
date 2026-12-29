---
title: Landing
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: A front page for the library
sources:
  - packages/folio/src/LibraryFront.jsx
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[01-library|Library]]"
  - "[[03-reader|Reader]]"
  - "[[04-writer|Writer]]"
---

# Landing

A front page for the library: a headline, a picture and the featured books.

![[../_assets/folio/landing.png]]

## Address

`/landing`, only when the host sets `hero` on `Folio`. It is off by default: the address then opens Home, and no menu leads to it.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Canvas | the headline, the picture, then Featured stories, a Rail that opens from the foot |
| Switcher | none |
| Home rail | none |

## Host

`hero` turns the page on. `library`. A document is featured by `featured` in its own data; the rest are the newest, twelve in all. `shelfPictures` is the picture; without it there is none.

## Parts

`useDragResize`, the jackets in `parts.jsx`.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Mobile

The same page, its type scaled to the screen. Nothing on mobile leads to it.

## States

Empty: with no books the Featured row has no jackets. It does not fetch.

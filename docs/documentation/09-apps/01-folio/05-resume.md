---
title: Resume
type: reference
status: active
created: 2026-12-15
updated: 2026-12-29
description: The resume, built from its records
sources:
  - packages/folio/src/FolioResume.jsx
  - packages/folio/src/resume.js
tags:
  - domain/compositions
  - domain/app-shell
  - domain/markdown
related:
  - "[[INDEX|Folio]]"
  - "[[../../04-compositions/29-chassis|Chassis]]"
  - "[[../../04-compositions/34-pages-on-screen|Pages on screen]]"
  - "[[01-library|Library]]"
  - "[[02-landing|Landing]]"
  - "[[03-reader|Reader]]"
---

# Resume

The resume built from the records on the `resume` shelf, and its printed forms.

![[../_assets/folio/resume.png]]

## Address

`/resume` the source, `/resume/library` the treatments, `/resume/t/<slug>` one of them, with `?lang=`.

## Regions

The frame's own rules are on [[../../04-compositions/29-chassis|Chassis]].

| Region | Here it holds |
|---|---|
| Switcher | Resume lit |
| Left rail | Source, Library and Applications |
| Top bar | the path |
| Canvas | the source, the treatments as cards with their page, the applications with the layout of each, or one treatment on [[../../04-compositions/34-pages-on-screen|the page canvas]] |
| Right rail | for one treatment or application: its options, Export and the zoom |

## Host

A shelf called `resume` in `library`; without one there is no Resume. `'resume'` in `pages` sets where it stands.

## Parts

The resume builder's parts, in kol-folio since 0.18.0 (`@kolkrabbi/kol-folio/resume`, moved from kol-branding's kol-resume 2026-12-21). How a resume is drawn is written in kol-branding: `docs/documentation/04-brand-compositions/04-resume.md`.

## Keys

⌘K search, `S` shortcuts, ⌘, settings, `\` hides the switcher, Esc closes.

## Search

None of its own. ⌘K searches the library from here, as on every Folio screen.

## Mobile

The page "Resume" with Source, Library and Applications as pills. The treatments are rows with their page, and an application's row names its layout. A sheet is drawn whole, on the screen's width, and Options opens them in a rail.

## States

A treatment that does not exist goes to the Library. It does not fetch.

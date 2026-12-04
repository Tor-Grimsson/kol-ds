---
title: App icons
type: reference
status: active
created: 2026-10-09
updated: 2026-12-03
description: The home-screen icon every KOL app ships
aliases:
  - app icon
  - touch icon
  - apple-touch-icon
tags:
  - domain/iconography
  - domain/brand
related:
  - "[[INDEX|icons]]"
  - "[[01-inventory|icon inventory]]"
  - "[[../../operations/07-apps-tier/10-save-to-home-screen|Save to home screen]]"
---

# App icons

A KOL app icon (the `apple-touch-icon` / home-screen icon) is the app's mark from the `identity`
group, drawn the same way in every app so they sit together on one home screen.

## The rule

| | |
|---|---|
| Mark | the app's `identity/` glyph, in the **middle 60 %** of a 24 grid — a 14.4 square at 4.8 (`translate(4.8 4.8) scale(0.6)`) |
| Ground | `#121215` dark · `#FAFAFA` light |
| Export | 180×180, opaque RGB (no alpha) |
| Linked | the **dark** one is what `apple-touch-icon` links — iOS darkens a light web-clip ground |

At 180px that puts the mark's box at 36–144.

**Why 60 %** (user ruling, 2026-10-09): R2B2's octopus filled the 18-unit keyline square (75 %),
FXR's lettering the middle 60 %; side by side on the home screen the 75 % mark read crowded.

## Fit

The `identity/` glyphs themselves sit on the set keyline like every icon (`kol-ds` at
`translate(3 3) scale(0.75)`), so they line up in a UI row. The 60 % is applied on top, at export.
Favicons (tab icons) are not covered here and keep their own fit.

## Where they live (kol-icons ≥ 0.50.0)

Every identity's set ships in `@kolkrabbi/kol-icons`, one folder each: `identity/<id>/` holds the icon (`<id>.svg`), the raw `-logomark`, `-wordmark`, `-favicon`, the `-app-icon` this rule describes and the PNGs rendered from it (180 dark + light, 192, 512, maskable 512) plus `og.png`. `pnpm identity:render` (`scripts/render-identity.mjs`) cuts every app icon by this rule from the logomark, so the family is drawn once; `apps/identity` shows them side by side, light and dark, before they ship. An app copies its folder into `public/` — [[../../operations/07-apps-tier/10-save-to-home-screen|Save to home screen]] step 3. In this repo the render also copies the head files (favicon, logomark, `favicon.ico`, the touch icons, 192, 512, maskable 512, `og.png`) of `kol-ds`, `kolkrabbi` and `apps` (the tool apps' shared icon) into `public/identity/<id>/`, the one place this repo's pages link them from; `pnpm validate:public` fails when a copy drifts from its source (plan-2026-12-03-public-folder W1).

**`kol-ds` gains its wordmark** (kol-icons 0.56.1, 2026-10-31, the user's pick): `kol-ds-wordmark.svg` — KOL DESIGN SYSTEM in Right Grotesk Tight Light, one line, tracking 0.4 %, the font's own kerning. It is the showcase's boot loader (`loaderApp`, `size: 280`) and its share card (`public/og/kol-ds-og.png`, the word 72 % of the width); KDS stays the mark for the favicon and the touch tile.

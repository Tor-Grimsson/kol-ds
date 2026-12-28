---
title: Terminal art
type: reference
status: active
created: 2026-12-21
updated: 2026-12-27
description: Kolkrabbi pictures and shadows for the terminal
aliases:
  - terminal art
  - ascii octopus
  - banner shadows
tags:
  - domain/research
  - domain/media
related:
  - "[[INDEX|research]]"
  - "[[../10-products/06-terminal/INDEX|Terminal product]]"
  - "[[../10-products/06-terminal/01-overview|Terminal overview]]"
---

# Terminal art

Pictures for kol-terminal's look, in three piles: how a block banner gets its shadow, the Kolkrabbi mark, and octopus pictures that could become ASCII or ANSI art. Nothing here is decided. The notes in quotes are his.

| Pile | What it is for | Pictures |
|---|---|---|
| Banner shadows | The home-screen banner and its shadow (plan 7.0) | [[#Banner shadows]] |
| Pixel and ASCII octopus | How an octopus already looks in cells | [[#Octopus in cells]] |
| The mark | The source for a Kolkrabbi ASCII version | [[#The Kolkrabbi mark]] |
| Octopus pictures | Drawings, silhouettes and prints to convert | [[#To convert]] |

## Picked

Kolkrabbi in TG Gullhamrar 16, white, with the hatch shadow, cut out of the blue-print octopus in braille. It was picked as kol-terminal's home screen; since 0.6.0 the screen draws no picture unless the app passes one (`OCTOPUS` stays exported). The files, made by `node packages/terminal/scripts/export-home-art.mjs`:

| File | What it is |
|---|---|
| [[_assets/terminal-art/export/home.txt\|home.txt]] and [[_assets/terminal-art/export/home.ans\|home.ans]] | The word cut out of the octopus, one grid |
| [[_assets/terminal-art/export/kolkrabbi-banner.txt\|kolkrabbi-banner.txt]] and [[_assets/terminal-art/export/kolkrabbi-banner.ans\|.ans]] | The word with its shadow as ░ |
| [[_assets/terminal-art/export/kolkrabbi-banner-no-shadow.txt\|kolkrabbi-banner-no-shadow.txt]] | The word alone |
| [[_assets/terminal-art/export/octopus.txt\|octopus.txt]] and [[_assets/terminal-art/export/octopus.ans\|octopus.ans]] | The octopus alone, braille |
| [[_assets/terminal-art/export/kolkrabbi-banner.png\|kolkrabbi-banner.png]], [[_assets/terminal-art/export/octopus.png\|octopus.png]], [[_assets/terminal-art/export/home.png\|home.png]] | Each as a picture, as the terminal draws it (hatch shadow included) |

![[_assets/terminal-art/home-cut-out.png|900]]

## Banner shadows

### Gullhamrar with shade

Ours, from the demo page section 7.0d. "this or this is fine by me - i like these"

![[_assets/terminal-art/gullhamrar-shade.png|640]]

### Coloured letters, line shadow

One colour per letter, and the shadow drawn in box lines behind each block. "this is also good"

![[_assets/terminal-art/crayons-ansi-logo.png|900]]

### Gradient with outline shadow

A gradient across the word, with a double-line outline offset behind it. "this is cool"

![[_assets/terminal-art/figlet-outline-shadow.png|900]]

### Block letters on a welcome screen

Hollow blocks with a stepped shadow, in a window. "also nice OG image motif for something?"

![[_assets/terminal-art/claude-code-welcome.png|600]]

### Five banner styles

Outline, slant, rounded and striped versions of one word, set as a share card.

![[_assets/terminal-art/ascii-banner-og.png|900]]

## Octopus

### Pixel outline

![[_assets/terminal-art/pixel-octopus-outline.png|440]]

### Pixel with curled arms

![[_assets/terminal-art/pixel-octopus-curls.png|440]]

### Small ASCII

![[_assets/terminal-art/ascii-octopus-101.png|320]]

### Dithered

![[_assets/terminal-art/dithered-octopus.png|440]]

### Beside system facts

A shaded octopus left of boxed system info, the layout of a fetch screen.

![[_assets/terminal-art/fastfetch-octopus.png|900]]

### Letter art

Drawing with letters instead of blocks.

![[_assets/terminal-art/ascii-letter-art.png|400]]

## The mark

"we could make ascii versions" of these and of the pictures below.

![[_assets/terminal-art/kolkrabbi-mark.png|440]] ![[_assets/terminal-art/kolkrabbi-mark-tall.png|240]]

![[_assets/terminal-art/kolkrabbi-logo.png|640]]

## To convert

### Engravings and line drawings

![[_assets/terminal-art/engraving-cream.png|440]] ![[_assets/terminal-art/engraving-labelled.png|440]]

![[_assets/terminal-art/stipple-from-above.png|440]] ![[_assets/terminal-art/engraving-black-curls.png|440]]

![[_assets/terminal-art/line-small.png|300]] ![[_assets/terminal-art/pen-drawing-held.png|300]] ![[_assets/terminal-art/tea-towel.png|300]]

### Ink and colour drawings

![[_assets/terminal-art/ballpoint-blue.png|440]] ![[_assets/terminal-art/ink-blue-pink.png|440]]

![[_assets/terminal-art/cartoon-teal.png|440]] ![[_assets/terminal-art/brush-wrapped.png|440]]

### Silhouettes

![[_assets/terminal-art/silhouette-cut-file.png|440]] ![[_assets/terminal-art/silhouette-curls.png|440]]

![[_assets/terminal-art/silhouette-decal.png|440]] ![[_assets/terminal-art/silhouette-turned.png|440]]

![[_assets/terminal-art/silhouette-dotted-arms.png|640]]

### Icon sets

![[_assets/terminal-art/icons-vector-set.png|440]] ![[_assets/terminal-art/icons-set.png|440]]

![[_assets/terminal-art/silhouettes-twelve.png|440]] ![[_assets/terminal-art/silhouettes-spirals.png|440]]

### Woodcuts and linocuts

![[_assets/terminal-art/woodcut-small.png|300]] ![[_assets/terminal-art/linocut.png|300]] ![[_assets/terminal-art/woodcut-beige.png|300]]

### Japanese prints, one colour

![[_assets/terminal-art/print-blue-framed.png|440]] ![[_assets/terminal-art/print-blue-small.png|440]]

![[_assets/terminal-art/print-navy-red-mark.png|440]] ![[_assets/terminal-art/ink-wise-one.png|440]]

![[_assets/terminal-art/ink-tako.png|440]] ![[_assets/terminal-art/ink-tako-framed.png|440]]

### Japanese prints, colour

![[_assets/terminal-art/print-red-navy.png|300]] ![[_assets/terminal-art/print-fish.png|300]] ![[_assets/terminal-art/print-red-cat.png|300]]

![[_assets/terminal-art/print-red-plant.png|300]] ![[_assets/terminal-art/print-big-tako-waves.png|300]] ![[_assets/terminal-art/print-pink-sun.png|300]]

![[_assets/terminal-art/print-pink-pagoda.png|300]]

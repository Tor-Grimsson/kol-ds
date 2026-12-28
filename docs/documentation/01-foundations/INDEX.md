---
title: Foundations
type: index
status: active
created: 2026-08-01
updated: 2026-12-13
description: The values every component is built from
tags:
  - domain/tokens
  - domain/color
  - domain/typography
related:
  - "[[../INDEX|KOL documentation]]"
---

# Foundations

The layer everything else cites: tokens, color, type, layout. If a component improvises a value, this is the chapter it failed to read.

Pages come in pairs where a subject has one: the **page** explains, the
**lookup** is the table of values you scan. Lookups are generated from the theme
CSS (`pnpm lookups`), never hand-edit one.

| Page | Lookup | What it holds |
|---|---|---|
| [[01-tokens\|Tokens]] | none | Surfaces, widths, radius, the z ladder |
| [[02-color\|Color]] | [[11-color-lookup\|Color lookup]] | Identity anchors, ramps, and every surface value |
| [[03-typography\|Type classes]] | [[12-typography-lookup\|Type lookup]] | The two families, and every class's real values |
| [[04-layout-breakpoints\|Layout & breakpoints]] | none | One shell frame, three inner caps, one rhythm |
| [[05-layout-systems\|Layout systems registry]] | none | Which system owns which width, and where |
| [[06-code-surface\|Code surface]] | none | Every surface that renders code, in one place |
| [[07-doc-card-sets\|Doc & card sets]] | none | Two theme-level type-role sets, one system |
| [[08-motion\|Motion]] | none | One sheet for every keyframe and motion class |
| [[09-sizes\|Sizes]] | [[09-size-lookup\|Size lookup]] | One height per size, and every family hits it |
| [[10-opacity\|Opacity]] | [[10-opacity-lookup\|Opacity lookup]] | Ink ladders, the eight roles, scrims |
| [[../03-components/05-control-chrome\|Control chrome, Tone]] | [[13-tone-lookup\|Tone lookup]] | The seven control tones, ordered by depth |
| none | [[14-cursor-lookup\|Cursor lookup]] | Every cursor and pointer in use |
| [[15-type-ramp\|Type ramp]] | none | Draft: the size ramp every text style picks a step from |
| [[16-type-references\|Type references]] | none | Draft: how Material, Atlassian, Tailwind and Carbon build their type scales |
| [[17-type-sets\|Type sets]] | none | Draft: the article, site and research sets, each role mapped to its ramp step |
| [[19-styles\|The two Styles]] | none | Default and Kolbox side by side: colour in use, corners, control sizes, UI type and rich text, generated |
| [[20-effects\|Effects]] | none | Every shadow and the glass in both Styles and both modes, and the shadows still typed in parts, generated |

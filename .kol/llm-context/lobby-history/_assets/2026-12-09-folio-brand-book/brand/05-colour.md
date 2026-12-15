---
title: Colour
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: The anchors and the ramps: greyscale, five brand hues and cream, with every hex.
tags:
  - project/kol-website
  - domain/brand
  - type/brand-book
  - domain/color
related:
  - "[[INDEX|Brand]]"
  - "[[04-logos|Logos]]"
  - "[[06-typography|Typography]]"
---

# Colour

Greyscale carries the structure; five brand hue ramps + cream carry identity. All swatches read live from kol-color.css.

### Concept

The system splits color into two roles. Greyscale handles the structural backbone — surfaces, ink, dividers, the canvas. The brand palette names the identity through five hue families (yellow, red, blue, orange, teal), with cream as a complementary neutral surface.

## Anchors

| Token | Resolves to | Value | Use |
|---|---|---|---|
| `--kol-accent-primary` | `--kol-color-yellow-300` | `#FFCF33` | Dominant identity color (kicker, link, accent-tinted text) |
| `--kol-accent-on-primary` | `--kol-color-blue-400` | `#222D3D` | Ink that goes on top of accent-primary |
| `--kol-accent-secondary` | `--kol-color-red-200` | `#AD5038` | Secondary identity color |
| `--kol-accent-on-secondary` | `--kol-color-cream-100` | `#FAF7F0` | Ink that goes on top of accent-secondary |

## Ramps

### Greyscale

Id `grey`. Carries the canvas and structural ink. Legacy 10-stop ramp; kept until the opacity-hex (solid neutral) primitive is reintroduced.

| Stop | Value | Note |
|---|---|---|
| 50 | `#FCFBFB` |  |
| 100 | `#EBEBEB` |  |
| 200 | `#DBDBDB` |  |
| 300 | `#A3A3A4` |  |
| 400 | `#5B5B5D` |  |
| 500 | `#363639` | Anchor. |
| 600 | `#2E2E30` |  |
| 700 | `#242427` |  |
| 800 | `#1B1B1E` |  |
| 900 | `#131316` |  |

### Yellow ramp

Id `brand-yellow`, anchor 300. Pure-yellow lock — `#FF` red channel through all stops, no orange contamination.

| Stop | Value | Note |
|---|---|---|
| 100 | `#FFEA57` |  |
| 200 | `#FFDF43` |  |
| 300 | `#FFCF33` | Anchor. |
| 400 | `#FFBC1F` |  |
| 500 | `#FFA113` |  |

### Red ramp

Id `brand-red`, anchor 200. Rust / terracotta. Anchor at 200 (light side) per source refs.

| Stop | Value | Note |
|---|---|---|
| 100 | `#CC7762` |  |
| 200 | `#AD5038` | Anchor. |
| 300 | `#913F2B` |  |
| 400 | `#662C1E` |  |
| 500 | `#522418` |  |

### Blue ramp

Id `brand-blue`, anchor 400. Saturated steel descending into navy. Anchor at 400 — canonical brand navy.

| Stop | Value | Note |
|---|---|---|
| 100 | `#497DA2` |  |
| 200 | `#3F6485` |  |
| 300 | `#314152` |  |
| 400 | `#222D3D` | Anchor. |
| 500 | `#181F29` |  |

### Orange ramp

Id `brand-orange`, anchor 300. Hybrid hue lock — light tints + deep stops, no yellow lean at saturated mid.

| Stop | Value | Note |
|---|---|---|
| 100 | `#F5CF81` |  |
| 200 | `#E3A054` |  |
| 300 | `#DF760B` | Anchor. |
| 400 | `#A54209` |  |
| 500 | `#7C2900` |  |

### Teal ramp

Id `brand-teal`, anchor 300. Cool counterpoint to the warm dominant. Anchor at 300; tints derived from anchor.

| Stop | Value | Note |
|---|---|---|
| 100 | `#9BCCCD` |  |
| 200 | `#6FB6B7` |  |
| 300 | `#49A0A2` | Anchor. |
| 400 | `#387E7F` |  |
| 500 | `#275A5B` |  |

### Cream ramp

Id `cream`. Utility neutral, no anchor. Use for warm-light editorial moments and tinting.

| Stop | Value | Note |
|---|---|---|
| 100 | `#FAF7F0` | Anchor. |
| 200 | `#F5F0E6` |  |
| 300 | `#F5EBD8` |  |
| 400 | `#F0E0C0` |  |
| 500 | `#EBD5A9` |  |

### Usage

Greyscale carries the canvas and structural ink. The five brand ramps name the identity — yellow primary, red secondary, with blue, orange, and teal as supporting hues. Cream sits as a neutral surface for warm-leaning compositions. Apply brand color with restraint, never decoratively.

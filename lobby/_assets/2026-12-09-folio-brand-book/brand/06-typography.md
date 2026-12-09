---
title: Typography
type: reference
status: active
created: 2026-12-09
updated: 2026-12-09
description: Right Grotesk and JetBrains Mono: the families, their cuts and the type scale.
tags:
  - project/kol-website
  - domain/brand
  - type/brand-book
  - domain/typography
related:
  - "[[INDEX|Brand]]"
  - "[[05-colour|Colour]]"
  - "[[07-assets|Assets]]"
---

# Typography

Right Grotesk for sans (display, heading, body, prose). JetBrains Mono for utility chrome (mono body, helpers, code). Two-cut sans (Narrow / Compact) + base; weight + leading split on mono creates label/value hierarchy without size jumps. Sourced from src/data/typography.js — same data drives /reference.

## Families

| Token | Role | Cut | Weights |
|---|---|---|---|
| `--kol-font-family-sans` | Sans body | Right Grotesk (base) | 400, 500 |
| `--kol-font-family-sans-narrow` | Sans top-of-scale (display, H1) | Right Grotesk Narrow | 500, 600 |
| `--kol-font-family-sans-compact` | Sans mid (H2–H6, prose lede) | Right Grotesk Compact | 500 |
| `--kol-font-family-mono` | Mono everything | JetBrains Mono | 400, 500 |

## Scale

| Class | Family | Weight |
|---|---|---|
| `.kol-sans-display-01` | sans-narrow | 600 |
| `.kol-sans-display-02` | sans-narrow | 600 |
| `.kol-sans-heading-01` | sans-narrow | 500 |
| `.kol-sans-heading-02` | sans-compact | 500 |
| `.kol-sans-heading-03` | sans-compact | 500 |
| `.kol-sans-body-01` | sans | 400 |
| `.kol-mono-14` | mono | 400 |

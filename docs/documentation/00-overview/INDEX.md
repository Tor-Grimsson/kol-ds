---
title: Overview
type: reference
status: active
created: 2026-07-31
updated: 2026-12-13
description: What KOL is, and how to install it
aliases:
  - overview
  - kol-overview
tags:
  - domain/architecture
  - domain/taxonomy
related:
  - "[[../../operations/01-release/02-shipped-packages|shipped packages]]"
  - "[[01-package-topology|package topology]]"
  - "[architecture decisions](../../../.kol/llm-context/ARCHITECTURE.md)"
  - "[[../03-components/01-inventory|components]]"
  - "[[../../operations/01-release/INDEX|release pipeline]]"
  - "[[05-names|names]]"
  - "[[06-one-system|one system]]"
  - "[[07-unused-components|unused components]]"
  - "[[08-system-tracker|system tracker]]"
  - "[[09-what-checks-see|what checks see]]"
---

# KOL design system — overview

**KOL (Kolkrabbi)** is a source-available React design system for design-tool UI — inspectors, color/transparency controls, icon and graphic loaders, and an opacity-token foundation. This repo **maintains** it, **hosts** it on npm, and **showcases** it (the localhost docs site). These markdown docs are the written mirror of the showcase.

## The chapter

| Page | What it holds |
|---|---|
| [[01-package-topology\|Package topology]] | Every package, what it owns, what stays shared |
| [[02-tiers\|Package tiers]] | The layers and the dependency direction |
| [[03-install\|Installing KOL]] | The four-point consumer contract |
| [[04-full-consumption\|Full consumption]] | The six greps that say a repo is fully on KOL |
| [[05-names\|Names]] | What every space, rail level and kind of thing is called |
| [[06-one-system\|One system]] | The unification: its rules in his words, the test, what is done and open |
| [[07-unused-components\|Unused components]] | The components nothing imports, pictured in Default and Kolbox, waiting on a yes to retire |
| [[08-system-tracker\|System tracker]] | Every component against the one-system test: totals, per family, each component's state, the history |
| [[09-what-checks-see\|What checks see]] | Every gate, whether it reads source or the page, and what none of them sees |

**Three pages beside the index** (2026-08-01) — the chapter minimum. These were headings in one file.

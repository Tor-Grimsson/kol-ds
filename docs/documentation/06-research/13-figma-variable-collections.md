---
title: Figma variable collections
type: reference
status: active
created: 2026-12-23
updated: 2026-12-23
description: How variable collections are set up
aliases:
  - variable collections
  - figma variables
  - collection standards
tags:
  - domain/research
  - domain/figma
  - domain/tokens
related:
  - "[[INDEX|research]]"
  - "[[05-figma-file-setup|Figma file setup]]"
  - "[[../../operations/10-figma/01-file-setup|Figma file setup (operations)]]"
  - "[[../../operations/10-figma/08-variables|Variables]]"
---

# Figma variable collections

What Figma's own guidance and eight published libraries say about collections, groups and modes. Read 2026-12-23 for the rebuild of the KOL library. Research, not law.

## The standards

| # | Standard | Who says it |
|---|---|---|
| 1 | **A collection exists because of its mode list.** Variables that switch together share a collection; variables that switch on something else get another. | Figma help: "A collection is a set of variables and modes." Figma's library skill: "Sizes and Colors likely have different mode requirements." |
| 2 | **Split by kind: color, spacing, typography.** | Figma help: "Group related variables (color, spacing, typography) into named collections so the structure is easy to navigate." |
| 3 | **Two layers, primitive and semantic. A component layer only when it is justified.** | Figma: "Two layers, primitive and semantic, are enough for a lot of teams." "Only add one when you can justify it." |
| 4 | **Primitives sit in their own collection, one mode, hidden.** Empty scopes and hidden from publishing, so pickers show semantic names only. | Figma's library skill; SDS, macOS and MUI all do it. |
| 5 | **Every semantic colour is in one collection, and the themes are its modes.** One switch on a frame changes every colour. | Material 3: 196 colour variables, one collection, 8 modes. |
| 6 | **Groups are slash names, by role.** `color/text/primary`, `space/inset/md`. | Figma help: "Use slash naming to create groups." |
| 7 | **A mode is for a value that changes; a variant is for a structure that changes.** | Figma: "Variants are for structural differences... Modes cover value differences." |
| 8 | **Scopes are set on every variable.** A radius shows only in the radius picker. | Figma's library skill: "NEVER leave as `ALL_SCOPES`." |
| 9 | **Names say the role, never the look.** `color/surface/primary`, not `blue-500`. | Figma help, AI workflows. |

## Collection count

Figma's library skill sizes it by token count:

| Tokens | Pattern |
|---|---|
| under 50 | one collection, Light and Dark |
| 50 to 200 | Primitives (1 mode), Color (Light, Dark), Spacing (1 mode), Typography (1 mode) |
| over 200 | several semantic collections, 4 to 8 modes |

The read files, counted from the files themselves ([[05-figma-file-setup|Figma file setup]]):

| Library | Collections |
|---|---|
| MCP Apps for Claude | 3: `Colors [Light, Dark]`, `Typography`, `Border` |
| macOS 27 | 3: `Colors [Light, Dark]`, `Sizes [Mini, Small, Medium, Large, XL]`, `Context` |
| Simple Design System | 6: `Color Primitives`, `Color [Light, Dark]`, `Typography Primitives`, `Typography`, `Size`, `Responsive [Desktop, Mobile, Tablet]` |
| MUI | 7: `palette [light, dark]`, `material/colors`, `typography [desktop, mobile]`, `spacing`, `shape`, `breakpoints`, `metadata` |
| Material 3 | colour in one collection with 8 modes |
| Atlassian ADS | one collection per component, its modes the variants |
| Untitled UI, Spectrum | none, styles only |

Nobody but Atlassian has a collection per component, and no Figma page advises it, for or against.

## Size handling

Size: a mode or a variant. Figma's own pages disagree. One says a button's small, medium and large belong in "One component with a density mode"; another recommends "defined variants for size (small, medium, large)". The files split the same way: macOS has one `Sizes` collection whose modes are the five sizes, shared by every control; SDS and Material use variants.

What no source does is give each component its own size collection (Atlassian's per-component modes are looks and levels, not sizes).

## Limits

- 5,000 variables in a collection.
- Modes per collection depend on the plan.
- A variable cannot move between collections; it is made again and its links are lost.

## KOL audit

Measured against KOL. The old library (`n48kE2bJtrFjl7wxst30xH`), read 2026-12-23: 39 collections. Against the standards:

| Standard | The old library |
|---|---|
| 1, a collection per mode list | 19 collections share the same size list (xs, sm, md, lg), one per part |
| 2, split by kind | `kol-color` holds 399 variables, 116 of them colours; the other 283 are heights, gaps and fonts |
| 4, primitives hidden | no primitives collection; nothing hidden from publishing |
| 6, groups by role | groups named after CSS files (`kol-color`, `kol-opacity`) and after parts, beside `_stash` and `_retired` |

The proposal for the rebuild file (`pkH8n7uJB7rIZltD92GtFk`), kolbox only, is the 50 to 200 pattern with macOS's shared size collection:

| Collection | Modes | Groups |
|---|---|---|
| `primitives` (hidden) | one | the base greys the code's surfaces point at |
| `color` | dark, light | surface, fg, oq, accent, status, ui, focus |
| `size` | xs, sm, md, lg | ctl (height, padding, glyph, text, line-height) |
| `type` | one | font, ramp, weight |
| `spacing` | one | space, radius, layout |

## Sources

Opened 2026-12-23.

- Figma: [Design token architecture](https://www.figma.com/resource-library/design-token-architecture/)
- Figma help: [Overview of variables, collections, and modes](https://help.figma.com/hc/en-us/articles/14506821864087-Overview-of-variables-collections-and-modes)
- Figma help: [AI workflows: refine your components and variables](https://help.figma.com/hc/en-us/articles/38978644498199-AI-workflows-collection-Best-practices-to-help-Figma-AI-understand-your-design-system)
- Figma: [How to use design tokens in Figma](https://www.figma.com/resource-library/how-to-use-design-tokens-in-figma/)
- Figma's bundled `figma-generate-library` skill, Token Architecture and `references/token-creation.md`
- The eight library files, listed in [[05-figma-file-setup|Figma file setup]]

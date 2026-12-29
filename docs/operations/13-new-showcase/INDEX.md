---
title: The new showcase
type: index
status: active
created: 2026-12-16
updated: 2026-12-29
description: The small showcase, kolbox only
aliases:
  - new-showcase
tags:
  - domain/showcase
  - domain/components
related:
  - "[[../INDEX|Operations]]"
  - "[[../03-showcase/INDEX|The old showcase]]"
  - "[[01-tools-walk|The Tools walk]]"
  - "[[02-core-walk|The Core walk]]"
  - "[[03-third-walk|The third walk]]"
  - "[[04-fourth-walk|The fourth walk]]"
  - "[[05-one-box|One box]]"
  - "[[../../documentation/09-apps/07-showcase/01-showcase|Showcase app]]"
---

# The new showcase

The small showcase, in `apps/showcase`. Kolbox only. Layout and behaviour follow shadcn, the look is KOL. It becomes the public site when it is done; until then [[../03-showcase/INDEX|the old one]] is.

| Page | What it holds |
|---|---|
| [[01-tools-walk\|The Tools walk]] | His words on every Tools part, with his pictures, and the group each goes to |
| [[02-core-walk\|The Core walk]] | His words on the atoms and molecules, with his pictures, and what happens to each |
| [[03-third-walk\|The third walk]] | His words on the built pages, with his pictures, and which earlier notes did not hold |
| [[04-fourth-walk\|The fourth walk]] | His walk against shadcn's pages, with his pictures, and what was built for each |
| [[05-one-box\|One box]] | Every popover, window and menu name, and whether it draws its own box |

## Run it

```text
pnpm showcase
```

## Page sources

| Part of the page | File |
|---|---|
| Its place in the list | `apps/showcase/src/catalog.js` |
| Its words | `apps/showcase/src/content/<slug>.md` |
| Its examples | `apps/showcase/src/examples/<slug>/<id>.jsx`; the function in every file is called `Example` (`pnpm validate:preview-files` fails on another name) |
| What an example switches between | `apps/showcase/src/examples/<slug>/choices.js`, drawn over the preview; the example takes the value as a prop. A switch inside the preview is there only where it is the part shown |
| Its props | the comment over the component in its package |
| Its code | under each example: Usage is the example's file, Source the package file of the part it shows, whole, with its path and links to the parts it draws |

Nothing names an example's source by hand. `sourcesOf` in `apps/showcase/vite-props.js` picks the page's part the example draws, the one named like the example first (`donut` is DonutChart), and falls back to the page's `source`. An example with no KOL part in it, on a page with no `source`, has no tabs.

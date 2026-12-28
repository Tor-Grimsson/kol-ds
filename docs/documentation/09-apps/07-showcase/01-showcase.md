---
title: Showcase app
type: reference
status: active
created: 2026-12-27
updated: 2026-12-28
description: Sections, parts and checks
sources:
  - apps/showcase/src/App.jsx
  - apps/showcase/src/Shell.jsx
  - apps/showcase/src/catalog.js
  - apps/showcase/src/content.js
  - apps/showcase/src/ComponentPage.jsx
  - apps/showcase/src/icons.js
  - apps/showcase/src/pages/IconsPage.jsx
  - apps/showcase/vite-props.js
tags:
  - domain/showcase
  - domain/components
related:
  - "[[INDEX|Showcase]]"
  - "[[../../../operations/13-new-showcase/INDEX|The new showcase walks]]"
  - "[[../../../operations/03-showcase/INDEX|The old showcase]]"
  - "[[../../04-compositions/30-search-system|Search system]]"
  - "[[../../02-icons/INDEX|Icons]]"
---

# Showcase app

The public KOL showcase: what KOL holds, live, with the code to copy. It becomes the public site when it is done. Run it with `pnpm showcase` (port 5171). Kolbox only.

## Address

| Section | Address | What it holds |
|---|---|---|
| Home | `/` | the hero, then a wall of live parts; no rails |
| Docs | `/docs` | Installation, Dark mode, States, Skills, Figma |
| Components | `/components` | a page for each part: Atoms, Molecules, Organisms, Charts, Files, Workbox |
| Blocks | `/blocks` | standard layouts, ready to copy |
| Charts | `/charts` | the charts a dashboard is built from |
| CLI | `/cli` | the programs made for a terminal, running on their pages: Pulse, Database |
| Theme | `/theme` | the colours you can set |
| Type | `/type` | the fonts and text styles |
| Icons | `/icons` | every icon, by group, with its own search and keylines; a press shows the icon in the right rail to copy it |
| A block alone | `/view/<slug>` | what the block page's preview frame loads |

The design tools' pages (`later` in `catalog.js`) open at their address and nothing lists them.

## Regions

The frame is kol-shell's `ShellLayout` with `bar="site"`, not the Chassis.

| Region | Here it holds |
|---|---|
| Top bar | the sections as tabs, search, GitHub, settings |
| Left rail | the groups of the section you are in; on Icons, All and each icon group with its count, the brands last; a phone's menu lists every section |
| Canvas | the page, one column 640 wide; a block page and a CLI page are the full width |
| Right rail | On This Page, with the skill card at its foot; on Icons, the pressed icon, and the skill card until one is pressed |
| Switcher and dock | none |

## Host

What the app passes to KOL, and what it builds itself.

| Its own | File under `apps/showcase/src` |
|---|---|
| The catalog: sections, groups, addresses, previous and next | `catalog.js` |
| A page's words, examples and ties, read by name | `content.js`, `content/*.md`, `examples/<slug>/` |
| The search rows: sections, pages, examples (KOL does the searching) | `content.js` |
| The props and source reader | `../vite-props.js` |
| The component page: title row, Copy Page, the ties card (key F), the frontmatter (key Y) | `ComponentPage.jsx` |
| The example frame: preview, Usage and Source | `ComponentPage.jsx` |
| The block page: the preview frame with its width switch | `blocks/BlockPage.jsx` |
| The CLI page: the program running, the line to run, its keys and flags read from its package | `pages/CliPage.jsx` |
| The Home wall | `Home.jsx` |
| The skill card, the rail's cleared dot | `Shell.jsx` |
| The Docs, Theme and Type pages | `pages/`, `StatesPage.jsx` |
| What the icon search reads, the icon groups with their counts, and which icons All holds | `icons.js` |
| The icon page: its field, the Keylines switch, the grid, the pressed icon | `pages/IconsPage.jsx` |
| The icon index in the left rail | `Shell.jsx` |

## Parts

| KOL part | Package | Where it draws |
|---|---|---|
| `ShellLayout`, `RightRail` | kol-shell | the frame, search, shortcuts, settings, On This Page |
| `NavRow`, `useScrollSpy` | kol-component | the left rail, the lit heading |
| `IconLoader` | kol-icons | the rail title's icon |
| `Button`, `ButtonSplit`, `Menu` | kol-component | Copy Page, previous and next |
| `CodeBlock`, `TabsRow`, `Table` | kol-component | the code and View Code, Usage and Source, the props |
| `useSearch`, `SearchPopover` | kol-component | Icons: the search and its panel |
| `Switch`, `KeylineGuide` | kol-component | Icons: the Keylines switch, the keylines behind a tile |
| `SpecList`, `Tag`, `Rail` | kol-component | Icons: the pressed icon's facts and tags; under 1280 wide it opens in a Rail over the page |
| `CatalogSearch`, `RightRail` with `children` | kol-shell | Icons: the results, the pressed icon |
| `ToggleGroup`, `Toggle`, `Swatch`, `SectionHero` | kol-component | the width switch, States, Theme, Home |
| `MarkdownBody`, `ThemeToggle`, `useTheme` | kol-framework | a page's Usage words, Dark mode |
| `TerminalWindow` | kol-terminal | CLI: the window a program runs in |
| `pulse`, `database` | kol-pulse, kol-database-cli | CLI: the programs |
| `HeadingLink`, `DocHeader`, `DocSection` | kol-workshop | headings and written pages |
| `parseFrontmatter` | kol-markdown | a page's frontmatter |

### Adding pages

A component page is a name in `catalog.js`, `content/<slug>.md` (with `parts:`, `examples:` and `source:`) and `examples/<slug>/<id>.jsx`; a name with no `.md` is not listed. Its props come from the comment over the part. The files are tabled on [[../../../operations/13-new-showcase/INDEX|The new showcase]].

### Checks

| Gate | Reads here |
|---|---|
| `roster` | every package export is on a page here or has a written reason |
| `preview-files` | the pages, the examples and their function names |
| `variants` | a part is given only variants it has |
| `chrome` | variant and state classes |
| `syntax`, `comments`, `views`, `public` | the app's source |
| `control-type`, `helper-text`, `icon-ink`, `rail-width`, `step-word`, `tone-aliases` | the app's source |
| `figma-sync` | the pages and examples, to count who uses a part |
| `validate:render` | the routes listed for `showcase` in `scripts/validate-render.mjs` |

How often they run: [[../../00-overview/09-what-checks-see|What checks see]], Running them.

### Built by hand

Chrome the showcase draws itself where KOL has a part that may serve. Read from the code, none tried.

| Here | File | KOL part |
|---|---|---|
| The empty tiles on Home's wall | `Home.jsx` | `Skeleton` |
| The wall's bordered tiles with a title | `Home.jsx` | `CardSection` |
| The skill card | `Shell.jsx` | `Card` |
| The ties card's label and value rows | `ComponentPage.jsx` | `SpecList` |
| Copy Page's clipboard call | `ComponentPage.jsx` | `copyText`, which the example frame already uses |

## Keys

| Key | Does |
|---|---|
| ⌘K | search |
| `S` | the shortcuts, in the command window |
| `⌘,` | settings |
| `[`, `]`, `\` | the left rail, the right rail, both |
| `F`, `Y` | on a component page, the ties card and the frontmatter; Escape hides them |

On a CLI page the window takes the keys once it is clicked; Ctrl+] gives them back.

The rest are the shell's: [[../../04-compositions/11-shell-system|Shell system]].

## Search

Sections, pages and examples, 60 at most. A component is found by its name, description, tags, former and other names, parts and props. Pages come before examples.

Icons has its own search, by name, tag and other name; its panel also filters by Group, Cut and Tag. The address holds the search and, after the `#`, the pressed icon. It is KOL's search ([[../../04-compositions/30-search-system|Search system]]): the app says only what there is to search (`icons.js`). All leaves out the groups drawn in colours of their own, the flags and the brands; a typed word finds them, and each has its row in the left rail. A press on an icon shows it at 96 in the right rail with Copy name, Copy SVG and Copy import. ⌘K lists Icons as one page.

## Phone

The left rail is the menu: the sections, then every section's pages; on Icons the icon groups stand between them. A pressed icon opens in a Rail at the foot. An example's preview grows in height and scrolls sideways under 768.

## States

A page with nothing written shows its title alone. An unknown address goes to Home.

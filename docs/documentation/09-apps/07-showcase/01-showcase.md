---
title: Showcase app
type: reference
status: active
created: 2026-12-27
updated: 2026-12-29
description: Sections, parts and checks
sources:
  - apps/showcase/src/App.jsx
  - apps/showcase/src/Shell.jsx
  - apps/showcase/src/catalog.js
  - apps/showcase/src/content.js
  - apps/showcase/src/ComponentPage.jsx
  - apps/showcase/src/PreviewBar.jsx
  - apps/showcase/src/blocks/BlockPage.jsx
  - apps/showcase/src/blocks/BlockViewer.jsx
  - apps/showcase/src/blocks/PreviewFrame.jsx
  - apps/showcase/src/blocks/about.js
  - apps/showcase/src/pages/FileTypes.jsx
  - apps/showcase/src/useFullWidth.js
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
  - "[[../../10-products/INDEX|Products]]"
---

# Showcase app

The public KOL showcase: what KOL holds, live, with the code to copy. It becomes the public site when it is done. Run it with `pnpm showcase` (port 5171). Kolbox only.

## Address

| Section | Address | What it holds |
|---|---|---|
| Home | `/` | the hero, then a wall of live parts; no rails |
| Docs | `/docs` | Guides (Installation, Dark mode, States, Skills, Figma), Theme (Surfaces, Accent, Controls, Status, Set your own) and Type (Fonts, Page roles, App roles) |
| Components | `/components` | a page for each part: Atoms, Molecules, Organisms, Charts, Files |
| Blocks | `/blocks` | standard layouts, ready to copy: the three sidebars |
| Products | `/products` | Products: a page for each app (Folio, Docs, Media, Metric, Database, Terminal, Schedule). Tools: the terminal programs, running on their pages (Pulse, Database CLI). Frames: Chassis with Mobile inside, Classic (Frame, With pages, With studio), Site (Site layout, Shell layout), Website |
| Icons | `/icons` | every icon, by group, with its own search and keylines; a press shows the icon in the right rail to copy it |
| A block or a product alone | `/view/<slug>`, or `/view/<slug>/<value>` where its bar has a choice | what the preview frame loads, and what Open alone opens |

The design tools' pages, Schedule's component page and AppLanding (`later` in `catalog.js`) open at their address and no list of Components holds them. An address the site used to have leads to its new page (`MOVED` in `catalog.js`, `MOVED_VIEWS` in `blocks/about.js` for a view). `?variant=<value>` opens a page on that choice.

## Regions

The frame is kol-shell's `ShellLayout` with `bar="site"`, not the Chassis.

| Region | Here it holds |
|---|---|
| Top bar | the sections as tabs, search, GitHub, settings |
| Left rail | the groups of the section you are in; on Icons, All and each icon group with its count, the brands last; the mobile menu lists every section |
| Canvas | the page, one column 640 wide; a block page, a product page and a tool's page are the full width |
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
| The bar over a preview: what the preview switches between, as text tabs for up to four options and a dropdown for more | `PreviewBar.jsx` |
| An example's choices, given to it as props | `examples/<slug>/choices.js` |
| The block and product page: its words, the choice, the viewer, a second preview (`also`), Made with | `blocks/BlockPage.jsx` |
| The viewer: Preview and Code, the name, three widths, open in a new tab, refresh and the install line in one row; under it the frame at the left of a dotted ground with an edge to drag, or the files as a tree with the picked one beside it | `blocks/BlockViewer.jsx` |
| The frame a page previews in: a scroll that starts on the site goes on over it, and it takes the pointer after half a second at rest, or on a press | `blocks/PreviewFrame.jsx` |
| A block's or product's sentence, its choice, the page it opens on, the files Code lists and the parts under Made with | `blocks/about.js` |
| The layout itself; a product that is an app here mounts that app with its own stylesheet | `blocks/layouts/<slug>.jsx` |
| The page of a view address, outside the site's frame and router | `blocks/BlockView.jsx` |
| Mobile: the same page with a 390 by 844 frame and an 820 by 1180 frame, scaled to fit, in place of the viewer (`frames` in `about.js`). Each frame is a page of its own at that size, so the mobile rule answers inside it | `blocks/BlockPage.jsx`, `blocks/layouts/mobile.jsx` |
| File types, on Media's page: every kind `KindPreview` knows with its extensions and a sample, in the file browser and in Quick Look; a press opens it in `MediaViewer`'s window. The samples are media-fixture's files, `public/samples/` and one markdown file of its own | `pages/FileTypes.jsx`, `samples/` |
| A tool's page: the program running, the line to run, its keys and flags read from its package | `pages/CliPage.jsx` |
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
| `TabsRow`, `MenuDropdown` | kol-component | the bar over a preview |
| `Tree`, `CodeBlock`, `Toggle`, `ToggleGroup`, `Button` | kol-component | the viewer |
| `KindPreview`, `MediaTile`, `MediaViewer` | kol-component | File types: a sample's picture, its tile, the window |
| `ToggleGroup`, `Toggle`, `Swatch`, `SectionHero` | kol-component | the width switch, States, Theme, Home |
| `MarkdownBody`, `ThemeToggle`, `useTheme` | kol-framework | a page's Usage words, Dark mode |
| `TerminalWindow` | kol-terminal | CLI: the window a program runs in |
| `pulse`, `database` | kol-pulse, kol-database-cli | CLI: the programs |
| `HeadingLink`, `DocHeader`, `DocSection` | kol-workshop | headings and written pages |
| `parseFrontmatter` | kol-markdown | a page's frontmatter |

### Adding pages

A component page is a name in `catalog.js`, `content/<slug>.md` (with `parts:`, `examples:` and `source:`) and `examples/<slug>/<id>.jsx`; a name with no `.md` is not listed. An example whose switch only chooses what is previewed draws no switch: it names the choice in `examples/<slug>/choices.js` (`name`, `label`, `options`, `default`) and takes the value as a prop with the same default. A switch stays inside only where it is the part shown. Its props come from the comment over the part. The files are tabled on [[../../../operations/13-new-showcase/INDEX|The new showcase]].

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

On a tool's page the window takes the keys once it is clicked; Ctrl+] gives them back.

The rest are the shell's: [[../../04-compositions/11-shell-system|Shell system]].

## Search

Sections, pages and examples, 60 at most. A component is found by its name, description, tags, former and other names, parts and props. Pages come before examples.

Icons has its own search, by name, tag and other name; its panel also filters by Group, Cut and Tag. The address holds the search and, after the `#`, the pressed icon. It is KOL's search ([[../../04-compositions/30-search-system|Search system]]): the app says only what there is to search (`icons.js`). All leaves out the groups drawn in colours of their own, the flags and the brands; a typed word finds them, and each has its row in the left rail. A press on an icon shows it at 96 in the right rail with Copy name, Copy SVG and Copy import. ⌘K lists Icons as one page.

## Mobile

The left rail is the menu: the sections, then every section's pages; on Icons the icon groups stand between them. A pressed icon opens in a Rail at the foot. An example's preview grows in height and scrolls sideways under 768.

## States

A page with nothing written shows its title alone. An unknown address goes to Home.

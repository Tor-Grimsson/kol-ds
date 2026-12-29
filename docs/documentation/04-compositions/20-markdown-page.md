---
title: Markdown page
type: reference
status: active
created: 2026-12-05
updated: 2026-12-29
verified: 2026-12-05
description: A markdown file as a document page
aliases:
  - markdown page
  - MarkdownPage
  - document page
sources:
  - packages/framework/src/MarkdownPage.jsx
  - packages/framework/src/MarkdownBody.jsx
  - packages/framework/src/markdownForms.js
  - packages/framework/src/markdownVariants.js
  - packages/framework/src/DocumentIndex.jsx
  - packages/framework/src/IndexCard.jsx
  - packages/framework/src/LinkPreview.jsx
  - packages/framework/src/documentTabs.js
  - packages/framework/src/documentFiles.js
  - packages/framework/src/documentLibrary.js
  - packages/theme/kol-typography.css
  - apps/layouts/src/pages.jsx
tags:
  - domain/compositions
  - audience/agency-internal
related:
  - "[[INDEX|Compositions]]"
  - "[[27-docs-set|Docs set]]"
  - "[[18-site-frame|Site frame]]"
  - "[[07-content-system|Content system]]"
  - "[[../01-foundations/15-type-ramp|Type ramp]]"
  - "[[../../operations/09-phase-log/2026-10-28-document|Phase log: Document space]]"
  - "[[../10-products/08-docs/INDEX|Docs, the product]]"
---

# Markdown page

`MarkdownPage` takes the text of a markdown file as `source` and draws it as a document page. kol-markdown parses it, and the page writes the markup the theme already styles. It has no class of its own. The brand document layouts live in kol-branding.

## Parts

| Part | From | What it is |
|---|---|---|
| `MarkdownPage` | `@kolkrabbi/kol-framework` | The page. `source` in; headings with their numbers and marks, meta lines, notes under their passage, tables on `Table`, fences on `CodeBlock`, the figure grid, quotes with their cite |
| `MarkdownBody` | `@kolkrabbi/kol-framework` | A text's blocks alone, no head or contents, for an app that draws its own page (folio's reader). Reads GFM (nested lists, task items, a fence in an item, bare addresses), where `MarkdownPage` reads kol-markdown's dialect. `variant` is the `data-markdown` set; a link to an audio, video or PDF file draws its player; `renderLink` keeps a link in the app's routes |
| `MarkdownPreview` | kol-framework, not exported | A markdown file in `KindPreview` (Media, `MediaViewer`): `MarkdownBody` in the `docs` style, the frontmatter above it. A `[[link]]` shows its label and opens nothing. `registerMarkdownPreview(Part)` (kol-component) hands over another part |
| `parseDocsMarkdown`, `splitFrontmatter` | `@kolkrabbi/kol-markdown` | The one parser and the frontmatter split. `{ numbered: true }` lets a `###` carry a bare integer |
| `markdownVariants.js` | kol-framework | The block to class map for the variants. |
| `DocsToc`, `ShellTocContext` | kol-component, kol-framework | The TOC. Published to the frame's rail through the context, or drawn as `DocsToc variant="rail"` |
| `Table`, `CodeBlock` | kol-component | Tables and fences |
| `.kol-sheet`, `.kol-prose`, `.kol-page` | kol-theme (`kol-typography.css`), kol-framework (`kol-framework.css`) | The styles. `.kol-sheet` is `research`, `.kol-prose` is `article`, `.kol-page` is the inset |
| `documentTabs(glob)` | kol-framework | A folder's markdown as rows `{ id, title, group, file, source }`. A row's `source` is what `MarkdownPage` takes |
| `documentFiles(glob)` | kol-framework | The files beside the markdown as rows `{ id, title, group, file, ext, kind }`, from a `?url` glob |
| `DocumentIndex` | kol-framework | A folder's index page: pages and files as contents cards grouped by `part`, or `variant="table"`. A file row opens in `MediaViewer variant="window"` |
| `documentLibrary(glob, options)` | kol-framework | A folder of markdown as a library with a kind, date and language per row, and the originals beside each. Exported with `matchOriginals`, `kindAndTitle`, `libraryLinks`, `DOCUMENT_KINDS` and `DOCUMENT_LANGS` |
| `LinkPreview` | kol-framework | The hover card for links inside `.kol-sheet`. `cardFor(anchor)` is the app's. Not mounted by `MarkdownPage` |

## Props

`MarkdownPage` has nine props.

| Prop | Default | What it does |
|---|---|---|
| `variant` | `'research'` | The render style, see Variants. An unknown value falls back to `research` |
| `source` | `''` | The file's text, frontmatter included |
| `numbered` | `false` | A numbered document: `.proj`, the number gutter, `data-ms` levels. Draws in `research` only |
| `toc` | `'frame'` | `'frame'` sends the headings to the frame's TOC rail through `ShellTocContext` and draws nothing. Without a frame, or with `'rail'`, it draws `DocsToc variant="rail"`, shown from `xl` up and only when there is more than one `##`. `false` draws none |
| `linkNotes` | `false` | Every external link becomes a numbered note as well |
| `fit` | `'cover'` | A figure fills its frame. `'contain'` shows the whole image on the plate |
| `ratio` | theme, `4/3` | The figure frame's aspect ratio as CSS, passed as `--media-ratio` |
| `resolveLink` | identity | `(url) => href`. The app maps `#page`, `#page--section` and `.md` links to its routes |
| `assetUrl` | `() => null` | `(file) => url` for `![[file]]` embeds and local images. `null` draws the file's name on a plate |

`DocumentIndex` has seven.

| Prop | Default | What it does |
|---|---|---|
| `rows` | required | A page `{ id, to, label?, title, part, meta?, icon? }` or a file `{ id, file, title, part, ext?, kind? }`. A row with `file` opens in Quick Look, paging through the folder's files |
| `variant` | `'cards'` | `'cards'` or `'table'` |
| `title`, `lede` | none | The header, as `SectionText level="document"`. Omit both for a folder under its document |
| `onNavigate` | none | `(to) => void`, the app's router. Without it a row is a plain link |
| `columns` | No., Part, Date, Covers | Table only: `[{ accessor, header }]` beside Title |
| `accent` | `var(--kol-accent-primary)` | Table only: the hover underline |

## Variants

| Variant | Root class | Draws |
|---|---|---|
| `research` | `.kol-sheet` in `.kol-page`, 980 wide | The document sheet. The only one with the number gutter, the `Sources` list and `LinkPreview` |
| `article` | `.kol-prose` in `.kol-page`, 980 wide | The website article |

`docs` draws in `.kol-page`, 760 wide, with the docs text style. The variants are the reading styles of [[../01-foundations/15-type-ramp|Type ramp]].

## Wiring

```jsx
import { MarkdownPage, DocumentIndex, documentTabs, documentFiles } from '@kolkrabbi/kol-framework'

const PAGES = documentTabs(import.meta.glob('./docs/**/*.md', { query: '?raw', import: 'default', eager: true }))
const FILES = documentFiles(import.meta.glob('./docs/**/*.{pdf,png,jpg,webp,svg}', { query: '?url', import: 'default', eager: true }))

// a page route
<MarkdownPage source={row.source} numbered linkNotes resolveLink={toRoute} assetUrl={(name) => urlOf(row, name)} />

// the folder route
<DocumentIndex
  rows={[...PAGES.map((r) => ({ id: r.id, to: `/${r.id}`, title: r.title, part: r.group })), ...FILES.map((f) => ({ ...f, part: f.group }))]}
  onNavigate={navigate}
/>
```

The app loads a Tailwind `@source` line for the framework package. The sheet takes its accent from the theme; the brand ramps it once read left KOL on 2026-12-16.

## Where shown

| Where | What |
|---|---|
| the old showcase's `previews/MarkdownPage.jsx` | One of kol-atlas's documents from `layouts-fixture/atlas`: numbered, `linkNotes`, `toc={false}`, in a 720 high scroller |
| `apps/layouts` | The Documents group, the `MarkdownPage` page (`src/pages.jsx`): Voyager's Field Manual brief, `numbered linkNotes`, its TOC in the frame's right rail. `DocumentIndex` is the next page |
| `apps/layouts`, `/tools/markdown` | Not shown. The markdown tool reads the engine with `DocumentationReader` |

`scripts/data/nav/placements.js` places both pages in the site and docs shells.

## File content

Everything `parseDocsMarkdown` reads, drawn as follows.

| In the file | On the page |
|---|---|
| `# Title` | The `h1`. Else frontmatter `title` |
| `## Section {#id}`, `###`, `####` | `h2` in a `section`, then `h3` and `h4`. Two sections with one heading get one anchor each |
| Marks with a reason after the title | `.mk` and `.why`. A bare mark leads the title. A done mark sets `.done` |
| Meta lines such as `Dates:` | One `p.when` per run, each key in `.k`. `Acceptance:` is its own `p.dw` |
| An italic-only paragraph | `p.note` |
| `[^key]` and `[^key]: text` | `sup.fn` and a note under the passage |
| `## Sources` list | A numbered `ol.fns.src` with each item's short address |
| `> quote` with a cite | `blockquote` with `cite` |
| `![[file\|caption]]` runs | One `.media` grid, 2, 3 or 4 columns by count. A web link is a card linking out |
| Tables | `Table`, in `.tablewrap`. A two-column table is plain `kv` |
| Fences | `CodeBlock` |

## Body forms

`MarkdownBody` reads GFM, and these.

| In the text | Needs | On the page |
|---|---|---|
| `[label](address)` | nothing | A link; `renderLink` draws it when it answers |
| `[[page]]` | `resolve` | A link with the page's name as written |
| `[[page\|label]]` | `resolve` | A link with the label |
| `[[page#heading\|label]]` | `resolve` | A link to the heading; `resolve` writes the whole address, the heading's part with `headingId(heading)` |
| `![words](address)` | nothing | A `Figure`, the words under it |
| `![[picture.png]]` | `resolve` | The same `Figure`, no words |
| `![[picture.png\|caption]]` | `resolve` | The same `Figure`, the caption under it |
| A fence opened with `block name` | `blocks` | The host's component of that name, in the fence's place and with nothing round it |
| A fence opened with `feature` | `featureOf` | One line: the icon, the name and the address |
| A table whose first column is headed `keys` | nothing | Each key in that column is a `Kbd`; a cell that holds a typed command stays text |

| Prop | Is handed | Answers with |
|---|---|---|
| `resolve` | `{ name, heading, embed }`: the name and heading as written, `embed` true for a picture | The address, or nothing |
| `blocks` | A map, `{ scoreboard: Scoreboard }` | The component gets `source`, the fence's lines as one text |

Two helpers read a wikilink the way `MarkdownBody` does, for code that works on the text itself: `formsText(line)` gives a line with each wikilink as the words it is drawn with, and `formTargets(text, draw)` hands each one to `draw(target, label)`. `DocsSite`'s On this page and Folio's reader use them, so a link reads the same in a heading, in a table and in the body.

A name with no answer, or a block the map lacks, is drawn as marked text with `data-unresolved`. Without `resolve` the wikilinks and embeds stay text, and without `blocks` the fence stays code. Nothing is read inside a fence or inline code. In a table the bar is written `\|`.

`packages/framework/src/markdownForms.js` reads the forms with no React: `markdownForms(source)` lists them, `unresolvedForms(source, { resolve, blocks })` lists the ones with no answer. Its check is `pnpm --filter @kolkrabbi/kol-framework test`.

## Notes

One sequence through the page in reading order, headings included. A `[^key]` takes its number at its first reference, or when its definition is listed. With `linkNotes` every external link takes a new number where it stands, and the same address twice in one passage shares one. The pending notes are listed before the next `##` or `###` and at the end, under the passage they belong to. A note's own links join its list.

## Levels

In a numbered document in `research`, text has three levels. Milestone text, the intro and what sits under a `##` before any `###`, hangs back into the gutter with `data-ms`. Phase text under a `###` sits at the padded edge. Item text under a `####` is `.tb`, one gutter further.

## Why

One parser and one set of classes, so the same file reads the same wherever it is shown. The variants are a map, not a component each.

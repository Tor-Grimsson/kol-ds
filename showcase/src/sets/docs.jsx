import { useState } from 'react'
import { DocsCards, DocsRail, ReaderPage } from '@kolkrabbi/kol-shell'
import { MarkdownBody, headingId } from '@kolkrabbi/kol-framework'
import { Button } from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Docs',
  description: 'A documentation page and its rails',
  category: 'content',
  featured: false,
  type: 'reference',
  status: 'active',
  updated: '2026-12-09',
  tags: ['domain/content', 'pattern/blocks'],
}
export const stage = 'full'

const SECTIONS = [
  { label: 'Guide', groups: [
    { slug: 'start', title: 'Getting started', icon: 'play', pages: [
      { href: '#install', title: 'Install', description: 'Add the packages and import the theme' },
      { href: '#first-page', title: 'Your first page', description: 'A page from parts' },
    ] },
    { slug: 'write', title: 'Writing', icon: 'file-text', pages: [
      { href: '#text', title: 'Text and blocks', description: 'Headings, lists, tables and code' },
      { href: '#styles', title: 'Text styles', description: 'docs, article and workshop' },
    ] },
  ] },
  { label: 'Reference', groups: [
    { slug: 'parts', title: 'Parts', icon: 'grid', pages: [
      { href: '#reader-page', title: 'ReaderPage', description: 'The reading page' },
      { href: '#docs-rail', title: 'DocsRail', description: 'The left rail' },
    ] },
  ] },
]
const PAGES = SECTIONS.flatMap((s) => s.groups.flatMap((g) => g.pages))

const SOURCE = `## What a page holds

A docs page is a **left rail** to move between pages, a reading column, and a right rail for the page in view. The text is markdown, drawn in the \`docs\` style; see [text styles](#styles).

- Titles in the compact face, text in the sans, code and labels in mono
- Links are the text's ink over an accent rule
- Lists sit four apart

### A table

| Prop | Type | Use |
| --- | --- | --- |
| \`variant\` | string | The text style: \`docs\`, \`article\` or \`workshop\` |
| \`toc\` | array | The headings On this page lists |
| \`left\` | node | The left rail |

### Code

\`\`\`jsx
<ReaderPage variant="docs" left={<DocsRail sections={sections} current={href} />}
  eyebrow="Guide" title="Install" lede="Add the packages." source={markdown} toc={toc} />
\`\`\`

> A quote keeps the text's size and takes a line at its side.

> [!NOTE]
> A quote that opens with a marker is a callout.

> [!TIP]
> Three kinds: note, tip and warning.

> [!WARNING]
> The marker is taken out of the text.

## Keys

Press \`/\` to filter the left rail.

1. Type a word
2. Pick a page
3. Escape clears the filter
`
const TOC = [...SOURCE.matchAll(/^#{2,3} (.+)$/gm)].map((m) => ({ id: headingId(m[1]), label: m[1] }))

/* the page as an app draws it: 720 high so the column scrolls inside the stage */
export default function DocsSet() {
  const [current, setCurrent] = useState(PAGES[0].href)
  const i = PAGES.findIndex((p) => p.href === current)
  const page = PAGES[i]
  const [open, setOpen] = useState(false)
  const link = (p, label) => p && { label, title: p.title, href: p.href, onClick: (e) => { e.preventDefault(); setCurrent(p.href) } }
  return (
    <div className="flex h-[720px] w-full flex-col bg-surface-primary" onClickCapture={(e) => {
      const a = e.target.closest('[aria-label="Docs"] a[href^="#"]')
      if (a) { e.preventDefault(); setCurrent(a.getAttribute('href')) }
    }}>
      {/* under 1024 the left rail is an Overlay: the host's Menu key opens it (fxr's top rail draws this key) */}
      <div className="flex shrink-0 px-2 py-2 lg:hidden">
        <Button variant="nav" iconOnly={open ? 'close' : 'hamburger'} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      </div>
      <ReaderPage variant="docs" left={<DocsRail sections={SECTIONS} current={current} onPick={() => setOpen(false)} />}
        leftOpen={open} onLeftClose={() => setOpen(false)}
        eyebrow="Docs" title={page.title} lede={page.description} toc={TOC}
        prev={link(PAGES[i - 1], 'Previous')} next={link(PAGES[i + 1], 'Next')}>
        <MarkdownBody variant="docs" source={SOURCE} />
        <h2 id="more">More</h2>
        <DocsCards items={SECTIONS.flatMap((s) => s.groups).map((g) => ({ href: g.pages[0].href, title: g.title, line: g.pages[0].description, icon: g.icon }))} />
      </ReaderPage>
    </div>
  )
}

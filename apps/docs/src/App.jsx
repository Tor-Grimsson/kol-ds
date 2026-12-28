import { useEffect, useRef, useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { DocsCards, DocsRail, ReaderPage } from '@kolkrabbi/kol-shell'
import { MarkdownBody, headingId } from '@kolkrabbi/kol-framework'
import { Button } from '@kolkrabbi/kol-component'
import { PAGES, SECTIONS } from './docs/pages.js'

const PICTURES = Object.fromEntries(Object.entries(import.meta.glob('./docs/_assets/*', { query: '?url', import: 'default', eager: true })).map(([file, url]) => [file.split('/').at(-1), url]))
const link = (p, label) => p && { label, title: p.title, href: p.href }

/** Docs by itself: the docs site form (docs/documentation/04-compositions/27-docs-set.md), over the markdown in `docs/`. */
export default function App() {
  const navigate = useNavigate()
  const { pathname, hash, key } = useLocation()
  const [open, setOpen] = useState(false)
  const scroller = useRef(null)
  const i = PAGES.findIndex((p) => p.href === pathname.replace(/\/$/, ''))
  const page = PAGES[i]
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' })
    else scroller.current?.scrollTo(0, 0)
  }, [pathname, hash, key])
  if (!page) return <Navigate to={PAGES[0].href} replace />
  const resolve = ({ name, heading, embed }) => {
    if (embed) return PICTURES[name]
    const to = name ? PAGES.find((p) => p.name === name) : page
    return to && `${to.href}${heading ? `#${headingId(heading)}` : ''}`
  }
  return (
    <div className="flex h-dvh w-full flex-col bg-surface-primary" onClick={(e) => {
      const a = e.target.closest('a[href^="/"]')
      if (a && !(e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) { e.preventDefault(); navigate(a.getAttribute('href')) }
    }}>
      <div className="flex shrink-0 px-2 py-2 lg:hidden">
        <Button variant="ghost" iconOnly={open ? 'close' : 'hamburger'} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} />
      </div>
      <ReaderPage variant="docs" left={<DocsRail sections={SECTIONS} current={page.href} onPick={() => setOpen(false)} />}
        leftOpen={open} onLeftClose={() => setOpen(false)} scrollRef={scroller}
        eyebrow="Docs" title={page.title} lede={page.description} toc={page.toc}
        prev={link(PAGES[i - 1], 'Previous')} next={link(PAGES[i + 1], 'Next')}>
        <MarkdownBody variant="docs" source={page.source} resolve={resolve} />
        <h2 id="more">More</h2>
        <DocsCards items={SECTIONS.flatMap((s) => s.groups).map((g) => ({ href: g.pages[0].href, title: g.title, line: g.pages[0].description, icon: g.icon }))} />
      </ReaderPage>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Breadcrumb, Button, Input, TabsRow, useMediaQuery, useMobile } from '@kolkrabbi/kol-component'
import { MarkdownBody, formsText, headingId } from '@kolkrabbi/kol-framework'
import DocsCards from './DocsCards.jsx'
import DocsSearch from './DocsSearch.jsx'
import DocsPlaces from './DocsPlaces.jsx'
import DocsRail from './DocsRail.jsx'
import ReaderPage from './ReaderPage.jsx'

/* taxonomy-ok: organism, a docs site whole, with its top rail, search field, front page and Copy page key, on KOL's
   Input, Button, TabsRow, DocsRail, ReaderPage and DocsCards */

/** DocsSearchField: the docs search field. A read-only field that opens the search, ⌘K at its end.
 * @param {Function} onSearch  @param {string} [className] */
export function DocsSearchField({ onSearch, className = '' }) {
  return (
    <Input type="search" size="md" readOnly placeholder="Search the docs" aria-label="Search the docs" aria-keyshortcuts="Meta+K" onClick={onSearch} onKeyDown={(e) => e.key === 'Enter' && onSearch()} shortcut="⌘K" className={className} />
  )
}

/** DocsTopRail: The docs site's top bar. Over the full width, 64 high, a line under it. The mark (an SVG's markup), the name and a Docs tag linking `home`; the sections as tabs (from 1024);
 * search; the way back to the app (from 1280); under 1024 the Menu button.
 * @param {string} markSvg  @param {string} name  @param {string} [home='/docs']  @param {Array} sections [[label, href]]
 * @param {string} [current]  @param {Function} onGo (href)  @param {Function} onSearch  @param {boolean} menuOpen
 * @param {Function} onMenu  @param {Object} [back] { label, href } */
export function DocsTopRail({ markSvg, name, home = '/docs', sections = [], current, onGo, onSearch, menuOpen, onMenu, back }) {
  return (
    <header className="relative z-40 flex h-16 shrink-0 items-center gap-6 border-b border-(--kol-ui-line) bg-surface-primary px-6 mobile:gap-3 mobile:px-4">
      <a href={home} aria-label={`${name} docs, home`} className="flex shrink-0 items-center gap-3 text-surface-on-primary no-underline">
        {markSvg && <span aria-hidden="true" className="size-8 [&>svg]:size-full" dangerouslySetInnerHTML={{ __html: markSvg }} />}
        <span className="font-[family-name:var(--kol-font-family-sans-set)] text-xl leading-none font-medium">{name}</span>
        <span className="rounded-[var(--kol-radius-2)] border border-(--kol-ui-line) px-1.5 py-0.5 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[11px] text-oq-64 max-sm:hidden">Docs</span>
      </a>
      <nav aria-label="Sections" className="max-lg:hidden">
        <TabsRow variant="chip" size="md" ariaLabel="Sections" tabs={sections.map(([label]) => ({ value: label, label }))} value={current}
          onChange={(v) => onGo?.(sections.find(([label]) => label === v)[1])} className="[&_[role=tab]:not(:hover)]:bg-transparent! [&_[role=tab]:hover]:bg-(--kol-ui-field)!" />
      </nav>
      <div className="ml-auto flex items-center gap-4 mobile:gap-2">
        <DocsSearchField onSearch={onSearch} className="mobile:hidden desk:w-64" />
        <Button variant="ghost" iconOnly="search" aria-label="Search the docs" onClick={onSearch} className="desk:hidden" />
        {back && <Button variant="ghost" size="md" href={back.href} iconRight="arrow-right" className="max-xl:hidden">{back.label}</Button>}
        <Button variant="ghost" iconOnly={menuOpen ? 'close' : 'hamburger'} aria-label="Menu" aria-expanded={menuOpen} aria-controls="docs-rail" onClick={onMenu} className="lg:hidden" />
      </div>
    </header>
  )
}

/** DocsHome: the docs front page. The eyebrow, the title, a line, the search field, then per section its heading and DocsCards.
 * @param {string} [eyebrow='Docs']  @param {ReactNode} title  @param {ReactNode} [line]  @param {Function} [onSearch]
 * @param {Array} sections [{ id, label, items }] (DocsCards' items) */
export function DocsHome({ eyebrow = 'Docs', title, line, onSearch, sections = [] }) {
  return (
    <div data-markdown="docs">
      <section className="flex flex-col gap-5 py-12">
        <p className="m-0 font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[11px] tracking-wider text-oq-64 uppercase">{eyebrow}</p>
        <h1 id="page-top" className="m-0">{title}</h1>
        {line && <p className="m-0 max-w-120 text-base text-oq-64">{line}</p>}
        {onSearch && <DocsSearchField onSearch={onSearch} className="w-full max-w-90" />}
      </section>
      {sections.map((s) => (
        <section key={s.id} className="pb-8">
          <h2 id={s.id}>{s.label}</h2>
          <DocsCards items={s.items} className="my-5" />
        </section>
      ))}
    </div>
  )
}

/** DocsCopyPage: the Copy page key. It sits in ReaderPage's `aside`; a tick for a moment after.
 * @param {string} markdown  @param {string} [label='Copy page'] */
export function DocsCopyPage({ markdown, label = 'Copy page' }) {
  const [done, setDone] = useState(false)
  return (
    <Button variant="ghost" size="sm" iconLeft={done ? 'check' : 'copy'} className="self-start"
      onClick={() => { navigator.clipboard?.writeText(markdown); setDone(true); setTimeout(() => setDone(false), 1200) }}>{label}</Button>
  )
}

const headingsIn = (source) => {
  let fence = false
  const seen = new Set()
  return source.split('\n').flatMap((line) => {
    if (/^\s*(```|~~~)/.test(line)) fence = !fence
    const h = !fence && /^(#{1,3})\s+(.*)$/.exec(line.trim())
    if (!h) return []
    const text = formsText(h[2]).replace(/`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*|__|\*/g, '')
    const id = headingId(text)
    if (seen.has(id)) return []
    seen.add(id)
    return [{ id, label: h[1].length === 3 ? <span className="block pl-3">{text}</span> : text }]
  })
}
const NONE = []
const slim = (path) => path.replace(/(.)\/+$/, '$1')

/**
 * DocsSite: A docs site whole, outside the Chassis. The top bar over the full width, the pages in the left rail under its
 * filter, a search over every page's text on ⌘K, the front page of cards at `home`, and each page with its breadcrumb, On this page, Copy page and the next one.
 * It fills the window, stands inside the app's router and reads the open page from the address. Under 1024 the left rail
 * opens from the top bar's Menu button, with `back` at its foot. Docs inside an app's Chassis is `DocsArticle`.
 *
 * @param {string}   name        the product: beside the mark, the front page's title and the tab's title
 * @param {string}   [markSvg]   the mark, an SVG's markup
 * @param {string}   [line]      the front page's line under the title
 * @param {string}   [home='/']  the front page's address; every page's address starts with it
 * @param {Array}    sections    `[{ label, groups: [{ slug, title, icon, description, pages: [{ href, title, description, source, isIndex }] }] }]`; `source` is the page's markdown, a group's `description` its card's line (its first page's when left out)
 * @param {Array}    [unlisted]  pages of the same shape that have an address and no row in the rail
 * @param {Object}   [back]      `{ label, href }`, the way back to the app
 * @param {Function} [resolve]   MarkdownBody's; it is also given `page`, the open one
 * @param {Function} [featureOf] MarkdownBody's
 */
export function DocsSite({ name, markSvg, line, home = '/', sections = NONE, unlisted = NONE, back, resolve, featureOf }) {
  const { pathname, hash, key } = useLocation()
  const navigate = useNavigate()
  const wide = useMediaQuery('(min-width: 1024px)')
  const [menu, setMenu] = useState(false)
  const [searching, setSearching] = useState(false)
  const mobile = useMobile()
  const filter = useRef(null), text = useRef(null), outer = useRef(null)
  const listed = useMemo(() => sections.flatMap((s) => s.groups.flatMap((g) => g.pages.map((page) => ({ page, group: g, section: s })))), [sections])
  const at = slim(pathname)
  const isHome = at === slim(home)
  const i = isHome ? -1 : listed.findIndex((l) => l.page.href === at)
  const { group, section } = listed[i] ?? {}
  const page = isHome ? undefined : listed[i]?.page ?? unlisted.find((p) => p.href === at)
  const headings = useMemo(() => headingsIn(page?.source ?? ''), [page])
  const search = () => { setMenu(false); setSearching(true) }
  useEffect(() => { document.title = page ? `${page.title} | ${name} docs` : `${name} docs` }, [page, name])
  useEffect(() => { setMenu(false) }, [key])
  useEffect(() => {
    const to = hash && document.getElementById(decodeURIComponent(hash.slice(1)))
    if (to) to.scrollIntoView({ block: 'start' })
    else { text.current?.scrollTo(0, 0); outer.current?.scrollTo(0, 0) }
  }, [pathname, hash, key])
  useEffect(() => {
    const f = (e) => {
      const typing = e.target.closest?.('input, textarea, select, [contenteditable]')
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); search() }
      else if (wide) return
      else if (e.key === 'Escape') setMenu(false)
      else if (e.key === '/' && !typing) { e.preventDefault(); setMenu(true); requestAnimationFrame(() => filter.current?.focus()) }
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  }, [wide])
  const onClick = (e) => {
    const href = e.target.closest('a[href]')?.getAttribute('href')
    if (!href || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const path = slim(href.split('#')[0])
    if (path !== slim(home) && !path.startsWith(`${slim(home).replace(/\/$/, '')}/`)) return
    e.preventDefault()
    navigate(href)
  }
  const foot = (l, label) => l && { label, title: l.page.title, href: l.page.href }
  const crumbs = [{ label: 'Docs', onPress: () => navigate(home) }, ...(section && section.label !== group.title ? [{ label: section.label }] : []),
    ...(group && page !== group.pages[0] ? [{ label: group.title, onPress: () => navigate(group.pages[0].href) }] : []), { label: page?.title }]
  const cards = sections.map((s) => ({ id: headingId(s.label), label: s.label, items: s.groups.map((g) => ({ href: g.pages[0].href, title: g.title, line: g.description ?? g.pages[0].description, icon: g.icon })) }))
  const backKey = back && !wide && <Button variant="ghost" size="md" href={back.href} iconRight="arrow-right">{back.label}</Button>
  const rail = <DocsRail sections={sections} current={page?.href} onPick={() => setMenu(false)} filterRef={filter} commandKey={false} footer={backKey} />
  const frame = { ground: false, scrollRef: text, left: wide && rail }
  return (
    <div data-density={mobile ? 'phone' : undefined} className="relative flex h-dvh w-full flex-col bg-surface-primary text-surface-on-primary [--kol-ui-text:var(--kol-ui-document-text)] [--kol-ui-text-lh:var(--kol-ui-document-text-lh)] [--kol-ctl-text-sm:var(--kol-ramp-size-l6)] [--kol-ctl-text-lh-sm:var(--kol-ramp-line-height-l6)] [--kol-ctl-text-md:var(--kol-ramp-size-l5)] [--kol-ctl-text-lh-md:var(--kol-ramp-line-height-l5)]" onClick={onClick} data-docs-site>
      <DocsTopRail markSvg={markSvg} name={name} home={home} sections={sections.map((s) => [s.label, s.groups[0].pages[0].href])} current={section?.label}
        onGo={navigate} onSearch={search} menuOpen={menu} onMenu={() => setMenu(!menu)} back={back} />
      {mobile && menu && <DocsPlaces sections={sections} current={page?.href} onGo={navigate} onClose={() => setMenu(false)} footer={backKey && <div className="border-t border-(--kol-ui-line) p-4">{backKey}</div>} />}
      {!wide && !mobile && menu && (
        <div id="docs-rail" className="absolute inset-x-0 bottom-0 top-16 z-30 flex">
          <button type="button" aria-label="Close" onClick={() => setMenu(false)} className="kol-overlay-scrim absolute inset-0" />
          <div className="relative flex">{rail}</div>
        </div>
      )}
      <div ref={outer} className="flex min-h-0 flex-1 flex-col mobile:overflow-y-auto">
        {isHome ? (
          <ReaderPage {...frame} bare toc={[{ id: 'page-top', label: name }, ...cards]}>
            <main className="mx-auto w-full max-w-320 pb-16"><DocsHome title={name} line={line} onSearch={search} sections={cards} /></main>
          </ReaderPage>
        ) : page ? (
          <ReaderPage key={page.href} {...frame} crumbs={<Breadcrumb items={crumbs} className="mb-3" />} title={page.title} lede={page.description || undefined}
            toc={[{ id: 'page-top', label: page.title }, ...headings]} aside={<DocsCopyPage markdown={`# ${page.title}\n\n${page.description ? `${page.description}\n\n` : ''}${page.source.trim()}\n`} />}
            prev={foot(listed[i - 1], 'Previous')} next={foot(i < 0 ? undefined : listed[i + 1], 'Next')}>
            <MarkdownBody variant="docs" source={page.source} resolve={resolve && ((link) => resolve({ ...link, page }))} featureOf={featureOf} />
          </ReaderPage>
        ) : (
          <ReaderPage {...frame} title="Not here" source={`No doc lives at this address. [Back to the docs](${home}).`} />
        )}
      </div>
      <DocsSearch open={searching} onClose={() => setSearching(false)} sections={sections} unlisted={unlisted} onGo={navigate} />
    </div>
  )
}

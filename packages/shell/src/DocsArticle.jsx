import { useEffect, useRef, useState } from 'react'
import { Button, EDITOR_RAIL_KEYS, LeftRail, NavGroup, NavRow, PhoneWindowRail, useMediaQuery, useMobile, useRailKeys, useScrollSpy } from '@kolkrabbi/kol-component'
import BrowserTopBar from './BrowserTopBar.jsx'
import PhonePage from './PhonePage.jsx'
import { PhoneListRow, PhoneSection } from './PhoneScreen.jsx'
import { CatalogFrame } from './CatalogHome.jsx'
import ReaderPage from './ReaderPage.jsx'

/* taxonomy-ok: organism, a whole page: a written page beside the rail of its chapters, its top bar and On this page */

const INDENT = ['', 'pl-3', 'pl-6', 'pl-9', 'pl-12', 'pl-15']
const indented = (h, className = '') => (h.depth ? <span className={`${INDENT[h.depth]} ${className}`.trim()}>{h.text}</span> : h.text)

const foldersIn = (pages) => pages.flatMap((p) => (p.pages ? [p, ...foldersIn(p.pages)] : []))
const holds = (folder, at) => folder.pages.some((p) => (p.pages ? holds(p, at) : p.at === at))

function useFolders({ pages, current, foldersOpen, openFolders, onOpenFoldersChange }) {
  const [byHand, setByHand] = useState({})
  const starts = (folder) => {
    if (typeof foldersOpen === 'function') return !!foldersOpen(folder)
    return foldersOpen === 'current' ? holds(folder, current) : foldersOpen !== 'none'
  }
  const isOpen = (folder) => (openFolders ? openFolders.includes(folder.at) : byHand[folder.at] ?? starts(folder))
  const setOpen = (folder, open) => {
    if (!openFolders) setByHand((was) => ({ ...was, [folder.at]: open }))
    onOpenFoldersChange?.(foldersIn(pages).filter((f) => (f.at === folder.at ? open : isOpen(f))).map((f) => f.at))
  }
  return { isOpen, setOpen }
}

function placesOf({ pages, current, headings, folders, onNavigate }) {
  const row = (p) => (p.pages
    ? { id: p.at, label: p.label, icon: p.icon ?? 'folder', open: folders.isOpen(p), children: p.pages.map(row), onClick: () => folders.setOpen(p, !folders.isOpen(p)), keep: true }
    : { id: p.at, label: p.label, icon: p.icon, selected: p.at === current, onClick: () => { if (p.at !== current) onNavigate(p.href) } })
  return [
    { id: 'pages', items: pages.map(row) },
    ...(headings.length ? [{ id: 'chapters', label: 'On this page', items: headings.map((h) => ({ id: h.id, label: indented(h), onClick: () => document.getElementById(h.id)?.scrollIntoView({ block: 'start' }) })) }] : []),
  ]
}

function ArticleRail({ file, place, icon, pages, current, headings, folders, onNavigate }) {
  const lit = useScrollSpy(headings.map((h) => h.id), { root: '[data-reader-text]' })
  const row = (p) => (p.pages ? (
    <NavGroup key={p.at} size="xs" icon={p.icon} label={p.label} count={p.pages.length}
      open={folders.isOpen(p)} onOpenChange={(open) => folders.setOpen(p, open)}>{p.pages.map(row)}</NavGroup>
  ) : p.at === current ? (
    <NavGroup key={p.at} size="xs" icon={p.icon} label={p.label} count={headings.length || undefined}>
      {headings.map((h) => (
        <NavRow key={h.id} size="xs" label={indented(h)} selected={lit === h.id} data-chapter={h.id}
          onClick={() => document.getElementById(h.id)?.scrollIntoView({ block: 'start' })} />
      ))}
    </NavGroup>
  ) : (
    <NavGroup key={p.at} size="xs" icon={p.icon} label={p.label} open={false} onOpenChange={() => onNavigate(p.href)} />
  ))
  return (
    <LeftRail file={file} place={place} sections={[{ id: 'docs', label: place, children: (
      <NavGroup size="xs" icon={icon} label={file} count={pages.length}>
        {pages.map(row)}
      </NavGroup>
    ) }]} />
  )
}

/**
 * DocsArticle: An app's written page. Drawn as Folio draws a document: the pages and the open page's chapters at the
 * left, the breadcrumb and the page's action over the text, the chapters again beside it (On this page), all on one ground.
 * The text starts where the breadcrumb starts, and On this page is 192 wide, its long headings on two lines.
 * The title and the lede are in the `docs` text style: give MarkdownBody `variant="docs"`. Lifted from
 * apps/chess (`DocsFrame.jsx` and `RailArticle.jsx`, plan-2026-12-26-chess-phone-and-parts 3.1). It reads the chapters
 * (each `h2` with an `id`, or the levels in `headingLevels`) and the reading time off the text itself, and reads them again when the text changes. A docs
 * site of many pages, outside the Chassis, is `DocsSite`.
 *
 * @param {Array}     pages      `[{ at, label, icon, href }]`, the pages in the rail; the ones not open are shut branches that go there. One with `pages` of its own is a folder: its pages stand under its name
 * @param {string}    current    the open page's `at`
 * @param {Function}  onNavigate `(href) => void`, a router's navigate
 * @param {string}    file       the rail's title and its root's name (the app)
 * @param {string}    [place='Docs']  under the rail's title, and its section's name
 * @param {string}    [icon='book-open']  the root's icon
 * @param {Array}     crumbs     BrowserTopBar's `crumbs`
 * @param {ReactNode} [actions]  the page's action, at the right of the top bar
 * @param {string}    title      the page's h1
 * @param {string}    [lede]     under the title
 * @param {ReactNode} [byline]   over the reading time
 * @param {ReactNode} [meta]     under the reading time
 * @param {boolean}   [phone=false]  a phone: the page alone in one column under the status band, and a round button that opens a window in the rail: every page, the open one lit, a folder's pages under its name, then the open page's chapters
 * @param {boolean}   [leftOpen]   the left rail is shown; without it the page keeps count itself, open at the start. On mobile the top bar's Menu button lists the pages and the chapters
 * @param {Function}  [onLeftOpenChange]   `(open) => void`, from `railKeys`
 * @param {boolean}   [rightOpen]  On this page is shown, from 1024; without it the page keeps count itself, open at the start
 * @param {Function}  [onRightOpenChange]  `(open) => void`, from `railKeys`
 * @param {boolean}   [railKeys=false]  `[` opens and shuts the left rail, `]` On this page; not while typing, and not when that side has no rail
 * @param {'all'|'current'|'none'|Function} [foldersOpen='all']  the folders open until one is pressed: every one, the one that holds the open page, none, or `(folder) => boolean`
 * @param {Array}     [openFolders]  the open folders' `at`s, when the app holds them
 * @param {Function}  [onOpenFoldersChange]  `(ats) => void`, every open folder after a press
 * @param {Array}     [headingLevels=[2]]  the heading levels that are chapters, such as `[2, 3]`; a deeper one is indented
 * @param {Function}  [renderRail]  `({ pages, current, headings }) => node`, the app's own left rail in place of this one; a heading is `{ id, text, level, depth }`. Not on `phone`
 * @param {ReactNode} children   the text
 */
export default function DocsArticle({ pages = [], current, onNavigate, file, place = 'Docs', icon = 'book-open', crumbs, actions, title, lede, byline, meta, phone = false,
  leftOpen, onLeftOpenChange, rightOpen, onRightOpenChange, railKeys = false, foldersOpen = 'all', openFolders, onOpenFoldersChange, headingLevels = [2], renderRail, children }) {
  const article = useRef(null)
  const [chapters, setChapters] = useState(false)
  const [read, setRead] = useState({ headings: [], minutes: 1 })
  const [own, setOwn] = useState({ left: true, right: true })
  const folders = useFolders({ pages, current, foldersOpen, openFolders, onOpenFoldersChange })
  const levels = headingLevels.join()
  useEffect(() => {
    const look = () => {
      const listed = levels.split(',').map(Number)
      const headings = [...article.current.querySelectorAll(':is(h1,h2,h3,h4,h5,h6)[id]')]
        .map((h) => ({ id: h.id, text: (h.querySelector('[data-heading-text]') ?? h).textContent, level: Number(h.tagName[1]) }))
        .filter((h) => listed.includes(h.level))
        .map((h) => ({ ...h, depth: listed.filter((level) => level < h.level).length }))
      const minutes = Math.max(1, Math.round(article.current.textContent.trim().split(/\s+/).length / 220))
      setRead((was) => (JSON.stringify(was) === JSON.stringify({ headings, minutes }) ? was : { headings, minutes }))
    }
    look()
    const watch = new MutationObserver(look)
    watch.observe(article.current, { subtree: true, childList: true })
    return () => watch.disconnect()
  }, [current, levels])
  const narrow = useMobile()
  const hasRight = useMediaQuery('(min-width: 1024px)') && read.headings.length > 0
  const left = leftOpen ?? own.left
  const right = rightOpen ?? own.right
  useRailKeys(railKeys && !phone ? EDITOR_RAIL_KEYS : false, {
    onLeft: narrow ? null : () => { setOwn((was) => ({ ...was, left: !left })); onLeftOpenChange?.(!left) },
    onRight: hasRight ? () => { setOwn((was) => ({ ...was, right: !right })); onRightOpenChange?.(!right) } : null,
  })
  const about = (
    <div className="flex flex-col gap-4">
      <div className="kol-ui-help flex flex-col gap-1 text-oq-64">
        {byline && <span className="text-surface-on-primary" aria-live="polite">{byline}</span>}
        <span>{read.minutes} min read</span>
      </div>
      {meta}
    </div>
  )
  if (phone) {
    const pageRow = (p) => <PhoneListRow key={p.at} icon={p.icon} label={p.label} lit={p.at === current} data-page={p.at} onClick={() => { setChapters(false); if (p.at !== current) onNavigate(p.href) }} />
    return (
      <PhonePage title={title} data-docs-article={current} data-reader-text
        end={<Button iconOnly="text-align-left" aria-label="On this page" onClick={() => setChapters(true)} />}>
        <div className="flex flex-col gap-4 pb-6">
          {lede && <p className="m-0 text-(length:--kol-phone-title) leading-(--kol-phone-title-lh) [font-weight:var(--kol-phone-weight)] text-oq-64">{lede}</p>}
          {about}
        </div>
        <article ref={article} data-markdown="docs" className="flex w-full flex-col" data-type-free>{children}</article>
        {chapters && (
          <PhoneWindowRail title={place} onClose={() => setChapters(false)} flush>
            {pages.filter((p) => !p.pages).map(pageRow)}
            {pages.filter((p) => p.pages).map((p) => <PhoneSection key={p.at} title={p.label}>{p.pages.map(pageRow)}</PhoneSection>)}
            {read.headings.length > 0 && (
              <PhoneSection title="On this page">
                {read.headings.map((h) => <PhoneListRow key={h.id} label={indented(h)} data-chapter={h.id} onClick={() => { setChapters(false); document.getElementById(h.id)?.scrollIntoView({ block: 'start' }) }} />)}
              </PhoneSection>
            )}
          </PhoneWindowRail>
        )}
      </PhonePage>
    )
  }
  const rail = renderRail
    ? renderRail({ pages, current, headings: read.headings })
    : <ArticleRail file={file} place={place} icon={icon} pages={pages} current={current} headings={read.headings} folders={folders} onNavigate={onNavigate} />
  return (
    <div className="h-dvh" data-docs-article={current}>
      <CatalogFrame sidebar={left && !narrow && rail} places={narrow ? placesOf({ pages, current, headings: read.headings, folders, onNavigate }) : undefined}>
        <ReaderPage ground={false} variant="docs" articleRef={article} title={title} lede={lede}
          className="[&_article]:mx-0! [&_[data-on-this-page]]:w-48!"
          meta={about}
          top={<BrowserTopBar crumbs={crumbs} actions={actions} />}
          toc={hasRight && right ? read.headings.map((h) => ({ id: h.id, label: indented(h, 'block') })) : []}>
          {children}
        </ReaderPage>
      </CatalogFrame>
    </div>
  )
}

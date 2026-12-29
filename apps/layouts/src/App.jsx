import { Component as ReactComponent, Suspense, lazy, useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { SiteLayout, WebsiteLayout, useWorkView } from '@kolkrabbi/kol-framework'
import { Input, ToggleGroup, useScrollSpy } from '@kolkrabbi/kol-component'
import { AppClassic, ShellLayout } from '@kolkrabbi/kol-shell'

import { VOYAGER } from 'layouts-fixture'
import { PAGE_INFO } from '../../../scripts/data/nav/placements.js'
import { loadPage, peekPage } from './pages.jsx'
import VariantRows from './VariantRows.jsx'
import { FRAMES, frameOf, first, groupOf, siteTree, appItems, shellRoutes } from './nav.js'

const SiteHub = lazy(() => import('./site/App.jsx'))
const StudioHub = lazy(() => import('./studio/App.jsx'))
const MediaHub = lazy(() => import('./media/App.jsx'))
const NoteHub = lazy(() => import('./notes/App.jsx'))
const SearchCases = lazy(() => import('./search/App.jsx'))
const Rails = lazy(() => import('./rails/App.jsx'))
const Views = lazy(() => import('./views/App.jsx'))
const MarkdownTool = lazy(() => import('./tools/markdown/App.jsx'))
const SearchTool = lazy(() => import('./tools/search/App.jsx'))
const GrowthTool = lazy(() => import('./tools/growth/App.jsx'))
const CatalogTool = lazy(() => import('./tools/catalog/App.jsx'))
const folded = (C) => <Suspense fallback={<div className="min-h-dvh" />}><C /></Suspense>

function PageInfo({ frame, page }) {
  const info = PAGE_INFO[page]
  const others = FRAMES.filter((x) => x.id !== frame && x.pages.includes(page)).map((x) => x.name)
  if (!info) return null
  return (
    <div className="flex max-w-[34rem] flex-col gap-1.5">
      <p className="kol-mono-12 text-emphasis">{page} <span className="text-fg-48">· @kolkrabbi/{info.pkg}</span></p>
      <p className="kol-sans-body-03 text-body">{info.purpose}</p>
      <p className="kol-mono-10 text-fg-64">Runs in {info.runs}</p>
      {others.length > 0 && <p className="kol-mono-10 text-fg-64">Also fits {others.join(', ')}</p>}
    </div>
  )
}

function Chooser() {
  const { pathname } = useLocation()
  const [, frame, page] = pathname.split('/')
  const navigate = useNavigate()
  const f = frameOf(frame)
  if (!f) return null
  const group = groupOf(f, page)
  const go = (to) => loadPage(to.split('/')[2]).then(() => navigate(to))
  const onChange = (key, v) => {
    if (key === 'layout') {
      const next = frameOf(v)
      return go(next.pages.includes(page) ? `/${v}/${page}` : first(next))
    }
    return go(`/${frame}/${v}`)
  }
  return (
    <VariantRows
      axes={[
        { key: 'layout', label: 'Layout', options: FRAMES.map((x) => ({ value: x.id, label: x.name })) },
        ...f.groups.map((g) => ({ key: g.id, label: g.label, options: g.pages.map((p) => ({ value: p, label: p })) })),
      ]}
      value={{ layout: frame, ...(group ? { [group.id]: page } : null) }}
      onChange={onChange}
      className="p-6"
    >
      <PageInfo frame={frame} page={page} />
    </VariantRows>
  )
}

class Guard extends ReactComponent {
  state = { error: null }
  static getDerivedStateFromError(error) { return { error } }
  componentDidUpdate(prev) { if (prev.name !== this.props.name && this.state.error) this.setState({ error: null }) }
  render() {
    return this.state.error
      ? <p className="kol-mono-12 text-meta p-8">{this.props.name} failed to render here: {String(this.state.error.message ?? this.state.error)}</p>
      : this.props.children
  }
}

function Page({ chooser }) {
  const { frame, page } = useParams()
  const { hash } = useLocation()
  const f = frameOf(frame)
  const [shown, setShown] = useState(() => ({ name: page, entry: peekPage(page) }))
  useEffect(() => {
    let live = true
    const hit = peekPage(page)
    if (hit) setShown({ name: page, entry: hit })
    else loadPage(page).then((entry) => { if (live) setShown({ name: page, entry }) })
    return () => { live = false }
  }, [page])
  useEffect(() => {
    if (shown.name !== page) return
    if (hash) { document.getElementById(hash.slice(1))?.scrollIntoView(); return }
    window.scrollTo(0, 0)
    document.querySelector('#shell-scroll')?.scrollTo(0, 0)
  }, [shown.name, page, hash])
  if (page?.startsWith('~')) { const g = f?.groups.find((x) => x.id === page.slice(1)); return <Navigate to={g ? `/${frame}/${g.pages[0]}` : first(FRAMES[0])} replace /> }
  if (!f?.pages.includes(page)) return <Navigate to={f ? first(f) : first(FRAMES[0])} replace />
  const { name, entry } = shown
  if (!entry) return <div className="min-h-dvh">{chooser && <Chooser />}</div>
  const { Component, note } = entry
  return (
    <>
      {chooser && <Chooser />}
      <Guard name={name}>
      <div data-layouts-page={name} data-frame={f.name}>
        {Component ? <Component /> : <p className="kol-sans-body-02 text-meta max-w-prose p-8">{note}</p>}
      </div>
      </Guard>
    </>
  )
}

function Site({ f }) {
  const { pathname } = useLocation()
  const tree = siteTree(f)
  const leaves = (rows) => rows.flatMap((r) => (r.children ? leaves(r.children) : [r]))
  const sectionIds = leaves(tree.flatMap((c) => c.pages ?? [])).map((p) => p.to.split('#')).filter(([path, h]) => path === pathname && h).map(([, h]) => h)
  const activeId = useScrollSpy(sectionIds)
  const isActive = (to) => {
    const [path, h] = to.split('#')
    return path === pathname && (h ? h === activeId : !activeId)
  }
  return <SiteLayout navTree={tree} sideNav={{ isActive, footer: false, openOnRoute: true }} pageWash={pathname.endsWith('/SiteHero') ? undefined : 'var(--kol-fg-02)'} />
}

function App_({ f }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  return (
    <AppClassic appName="Layouts" items={appItems(f)} currentPath={pathname} onNavigate={(p) => { if (!p.startsWith('#')) navigate(p) }}>
      <Outlet />
    </AppClassic>
  )
}

function Shell({ f }) {
  const brand = <span className="shell-header-logo inline-flex items-center text-emphasis [&>svg]:h-5 [&>svg]:w-auto" role="img" aria-label={VOYAGER.brand.meta.name} dangerouslySetInnerHTML={{ __html: VOYAGER.logoSources.wordmark }} />
  return <ShellLayout routes={shellRoutes(f)} basePath="/" brand={brand} />
}

function WorkTools() {
  const { viewMode, setViewMode, searchQuery, setSearchQuery } = useWorkView()
  return (
    <div className="flex items-center gap-3">
      <ToggleGroup size="md" ariaLabel="View" value={viewMode} onChange={setViewMode} options={[{ value: 'shelf', label: 'Shelf', icon: 'book-open' }, { value: 'list', label: 'List', icon: 'view-list' }]} />
      <Input type="search" expanding onClear={() => setSearchQuery('')} size="md" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} aria-label="Search projects" className="max-sm:hidden" />
    </div>
  )
}

function Website({ f }) {
  const name = VOYAGER.brand.meta.name
  return (
    <WebsiteLayout
      name={name}
      wordmark={VOYAGER.logoSources.wordmark}
      logomark={VOYAGER.logoSources.logomark}
      navItems={f.groups.map((g) => ({ to: `/${f.id}/${g.pages[0]}`, label: g.label }))}
      takeover={{ lines: [name, 'Expeditions across the North Atlantic'], blurb: 'Routes, dates and kit lists for every trip.', social: { href: 'https://voyager.example', label: 'voyager.example', icon: 'globe' } }}
      owner={name}
      tools={{ routes: ['/website/ContentCollection'], node: <WorkTools /> }}
      cursor
    >
      <main id="main" style={{ paddingTop: 'var(--kol-nav-h)' }}><Outlet /></main>
    </WebsiteLayout>
  )
}

const FRAME_OF = { site: Site, app: App_, shell: Shell, website: Website }

function Frame() {
  const { frame } = useParams()
  const f = frameOf(frame)
  useEffect(() => { if (f) f.pages.forEach((p) => loadPage(p).catch(() => {})) }, [f])
  if (!f) return <Navigate to={first(FRAMES[0])} replace />
  const F = FRAME_OF[f.id]
  return <F key={f.id} f={f} />
}

function Root() {
  return <Frame />
}

export default function App({ base = import.meta.env.BASE_URL.replace(/\/$/, ''), chooser = true }) {
  return (
    <BrowserRouter basename={base}>
      <Routes>
        <Route path="/site/hub/*" element={folded(SiteHub)} />
        <Route path="/app/studio/*" element={folded(StudioHub)} />
        <Route path="/app/media/*" element={folded(MediaHub)} />
        <Route path="/app/notes/*" element={folded(NoteHub)} />
        <Route path="/app/search" element={folded(SearchCases)} />
        <Route path="/rails/*" element={folded(Rails)} />
        <Route path="/views/*" element={folded(Views)} />
        <Route path="/tools/markdown" element={folded(MarkdownTool)} />
        <Route path="/tools/search" element={folded(SearchTool)} />
        <Route path="/tools/growth/*" element={folded(GrowthTool)} />
        <Route path="/tools/catalog" element={folded(CatalogTool)} />
        <Route path="/:frame" element={<Root />}>
          <Route path=":page" element={<Page chooser={chooser} />} />
          <Route index element={<Page chooser={chooser} />} />
        </Route>
        <Route path="*" element={<Navigate to={first(FRAMES[0])} replace />} />
      </Routes>
    </BrowserRouter>
  )
}

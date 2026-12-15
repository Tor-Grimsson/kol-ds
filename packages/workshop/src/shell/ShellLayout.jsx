import { createContext, useContext, useMemo, useRef, useState, useEffect, Suspense } from 'react'
import { Outlet, Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { ShellHeader, useTheme } from '@kolkrabbi/kol-framework'
import ShellRail, { RAIL_FOLD_EVENT, ShellRailFilterContext, ShellRailModeContext } from './ShellRail.jsx'
import { Button, ButtonGroup, FullscreenOverlay, IconFrame, Input, Kbd, Rail, TabsRow, CommandOverlay, Tooltip, useDragResize, useScrollFade } from '@kolkrabbi/kol-component'
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
import { createIndex, search } from '@kolkrabbi/kol-search'
import { useTagMode } from '../tags/TagModeContext.jsx'
import TagModeOverlay from '../tags/TagModeOverlay.jsx'

export const ShellTocContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellTocContext')] ??= createContext(null))

export const ShellFullHeightContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellFullHeightContext')] ??= createContext(null))

export const ShellContentWidthContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellContentWidthContext')] ??= createContext(null))

export const ShellTocCollapsedContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellTocCollapsedContext')] ??= createContext(null))

export const ShellNavCollapsedContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellNavCollapsedContext')] ??= createContext(null))

export const ShellSearchScopeContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellSearchScopeContext')] ??= createContext(null))

const ShellPageMetaContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellPageMetaContext')] ??= createContext({ meta: null, setMeta: null }))

export function usePageMeta(meta) {
  const { setMeta } = useContext(ShellPageMetaContext)
  const key = JSON.stringify(meta ?? null)
  useEffect(() => {
    if (!setMeta) return undefined
    setMeta(meta ?? null)
    return () => setMeta(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [setMeta, key])
}

export const usePageMetaValue = () => useContext(ShellPageMetaContext).meta

export const SHELL_SCROLL_ROOT = '#shell-scroll'

const useRailGrab = (token, side, hide) => {
  const ref = useRef(null)
  const { collapsed, toggleCollapsed, grabProps } = useDragResize(ref, { token, side })
  useEffect(() => {
    if (!collapsed) return
    hide()
    toggleCollapsed()
    document.documentElement.style.removeProperty(`--${token}-w`)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collapsed])
  return { ref, grab: <div {...grabProps} className={`kol-rail-grab kol-rail-grab--${side} hidden lg:block`} /> }
}

/**
 * ShellNavColumn — The left rail's column. the frame the shell's left rail sits in: sticky, one
 * scroll region tall, a seam toward the page. It owns the rail's THREE STATES (user ruling
 * 2026-10-02) — `open`, `icons` and hidden, which is simply not mounting it.
 *
 * In `icons` the column is a narrow strip (the track is the framework's collapsed-rail width,
 * `--kol-sidenav-w-collapsed`) and every `ShellRail` inside draws one glyph per group. Hover
 * opens the whole rail OVER the page at its full width — the track does not move, so the page
 * never reflows — and leaving folds it back. A touch has no hover: there the glyphs are the nav.
 *
 * @param {'open'|'icons'} mode
 * @param {ReactNode|Function} children  the rail; a function gets the state it is drawn in
 *                                       (`open` while an icon rail is hovered), so a consumer can
 *                                       drop what does not fit a strip
 * @param {ReactNode} grip     the resize handle — not drawn on an icon rail
 * @param {Object}    railRef
 */
export function ShellNavColumn({ mode = 'open', children, grip, railRef }) {
  const [peek, setPeek] = useState(false)
  const icons = mode === 'icons'
  const shown = icons && !peek ? 'icons' : 'open'
  const [q, setQ] = useState('')
  return (
    <aside
      ref={railRef}
      aria-label="Navigation"
      className={`shell-rail shell-rail--nav kol-scroll-fade shell-sidebar-sticky hidden lg:block ${icons ? `shell-rail--icons ${peek ? 'is-peek' : ''}` : ''}`.trim()}
      onMouseEnter={icons ? () => setPeek(true) : undefined}
      onMouseLeave={icons ? () => setPeek(false) : undefined}
    >
      {shown === 'open' && (
        <div className="shell-rail-filter">
          <Input size="md" iconLeft="filter" aria-label="Filter" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Escape' && (setQ(''), e.currentTarget.blur())} slotRight={<Kbd size="sm">/</Kbd>} className="w-full" />
        </div>
      )}
      <ShellRailFilterContext.Provider value={q}>
        <ShellRailModeContext.Provider value={shown}>
          {typeof children === 'function' ? children(shown) : children}
        </ShellRailModeContext.Provider>
      </ShellRailFilterContext.Provider>
      {!icons && grip}
    </aside>
  )
}

const MainColumn = ({ children, fullHeight, width = 'canvas', padStart, padEnd }) => {
  const cap = {
    canvas: 'w-full max-w-[var(--kol-content-canvas)]',
    shell: 'w-full mx-auto max-w-[var(--kol-content-shell)]',
    none: 'w-full',
  }[width] ?? 'w-full max-w-[var(--kol-content-canvas)]'
  const pad = `${padStart ? 'lg:pl-[var(--kol-pad-section-x)]' : ''} ${padEnd ? 'xl:pr-[var(--kol-pad-section-x)]' : ''}`
  return (
  <main
    id="main"
    className={`shell-main w-full ${pad} ${fullHeight ? 'h-[100cqh] overflow-hidden flex flex-col' : ''}`}
  >
    {fullHeight
      ? children
      : <div className={`${cap} pt-6 md:pt-6 lg:pt-8 pb-16`}>{children}</div>
    }
  </main>
  )
}

const TocColumn = ({ children, grip, railRef }) => (
  <aside ref={railRef} aria-label="Table of contents" className="shell-rail shell-rail--toc kol-scroll-fade shell-sidebar-sticky hidden xl:block">
    {grip}
    <div className="w-full">{children}</div>
  </aside>
)

const SETTINGS_KEY = 'kol-workshop-settings'
const readSettings = () => {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') ?? {} } catch { return {} }
}
const writeSettings = (next) => {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)) } catch {   }
}

const QUICK_MAX = 12
const quickList = (ranked) => {
  const out = []
  for (let i = 0; i < ranked.length && out.length < QUICK_MAX;) {
    let j = i
    while (j < ranked.length && ranked[j].score === ranked[i].score) j++
    const lanes = new Map()
    ranked.slice(i, j).forEach((r) => { const g = r.item.category ?? ''; lanes.set(g, [...(lanes.get(g) ?? []), r]) })
    const queues = [...lanes.values()]
    for (let k = 0; queues.some((q) => k < q.length); k++) queues.forEach((q) => { if (k < q.length) out.push(q[k]) })
    i = j
  }
  return out.slice(0, QUICK_MAX)
}

const WITHIN_MAX = 5
const toRow = ({ item, reasons, highlights }) => {
  const titleHit = reasons.some((r) => r.field === 'title')
  const first = reasons.find((r) => r.hit)
  return {
    id: item.id,
    label: item.title,
    group: item.within ?? item.category,
    hint: titleHit ? item.hint : (first?.hit ?? item.description ?? item.hint),
    href: item.href,
    tab: item.space,
    highlights: highlights.title,
    action: item.action,
  }
}
const quickRows = (ranked, q) => {
  const inside = new Map()
  ranked.forEach((r) => { if (r.item.within) inside.set(r.item.within, [...(inside.get(r.item.within) ?? []), r]) })
  return [
    ...quickList(ranked.filter((r) => !r.item.within)).map(toRow),
    ...[...inside].flatMap(([within, hits]) => [
      ...hits.slice(0, WITHIN_MAX).map(toRow),
      ...(hits[0].item.withinHref ? [{ id: `within:${within}`, label: `All ${within.toLowerCase()} for “${q}”`, group: within, hint: `${hits.length}`, href: `${hits[0].item.withinHref}?q=${encodeURIComponent(q)}` }] : []),
    ]),
  ]
}

const toSearchItem = (item, i) => ({
  ...item,
  id: item.id ?? item.href ?? `${item.label ?? item.title}-${i}`,
  title: item.title ?? item.label ?? '',
  category: item.category ?? item.sectionLabel ?? item.group,
})

/**
 * @param {string} [searchPath]  where Enter takes the query (`${searchPath}?q=…`) — the
 *                               shared results page (kol-workshop `SearchPage`). Omitted,
 *                               Enter keeps the older behaviour: the tag browser in place.
 * @param {Array}  [settings]    extra settings sections (`SettingsSections` shape) the
 *                               consumer adds to the Settings tab of the hub's rail
 * @param {Object} [app]         `{ name, about, links, docs }` — the rail's About and Docs tabs, as on AppHub
 *                               (WorkshopSettingsRailAndBars, 2026-10-29)
 * @param {ReactNode} [siteMark]  the first wordmark, the site's (it links to `/`), drawn 24 tall where the KOLKRABBI mark
 *                               stood (the slot, 0.50.0: the host passes it, e.g. kol-identity's
 *                               `kolkrabbi/kolkrabbi-wordmark.svg?raw` inlined); not passed, the place is empty (0.52.0: the
 *                               built-in KOLKRABBI left with the kol-brand dependency)
 * @param {ReactNode} [mark]      the second wordmark, the shell's own (it links to `basePath`), drawn 24 tall where the
 *                               WORKSHOP mark stood (the slot, 0.50.0); `brandLabel` still wins over it. Not passed, the
 *                               place is empty (0.52.0: the built-in WORKSHOP left)
 * @param {string|Function} [brandLabel]  a TYPED label in the second wordmark slot instead of
 *                               the drawn WORKSHOP mark — a string, or `({ activeRoute }) => string`
 *                               so it names the space you are in
 * @param {Array}  [shortcuts]   the consumer's own keys, `{ id, label, combo, key, run }` — listed
 *                               in the `S` sheet and bound by the same handler (2026-09-30)
 * @param {'tabs'|'docs'} [bar]  `tabs` (default) the two-row ShellHeader; `docs` one bar as kol-fxr's docs draws it: the
 *                              mark, the space's name as a tag, the spaces as tabs, the search field, the actions
 * @param {Object}   [display]  the settings window's Display section (HubSettingsRail's): `{ styleDefault: 'kolbox' }` names
 *                              the skin the app opens in
 * @param {Function} [renderSidebar]  `({ activeRoute, onNavigate, mode }) => node` — the space's
 *                               rail. `mode` is `open` or `icons` (the left rail's third state,
 *                               2026-10-02): every `ShellRail` reads it by itself, so `mode`
 *                               is only for what else the consumer puts in the rail
 */
const ShellLayout = ({ bar = 'tabs', display, routes = [], basePath = '/', brand: brandProp, siteMark, mark, brandLogoSrc, brandLogoAlt = '', renderSidebar, searchItems, searchPath, settings = [], app, brandLabel, defaultTocContent, isActive: isActiveProp, actions, barTools = [], shortcuts = [] }) => {
  const theme = useTheme()
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false)
  const [prefs, setPrefs] = useState(readSettings)
  const setPref = (key, value) => setPrefs(() => { const next = { ...readSettings(), [key]: value }; writeSettings(next); return next })
  const topHidden = prefs.topHidden === true
  const tabsHidden = prefs.tabsHidden === true
  const setBars = (patch) => setPrefs(() => { const next = { ...readSettings(), ...patch }; writeSettings(next); return next })
  const [navCollapsed, setNavCollapsed] = useState(() => readSettings().navHidden === true)
  const navIcons = prefs.navIcons === true

  const [tocCollapsed, setTocCollapsed] = useState(() => readSettings().tocHidden === true)
  const navGrab = useRailGrab('kol-shell-nav', 'left', () => { setNavCollapsed(true); writeSettings({ ...readSettings(), navHidden: true }) })
  const tocGrab = useRailGrab('kol-shell-toc', 'right', () => { setTocCollapsed(true); writeSettings({ ...readSettings(), tocHidden: true }) })
  useScrollFade(navGrab.ref)
  useScrollFade(tocGrab.ref)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const tagMode = useTagMode()
  const [localOpen, setLocalOpen] = useState(false)
  const [localQuery, setLocalQuery] = useState('')

  const isSearchOpen = tagMode.isProvided ? tagMode.isOpen : localOpen
  const searchQuery = tagMode.isProvided ? tagMode.text : localQuery
  const setSearchQuery = tagMode.isProvided ? tagMode.setText : setLocalQuery
  const setIsSearchOpen = tagMode.isProvided
    ? (v) => (v ? tagMode.openTagMode() : tagMode.closeTagMode())
    : setLocalOpen
  const closeSearch = () => {
    if (tagMode.isProvided) {
      tagMode.closeTagMode()
    } else {
      setLocalOpen(false)
      setLocalQuery('')
    }
  }
  const [tocContent, setTocContent] = useState(null)
  const [pageMeta, setPageMeta] = useState(null)
  const [isFullHeight, setIsFullHeight] = useState(false)
  const [contentWidth, setContentWidth] = useState('canvas')
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false)
  const [isTreeOpen, setIsTreeOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()

  const navigationType = useNavigationType()
  const scrollMemory = useRef(new Map())
  useEffect(() => {
    const el = document.getElementById('shell-scroll')
    if (!el) return undefined
    const key = location.key
    const save = () => scrollMemory.current.set(key, el.scrollTop)
    el.addEventListener('scroll', save, { passive: true })
    return () => el.removeEventListener('scroll', save)
  }, [location.key])
  useEffect(() => {
    if (location.hash) return undefined
    const el = document.getElementById('shell-scroll')
    if (!el) return undefined
    const saved = navigationType === 'POP' ? scrollMemory.current.get(location.key) : 0
    if (!saved) { el.scrollTo(0, 0); return undefined }
    let frame
    let tries = 60
    const restore = () => {
      el.scrollTo(0, saved)
      if (Math.abs(el.scrollTop - saved) > 1 && tries-- > 0) frame = requestAnimationFrame(restore)
    }
    restore()
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname, location.hash, location.key])

  const SHORTCUTS = [
    { section: 'Search', items: [
      { id: 'k', label: 'Search', combo: '⌘ K' },
      { id: 'filter', label: 'Filter the left rail', combo: '/' },
      { id: 'enter', label: 'All results', combo: '↵' },
    ] },
    { section: 'Shell', items: [
      { id: 'sheet', label: 'Shortcuts', combo: 'S' },
      { id: 'settings', label: 'Settings', combo: '⌘,' },
      { id: 'nav', label: 'Left rail', combo: '[' },
      { id: 'toc', label: 'Right rail', combo: ']' },
      { id: 'rails', label: 'Both rails', combo: '\\' },
      { id: 'top', label: 'Top bar', combo: '<' },
      { id: 'tabs', label: 'Tab bar', combo: '>' },
      { id: 'bars', label: 'Both bars', combo: '|' },
      { id: 'fold', label: 'Fold / expand all', combo: 'C' },
      { id: 'tree', label: 'Whole tree', combo: 'T' },
      { id: 'esc', label: 'Close', combo: 'Esc' },
    ] },
    ...(shortcuts.length ? [{ section: 'Page', items: shortcuts.map(({ id, label, combo }) => ({ id, label, combo })) }] : []),
  ]
  const shortcutsRef = useRef(shortcuts)
  shortcutsRef.current = shortcuts
  const foldedRef = useRef(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName ?? '')) return
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
        return
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '/') {
        e.preventDefault()
        const filter = document.querySelector('.shell-rail-filter input')
        if (filter) filter.focus()
        else setIsSearchOpen(true)
      } else if (e.key === 's' || e.key === 'S' || e.key === '?') {
        e.preventDefault()
        setIsShortcutsOpen((v) => !v)
      } else if (e.key === '[') {
        e.preventDefault()
        setNavCollapsed((v) => { writeSettings({ ...readSettings(), navHidden: !v }); return !v })
      } else if (e.key === ']') {
        e.preventDefault()
        setTocCollapsed((v) => { writeSettings({ ...readSettings(), tocHidden: !v }); return !v })
      } else if (e.key === '\\') {
        e.preventDefault()
        const s = readSettings()
        const hide = !(s.navHidden && s.tocHidden)
        setNavCollapsed(hide)
        setTocCollapsed(hide)
        writeSettings({ ...s, navHidden: hide, tocHidden: hide })
      } else if (e.key === '<') {
        e.preventDefault()
        setBars({ topHidden: readSettings().topHidden !== true })
      } else if (e.key === '>') {
        e.preventDefault()
        setBars({ tabsHidden: readSettings().tabsHidden !== true })
      } else if (e.key === '|') {
        e.preventDefault()
        const s = readSettings()
        const hide = !(s.topHidden && s.tabsHidden)
        setBars({ topHidden: hide, tabsHidden: hide })
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault()
        foldedRef.current = !foldedRef.current
        window.dispatchEvent(new CustomEvent(RAIL_FOLD_EVENT, { detail: { collapsed: foldedRef.current } }))
      } else if (e.key === 't' || e.key === 'T') {
        e.preventDefault()
        setIsTreeOpen((v) => !v)
      } else if (shortcutsRef.current.some((s) => s.key === e.key)) {
        e.preventDefault()
        shortcutsRef.current.find((s) => s.key === e.key).run()
      } else if (e.key === 'Escape') {
        setIsShortcutsOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const isActive = isActiveProp ?? ((href) => location.pathname === href || location.pathname.startsWith(`${href}/`))
  const joinPath = (p) => `${basePath.replace(/\/$/, '')}/${String(p ?? '').replace(/^\//, '')}`
  const activeRoute = routes.find((r) => r.path && isActive(joinPath(r.path))) ?? null
  const effectiveTocContent = tocContent ?? (typeof defaultTocContent === 'function' ? defaultTocContent({ activeRoute }) : defaultTocContent)
  const hasToc = Boolean(effectiveTocContent)
  const showNav = !navCollapsed
  const showToc = !tocCollapsed

  const layoutType = showNav && showToc ? 'nav-toc' : showNav ? 'nav' : showToc ? 'toc' : 'none'

  const gridCols = showNav && navIcons
    ? showToc
      ? 'lg:grid-cols-[var(--kol-sidenav-w-collapsed)_minmax(0,1fr)] xl:grid-cols-[var(--kol-sidenav-w-collapsed)_minmax(0,1fr)_var(--kol-shell-toc-w)]'
      : 'lg:grid-cols-[var(--kol-sidenav-w-collapsed)_minmax(0,1fr)]'
    : showNav
    ? showToc
      ? 'lg:grid-cols-[var(--kol-shell-nav-w)_minmax(0,1fr)] xl:grid-cols-[var(--kol-shell-nav-w)_minmax(0,1fr)_var(--kol-shell-toc-w)]'
      : 'lg:grid-cols-[var(--kol-shell-nav-w)_minmax(0,1fr)]'
    : showToc
      ? 'xl:grid-cols-[minmax(0,1fr)_var(--kol-shell-toc-w)]'
      : ''

  const scope = prefs.scope ?? (prefs.limitToSpace ? 'this' : 'all')
  const scopedIds = Array.isArray(scope) && scope.length ? scope : scope !== 'all' && activeRoute ? [activeRoute.id] : null
  const navItems = routes.filter((r) => !scopedIds || r === activeRoute || scopedIds.includes(r.id)).map((r) => ({
    label: r.label,
    href: r.path ? joinPath(r.path) : basePath,
    icon: r.icon,
  }))
  const handleNavigate = (event, item) => {
    if (item.href) {
      event.preventDefault()
      navigate(item.href)
    }
  }
  const brand = brandProp ?? (brandLogoSrc ? (
    <Link to={basePath} className="shell-header-logo flex items-center text-emphasis">
      <img src={brandLogoSrc} alt={brandLogoAlt} className="h-6 w-auto" />
    </Link>
  ) : (
    <>
      <Link to="/" className="shell-header-logo hidden md:flex shrink-0 items-center text-emphasis lg:w-[calc(var(--kol-shell-nav-w)_+_var(--kol-pad-section-x)_-_32px)]">
        {siteMark}
      </Link>
      <Link to={basePath} className="shell-header-logo flex items-center text-emphasis">
        {brandLabel
          ? <span className="shell-wordmark-label">{typeof brandLabel === 'function' ? brandLabel({ activeRoute }) : brandLabel}</span>
          : mark}
      </Link>
    </>
  ))
  const searchTrigger = (
    <>
      {actions}
      <Tooltip label="Search">
        <IconFrame name="search" variant="nav" size="md" onClick={() => setIsSearchOpen(true)} aria-label="Search" />
      </Tooltip>
      <Tooltip label="Settings">
        <IconFrame name="settings-01" variant="nav" size="md" onClick={() => setIsSettingsOpen(true)} aria-label="Settings" />
      </Tooltip>
    </>
  )

  const searchIndex = useMemo(() => createIndex((searchItems ?? []).map(toSearchItem)), [searchItems])
  const quickScope = scopedIds ? { space: scopedIds } : {}
  const searchResults = searchQuery ? (() => {
    const q = searchQuery.trim()
    const ranked = search(searchIndex, searchQuery, { scope: quickScope }).results
    const titled = /^[^-"#][^":]*$/.test(q)
      ? search(searchIndex, `"${q}"`, { scope: quickScope }).results.filter((r) => !r.item.within && r.reasons.some((x) => x.field === 'title'))
      : []
    const ids = new Set(titled.map((r) => r.item.id))
    return quickRows([...titled, ...ranked.filter((r) => !ids.has(r.item.id))], q)
  })() : []
  const searchTabs = useMemo(() => {
    const used = new Set((searchItems ?? []).map((i) => i.space).filter(Boolean))
    return [{ id: 'all', label: 'All' }, ...routes.filter((r) => used.has(r.id)).map((r) => ({ id: r.id, label: r.label }))]
  }, [searchItems, routes])
  const openResultsPage = () => {
    const q = searchQuery.trim()
    closeSearch()
    navigate(q ? `${searchPath}?q=${encodeURIComponent(q)}` : searchPath)
  }

  const settingsSections = [
    { label: 'Layout', rows: [
      { id: 'top', label: 'Top bar', type: 'switch', on: !topHidden, onChange: (on) => setBars({ topHidden: !on }) },
      { id: 'tabs', label: 'Tab bar', type: 'switch', on: !tabsHidden, onChange: (on) => setBars({ tabsHidden: !on }) },
      { id: 'nav', label: 'Left rail', type: 'switch', on: !navCollapsed, onChange: (on) => { setNavCollapsed(!on); setPref('navHidden', !on) } },
      { id: 'nav-icons', label: 'Icons only', type: 'switch', on: navIcons, onChange: (on) => setPref('navIcons', on) },
      { id: 'toc', label: 'Right rail', type: 'switch', on: !tocCollapsed, onChange: (on) => { setTocCollapsed(!on); setPref('tocHidden', !on) } },
    ] },
    { label: 'Search', rows: [
      { id: 'scope', label: 'Scope', type: 'choice', value: Array.isArray(scope) ? 'pick' : scope,
        options: [{ value: 'all', label: 'All' }, { value: 'this', label: 'This' }, { value: 'pick', label: 'Pick' }],
        onChange: (v) => setPref('scope', v !== 'pick' ? v : scopedIds ?? routes.map((r) => r.id)) },
      ...(Array.isArray(scope) ? routes.map((r) => ({ id: `scope-${r.id}`, label: r.label, type: 'switch', on: scope.includes(r.id),
        onChange: (on) => setPref('scope', on ? [...scope, r.id] : scope.filter((id) => id !== r.id)) })) : []),
    ] },
    ...settings,
  ]
  const resetSettings = () => {
    writeSettings({})
    setPrefs({})
    setNavCollapsed(false)
    setTocCollapsed(false)
  }

  return (
    <ShellSearchScopeContext.Provider value={scopedIds}>
    <ShellPageMetaContext.Provider value={{ meta: pageMeta, setMeta: setPageMeta }}>
    <ShellTocContext.Provider value={setTocContent}>
      <ShellFullHeightContext.Provider value={setIsFullHeight}>
        <ShellContentWidthContext.Provider value={setContentWidth}>
        <ShellTocCollapsedContext.Provider value={setTocCollapsed}>
        <ShellNavCollapsedContext.Provider value={setNavCollapsed}>
        <div className="fixed inset-0 flex flex-col bg-[var(--kol-page-ground,var(--kol-surface-primary))] text-auto">
          {bar === 'docs' ? (!topHidden && (
            <header className="shell-docs-bar z-50 flex h-[72px] shrink-0 items-center gap-6 border-b border-[color:var(--kol-ui-line)] bg-[var(--kol-page-ground,var(--kol-surface-primary))] px-6 max-md:gap-3 max-md:px-4">
              <Link to="/" aria-label="Home" className="flex shrink-0 items-center gap-3 text-emphasis no-underline">
                {siteMark ?? mark}
              </Link>
              {!tabsHidden && (
                <nav aria-label="Sections" className="min-w-0 max-lg:hidden">
                  <TabsRow variant="text" tabs={navItems.map((n) => ({ id: n.href, label: n.label }))} value={navItems.find((n) => isActive?.(n.href))?.href ?? (activeRoute?.path ? joinPath(activeRoute.path) : undefined)}
                    onChange={(href) => navigate(href)} />
                </nav>
              )}
              <div className="ml-auto flex shrink-0 items-center gap-2">
                <ButtonGroup layout="joined" variant="icons" options={[
                  { icon: 'search', ariaLabel: 'Search', onPress: () => setIsSearchOpen(true) },
                  ...barTools.map((t) => ({ dividerBefore: true, ...t })),
                  { icon: 'settings-01', ariaLabel: 'Settings', dividerBefore: true, onPress: () => setIsSettingsOpen(true) },
                  { icon: 'mode-toggle-01', ariaLabel: theme.theme === 'dark' ? 'Light mode' : 'Dark mode', dividerBefore: true, onPress: theme.cycle },
                ]} />
                {actions}
                <Tooltip label="Open navigation menu"><Button variant="nav" size="sm" iconOnly="hamburger" className="lg:hidden" onClick={() => setIsNavDrawerOpen(true)} aria-label="Open navigation menu" /></Tooltip>
              </div>
            </header>
          )) : (
          <ShellHeader
            brand={brand}
            nav={navItems}
            isActive={isActive}
            onNavigate={handleNavigate}
            actions={searchTrigger}
            menuBelowLg
            onMenuClick={() => {
              if (window.matchMedia('(min-width: 1024px)').matches) {
                const collapse = !navCollapsed || !tocCollapsed
                setNavCollapsed(collapse)
                setTocCollapsed(collapse)
              } else {
                setIsNavDrawerOpen(true)
              }
            }}
            onNavToggle={() => setNavCollapsed((p) => !p)}
            onTocToggle={hasToc ? () => setTocCollapsed((p) => !p) : null}
            navCollapsed={navCollapsed}
            tocCollapsed={tocCollapsed}
            hideTop={topHidden}
            hideTabs={tabsHidden}
          />
          )}

          <div
            id="shell-scroll"
            className={`shell-scroll flex-1 min-h-0 ${isFullHeight ? 'overflow-hidden' : 'overflow-y-auto'}`}
          >
              <div className={`shell-content-grid grid ${gridCols}`} data-layout={layoutType}>
                  {showNav && (
                    <ShellNavColumn mode={navIcons ? 'icons' : 'open'} railRef={navGrab.ref} grip={navGrab.grab}>
                      {(mode) => (renderSidebar ? renderSidebar({ activeRoute, mode }) : <ShellRail routes={routes} basePath={basePath} />)}
                    </ShellNavColumn>
                  )}

                  <MainColumn fullHeight={isFullHeight} width={contentWidth} padStart={showNav} padEnd={showToc}>
                    <div className={isFullHeight ? 'flex flex-col flex-1 min-h-0 [&>*]:flex-1 [&>*]:flex [&>*]:flex-col [&>*]:min-h-0' : ''}>
                      <Suspense fallback={<div className="flex items-center justify-center p-12 text-fg-48">Loading…</div>}>
                        <Outlet />
                      </Suspense>
                    </div>
                  </MainColumn>

                  {showToc && (
                    <TocColumn railRef={tocGrab.ref} grip={tocGrab.grab}>
                      {effectiveTocContent}
                    </TocColumn>
                  )}
              </div>
          </div>

          <Rail
            open={isNavDrawerOpen}
            onClose={() => setIsNavDrawerOpen(false)}
          >
            {renderSidebar
              ? renderSidebar({ activeRoute, onNavigate: () => setIsNavDrawerOpen(false) })
              : <ShellRail routes={routes} basePath={basePath} onNavigate={() => setIsNavDrawerOpen(false)} />
            }
          </Rail>

          <CommandOverlay
            open={isSearchOpen}
            onClose={closeSearch}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            results={searchResults}
            tabs={searchTabs.length > 2 ? searchTabs : undefined}
            suggestions={navItems.map((n) => ({ id: `space:${n.href}`, label: n.label, href: n.href, icon: 'arrow-right', group: 'Spaces' }))}
            expanded={tagMode.isProvided && tagMode.expanded}
            onExpand={searchPath ? openResultsPage : () => tagMode.setExpanded?.(true)}
            enterLabel={searchPath ? `All results for “${searchQuery.trim()}”` : undefined}
            onOpenResults={searchPath ? openResultsPage : undefined}
            resultsLabel={`All results for “${searchQuery.trim()}”`}
            chips={tagMode.isProvided ? tagMode.activeTags : []}
            onRemoveChip={tagMode.removeTag}
            placeholder="Search…"
            onSelect={(item) => {
              if (typeof item?.action === 'function') {
                item.action()
                setSearchQuery('')
                return
              }
              closeSearch()
              if (item?.href) navigate(item.href)
            }}
          >
            {tagMode.isProvided && tagMode.expanded ? <TagModeOverlay /> : null}
          </CommandOverlay>

          <CommandOverlay open={isShortcutsOpen} mode="shortcuts" shortcuts={SHORTCUTS} currentPath={location.pathname} onClose={() => setIsShortcutsOpen(false)} />

          <FullscreenOverlay open={isTreeOpen} onClose={() => setIsTreeOpen(false)} scrim>
            <div className="shell-tree bg-[var(--kol-page-ground,var(--kol-surface-primary))]">
              {routes.map((route) => (
                <section key={route.id ?? route.path} className="shell-tree-space">
                  <Link to={route.path?.startsWith('/') ? route.path : `${basePath}/${route.path ?? ''}`} className="kol-doc-eyebrow text-emphasis" onClick={() => setIsTreeOpen(false)}>{route.label}</Link>
                  <ShellRailModeContext.Provider value="full">
                    {renderSidebar
                      ? renderSidebar({ activeRoute: route, onNavigate: () => setIsTreeOpen(false), mode: 'full' })
                      : <ShellRail routes={route.children ?? []} basePath={basePath} label={null} onNavigate={() => setIsTreeOpen(false)} />}
                  </ShellRailModeContext.Provider>
                </section>
              ))}
            </div>
          </FullscreenOverlay>

          <HubSettingsRail
            open={isSettingsOpen}
            onOpen={() => setIsSettingsOpen(true)}
            onClose={() => setIsSettingsOpen(false)}
            sections={settingsSections}
            app={app}
            shortcuts={SHORTCUTS}
            onReset={resetSettings}
            frame="window"
            display={display}
          />
        </div>
        </ShellNavCollapsedContext.Provider>
        </ShellTocCollapsedContext.Provider>
        </ShellContentWidthContext.Provider>
      </ShellFullHeightContext.Provider>
    </ShellTocContext.Provider>
    </ShellPageMetaContext.Provider>
    </ShellSearchScopeContext.Provider>
  )
}

export default ShellLayout

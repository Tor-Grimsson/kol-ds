import { createContext, useContext, useMemo, useRef, useState, useEffect, Suspense } from 'react'
import { Outlet, Link, useLocation, useNavigate, useNavigationType } from 'react-router-dom'
import { ShellHeader, useTheme } from '@kolkrabbi/kol-framework'
import ShellRail, { RAIL_FOLD_EVENT, ShellRailFilterContext, ShellRailModeContext } from './ShellRail.jsx'
import { Button, ButtonGroup, FullscreenOverlay, IconFrame, Input, Kbd, Rail, TabsRow, CommandOverlay, Tooltip, useDragResize, useScrollFade } from '@kolkrabbi/kol-component'
import { HubSettingsRail } from '@kolkrabbi/kol-shell'
import { createIndex, search } from '@kolkrabbi/kol-search'
import { useTagMode } from '../tags/TagModeContext.jsx'
import TagModeOverlay from '../tags/TagModeOverlay.jsx'

// Pages can register right-rail TOC content via this context.
// Usage: const setTocContent = useContext(ShellTocContext)
// useLayoutEffect(() => { setTocContent(<MyToc />) ; return () => setTocContent(null) }, [])
export const ShellTocContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellTocContext')] ??= createContext(null))

// Pages that need to fill the viewport (e.g. iframe embeds) can opt into full-height mode.
// Usage: const setFullHeight = useContext(ShellFullHeightContext)
// useLayoutEffect(() => { setFullHeight(true) ; return () => setFullHeight(false) }, [setFullHeight])
export const ShellFullHeightContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellFullHeightContext')] ??= createContext(null))

// WIDTH IS THE PAGE'S DECISION (user, 2026-08-26 — "there isnt one size fits
// all … what I want is consistency, sometimes that is done by left align …
// sometimes its a different method"). Three settings:
//   'canvas' (default) — capped at --kol-content-canvas, LEFT against the nav:
//                        doc pages, where the constant gap to the rail is the
//                        consistency that matters, especially for narrow content
//   'shell'            — capped at --kol-content-shell and centred: the frame step
//   'none'             — spans the main track: a landing page with a centred
//                        hero, a wall that should use the room it is given
// Usage: const setContentWidth = useContext(ShellContentWidthContext)
// useLayoutEffect(() => { setContentWidth('none') ; return () => setContentWidth('canvas') }, [setContentWidth])
export const ShellContentWidthContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellContentWidthContext')] ??= createContext(null))

// Pages can request the right sidebar to start collapsed.
// Usage: const setTocCollapsed = useContext(ShellTocCollapsedContext)
// useLayoutEffect(() => { setTocCollapsed(true) ; return () => setTocCollapsed(false) }, [setTocCollapsed])
export const ShellTocCollapsedContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellTocCollapsedContext')] ??= createContext(null))

// THE LEFT RAIL IS THE PAGE'S CALL TOO (2026-09-01). The TOC had this seam and
// the nav did not, so a landing page could shed one rail and not the other —
// the showcase home claimed "top nav (no sidebar)" in its docstring and rendered
// under both. Same shape as the TOC seam: set on mount, restore on unmount, and
// the header's own toggles keep working on top of it.
// Usage: const setNavCollapsed = useContext(ShellNavCollapsedContext)
// useLayoutEffect(() => { setNavCollapsed(true) ; return () => setNavCollapsed(false) }, [setNavCollapsed])
export const ShellNavCollapsedContext = (globalThis[Symbol.for('@kolkrabbi/kol-workshop/ShellNavCollapsedContext')] ??= createContext(null))

/* THE PAGE TELLS THE RAIL WHAT IT IS ABOUT (2026-09-28, user: "the purpose of
 * the right sidebar is to list that pages content and context"). The right
 * rail was handed `tags={[]}` and `related={[]}` on every route, so it showed
 * the same global block everywhere. A page now publishes its own context and
 * the rail reads it:
 *   usePageMeta({ tags, related: [{ label, to }] })   — in a page
 *   const meta = usePageMetaValue()                  — in a rail
 * Cleared on unmount, so a page that says nothing gets an empty context, never
 * the previous page's. */
/* THE SEARCH SCOPE REACHES THE RESULTS PAGE (WorkshopSearchScope, kol-hq 2026-10-29 — user: let the user choose which
 * repos' docs are in view, *"I dont want any reinventions"*). The shell provides the space ids Settings › Search has in
 * scope, or null for all; `SearchPage` reads it so the page and quick search cover the same spaces. */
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

/* THE SCROLL ROOT. The region below the header scrolls as ONE, edge to edge
 * (2026-09-28) — it used to be #main, inset by the chrome padding, so its
 * scrollbar sat inside the frame. Anything that observes or resets scroll
 * inside the shell (useScrollSpy's `root`, a jump-to-top) reads this id. */
export const SHELL_SCROLL_ROOT = '#shell-scroll'

/* The rails are sticky inside the one scroll region and scroll their own
 * overflow (`.shell-rail`, kol-components-workshop.css): exactly one region
 * tall, a seam toward the page, the chrome inset inside the seam.
 * overflow-x-hidden (2026-07-30): long tree rows must not scroll sideways. */
/* RESIZABLE RAILS (2026-09-30) — THE DS GESTURE, not a local one: `useDragResize` (the grab edge
 * SideNav and EditorShell wear — drag resizes, a click or a drag under the snap collapses, arrows
 * step, release near the default snaps back) and the `.kol-rail-grab` pill. Each rail has its own
 * token family (`kol-shell-nav` · `kol-shell-toc`, tokens in kol-framework.css) so the two never
 * drag together; width lasts the session (persistWidth off, the 2026-09-03 ruling). A collapse
 * from the grab is the shell's own "hide the rail" — the same state `[` / `]` toggle. */
const useRailGrab = (token, side, hide) => {
  const ref = useRef(null)
  const { collapsed, toggleCollapsed, grabProps } = useDragResize(ref, { token, side })
  useEffect(() => {
    if (!collapsed) return
    hide()
    toggleCollapsed() // un-stamp the hook's collapse — the shell's own state now holds it
    document.documentElement.style.removeProperty(`--${token}-w`) // it returns at the stylesheet width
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
      {/* the docs rail's filter (4.6): it narrows the tree under it; Escape clears it */}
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
  /* the map lives INSIDE MainColumn on purpose — validate:width W1 reads the
   * cap off this block and refuses a --kol-content-* cap anywhere else */
  const cap = {
    canvas: 'w-full max-w-[var(--kol-content-canvas)]',
    shell: 'w-full mx-auto max-w-[var(--kol-content-shell)]',
    none: 'w-full',
  }[width] ?? 'w-full max-w-[var(--kol-content-canvas)]'
  /* ONE space between a rail and the page: main pads the page ladder from a
   * rail's seam, only on a side that HAS a rail at this width. Pages never pad
   * themselves on x. */
  const pad = `${padStart ? 'lg:pl-[var(--kol-pad-section-x)]' : ''} ${padEnd ? 'xl:pr-[var(--kol-pad-section-x)]' : ''}`
  return (
  <main
    id="main"
    className={`shell-main w-full ${pad} ${fullHeight ? 'h-[100cqh] overflow-hidden flex flex-col' : ''}`}
  >
    {/* The cap lives HERE, on the CONTENT — not on the grid that holds the
      * rails. WHICH cap is the page's call — see ShellContentWidthContext.
      * Canvas stays left-anchored (never mx-auto — W4); shell is the frame step
      * and centres; none spans the track. `fullHeight` stays uncapped — it IS
      * the fill-the-viewport escape hatch (iframe embeds). */}
    {fullHeight
      ? children
      : <div className={`${cap} pt-6 md:pt-6 lg:pt-8 pb-16`}>{children}</div>
    }
  </main>
  )
}

/* `xl`, not `lg` — the grid only declares a third column at xl (gridCols
 * below). The breakpoint here and the one in gridCols are one decision and
 * must not be stated twice differently. */
const TocColumn = ({ children, grip, railRef }) => (
  <aside ref={railRef} aria-label="Table of contents" className="shell-rail shell-rail--toc kol-scroll-fade shell-sidebar-sticky hidden xl:block">
    {grip}
    {/* The width is the grid track (--kol-shell-toc-w). An empty rail still
      * holds its column (user ruling 2026-08-01): a rail that disappears
      * re-flows main and the same page ends up at two widths. */}
    <div className="w-full">{children}</div>
  </aside>
)

/* THE SHELL'S OWN SETTINGS, remembered per viewer (a convenience — a blocked
 * store just means the defaults). */
const SETTINGS_KEY = 'kol-workshop-settings'
const readSettings = () => {
  try { return JSON.parse(localStorage.getItem(SETTINGS_KEY) ?? '{}') ?? {} } catch { return {} }
}
const writeSettings = (next) => {
  try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(next)) } catch { /* private window */ }
}

/* A search item in either shape — the kol-search item (`title · kind · space ·
 * category · tags · headings · keywords · description · href`) or the search modal's
 * older row (`label · sectionLabel · …`). Both keep working. */
/* TIES TAKE TURNS (2026-11-05 — "chess" showed one icon row before All results): the engine breaks a tied score
 * alphabetically, so a flat cut of 12 gave six Chess organisms (`Chess …` sorts ahead of `chess-bishop`) every slot
 * the eighteen chess icons tied with. Inside one score the groups now take turns, each keeping its own order; a
 * stronger hit still outranks a weaker one, and the cut is the same 12. */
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

/* PAGES FIRST (his ruling 2026-11-20, plan W17.2: *"the pages have to be suggested before content within them"*): an item
 * carrying `within` is something found inside a page (an icon), not a page. Every page is listed before any of it; what
 * is inside pages follows, one heading per `within`, its best WITHIN_MAX rows, then one row to `withinHref?q=` (the full
 * catalog, the typed word carried over). */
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
    /* the search window's tab: the item's space */
    tab: item.space,
    highlights: highlights.title,
    /* `action` survives the reshape — a row may run a closure instead of going somewhere */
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
  /* the store is the truth — the rail keys write it directly, so a pref merges onto what is stored, never onto a stale copy */
  const setPref = (key, value) => setPrefs(() => { const next = { ...readSettings(), [key]: value }; writeSettings(next); return next })
  /* THE TWO BARS (WorkshopSettingsRailAndBars, kol-hq 2026-10-29 — user: *"we need ways to show hide these both and
   * individually"*, keys *"< top, > tabs, | both"*): persisted like navHidden / tocHidden; a hidden bar is not drawn, so
   * the scroll region below it takes its height */
  const topHidden = prefs.topHidden === true
  const tabsHidden = prefs.tabsHidden === true
  const setBars = (patch) => setPrefs(() => { const next = { ...readSettings(), ...patch }; writeSettings(next); return next })
  const [navCollapsed, setNavCollapsed] = useState(() => readSettings().navHidden === true)
  /* the left rail's third state — a strip of icons that opens on hover (see ShellNavColumn) */
  const navIcons = prefs.navIcons === true

  const [tocCollapsed, setTocCollapsed] = useState(() => readSettings().tocHidden === true)
  const navGrab = useRailGrab('kol-shell-nav', 'left', () => { setNavCollapsed(true); writeSettings({ ...readSettings(), navHidden: true }) })
  const tocGrab = useRailGrab('kol-shell-toc', 'right', () => { setTocCollapsed(true); writeSettings({ ...readSettings(), tocHidden: true }) })
  /* both rails fade where they clip — the head once scrolled, the foot while more lies below (kol-theme `.kol-scroll-fade`) */
  useScrollFade(navGrab.ref)
  useScrollFade(tocGrab.ref)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  /* ONE QUERY (user ruling 2026-08-01). The search modal's text used to live here
   * while tags lived in TagModeContext — two states, and therefore two
   * surfaces. Both facets are the context's now. The local pair survives ONLY
   * for a consumer mounting the shell without a TagModeProvider, where the
   * context is the inert fallback and every keystroke would no-op. */
  const tagMode = useTagMode()
  const [localOpen, setLocalOpen] = useState(false)
  const [localQuery, setLocalQuery] = useState('')

  const isSearchOpen = tagMode.isProvided ? tagMode.isOpen : localOpen
  const searchQuery = tagMode.isProvided ? tagMode.text : localQuery
  const setSearchQuery = tagMode.isProvided ? tagMode.setText : setLocalQuery
  const setIsSearchOpen = tagMode.isProvided
    ? (v) => (v ? tagMode.openTagMode() : tagMode.closeTagMode())
    : setLocalOpen
  /* CLOSE IS ONE CALL (WorkshopSearchCloseUndoneBySetText, kol-website
   * 2026-09-01). Close-and-clear was two: `setIsSearchOpen(false)` then
   * `setSearchQuery('')` — and on the provided path the second is
   * `tagMode.setText`, which force-opens, so both landed in one React batch
   * and the final state was OPEN. The scrim tap (and desktop click) was
   * undone in its own event; Escape only worked because the context's window
   * listener runs after and wins. `closeTagMode()` already resets `text`; the
   * trailing clear is only the local path's job. */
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

  /* a new page starts at the top of the one scroll region; a hash is the
   * browser's to resolve */
  /* BACK RETURNS TO WHERE YOU WERE (2026-10-01 — user: "'back' loses the place vertically in the
   * scroll … now I have to scroll and find my place"). Each history entry remembers its own
   * scroll offset; Back/Forward (POP) restores it, a fresh navigation still starts at the top.
   * The page may still be laying out when the entry returns (lazy walls, async demos), so the
   * restore is retried for a moment until the region is tall enough to reach the offset. */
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

  /* THE shortcut map. One list, rendered by the `S` modal, the rail's Shortcuts
   * tab AND bound by the handler below — a shortcut that isn't in this array
   * doesn't exist, so neither can drift from the bindings. The modal is AppHub's
   * (`CommandOverlay mode="shortcuts"`, WorkshopSettingsRailAndBars 2026-10-29) —
   * it was ShortcutsOverlay's flat sheet here. `?` still opens it. */
  /* FEWEST WORDS (the showcase review W16, 2026-09-30 — user: "shortcuts overlay, too wordy"):
   * a label names the thing the key does, nothing more. `\\` hides or shows both rails at once. */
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
  /* the handler binds once; the consumer's list and the fold state are read through refs */
  const shortcutsRef = useRef(shortcuts)
  shortcutsRef.current = shortcuts
  const foldedRef = useRef(false)

  useEffect(() => {
    const handleKeyDown = (e) => {
      /* never steal a key from a field the user is typing in */
      const t = e.target
      if (t?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName ?? '')) return
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setIsSearchOpen(true)
        return
      }
      /* settings is ⌘,: the window binds it itself (HubSettingsRail `onOpen`, 6.1) */
      if (e.metaKey || e.ctrlKey || e.altKey) return
      /* `/` is the left rail's filter (4.6, fxr's docs: "/" filters, ⌘K searches); with the rail away it is search */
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
        /* BOTH RAILS (W16): any rail showing → hide both; both hidden → show both */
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
        /* BOTH BARS, as `\\` does the rails: any bar showing → hide both; both hidden → show both */
        e.preventDefault()
        const s = readSettings()
        const hide = !(s.topHidden && s.tabsHidden)
        setBars({ topHidden: hide, tabsHidden: hide })
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault()
        foldedRef.current = !foldedRef.current
        window.dispatchEvent(new CustomEvent(RAIL_FOLD_EVENT, { detail: { collapsed: foldedRef.current } }))
      } else if (e.key === 't' || e.key === 'T') {
        /* THE WHOLE TREE (user 2026-10-02: *"C … is just about the visual tree per space, I was
         * talking about a shortcut to get the entire tree in any given view"*) */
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
  /* THE SPACE YOU ARE IN (2026-09-28). The rails are per space now — the left
   * rail used to render one stack on every route. The consumer gets the active
   * route and draws that space's rail; the same object reaches the default
   * right rail when it is a function. */
  const activeRoute = routes.find((r) => r.path && isActive(joinPath(r.path))) ?? null
  const effectiveTocContent = tocContent ?? (typeof defaultTocContent === 'function' ? defaultTocContent({ activeRoute }) : defaultTocContent)
  /* THE RAIL HOLDS ITS COLUMN, EMPTY OR NOT (user ruling 2026-08-01).
   *
   * This used to hunt for a way to tell whether the rail had real content, so
   * an empty one could collapse and hand its space back to main. That whole
   * question is now moot — and it was the wrong question. A rail that vanishes
   * on content-less routes means / renders at one main width and /foundations
   * at another: the layout becomes a property of the page's content instead of
   * the shell. The user caught it on the home page, where the TOC has no
   * headings to show.
   *
   * So the track is RESERVED whenever the viewport is wide enough and the user
   * has not collapsed it by hand. `hasToc` survives for ONE job — whether the
   * header offers a toggle at all — because a control that collapses an
   * already-empty rail is noise. Collapsing is still a user action, and a user
   * action is allowed to change the layout; content appearing is not. */
  const hasToc = Boolean(effectiveTocContent)
  const showNav = !navCollapsed
  const showToc = !tocCollapsed

  const layoutType = showNav && showToc ? 'nav-toc' : showNav ? 'nav' : showToc ? 'toc' : 'none'

  /* FIXED tracks, not `auto` — `auto` let an empty rail measure zero. Both
   * rails are the workshop shell's own pair (--kol-shell-nav-w ·
   * --kol-shell-toc-w, 256px each since 2026-09-28): the left used to read
   * --kol-sidenav-w, the draggable app sidenav's 264/320 ladder. */
  /* an icon rail's track is the framework's collapsed-rail width — the same strip, one token */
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

  // Adapt the old flat `routes` + callbacks to the DS ShellHeader API
  // (brand node · nav[{label,href,icon}] · isActive · onNavigate · actions slot).
  /* THE SCOPE (WorkshopSearchScope, kol-hq 2026-10-29): `scope` is 'all' · 'this' · the picked space ids, and it
   * replaces `limitToSpace` (an old `true` reads as 'this'). Search and the tab bar follow it; the active space's tab
   * always stays, so the page you are on never disappears. null = every space; a Pick with nothing ticked reads as This. */
  const scope = prefs.scope ?? (prefs.limitToSpace ? 'this' : 'all')
  const scopedIds = Array.isArray(scope) && scope.length ? scope : scope !== 'all' && activeRoute ? [activeRoute.id] : null
  const navItems = routes.filter((r) => !scopedIds || r === activeRoute || scopedIds.includes(r.id)).map((r) => ({
    label: r.label,
    href: r.path ? joinPath(r.path) : basePath,
    icon: r.icon,
  }))
  /* Prefix matching is the default, but a consumer can override it: a tab whose
   * href targets a CHILD page (Docs → /docs/shell-and-layout) must still light
   * up across the whole /docs prefix, which self-matching can't express. */
  const handleNavigate = (event, item) => {
    if (item.href) {
      event.preventDefault()
      navigate(item.href)
    }
  }
  /* `brand` takes any node — a consumer that isn't the workshop needs its own
   * wordmark, and brandLogoSrc only ever accepted an <img>. Falls back to the
   * logo-src form, then to the host's `siteMark` + `mark` pair (empty when not passed). */
  const brand = brandProp ?? (brandLogoSrc ? (
    <Link to={basePath} className="shell-header-logo flex items-center text-emphasis">
      <img src={brandLogoSrc} alt={brandLogoAlt} className="h-6 w-auto" />
    </Link>
  ) : (
    // Two wordmarks: KOLKRABBI holds the logo slot and links to the SITE home;
    // the second falls where the PAGE TEXT starts (the nav track + the page's
    // pad from the seam, less the header's 32px gap) and links to the shell root. The second is the drawn
    // WORKSHOP mark, or — with `brandLabel` (2026-09-28, user: "we might as well
    // just use right grotesk tight … when you land at ui.kolkrabbi.io … then it
    // could change with the site's navigation") — typed, naming the space.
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
  /* Consumer `actions` sit BEFORE the search trigger in row 1 — a showcase
   * needs its own controls (repo link, etc.) beside the shell's. */
  const searchTrigger = (
    <>
      {actions}
      <Tooltip label="Search">
        {/* `md` + full-ink nav (user re-rule 2026-08-09; repeals the 2026-08-01
          * lg ruling). The row law is unchanged: every header glyph on ONE
          * step, one variant — the step is just md now. */}
        <IconFrame name="search" variant="nav" size="md" onClick={() => setIsSearchOpen(true)} aria-label="Search" />
      </Tooltip>
      <Tooltip label="Settings">
        <IconFrame name="settings-01" variant="nav" size="md" onClick={() => setIsSettingsOpen(true)} aria-label="Settings" />
      </Tooltip>
    </>
  )

  /* THE ENGINE IS kol-search (2026-09-28) — the search modal ran a first-substring
   * match, so `atom` ranked AppHub first on a word in its description and only
   * one row lit its match. Ranked now, every hit highlighted, and a word that
   * names a category (`atom`) filters by it. The scope (settings) narrows quick
   * search to the spaces in view. */
  const searchIndex = useMemo(() => createIndex((searchItems ?? []).map(toSearchItem)), [searchItems])
  const quickScope = scopedIds ? { space: scopedIds } : {}
  /* a word that names a facet is read as its filter (`icons` → kind icon), which would hide the pages titled with it:
   * the same word as plain text finds them, and they lead (plan-2026-11-20 W17.2) */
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

  /* typed rows, the rail's shape (`type: 'switch'`) — the consumer's `settings` follow; the keys are the Shortcuts tab */
  const settingsSections = [
    { label: 'Layout', rows: [
      { id: 'top', label: 'Top bar', type: 'switch', on: !topHidden, onChange: (on) => setBars({ topHidden: !on }) },
      { id: 'tabs', label: 'Tab bar', type: 'switch', on: !tabsHidden, onChange: (on) => setBars({ tabsHidden: !on }) },
      { id: 'nav', label: 'Left rail', type: 'switch', on: !navCollapsed, onChange: (on) => { setNavCollapsed(!on); setPref('navHidden', !on) } },
      { id: 'nav-icons', label: 'Icons only', type: 'switch', on: navIcons, onChange: (on) => setPref('navIcons', on) },
      { id: 'toc', label: 'Right rail', type: 'switch', on: !tocCollapsed, onChange: (on) => { setTocCollapsed(!on); setPref('tocHidden', !on) } },
    ] },
    { label: 'Search', rows: [
      /* Pick starts from what was in view — This → the active space, All → every space */
      { id: 'scope', label: 'Scope', type: 'choice', value: Array.isArray(scope) ? 'pick' : scope,
        options: [{ value: 'all', label: 'All' }, { value: 'this', label: 'This' }, { value: 'pick', label: 'Pick' }],
        onChange: (v) => setPref('scope', v !== 'pick' ? v : scopedIds ?? routes.map((r) => r.id)) },
      ...(Array.isArray(scope) ? routes.map((r) => ({ id: `scope-${r.id}`, label: r.label, type: 'switch', on: scope.includes(r.id),
        onChange: (on) => setPref('scope', on ? [...scope, r.id] : scope.filter((id) => id !== r.id)) })) : []),
    ] },
    ...settings,
  ]
  /* the rail's reset: the theme (the rail's own), then the shell's settings back to their defaults */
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
            /* THE DOCS BAR (plan-2026-12-08-ds-owns-the-ui 4.6, kol-fxr's docs TopRail, his screenshot 2026-12-09): one bar,
             * 72 high. The mark, the space's name as a tag, the spaces as tabs, then the search field (it opens search,
             * ⌘K) and the actions. The rail keys `[` `]` and the settings window's Layout rows fold the rails */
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
                {/* THE BAR'S TOOLS ARE ONE GROUP, media's (his 2026-12-09): search, the host's own (`barTools`), settings, the
                  * mode. A joined icon ButtonGroup, each cell its own action; search opens the search window (⌘K) */}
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
                /* Both rails to ONE target state — independent `!p` flips made
                 * them oppose each other once the dock buttons had diverged
                 * them. Collapse if anything is open, else reopen both. */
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

          {/* ONE scroll region, edge to edge (see SHELL_SCROLL_ROOT). The chrome
            * inset pads the grid INSIDE it, so the scrollbar sits at the window
            * edge. A full-height page (embeds) locks it and fills it instead. */}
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

                  {/* Mounted on showToc alone — NOT on whether there is content
                    * to put in it. An empty TocColumn is the point: it holds
                    * the grid's third track so main keeps one width across
                    * every route (user ruling 2026-08-01). */}
                  {showToc && (
                    <TocColumn railRef={tocGrab.ref} grip={tocGrab.grab}>
                      {effectiveTocContent}
                    </TocColumn>
                  )}
              </div>
          </div>

          {/* `open`, not `isOpen` — the old prop name silently kept the drawer
            * shut, so there was no navigation at all below lg. */}
          <Rail
            open={isNavDrawerOpen}
            onClose={() => setIsNavDrawerOpen(false)}
          >
            {renderSidebar
              ? renderSidebar({ activeRoute, onNavigate: () => setIsNavDrawerOpen(false) })
              : <ShellRail routes={routes} basePath={basePath} onNavigate={() => setIsNavDrawerOpen(false)} />
            }
          </Rail>

          {/* The overlay owns no filtering — the shell holds the query and
            * feeds it results (the pre-0.12 API `isOpen/routes/items` matched
            * nothing, so ⌘K rendered an empty box and searchItems was dead).
            * Selecting routes to item.href; matchSearchItems is the engine's. */}
          <CommandOverlay
            open={isSearchOpen}
            onClose={closeSearch}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            results={searchResults}
            /* All, then a tab a space, as media's search has its kinds (his 2026-12-09): a row files under its item's `space` */
            tabs={searchTabs.length > 2 ? searchTabs : undefined}
            /* an empty search modal opens on the space table, not a blank box */
            suggestions={navItems.map((n) => ({ id: `space:${n.href}`, label: n.label, href: n.href, icon: 'arrow-right', group: 'Spaces' }))}
            /* THE EXPANDED BODY (user ruling 2026-08-01). The tag browser is
             * not a sibling overlay — it is this search modal's second state. Enter
             * commits the query and swaps the result rows for the full body;
             * committed tags ride along as chips on the same query. */
            expanded={tagMode.isProvided && tagMode.expanded}
            /* ENTER OPENS THE RESULTS PAGE (2026-09-28, user: "you would then have
             * the option of pressing enter … which would take you to the shared
             * index search results page … instead of another weird nested
             * overlay"). The page keeps the query in its URL, so Back returns to
             * it. Without a `searchPath` Enter keeps the older in-place browser. */
            onExpand={searchPath ? openResultsPage : () => tagMode.setExpanded?.(true)}
            enterLabel={searchPath ? `All results for “${searchQuery.trim()}”` : undefined}
            /* ⌘ENTER AND THE FOOTER LINK open the results page (2026-10-01); plain Enter opens
             * the highlighted row and only falls through to the page when nothing matched. */
            onOpenResults={searchPath ? openResultsPage : undefined}
            resultsLabel={`All results for “${searchQuery.trim()}”`}
            chips={tagMode.isProvided ? tagMode.activeTags : []}
            onRemoveChip={tagMode.removeTag}
            placeholder="Search…"
            onSelect={(item) => {
              /* `action` before `href`: not every hit is a destination. A tag
               * row FILTERS the same query and the search modal STAYS OPEN — closing
               * it was the behaviour that forced tags into a second overlay.
               * Only a destination dismisses. */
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

          {/* `S` — AppHub's shortcuts modal: the ⌘K overlay with no field, the map's sections as open folds */}
          <CommandOverlay open={isShortcutsOpen} mode="shortcuts" shortcuts={SHORTCUTS} currentPath={location.pathname} onClose={() => setIsShortcutsOpen(false)} />

          {/* THE WHOLE TREE, FROM ANY PAGE (`T`, 2026-10-02): every space's rail side by side, every
            * fold open, over the page like the search modal. Each column is the consumer's own rail
            * for that space (`renderSidebar`) drawn in the `full` rail mode, so it cannot list
            * anything the rails do not. A row closes the sheet and goes there. */}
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

          {/* THE SHELL'S SETTINGS ARE THE HUB'S RAIL (WorkshopSettingsRailAndBars, kol-hq 2026-10-29 — user: *"studio-hub
            * settings have tabs … this should be implemented on workshop as well"*): kol-shell's HubSettingsRail, the one
            * AppHub opens — Settings · Shortcuts · About · Docs, the theme toggle and reset in the footer. It was
            * kol-component's SettingsPanel with a Keys section of its own. */}
          <HubSettingsRail
            open={isSettingsOpen}
            onOpen={() => setIsSettingsOpen(true)}
            onClose={() => setIsSettingsOpen(false)}
            sections={settingsSections}
            app={app}
            shortcuts={SHORTCUTS}
            onReset={resetSettings}
            /* THE WINDOW, NOT THE RAIL (4.7, his 2026-12-09 on fxr's settings window: "not this but this"): the same tabs
             * and rows in kol-fxr's window form, with its Display section (Mode, Style) */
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

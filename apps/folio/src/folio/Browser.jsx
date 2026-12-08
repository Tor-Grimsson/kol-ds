/* FOLIO'S FRAME (plan-2026-12-06-folio-in-kolbox W1.1): kolbox's file browser, as fxr's Home draws it (kol-fxr
   src/editor/pages/Home.jsx, ui/HomeRail.jsx, home/BrowserTopBar.jsx), from KOL's parts: CatalogPage `browser` (the
   window), Rail `docked` (240, its edge line), TreeRow `list` sm (the places), Breadcrumb lg (the top bar's path).
   Folio's places are the library's: All books, Continue reading, the seven shelves, each with its count.
   `place`: the lit row ('all', 'reading', a shelf id); `crumbs`: the top bar's path; `actions`: the top bar's right;
   `rail`: a node in place of the places (the reader's contents); `bar`: false draws no top bar (the writer has its own).
   The search field filters the library in place (`?q=`, from any screen); ⌘K opens the search over every text. */
import { useMemo, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CatalogPage } from '@kolkrabbi/kol-shell'
import { Avatar, Breadcrumb, Button, Input, Menu, MenuTrigger, NavRow, Rail, ShortcutsOverlay } from '@kolkrabbi/kol-component'
import { SHELVES, VOLUMES } from './shelf'
import { SearchOverlay, SettingsMenu, useKolboxScope, useSearchKey } from './Chrome'
import { Mark } from './parts'
import { useSettings, useSKey } from './settings'

/* the books this browser has opened and not finished, newest first (the Continue reading place) */
export function useReading() {
  const { reading } = useSettings()
  return useMemo(() => {
    const byBook = new Map()
    for (const v of VOLUMES) for (const d of v.chapters) byBook.set(d.key, v)
    const seen = new Map()
    Object.entries(reading).filter(([key, r]) => byBook.has(key) && r.pct < 95).sort((a, b) => b[1].at - a[1].at)
      .forEach(([key, r]) => { const b = byBook.get(key); if (!seen.has(b.id)) seen.set(b.id, { book: b, key, ...r }) })
    return [...seen.values()]
  }, [reading])
}

const KEYS = [{ label: 'Search every text', combo: '⌘K' }, { label: 'This list', combo: 'S, or ⌥S while writing' }, { label: 'Settings', combo: ',' }, { label: 'Close a panel or overlay', combo: 'Esc' }, { label: 'In the editor: bold, italic, link, save', combo: '⌘B ⌘I ⌘K ⌘S' }, { label: 'In the editor: the format menu', combo: 'right-click a selection' }]

/* the Rail's head: Folio's mark and name, a menu of what is not a place (fxr's Home head, without the bell) */
function Head({ onKeys }) {
  const navigate = useNavigate()
  const { theme } = useSettings()
  return (
    <div className="flex h-12 items-center gap-2 px-2" data-rail-header>
      <Menu aria-label="Folio" rootClassName="flex min-w-0 flex-1" minWidth={224} offset={4} onSelect={(r) => r.run?.()}
        groups={[[{ label: 'New document', icon: 'plus', run: () => navigate('/new') }, { label: 'Landing', icon: 'home', run: () => navigate('/landing') }], [{ label: 'Shortcuts', shortcut: 'S', run: onKeys }]]}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} size="lg" chevron leading={<Avatar size="24" ring initial={<span className={theme === 'dark' ? 'invert' : ''}><Mark size={16} /></span>} />} {...props} className="w-full min-w-0 justify-start!">
            <span className="text-document">Folio</span>
          </MenuTrigger>
        )} />
    </div>
  )
}

/* the top bar (fxr's BrowserTopBar): 49 high, the path at the left 32 in, the actions at the right */
function TopBar({ crumbs, actions }) {
  return (
    <header className="flex h-[49px] shrink-0 items-center gap-4 px-8 max-md:px-4" data-browser-top-bar>
      <Breadcrumb size="lg" items={crumbs} className="min-w-0 flex-1" />
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  )
}

export default function FolioBrowser({ place, crumbs = [], actions, rail, bar = true, children }) {
  const s = useSettings()
  useKolboxScope(s.theme)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const q = params.get('q') ?? ''
  const [searching, setSearching] = useState(false)
  useSearchKey(setSearching)
  const [keys, setKeys] = useState(false)
  useSKey(() => setKeys((o) => !o))
  const reading = useReading()
  const settingsAt = useRef(null)

  const count = (id) => VOLUMES.filter((b) => b.shelf === id).length
  const go = (to) => navigate(to)
  /* typing anywhere lands on the library with the words; on the library it filters in place */
  const onSearch = (value) => {
    const next = new URLSearchParams(location.pathname === '/' ? params : undefined)
    if (value) next.set('q', value); else next.delete('q')
    navigate({ pathname: '/', search: next.toString() ? `?${next}` : '' }, { replace: location.pathname === '/' })
  }
  const places = [
    { id: 'all', icon: 'library', label: 'All books', count: VOLUMES.length, to: '/' },
    { id: 'reading', icon: 'bookmark', label: 'Continue reading', count: reading.length || null, to: '/?place=reading' },
  ]

  return (
    <div className="h-dvh overflow-hidden" data-folio-browser>
    <CatalogPage browser sidebar={(
      <Rail mode="docked" side="left" aria-label="Library" header={<Head onKeys={() => setKeys(true)} />}
        footer={(
          <div ref={settingsAt} className="relative flex h-12 items-center gap-2 px-3 before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-border" data-rail-foot>
            <SettingsMenu reading={place === 'document'} placement="top-start" />
            <Button variant="kolbox" iconOnly="command" aria-label="Shortcuts" onClick={() => setKeys(true)} className="ml-auto" />
          </div>
        )}>
        <div className="flex flex-col gap-1 px-2 pb-3">
          <Input variant="kolbox" size="md" preset="rail" iconLeft="search" type="search" placeholder="Search" aria-label="Search the library" value={q}
            onChange={(e) => onSearch(e.target.value)} className="mb-1.5 [--kol-input-r:var(--kol-radius-8)] [--kol-input-icon:24px]" />
          {rail ?? (
            <>
              {places.map((p) => <NavRow key={p.id} icon={p.icon} label={p.label} count={p.count} selected={place === p.id} onClick={() => go(p.to)} />)}
              <p className="kol-ui-help px-2 pb-1 pt-4 text-muted">Shelves</p>
              {SHELVES.map((sh) => <NavRow key={sh.id} icon="folder" label={sh.label} count={count(sh.id)} selected={place === sh.id} onClick={() => go(`/?shelf=${sh.id}`)} />)}
            </>
          )}
        </div>
      </Rail>
    )}>
      {bar && <TopBar crumbs={crumbs} actions={actions} />}
      {children}
      <SearchOverlay open={searching} onClose={() => setSearching(false)} />
      {keys && <ShortcutsOverlay variant="kolbox" shortcuts={KEYS} onClose={() => setKeys(false)} />}
    </CatalogPage>
    </div>
  )
}

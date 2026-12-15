import { accountOf, addressOf, isHome, isListedShelf, listedPlaces, ownPlaces, trailOf } from './features.js'
import { Fragment, useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { CatalogPage } from '@kolkrabbi/kol-shell'
import { Avatar, Breadcrumb, Button, HomeRail, Menu, MenuTrigger, NavRow, Rail, RailHeader, Tooltip } from '@kolkrabbi/kol-component'
import { SHELVES, VOLUMES } from './shelf.js'
import { useNarrow, useShell } from './Shell.jsx'
import { Mark } from './parts.jsx'
import { setSettings, useSettings } from './settings.js'
import { useFolioSearch } from './search.js'

const MARK = (size) => <Mark size={size} />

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

export function Head({ onKeys }) {
  const navigate = useNavigate()
  const { theme } = useSettings()
  if (!useNarrow()) return null
  return (
    <div className="flex h-12 items-center gap-2 px-2" data-rail-header>
      <Menu aria-label="Folio" rootClassName="flex min-w-0 flex-1" minWidth={224} offset={4} onSelect={(r) => r.run?.()}
        groups={[[{ label: 'Library', icon: 'library', run: () => navigate('/') }, { label: 'New document', icon: 'plus', run: () => navigate('/new') }, { label: 'Landing', icon: 'home', run: () => navigate('/landing') }], [{ label: 'Shortcuts', shortcut: 'S', run: onKeys }]]}
        trigger={({ open, props }) => (
          <MenuTrigger open={open} size="sm" chevron leading={<Avatar size="24" ring initial={<Mark size={16} />} />} {...props} className="w-full min-w-0 justify-start!">
            <span className="kol-ui-document">Folio</span>
          </MenuTrigger>
        )} />
      <Tooltip label={theme === 'dark' ? 'Switch to light' : 'Switch to dark'}>
        <Button size="sm" iconOnly="mode-toggle-01" aria-label={theme === 'dark' ? 'Switch to light' : 'Switch to dark'} onClick={() => setSettings({ theme: theme === 'dark' ? 'light' : 'dark' })} className="shrink-0" />
      </Tooltip>
    </div>
  )
}

function TopBar({ crumbs, actions }) {
  return (
    <header className="flex h-[49px] shrink-0 items-center gap-4 px-8 max-md:px-4" data-browser-top-bar>
      <Breadcrumb items={crumbs} className="min-w-0 flex-1" />
      <div className="flex shrink-0 items-center gap-2">{actions}</div>
    </header>
  )
}

function PlaceRail({ place, trail }) {
  const navigate = useNavigate()
  const rows = (list, nested) => list.map((p) => (
    <Fragment key={p.path ?? p.label}>
      <NavRow size={nested ? 'xs' : 'sm'} className={nested ? 'pl-6' : ''} label={p.label} selected={trail.at(-1) === p} onClick={() => navigate(addressOf(p))} />
      {p.children && rows(p.children, true)}
    </Fragment>
  ))
  return (
    <Rail mode="docked" side="left" aria-label={place.label} header={<RailHeader docked title={place.label} />}>
      <div className="flex flex-col gap-1 px-2 pb-3">{rows(place.children)}</div>
    </Rail>
  )
}

function LibraryRail({ place, trail, children }) {
  const s = useSettings()
  const { openKeys, openSettings } = useShell()
  const navigate = useNavigate()
  const reading = useReading()
  const find = useFolioSearch({ recent: reading })

  const count = (id) => VOLUMES.filter((b) => b.shelf === id).length
  const starredCount = VOLUMES.filter((b) => s.starred?.[b.id]).length
  const places = [
    { id: 'all', icon: 'library', label: 'All books', count: VOLUMES.length, to: '/' },
    { id: 'reading', icon: 'bookmark', label: 'Continue reading', count: reading.length || null, to: '/?place=reading' },
    { id: 'starred', icon: 'star', label: 'Starred', count: starredCount || null, to: '/?place=starred' },
  ]
  const row = (p, parent) => {
    const open = !!p.children && trail.includes(p)
    return {
      id: `${parent ?? ''}/${p.id ?? p.path ?? p.label}`, icon: p.icon, label: p.label, count: p.shelf ? count(p.shelf) : undefined,
      selected: p.shelf ? place === p.shelf : trail.at(-1) === p, open, onClick: () => navigate(addressOf(p)),
      children: p.children?.map((c) => row(c, p.id ?? p.label)),
    }
  }
  const shelves = SHELVES.filter((sh) => !isListedShelf(sh.id))
  const panels = [{ label: 'Shortcuts', shortcut: 'S', run: openKeys }, { label: 'Settings…', shortcut: '⌘,', run: openSettings }]

  return (
    <HomeRail title="Folio" mark={MARK} starred={null}
      homeMenu={[
        [{ label: 'Library', icon: 'library', run: () => navigate('/') }, { label: 'New document', icon: 'plus', run: () => navigate('/new') }, { label: 'Landing', icon: 'home', run: () => navigate('/landing') }],
        panels,
      ]}
      headAction={{ icon: 'mode-toggle-01', label: s.theme === 'dark' ? 'Switch to light' : 'Switch to dark', onClick: () => setSettings({ theme: s.theme === 'dark' ? 'light' : 'dark' }) }}
      account={accountOf()} accountMenu={[panels]}
      {...find.field}
      items={[
        ...places.map(({ to, ...p }) => ({ ...p, selected: place === p.id, onClick: () => navigate(to) })),
        ...ownPlaces().map((p) => row(p)),
        { id: 'settings', icon: 'nav-settings', label: 'Settings', onClick: openSettings },
      ]}
      groups={[
        { id: 'shelves', label: 'Shelves', items: shelves.map((sh) => ({ id: sh.id, icon: 'folder', label: sh.label, count: count(sh.id), selected: place === sh.id, onClick: () => navigate(`/?shelf=${sh.id}`) })) },
        ...(listedPlaces().length ? [{ id: 'pages', label: 'Pages', items: listedPlaces().map((p) => row(p)) }] : []),
      ]}>
      {children}
    </HomeRail>
  )
}

export default function FolioBrowser({ place, crumbs = [], actions, rail, bar = true, children }) {
  const { pathname } = useLocation()
  const narrow = useNarrow()
  const trail = place ? [] : trailOf(pathname)
  const sidebar = narrow || isHome(pathname) ? <LibraryRail place={place} trail={trail}>{rail}</LibraryRail>
    : rail ? <Rail mode="docked" side="left" aria-label="Book"><div className="flex flex-col gap-1 px-2 pb-3 pt-2">{rail}</div></Rail>
      : trail[0]?.children ? <PlaceRail place={trail[0]} trail={trail} /> : null

  return (
    <div className="h-dvh overflow-hidden" data-folio-browser>
      <CatalogPage browser sidebar={sidebar}>
        {bar && <TopBar crumbs={crumbs} actions={actions} />}
        {children}
      </CatalogPage>
    </div>
  )
}

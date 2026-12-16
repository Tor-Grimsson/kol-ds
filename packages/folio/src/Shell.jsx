import { createContext, useCallback, useContext, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { Menu, RailSwitcher, ShortcutsOverlay, useMediaQuery } from '@kolkrabbi/kol-component'
import { SearchOverlay, SettingsWindow, useKolboxScope, useSearchKey } from './Chrome.jsx'
import { addressOf, isHome, switcherPlaces, trailOf } from './features.js'
import { Mark } from './parts.jsx'
import { takeTheme, useSKey } from './settings.js'
import { useTheme } from '@kolkrabbi/kol-framework/src/theme.js'
import { findDoc } from './shelf.js'

const KEYS = [{ label: 'Search every text', combo: '⌘K' }, { label: 'This list', combo: 'S, or ⌥S while writing' }, { label: 'Settings', combo: '⌘,' }, { label: 'Show or hide the switcher', combo: '\\' }, { label: 'Close a panel or overlay', combo: 'Esc' }, { label: 'In the editor: bold, italic, link, save', combo: '⌘B ⌘I ⌘K ⌘S' }, { label: 'In the editor: the format menu', combo: 'right-click a selection' }]

const ShellContext = (globalThis[Symbol.for('@kolkrabbi/kol-folio/ShellContext')] ??= createContext(null))
export const useShell = () => useContext(ShellContext)
export const useNarrow = () => useMediaQuery('(max-width: 767px)')

export function useIsDocument() {
  const [, collection, ...id] = useLocation().pathname.split('/')
  try { return !!findDoc(decodeURIComponent(collection), id.map(decodeURIComponent).join('/')) } catch { return false }
}

/**
 * Shell — Folio's frame around every route: the switcher on every screen but Home, the main menu its mark opens, and
 * search, settings and the shortcuts, once. A screen puts its own menus in the main menu through `useShell().menus`.
 */
export default function Shell() {
  const navigate = useNavigate()
  const { pathname, search } = useLocation()
  const { theme, setTheme, toggle: toggleTheme } = useTheme()
  useKolboxScope()
  useLayoutEffect(() => { const carried = takeTheme(); if (carried) setTheme(carried) }, []) // eslint-disable-line react-hooks/exhaustive-deps
  const narrow = useNarrow()
  const isDocument = useIsDocument()
  const [searching, setSearching] = useState(false)
  const [settings, setSettingsOpen] = useState(false)
  const [keys, setKeys] = useState(false)
  const [menu, setMenu] = useState(false)
  const [hidden, setHidden] = useState(false)
  const mark = useRef(null)
  const menus = useRef([])
  const openKeys = useCallback(() => { if (dispatchEvent(new Event('kol:show-shortcuts', { cancelable: true }))) setKeys((o) => !o) }, [])
  useSearchKey(setSearching)
  useSKey(openKeys)
  useSKey(() => setHidden((h) => !h), ['Backslash'])

  const shell = useMemo(() => ({ menus, openKeys, openSettings: () => setSettingsOpen(true) }), [openKeys])
  const switcher = !isHome(pathname) && !narrow && !hidden && !new URLSearchParams(search).has('pane')
  const places = switcherPlaces()
  const lit = isDocument ? undefined : places.find((p) => p === trailOf(pathname)[0])

  return (
    <ShellContext.Provider value={shell}>
      <div className="flex h-dvh overflow-hidden" data-folio-shell>
        {switcher && (
          <RailSwitcher ref={mark} mark={<Mark size={18} />} markOpen={menu} onMark={() => setMenu((o) => !o)} value={lit && (lit.id ?? lit.path)}
            items={[{ value: 'home', icon: 'home-01', label: 'Home', to: '/' }, ...places.map((p) => ({ value: p.id ?? p.path, icon: p.icon ?? 'file', label: p.label, to: addressOf(p) }))]}
            foot={[{ value: 'settings', icon: 'nav-settings', label: 'Settings', onClick: shell.openSettings }]}
            onSelect={(r) => navigate(r.to)} />
        )}
        <Menu aria-label="Main menu" anchor={mark} open={menu && switcher} onClose={() => setMenu(false)} placement="right-start" onSelect={(r) => { setMenu(false); r.run?.() }}
          groups={[
            [{ label: 'Home', icon: 'home-01', run: () => navigate('/') }, { label: 'New document', icon: 'plus', run: () => navigate('/new') }, { label: 'Search', icon: 'search', shortcut: '⌘K', run: () => setSearching(true) }],
            ...(menus.current.length ? [menus.current.map((m) => ({ label: m.label, submenu: m.groups }))] : []),
            [{ label: 'Shortcuts', shortcut: 'S', run: openKeys }, { label: theme === 'dark' ? 'Switch to light' : 'Switch to dark', run: toggleTheme }, { label: 'Settings…', shortcut: '⌘,', run: shell.openSettings }],
          ]} />
        <div className="h-full min-w-0 flex-1"><Outlet /></div>
      </div>
      <SearchOverlay open={searching} onClose={() => setSearching(false)} />
      <SettingsWindow open={settings} onOpen={() => setSettingsOpen(true)} onClose={() => setSettingsOpen(false)} keys={KEYS} />
      {keys && <ShortcutsOverlay variant="search" shortcuts={KEYS} onClose={() => setKeys(false)} />}
    </ShellContext.Provider>
  )
}

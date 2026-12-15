import { useState } from 'react'
import KOL_DS_FAVICON from '@kolkrabbi/kol-identity/svg/kol-ds/kol-ds-favicon.svg?url'
import { NavRail, Menu, MenuTrigger } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import '@kolkrabbi/kol-workshop'

export const frame = 520

export const variants = ['app', 'site', 'workshop', 'top']

function TopPreview() {
  const [view, setView] = useState('Specimen')
  const views = ['Specimen', 'Grid', 'Sheet']
  return (
    <NavRail variant="top" logomark={{ svgUrl: KOL_DS_FAVICON, title: 'Lab' }} onNavigate={() => {}}
      actions={<Menu align="end" items={views.map((v) => ({ label: v, current: v === view, onClick: () => setView(v) }))}
        trigger={({ open, props }) => <MenuTrigger open={open} {...props}>{view}</MenuTrigger>} />} />
  )
}

const ITEMS = [
  { icon: 'layers', path: '/library', label: 'Library' },
  { icon: 'desktop', path: '/chrome', label: 'Chrome', sub: [
    { icon: 'desktop', path: '/editor', label: 'Editor' },
    { icon: 'globe', path: '/labs', label: 'Labs', sub: [
      { icon: 'filter', path: '/labs/effects', label: 'Effects', sub: [
        { icon: 'drop', path: '/labs/effects/halftone', label: 'Halftone' },
        { icon: 'brightness', path: '/labs/effects/scanline', label: 'Scanline' },
      ] },
      { icon: 'layers', path: '/labs/generative', label: 'Generative', sub: [{ icon: 'grid', path: '/labs/generative/noise', label: 'Noise' }] },
    ] },
    { icon: 'refresh', path: '/randomiser', label: 'Randomiser' },
  ] },
]
const WORKSHOP_ROUTES = [
  { path: '', label: 'Home', icon: 'home-01' },
  { path: 'library', label: 'Library', icon: 'book-open', children: [{ path: 'components', label: 'Components' }, { path: 'sets', label: 'Sets' }] },
  { path: 'docs', label: 'Docs', icon: 'file' },
]

const NAV_TREE = [
  { id: 'home', label: 'Home', to: '/', icon: 'home-01' },
  {
    id: 'library', label: 'Library', icon: 'book-open',
    pages: [
      { to: '/components/button', label: 'Button' },
      { to: '/components/badge', label: 'Badge' },
      { label: 'Chrome', children: [
        { to: '/components/nav-rail', label: 'NavRail' },
        { to: '/components/theme-toggle', label: 'ThemeToggle' },
      ] },
    ],
  },
  { id: 'icons', label: 'Icons', to: '/icons', icon: 'grid' },
  { id: 'surface', label: 'Surface', pages: [] },
  { id: 'grid-on', label: 'Grid', icon: 'grid-horizontal', onSelect: () => {}, active: true },
  { id: 'rows-on', label: 'Rows', icon: 'rows', onSelect: () => {} },
]

export default function NavRailPreview({ variant = 'app' }) {
  const [path, setPath] = useState(variant === 'site' ? '/components/nav-rail' : '/')
  if (variant === 'top') return <TopPreview />
  if (variant === 'workshop') {
    return (
      <div className="relative h-80 w-60 overflow-hidden rounded-[var(--kol-radius-sm)] border border-fg-12">
        <NavRail preset="workshop" routes={WORKSHOP_ROUTES} basePath="/workshop" label="Workshop" onNavigate={() => {}} />
      </div>
    )
  }
  if (variant === 'site') {
    return (
      <div className="relative h-80 w-60 overflow-hidden rounded-[var(--kol-radius-sm)] border border-fg-12 [&_.kol-sidenav]:static [&_.kol-sidenav]:h-full">
        <NavRail preset="site" navTree={NAV_TREE} currentPath={path} onNavigate={(e, to) => setPath(to)} />
      </div>
    )
  }
  return (
    <>
      <NavRail preset="app" items={ITEMS} bottomItems={[{ icon: 'image', path: '#media', label: 'Media' }, { icon: 'user', path: '#sign-in', label: 'Sign in' }, { icon: 'settings-01', path: '/settings', label: 'Settings' }]} logomark={{ svgUrl: KOL_DS_FAVICON, title: 'Studio' }} currentPath={path} onNavigate={setPath} iconComponent={IconLoader} />
      <p className="kol-mono-14 text-meta" style={{ padding: '24px 24px 24px 88px' }}>{path}</p>
    </>
  )
}

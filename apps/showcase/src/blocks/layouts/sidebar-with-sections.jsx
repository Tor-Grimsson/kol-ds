import { useState } from 'react'
import { Skeleton, Tree } from '@kolkrabbi/kol-component'
import { AppShell } from '@kolkrabbi/kol-shell'

export const text = 'A rail with its places in named sections and a file tree under them, that slides over the page on a phone.'

const FILES = [
  { id: 'brand', label: 'Brand', children: [
    { id: 'logo', label: 'logo.svg' },
    { id: 'colours', label: 'colours.pdf' },
  ] },
  { id: 'site', label: 'Site', children: [
    { id: 'home', label: 'home.fig' },
    { id: 'about', label: 'about.fig' },
  ] },
  { id: 'notes', label: 'notes.md' },
]

const GROUPS = [
  { label: 'Places', items: [
    { icon: 'clock', path: '/recent', label: 'Recent' },
    { icon: 'folder', path: '/', label: 'All files', count: 128 },
    { icon: 'share', path: '/shared', label: 'Shared', count: 12 },
    { icon: 'star', path: '/starred', label: 'Starred' },
  ] },
  { label: 'Tags', items: [
    { icon: 'tag', path: '/design', label: 'Design', count: 24 },
    { icon: 'tag', path: '/research', label: 'Research', count: 9 },
  ] },
  { label: 'Folders', content: <Tree items={FILES} defaultOpen={['brand']} size="md" /> },
]

const PAGES = GROUPS.flatMap((g) => g.items ?? [])

export default function SidebarWithSections() {
  const [path, setPath] = useState('/')
  return (
    <AppShell
      groups={GROUPS}
      logomark={{ svgUrl: '/identity/kol-ds/kol-ds-logomark.svg', title: 'Files' }}
      currentPath={path}
      onNavigate={setPath}
      defaultOpen
      touch="drawer"
    >
      <div className="flex flex-col gap-6 p-8">
        <h1 className="kol-ui-title m-0 text-emphasis">{PAGES.find((p) => p.path === path)?.label}</h1>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-square rounded-[var(--kol-radius-12)]" />)}
        </div>
      </div>
    </AppShell>
  )
}

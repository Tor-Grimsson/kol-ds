import { useState } from 'react'
import { Skeleton } from '@kolkrabbi/kol-component'
import { AppShell } from '@kolkrabbi/kol-shell'

export const text = 'An app rail that rests as a column of icons, opens to show their names, and on a phone comes in from a button.'

const FILES = [
  { path: '/files/recent', label: 'Recent' },
  { path: '/files/shared', label: 'Shared' },
]

const GROUPS = [
  { label: 'Workspace', items: [
    { icon: 'home', path: '/', label: 'Home' },
    { icon: 'inbox', path: '/inbox', label: 'Inbox' },
    { icon: 'folder', path: '/files', label: 'Files', sub: FILES },
  ] },
  { label: 'Team', items: [
    { icon: 'calendar', path: '/calendar', label: 'Calendar' },
    { icon: 'users', path: '/people', label: 'People' },
  ] },
]

const BOTTOM = [{ icon: 'nav-settings', path: '/settings', label: 'Settings' }]

const ACCOUNT = { name: 'Ada Berg', detail: 'ada@acme.example', initial: 'A', items: [{ label: 'Profile', icon: 'user' }, { divider: true }, { label: 'Sign out', tone: 'danger' }] }

const PAGES = [...GROUPS.flatMap((g) => g.items), ...FILES, ...BOTTOM]

export default function SidebarToIcons() {
  const [path, setPath] = useState('/')
  const page = PAGES.find((i) => i.path === path)
  return (
    <AppShell
      appName="Acme"
      groups={GROUPS}
      bottomItems={BOTTOM}
      account={ACCOUNT}
      logomark={{ svgUrl: '/identity/kol-ds/kol-ds-logomark.svg', title: 'Acme' }}
      currentPath={path}
      onNavigate={setPath}
      touch="drawer"
    >
      <div className="flex flex-col gap-6 p-8">
        <h1 className="kol-ui-title m-0 text-emphasis">{page?.label}</h1>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Skeleton className="h-32 rounded-[var(--kol-radius-12)]" />
          <Skeleton className="h-32 rounded-[var(--kol-radius-12)]" />
          <Skeleton className="h-32 rounded-[var(--kol-radius-12)]" />
        </div>
        <Skeleton className="h-64 rounded-[var(--kol-radius-12)]" />
      </div>
    </AppShell>
  )
}

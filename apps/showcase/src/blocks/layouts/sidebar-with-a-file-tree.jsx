import { useState } from 'react'
import { Badge, Skeleton, Tree } from '@kolkrabbi/kol-component'
import { AppShell } from '@kolkrabbi/kol-shell'

export const text = 'A rail with the files that changed, each with its status letter, over the whole project as a tree whose folders open in place.'

const letter = (status) => <Badge variant="secondary" size="sm">{status}</Badge>

const CHANGES = [
  { icon: 'file', path: '/changes/README.md', label: 'README.md', trailing: letter('M') },
  { icon: 'file', path: '/changes/api/hello/route.ts', label: 'api/hello/route.ts', trailing: letter('U') },
  { icon: 'file', path: '/changes/app/layout.tsx', label: 'app/layout.tsx', trailing: letter('M') },
]

const FILES = [
  { id: 'app', label: 'app', children: [
    { id: 'app/layout.tsx', label: 'layout.tsx' },
    { id: 'app/page.tsx', label: 'page.tsx' },
  ] },
  { id: 'components', label: 'components', children: [
    { id: 'components/ui', label: 'ui', children: [
      { id: 'components/ui/button.tsx', label: 'button.tsx' },
      { id: 'components/ui/card.tsx', label: 'card.tsx' },
    ] },
    { id: 'components/header.tsx', label: 'header.tsx' },
    { id: 'components/footer.tsx', label: 'footer.tsx' },
  ] },
  { id: 'lib', label: 'lib', children: [{ id: 'lib/utils.ts', label: 'utils.ts' }] },
  { id: 'public', label: 'public', children: [{ id: 'public/favicon.ico', label: 'favicon.ico' }] },
  { id: '.eslintrc.json', label: '.eslintrc.json' },
  { id: '.gitignore', label: '.gitignore' },
  { id: 'next.config.js', label: 'next.config.js' },
  { id: 'tailwind.config.js', label: 'tailwind.config.js' },
  { id: 'package.json', label: 'package.json' },
  { id: 'README.md', label: 'README.md' },
]

export default function SidebarWithAFileTree() {
  const [at, setAt] = useState('components/ui/button.tsx')
  return (
    <AppShell
      groups={[
        { label: 'Changes', items: CHANGES },
        { label: 'Files', content: <Tree items={FILES} defaultOpen={['components', 'components/ui']} selected={at} onSelect={(file) => setAt(file.id)} size="md" guides /> },
      ]}
      currentPath={at}
      onNavigate={setAt}
      defaultOpen
      touch="drawer"
    >
      <div className="flex flex-col gap-6 p-8">
        <h1 className="kol-ui-title m-0 text-emphasis">{at.replace('/changes/', '')}</h1>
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

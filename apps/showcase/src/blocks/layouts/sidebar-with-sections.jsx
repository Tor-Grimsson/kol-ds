import { useState } from 'react'
import { Button, LabeledControlSection, NavRow, Rail, RailHeader, Skeleton, Tree, useMediaQuery } from '@kolkrabbi/kol-component'

export const text = 'A rail with its places in named sections and a file tree under them, that slides over the page on a phone.'

const PLACES = [
  { id: 'recent', icon: 'clock', label: 'Recent' },
  { id: 'all', icon: 'folder', label: 'All files', count: 128 },
  { id: 'shared', icon: 'share', label: 'Shared', count: 12 },
  { id: 'starred', icon: 'star', label: 'Starred' },
]

const TAGS = [
  { id: 'design', icon: 'tag', label: 'Design', count: 24 },
  { id: 'research', icon: 'tag', label: 'Research', count: 9 },
]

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

function Sections({ at, onPick }) {
  return (
    <div className="flex flex-col gap-6">
      <LabeledControlSection variant="rail" label="Places">
        <nav aria-label="Places" className="flex flex-col gap-px">
          {PLACES.map((p) => <NavRow key={p.id} icon={p.icon} label={p.label} count={p.count} selected={at === p.id} onClick={() => onPick(p.id)} />)}
        </nav>
      </LabeledControlSection>
      <LabeledControlSection variant="rail" label="Tags">
        <nav aria-label="Tags" className="flex flex-col gap-px">
          {TAGS.map((p) => <NavRow key={p.id} icon={p.icon} label={p.label} count={p.count} selected={at === p.id} onClick={() => onPick(p.id)} />)}
        </nav>
      </LabeledControlSection>
      <LabeledControlSection variant="rail" label="Folders">
        <Tree items={FILES} defaultOpen={['brand']} />
      </LabeledControlSection>
    </div>
  )
}

export default function SidebarWithSections() {
  const phone = !useMediaQuery('(min-width: 768px)')
  const [at, setAt] = useState('all')
  const [open, setOpen] = useState(false)
  const pick = (id) => { setAt(id); setOpen(false) }
  const title = [...PLACES, ...TAGS].find((p) => p.id === at)?.label
  return (
    <div className="flex h-screen">
      {phone
        ? <Rail key="over" open={open} onClose={() => setOpen(false)} side="left" header={<RailHeader title="Files" />}><Sections at={at} onPick={pick} /></Rail>
        : <Rail key="docked" mode="docked" side="left" aria-label="Files" header={<RailHeader docked title="Files" />} className="w-64"><div className="overflow-y-auto px-4 pb-4"><Sections at={at} onPick={pick} /></div></Rail>}
      <main className="flex min-w-0 flex-1 flex-col gap-6 p-8">
        <div className="flex items-center gap-3">
          {phone && <Button size="md" iconOnly="layout" aria-label="Open the rail" onClick={() => setOpen(true)} />}
          <h1 className="kol-ui-title m-0 text-emphasis">{title}</h1>
        </div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {Array.from({ length: 8 }, (_, i) => <Skeleton key={i} className="aspect-square rounded-[var(--kol-radius-12)]" />)}
        </div>
      </main>
    </div>
  )
}

import { useState } from 'react'
import { Button, CommandOverlay } from '@kolkrabbi/kol-component'

export const title = 'Tabs'
export const text = 'With `tabs`, Tab moves between them. A row shows under its own tab and under the first.'

const TABS = [{ id: 'all', label: 'All' }, { id: 'files', label: 'Files' }, { id: 'people', label: 'People' }]
const ROWS = [
  { id: 'cover', label: 'Cover.png', tab: 'files', icon: 'image' },
  { id: 'notes', label: 'Notes.md', tab: 'files', icon: 'file' },
  { id: 'nora', label: 'Nora', tab: 'people', icon: 'user' },
  { id: 'jon', label: 'Jon', tab: 'people', icon: 'user' },
]

export default function CommandOverlayTabs() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const q = query.toLowerCase()
  return (
    <>
      <Button size="md" variant="secondary" iconLeft="search" onClick={() => setOpen(true)}>Search</Button>
      <CommandOverlay open={open} onClose={() => { setOpen(false); setQuery('') }} query={query} onQueryChange={setQuery} tabs={TABS}
        suggestions={ROWS} results={ROWS.filter((r) => r.label.toLowerCase().includes(q))} onSelect={() => {}} placeholder="Search files and people" />
    </>
  )
}

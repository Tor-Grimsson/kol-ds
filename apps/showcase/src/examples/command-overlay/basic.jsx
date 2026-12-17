import { useState } from 'react'
import { Button, CommandOverlay } from '@kolkrabbi/kol-component'

const ROWS = [
  { id: 'home', label: 'Home', group: 'Pages', icon: 'home' },
  { id: 'files', label: 'Files', group: 'Pages', icon: 'folder' },
  { id: 'calendar', label: 'Calendar', group: 'Pages', icon: 'calendar' },
  { id: 'new', label: 'New file', group: 'Actions', icon: 'plus', hint: '⌘N' },
  { id: 'upload', label: 'Upload a picture', group: 'Actions', icon: 'image', hint: '⌘U' },
  { id: 'share', label: 'Share', group: 'Actions', icon: 'share', disabled: true, disabledHint: 'Nothing open' },
]

export default function CommandOverlayBasic() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const q = query.toLowerCase()
  return (
    <>
      <Button size="md" variant="secondary" iconLeft="search" onClick={() => setOpen(true)}>Search</Button>
      <CommandOverlay open={open} onClose={() => { setOpen(false); setQuery('') }} query={query} onQueryChange={setQuery}
        suggestions={ROWS} results={ROWS.filter((r) => r.label.toLowerCase().includes(q))} onSelect={() => {}} placeholder="Search pages and actions" />
    </>
  )
}

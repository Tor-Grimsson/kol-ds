import { useRef, useState } from 'react'
import { SearchPopover, Input } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* A press on the field opens the panel over it (plan-2026-12-06-media-kolbox 10.1, kol-fxr's Home search) */
const FILTERS = [
  { id: 'type', label: 'Type:', hint: 'Filter by file type', groups: [[{ label: 'Design', value: 'design' }, { label: 'Motion', value: 'motion' }]] },
  { id: 'in', label: 'In:', hint: 'Filter by folder', groups: [[{ label: 'Drafts', value: 'drafts' }]] },
]
const FILES = [{ id: 'a', name: 'Poster draft', tile: { name: 'file', color: '#0d99ff' }, folder: 'Drafts', edited: 'Edited 2 days ago' }]

export default function SearchPopoverPreview() {
  const field = useRef(null)
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const over = { getBoundingClientRect: () => { const r = field.current.getBoundingClientRect(); return new DOMRect(r.left - 8, r.top - 8, r.width, r.height) }, contains: (n) => !!field.current?.contains(n) }
  return (
    <div ref={field} className="w-[224px]" onFocus={() => setOpen(true)}>
      <Input size="md" preset="rail" iconLeft="search" placeholder="Search" aria-label="Search" type="search" value={q} onChange={(e) => setQ(e.target.value)} className="kol-search-field" />
      <SearchPopover anchor={over} open={open} onClose={() => setOpen(false)} query={q} onQueryChange={setQ} filters={FILTERS} searches={['poster']} files={FILES} />
    </div>
  )
}

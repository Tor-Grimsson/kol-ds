import { useState } from 'react'
import { TabsDocument, Button } from '@kolkrabbi/kol-component'

export const stage = 'full'

/* the open documents: one unsaved, a new one added by the plus, a closed one gone */
const START = [
  /* a pinned first tab (2026-12-03): the glyph alone, no close */
  { value: 'home', label: 'Home', icon: 'home-01', pinned: true },
  { value: 'notes', label: 'notes.md', icon: 'file-md' },
  { value: 'brief', label: 'Brief for the spring issue', icon: 'file-text', dirty: true },
  { value: 'site', label: 'site.css', icon: 'file-code' },
  { value: 'cover', label: 'cover.svg', icon: 'file-svg' },
]

export default function TabsDocumentPreview() {
  const [tabs, setTabs] = useState(START)
  const [value, setValue] = useState('brief')
  const close = (v) => {
    const rest = tabs.filter((t) => t.value !== v)
    setTabs(rest)
    if (v === value) setValue(rest.at(-1)?.value)
  }
  const add = () => {
    const v = `untitled-${tabs.length + 1}`
    setTabs([...tabs, { value: v, label: 'Untitled', icon: 'file' }])
    setValue(v)
  }
  /* `trailing`: the list of open tabs, on the strip's ground at its right edge */
  return (
    <div className="w-full">
      <TabsDocument tabs={tabs} value={value} onChange={setValue} onClose={close} onNew={add} dragRegion={{ 'data-drag-region': '' }} inset={80}
        trailing={<Button iconOnly="chevron-down" aria-label="Open tabs" />} />
      {/* `closeLabel` and `shrink`: every close "Close tab", the tabs narrowing to the strip before it scrolls */}
      <div className="mt-4 w-80">
        <TabsDocument tabs={tabs} value={value} onChange={setValue} onClose={close} closeLabel="Close tab" shrink ariaLabel="Open documents, narrow" />
      </div>
    </div>
  )
}

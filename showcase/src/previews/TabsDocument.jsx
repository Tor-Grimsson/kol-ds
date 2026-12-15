import { useState } from 'react'
import { TabsDocument, Button } from '@kolkrabbi/kol-component'

export const stage = 'full'

const START = [
  { value: 'home', label: 'Home', icon: 'home-01', pinned: true },
  { value: 'notes', label: 'notes.md', icon: 'file-md' },
  { value: 'brief', label: 'Brief for the spring issue', icon: 'file-text', dirty: true },
  { value: 'site', label: 'site.css', icon: 'file-code' },
  { value: 'cover', label: 'cover.svg', icon: 'file-svg' },
]

function useTabs() {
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
  return { tabs, value, setValue, close, add }
}

export default function TabsDocumentPreview() {
  const { tabs, value, setValue, close, add } = useTabs()
  return (
    <div className="w-full">
      <TabsDocument tabs={tabs} value={value} onChange={setValue} onClose={close} onNew={add} dragRegion={{ 'data-drag-region': '' }} inset={80}
        trailing={<Button iconOnly="chevron-down" aria-label="Open tabs" />} />
    </div>
  )
}

export function examples() {
  const { tabs, value, setValue, close } = useTabs()
  return (
    <div className="w-full">
      <div className="mt-4 w-80">
        <TabsDocument tabs={tabs} value={value} onChange={setValue} onClose={close} closeLabel="Close tab" shrink ariaLabel="Open documents, narrow" />
      </div>
    </div>
  )
}

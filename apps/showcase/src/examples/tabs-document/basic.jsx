import { useState } from 'react'
import { TabsDocument } from '@kolkrabbi/kol-component'

export const height = 384

const START = [
  { value: 'notes', label: 'notes.md', icon: 'file' },
  { value: 'plan', label: 'plan.md', icon: 'file', dirty: true },
  { value: 'list', label: 'prints.csv', icon: 'file' },
]

export default function TabsDocumentBasic() {
  const [tabs, setTabs] = useState(START)
  const [at, setAt] = useState('notes')
  const close = (v) => { const rest = tabs.filter((t) => t.value !== v); setTabs(rest); if (v === at) setAt(rest[0]?.value) }
  const add = () => { const v = `new-${Date.now()}`; setTabs([...tabs, { value: v, label: 'Untitled', icon: 'file' }]); setAt(v) }
  return (
    <div className="flex h-72 w-full flex-col overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <TabsDocument tabs={tabs} value={at} onChange={setAt} onClose={close} onNew={add} />
      <div className="grid flex-1 place-items-center kol-field-description">{tabs.find((t) => t.value === at)?.label ?? 'No document open'}</div>
    </div>
  )
}

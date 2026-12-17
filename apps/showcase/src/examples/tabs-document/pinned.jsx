import { useState } from 'react'
import { TabsDocument } from '@kolkrabbi/kol-component'

export const title = 'Pinned'
export const text = 'Set `pinned` on a tab and it shows its icon alone, with its name in a tooltip, and has no close.'

const TABS = [
  { value: 'home', label: 'Home', icon: 'home', pinned: true },
  { value: 'poster', label: 'poster.kol', icon: 'file' },
  { value: 'cover', label: 'cover.kol', icon: 'file' },
]

export default function TabsDocumentPinned() {
  const [at, setAt] = useState('poster')
  return <div className="w-full"><TabsDocument tabs={TABS} value={at} onChange={setAt} onClose={() => {}} /></div>
}

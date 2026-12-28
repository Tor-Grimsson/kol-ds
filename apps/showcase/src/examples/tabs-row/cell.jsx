import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Cells'
export const text = 'An icon over its word, the lit cell without a fill.'

const TABS = [
  { id: 'moves', label: 'Moves', icon: 'list-bullet' },
  { id: 'engine', label: 'Engine', icon: 'chip' },
  { id: 'review', label: 'Review', icon: 'star' },
  { id: 'explore', label: 'Explore', icon: 'compass' },
]

export default function Example() {
  const [tab, setTab] = useState('moves')
  return <TabsRow variant="cell" className="max-w-sm" ariaLabel="Views" tabs={TABS} value={tab} onChange={setTab} />
}

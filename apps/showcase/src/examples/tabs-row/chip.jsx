import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Chips'
export const text = 'The lit tab on a fill.'

const TABS = ['All', 'Photos', 'Videos', 'Sounds'].map((label) => ({ id: label, label }))

export default function TabsRowChip() {
  const [tab, setTab] = useState('All')
  return <TabsRow variant="chip" size="md" tabs={TABS} value={tab} onChange={setTab} />
}

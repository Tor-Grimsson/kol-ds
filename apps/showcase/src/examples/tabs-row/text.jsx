import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Text'
export const text = 'Plain words, the lit one bright.'

const TABS = ['Day', 'Week', 'Month', 'Year'].map((label) => ({ id: label, label }))

export default function TabsRowText() {
  const [tab, setTab] = useState('Week')
  return <TabsRow variant="text" size="md" tabs={TABS} value={tab} onChange={setTab} />
}

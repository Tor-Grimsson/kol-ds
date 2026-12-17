import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Underline'
export const text = 'A line under the lit tab.'

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'prints', label: 'Prints' },
  { id: 'orders', label: 'Orders' },
  { id: 'settings', label: 'Settings' },
]

export default function TabsRowBasic() {
  const [tab, setTab] = useState('overview')
  return <TabsRow size="md" tabs={TABS} value={tab} onChange={setTab} />
}

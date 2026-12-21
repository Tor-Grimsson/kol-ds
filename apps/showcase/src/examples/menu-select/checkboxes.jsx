import { useState } from 'react'
import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Checkboxes'

export default function Example() {
  const [on, setOn] = useState({ bar: true, panel: false, activity: true })
  const tick = (key) => ({ type: 'checkbox', checked: on[key] ?? false, onClick: () => setOn((o) => ({ ...o, [key]: !o[key] })) })
  return <MenuSelect label="View" items={[
    { heading: 'Appearance' },
    { label: 'Status bar', ...tick('bar') },
    { label: 'Activity bar', ...tick('activity') },
    { label: 'Panel', ...tick('panel') },
  ]} />
}

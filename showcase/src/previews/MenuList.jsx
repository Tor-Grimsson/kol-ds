import { useState } from 'react'
import { MenuList } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* the rows only, no panel: a heading, a pick list, a divider and an action */
export default function MenuListPreview() {
  const [unit, setUnit] = useState('day')
  return (
    <div className="min-w-[200px] py-1">
      <MenuList items={[
        { heading: 'Graph interval' },
        ...[['hour', 'Hours'], ['day', 'Days'], ['week', 'Weeks']].map(([key, label]) => ({ key, label, current: key === unit, indicator: key === unit ? 'dot' : undefined, onClick: () => setUnit(key) })),
        { divider: true },
        { key: 'export', label: 'Export stats', trailing: 'download', onClick: () => {} },
      ]} />
    </div>
  )
}

import { useState } from 'react'
import { MenuSelect } from '@kolkrabbi/kol-component'

export const title = 'Radio group'

export default function Example() {
  const [where, setWhere] = useState('bottom')
  return <MenuSelect label="Panel position" items={[{ group: 'Position', value: where, onChange: setWhere, rows: [
    { value: 'top', label: 'Top' }, { value: 'bottom', label: 'Bottom' }, { value: 'right', label: 'Right' },
  ] }]} />
}

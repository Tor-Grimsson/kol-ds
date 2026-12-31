import { useState } from 'react'
import { MobileTools } from '@kolkrabbi/kol-shell'

export default function Example() {
  const [grid, setGrid] = useState(true)
  return (
    <MobileTools tools={[
      { icon: 'undo', label: 'Undo', onPress: () => {} },
      { icon: 'redo', label: 'Redo', onPress: () => {} },
      { icon: 'grid', label: 'Grid', pressed: grid, onPress: () => setGrid(!grid) },
      { icon: 'more-horizontal', label: 'More', menu: [[{ label: 'Rename', icon: 'edit', run: () => {} }, { label: 'Duplicate', icon: 'copy', run: () => {} }]] },
    ]} />
  )
}

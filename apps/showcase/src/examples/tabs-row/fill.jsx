import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const title = 'Filled track'
export const text = 'With `fill` the tabs share the width. A long word keeps its own width and the others give way, so six fit in a rail of 288.'

const TABS = ['Dither', 'ASCII', 'Halftone', 'Glitch', 'Art', 'More']

export default function Example() {
  const [tab, setTab] = useState('Dither')
  return (
    <div className="flex w-72 pr-2 pl-1">
      <TabsRow variant="track" fill ariaLabel="Effects" tabs={TABS} value={tab} onChange={setTab} />
    </div>
  )
}

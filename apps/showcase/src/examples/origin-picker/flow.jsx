import { useState } from 'react'
import { OriginPicker } from '@kolkrabbi/kol-component'

export const title = 'Flow'
export const text = 'For auto layout, `flow` draws the picked point as three bars laid the way the items run.'

export default function OriginPickerFlow() {
  const [across, setAcross] = useState([0, 0.5])
  const [down, setDown] = useState([0.5, 0])
  return (
    <div className="flex items-start gap-2">
      <div className="w-22"><OriginPicker flow="horizontal" value={across} onChange={setAcross} ariaLabel="Alignment" /></div>
      <div className="w-22"><OriginPicker flow="vertical" value={down} onChange={setDown} ariaLabel="Alignment" /></div>
    </div>
  )
}

import { useState } from 'react'
import { Stroke } from '@kolkrabbi/kol-component'

export const title = 'Mixed and no corners'
export const text = 'Leave a nib value out and its field reads Mixed. Without `corners` the corner choice is dimmed and says why.'

export default function StrokeMixed() {
  const [end, setEnd] = useState(null)
  return (
    <div className="w-60">
      <Stroke variant="nib" size={{}} onSize={() => {}} onSide={() => {}} end={end} onEnd={setEnd} join="round" onJoin={() => {}} />
    </div>
  )
}

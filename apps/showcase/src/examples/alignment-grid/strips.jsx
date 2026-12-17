import { useState } from 'react'
import { AlignmentGrid } from '@kolkrabbi/kol-component'

export const title = 'Strips'
export const text = 'Set `layout="strips"` to put the two strips side by side, as in a rail.'

const ITEMS = [
  { axis: 'h', mode: 'start', icon: 'align-horizontal-left', title: 'Align left' },
  { axis: 'h', mode: 'center', icon: 'align-horizontal-center', title: 'Align horizontal centers' },
  { axis: 'h', mode: 'end', icon: 'align-horizontal-right', title: 'Align right' },
  { axis: 'v', mode: 'start', icon: 'align-vertical-top', title: 'Align top' },
  { axis: 'v', mode: 'center', icon: 'align-vertical-center', title: 'Align vertical centers' },
  { axis: 'v', mode: 'end', icon: 'align-vertical-bottom', title: 'Align bottom' },
]

export default function AlignmentGridStrips() {
  const [last, setLast] = useState(null)
  return (
    <div className="flex w-60 flex-col gap-3">
      <AlignmentGrid layout="strips" items={ITEMS} onAlign={(axis, mode) => setLast(ITEMS.find((i) => i.axis === axis && i.mode === mode).title)} />
      <p className="kol-field-description">{last ?? 'Press an align.'}</p>
    </div>
  )
}

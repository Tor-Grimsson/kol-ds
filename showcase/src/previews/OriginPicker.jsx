import { useState } from 'react'
import { OriginPicker, Input } from '@kolkrabbi/kol-component'

export const stage = 'hug'
export const sizes = ['sm', '2xs', 'xs', 'md']

export default function OriginPickerPreview({ size = 'xs' }) {
  const [v, setV] = useState([0.5, 0.5])
  const field = size === '2xs' ? 'xs' : size
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <OriginPicker size={size} value={v} onChange={setV} ariaLabel="Transform origin" />
        <Input size={field} prefix="X" value={String(v[0])} readOnly chars={4} />
        <Input size={field} prefix="Y" value={String(v[1])} readOnly chars={4} />
      </div>
    </div>
  )
}

export function examples() {
  const [h, setH] = useState([0, 0])
  const [vert, setVert] = useState([0, 0])
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-start gap-2">
        <div className="w-22"><OriginPicker flow="horizontal" value={h} onChange={setH} ariaLabel="Alignment" /></div>
        <div className="w-22"><OriginPicker flow="vertical" value={vert} onChange={setVert} ariaLabel="Alignment" /></div>
      </div>
    </div>
  )
}

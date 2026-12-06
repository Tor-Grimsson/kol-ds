import { useState } from 'react'
import { OriginPicker, Input } from '@kolkrabbi/kol-component'

export const stage = 'hug'
export const sizes = ['sm', '2xs', 'xs', 'md']

/* The picker sits beside the X / Y fields it anchors — fxr's layer inspector Position row — so the
 * preview shows it next to an Input of the same size: the square is the field's height. */
export default function OriginPickerPreview({ size = 'sm' }) {
  const [v, setV] = useState([0.5, 0.5])
  const [h, setH] = useState([0, 0])
  const [vert, setVert] = useState([0, 0])
  /* 2xs is the 16 icon slot in a rail row: the fields stay at xs beside it */
  const field = size === '2xs' ? 'xs' : size
  return (
    <div className="flex flex-col items-start gap-4">
      <div className="flex items-center gap-2">
        <OriginPicker size={size} value={v} onChange={setV} ariaLabel="Transform origin" />
        <Input size={field} prefix="X" value={String(v[0])} readOnly chars={4} />
        <Input size={field} prefix="Y" value={String(v[1])} readOnly chars={4} />
      </div>
      {/* `flow` (2026-12-05): auto layout's alignment, Figma's box, two field rows tall, the pick drawn as three bars */}
      <div className="flex items-start gap-2">
        <div className="w-22"><OriginPicker flow="horizontal" value={h} onChange={setH} ariaLabel="Alignment" /></div>
        <div className="w-22"><OriginPicker flow="vertical" value={vert} onChange={setVert} ariaLabel="Alignment" /></div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { ColorPicker } from '@kolkrabbi/kol-component'

export const title = 'A swatch that opens it'
export const text = 'Alone, the picker is a swatch. Alt and a press on it put back `defaultValue`.'

export default function ColorPickerSwatch() {
  const [rows, setRows] = useState({ Fill: '#D65D0E', Shadow: '#1F3A5F', Stroke: 'transparent' })
  const start = { Fill: '#D65D0E', Shadow: '#1F3A5F', Stroke: 'transparent' }
  return (
    <div className="flex w-56 flex-col gap-3">
      {Object.entries(rows).map(([label, color]) => (
        <div key={label} className="flex items-center gap-3">
          <ColorPicker size="sm" label={label} color={color} defaultValue={start[label]} placement="bottom-start"
            onChange={({ value }) => setRows((r) => ({ ...r, [label]: value }))} />
          <span className="kol-field-label flex-1">{label}</span>
          <span className="kol-field-description tabular-nums">{color === 'transparent' ? 'None' : color}</span>
        </div>
      ))}
    </div>
  )
}

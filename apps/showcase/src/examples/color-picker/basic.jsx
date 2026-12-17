import { useState } from 'react'
import { ColorPicker } from '@kolkrabbi/kol-component'

export const height = 480

export default function ColorPickerBasic() {
  const [color, setColor] = useState({ value: '#AD5038', opacity: 100 })
  return (
    <div className="flex w-64 flex-col gap-3">
      <ColorPicker inline color={color.value} opacity={color.opacity} onChange={setColor} />
      <span className="kol-field-description tabular-nums">{color.value} {color.opacity}%</span>
    </div>
  )
}

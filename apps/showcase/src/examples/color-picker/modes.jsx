import { useState } from 'react'
import { ColorPicker } from '@kolkrabbi/kol-component'

export const title = 'Modes: HEX, RGB, HSB and Lab'
export const text = 'With `modes` a choice over the picker gives each colour model its own sliders.'
export const height = 480

export default function ColorPickerModes() {
  const [color, setColor] = useState('#49A0A2')
  return (
    <div className="flex w-64 flex-col gap-3">
      <ColorPicker inline modes title="Base" alpha={false} color={color} onChange={({ value }) => setColor(value)} />
      <span className="kol-field-description tabular-nums">{color}</span>
    </div>
  )
}

import { useState } from 'react'
import { ColorInputRow, ColorPickerPopover } from '@kolkrabbi/kol-component'

export const title = 'ColorInputRow'
export const text = 'A swatch and its hex in one row. Hand it `picker` and the swatch opens the colour picker.'

export default function SwatchColorInputRow() {
  const [fill, setFill] = useState('#49A0A2')
  const [stroke, setStroke] = useState('#1F3A5F')
  return (
    <div className="flex w-72 flex-col gap-3">
      <ColorInputRow size="md" label="Fill" value={fill} onChange={setFill} picker={ColorPickerPopover} />
      <ColorInputRow size="md" label="Stroke" value={stroke} onChange={setStroke} picker={ColorPickerPopover} />
    </div>
  )
}

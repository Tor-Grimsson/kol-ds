import { useState } from 'react'
import { Button, ColorPicker, Swatch } from '@kolkrabbi/kol-component'

export const title = 'Footer'
export const text = 'Put your own picks at the bottom with `footer`. As a function it gets `close`.'

const PALETTE = ['#1E1E1E', '#E74C3C', '#F2C14E', '#3C8CE7', '#F5F5F0']

export default function ColorPickerFooter() {
  const [color, setColor] = useState('#3C8CE7')
  return (
    <ColorPicker size="sm" label="Accent" color={color} onChange={({ value }) => setColor(value)} placement="bottom-start" alpha={false}
      footer={({ close }) => (
        <div className="flex items-center gap-1">
          {PALETTE.map((hex) => <Swatch key={hex} hex={hex} size={16} selected={hex === color} onClick={() => { setColor(hex); close() }} />)}
          <Button size="xs" variant="ghost" className="ml-auto" onClick={() => { setColor('transparent'); close() }}>None</Button>
        </div>
      )} />
  )
}

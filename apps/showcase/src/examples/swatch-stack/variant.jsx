import { useState } from 'react'
import { SwatchStack } from '@kolkrabbi/kol-component'

export const title = 'Compact and square'
export const text = '`compact` and `square` fit a 32 cell in a tool rail. `square` draws the stroke as a ring.'

export default function SwatchStackVariant() {
  const [fill, setFill] = useState('#F2C14E')
  const [stroke, setStroke] = useState('#1F3A5F')
  const [active, setActive] = useState('fill')
  const swap = () => { setFill(stroke); setStroke(fill) }
  const clear = () => (active === 'fill' ? setFill('transparent') : setStroke('transparent'))
  return (
    <div className="flex items-center gap-10">
      <SwatchStack variant="compact" fillColor={fill} strokeColor={stroke} activePaint={active} onSwap={swap} onClear={clear} />
      <SwatchStack variant="square" fillColor={fill} strokeColor={stroke} activePaint={active} onSwap={swap} onClear={clear} />
    </div>
  )
}

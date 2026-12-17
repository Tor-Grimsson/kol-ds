import { useState } from 'react'
import { SwatchStack } from '@kolkrabbi/kol-component'

export const title = 'Pick a chip'
export const text = 'Without `onPick` a press on either chip swaps them. With it, the pressed chip comes to the top.'

export default function SwatchStackOnPick() {
  const [fill, setFill] = useState('#F2C14E')
  const [stroke, setStroke] = useState('#1F3A5F')
  const [active, setActive] = useState('fill')
  const swap = () => { setFill(stroke); setStroke(fill) }
  const clear = () => (active === 'fill' ? setFill('transparent') : setStroke('transparent'))
  return (
    <div className="flex items-center gap-4">
      <SwatchStack fillColor={fill} strokeColor={stroke} activePaint={active} onPick={setActive} onSwap={swap} onClear={clear} />
      <span className="kol-field-description">Editing the {active}</span>
    </div>
  )
}

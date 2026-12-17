import { useState } from 'react'
import { SwatchStack } from '@kolkrabbi/kol-component'

export default function SwatchStackBasic() {
  const [fill, setFill] = useState('#F2C14E')
  const [stroke, setStroke] = useState('#1F3A5F')
  const [active, setActive] = useState('fill')
  const swap = () => { setFill(stroke); setStroke(fill) }
  const clear = () => (active === 'fill' ? setFill('transparent') : setStroke('transparent'))
  return (
    <div className="flex items-center gap-10">
      <SwatchStack fillColor={fill} strokeColor={stroke} activePaint={active} onPick={setActive} onSwap={swap} onClear={clear} />
      <SwatchStack variant="compact" fillColor={fill} strokeColor={stroke} activePaint={active} onPick={setActive} onSwap={swap} onClear={clear} />
      <SwatchStack variant="square" fillColor={fill} strokeColor={stroke} activePaint={active} onPick={setActive} onSwap={swap} onClear={clear}
        fillLabel="Fill" strokeLabel="Stroke" swapLabel="Swap fill and stroke" clearLabel="None" />
    </div>
  )
}

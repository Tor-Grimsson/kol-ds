import { useState } from 'react'
import { ModuleFrame, ModuleLFO, RackSlot } from '@kolkrabbi/kol-hardware'

export const title = 'A 3U face with knobs'
export const text = 'ModuleLFO in its plate: the four wave shapes, three knobs, the clock input and the output, 6 HP wide.'
export const height = 480

const NONE = { current: null }

export default function Example() {
  const [on, setOn] = useState(true)
  const [shape, setShape] = useState('sin')
  const [rate, setRate] = useState(10)
  const [depth, setDepth] = useState(100)
  const [offset, setOffset] = useState(50)
  return (
    <RackSlot hp={6}>
      <ModuleFrame label="LFO" enabled={on} onToggle={() => setOn(!on)}>
        <ModuleLFO id="lfo" shape={shape} onShapeChange={setShape} rate={rate} onRateChange={setRate} depth={depth} onDepthChange={setDepth} offset={offset} onOffsetChange={setOffset} syncConnected={false} syncInRef={NONE} outRef={NONE} />
      </ModuleFrame>
    </RackSlot>
  )
}

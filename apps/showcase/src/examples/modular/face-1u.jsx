import { useState } from 'react'
import { ModuleAttenuator, ModuleFrame, RackSlot } from '@kolkrabbi/kol-hardware'

export const title = 'A 1U face'
export const text = 'ModuleAttenuator is a body. ModuleFrame is its plate and header, and RackSlot gives it its size: 26 HP in a 1U row.'

const NONE = { current: null }
const REFS = { a: NONE, b: NONE, c: NONE, d: NONE }
const CONNS = { a: false, b: false, c: false, d: false }

export default function Example() {
  const [on, setOn] = useState(true)
  const [levels, setLevels] = useState([0, 0, 0, 0])
  const [modes, setModes] = useState([false, false, false, false])
  const put = (set) => (i, v) => set((was) => was.map((x, at) => (at === i ? v : x)))
  return (
    <RackSlot hp={26} u={1}>
      <ModuleFrame label="Atten" u={1} enabled={on} onToggle={() => setOn(!on)}>
        <ModuleAttenuator id="atten" levels={levels} modes={modes} onLevelChange={put(setLevels)} onModeChange={put(setModes)} inConns={CONNS} inRefs={REFS} outRefs={REFS} />
      </ModuleFrame>
    </RackSlot>
  )
}

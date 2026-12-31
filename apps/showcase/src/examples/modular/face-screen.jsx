import { useRef, useState } from 'react'
import { ModuleFrame, ModuleOscilloscope, RackSlot } from '@kolkrabbi/kol-hardware'

export const title = 'A face with a screen'
export const text = 'ModuleOscilloscope, 28 HP. The screen is a canvas you draw on through `canvasRef`; nothing draws on it here.'
export const height = 480

const NONE = { current: null }
const EXAMPLES = [['wave(t*2)', 'Fast sine'], ['saw(t)*0.8', 'Ramp to 80'], ['tri(t*0.5)', 'Slow bounce']]
const GROUPS = [{ group: 'Waves', items: [['wave(t)', 'Smooth up and down'], ['saw(t)', 'Ramp up, jump back'], ['tri(t)', 'Ramp up, ramp down']] }]

export default function Example() {
  const screen = useRef(null)
  const [on, setOn] = useState(true)
  const [expr, setExpr] = useState('wave(t)')
  const [view, setView] = useState({ vmin: -100, vmax: 100, sec: 5, ofs: 0 })
  const put = (key) => (v) => setView((was) => ({ ...was, [key]: v }))
  return (
    <RackSlot hp={28}>
      <ModuleFrame label="Expr Scope" enabled={on} onToggle={() => setOn(!on)}>
        <ModuleOscilloscope id="scope" canvasRef={screen} expr={expr} onExprChange={setExpr} examples={EXAMPLES} groups={GROUPS}
          vmin={view.vmin} vmax={view.vmax} sec={view.sec} ofs={view.ofs} onVminChange={put('vmin')} onVmaxChange={put('vmax')} onSecChange={put('sec')} onOfsChange={put('ofs')}
          onFit={() => {}} onReset={() => {}} onPolarity={() => {}} polarityLabel="-/+"
          aConn={false} aRef={NONE} bConn={false} bRef={NONE} clkConn={false} clkRef={NONE} outRef={NONE} />
      </ModuleFrame>
    </RackSlot>
  )
}

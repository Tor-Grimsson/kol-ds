import { ControlKnobGroup } from '@kolkrabbi/kol-hardware'
import { ControlGroup } from '@kolkrabbi/kol-component'
import { useState } from 'react'

export const title = 'In a ControlGroup'
export const text = 'The fields sit on the marks: one at each end with `limits`, one by each point of a `range`, following it. On the wheel and with `limits` the value shows in a tooltip while you turn it and for ten seconds after, and you can type in it.'

export default function Example() {
  const [a, setA] = useState(60)
  const [b, setB] = useState(60)
  const [limits, setLimits] = useState([0, 100])
  const [c, setC] = useState(60)
  return (
    <div className="flex flex-wrap items-start gap-8">
      <ControlGroup label="Amount" input="ghost" value={a} onChange={setA}><ControlKnobGroup variant="flat" size="lg" glow color="var(--kol-palette-yellow)" scale="ticks" /></ControlGroup>
      <ControlGroup label="Amount" input="ghost" value={b} onChange={setB}><ControlKnobGroup variant="bar" size="lg" glow color="var(--kol-palette-green)" scale="ticks" limits={limits} onLimitsChange={setLimits} /></ControlGroup>
      <ControlGroup label="Parametric Value" input="ghost" value={c} onChange={setC}><ControlKnobGroup variant="wheel" size="lg" glow color="var(--kol-palette-red)" scale="numbers" /></ControlGroup>
    </div>
  )
}

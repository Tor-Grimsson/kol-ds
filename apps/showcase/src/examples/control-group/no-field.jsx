import { useState } from 'react'
import { ControlGroup, Switch } from '@kolkrabbi/kol-component'
import { ControlKnobGroup } from '@kolkrabbi/kol-hardware'

export const title = 'No field'
export const text = 'With `input="none"` only the label is added, on the side `labelSide` names.'

export default function Example() {
  const [mode, setMode] = useState(1)
  const [snap, setSnap] = useState(true)
  return (
    <div className="flex items-center gap-12">
      <ControlGroup label="Mode" input="none" max={2} value={mode} onChange={setMode}><ControlKnobGroup variant="bar" scale="numbers" words={['A', '0', 'B']} sweep={100} /></ControlGroup>
      <ControlGroup label="Snap" input="none" labelSide="left"><Switch size="md" aria-label="Snap" checked={snap} onChange={setSnap} /></ControlGroup>
    </div>
  )
}

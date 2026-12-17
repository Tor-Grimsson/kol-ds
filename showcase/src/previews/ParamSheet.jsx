import { useState } from 'react'
import { ParamSheet } from '@kolkrabbi/kol-hardware'
import { Button, Knob } from '@kolkrabbi/kol-component'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export default function ParamSheetPreview() {
  const [v, setV] = useState(35)
  const [open, setOpen] = useState(false)
  return (
    <div style={ROW}>
      <Knob variant="panel" value={v} onChange={setV} label="gain" size="md" onHold={() => setOpen(true)} />
      <Button variant="secondary" size="xs" onClick={() => setOpen(true)}>Open sheet</Button>
      {open && <ParamSheet label="gain" value={v} min={0} max={100} defaultValue={50} onChange={setV} onClose={() => setOpen(false)} />}
    </div>
  )
}

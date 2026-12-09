import { useState } from 'react'
import { Button, PopoverEffect } from '@kolkrabbi/kol-component'

/* An effect's settings popover beside its button (kol-fxr's, plan-2026-12-08-ds-owns-the-ui 3.2): one row per parameter,
   drawn from its type; Offset X and Offset Y share a row */
const PARAMS = [
  { key: 'amount', label: 'Amount', type: 'range', min: 0, max: 100, step: 1, default: 40 },
  { key: 'mode', label: 'Mode', type: 'select', options: ['Soft', 'Hard'], default: 'Soft' },
  { key: 'invert', label: 'Invert', type: 'toggle', default: false },
  { key: 'x', label: 'Offset X', type: 'range', min: -100, max: 100, default: 0 },
  { key: 'y', label: 'Offset Y', type: 'range', min: -100, max: 100, default: 0 },
]

export default function PopoverEffectPreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [values, setValues] = useState({})
  return (
    <>
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Effect settings</Button></span>
      <PopoverEffect anchor={anchor} open={open} onClose={() => setOpen(false)} name="Blur" icon="sparkles" params={PARAMS} values={values}
        onChange={(k, v) => setValues((s) => ({ ...s, [k]: v }))} />
    </>
  )
}

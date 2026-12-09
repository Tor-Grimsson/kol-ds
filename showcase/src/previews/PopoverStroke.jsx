import { useState } from 'react'
import { Button, PopoverStroke } from '@kolkrabbi/kol-component'

/* The stroke settings popover beside its button (kol-fxr's, plan-2026-12-08-ds-owns-the-ui 3.2); the brushes are the
   host's drawings, two plain lines here */
const BRUSHES = [
  { value: 'taper', body: '<path d="M0 4 L104 4" stroke="currentColor" stroke-width="4" />' },
  { value: 'dot', body: '<path d="M0 4 L104 4" stroke="currentColor" stroke-width="4" stroke-dasharray="2 6" />', scatter: true },
]

export default function PopoverStrokePreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState({
    style: 'Solid', join: 'miter', miter: 28.96, mode: 'basic', ends: ['none', 'line-arrow'],
    profile: { key: 'uniform', samples: Array(11).fill(1) },
    dynamic: { frequency: 20, wiggle: 10, smoothen: 50 }, brush: { brush: 'taper', direction: 'forward', gap: 13, wiggle: 0 },
  })
  const onChange = (c) => setValue((v) => ({
    ...v, ...c,
    ...(c.dynamic ? { dynamic: { ...v.dynamic, ...c.dynamic } } : null),
    ...(c.brush ? { brush: { ...v.brush, ...c.brush } } : null),
    ...(c.profile ? { profile: { ...v.profile, key: c.profile } } : null),
  }))
  return (
    <>
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Stroke settings</Button></span>
      <PopoverStroke anchor={anchor} open={open} onClose={() => setOpen(false)} value={value} brushes={BRUSHES} onChange={onChange} />
    </>
  )
}

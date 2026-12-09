import { useState } from 'react'
import { Button, PopoverPaint } from '@kolkrabbi/kol-component'

/* The paint picker beside its button (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.2): the paint row switches the kind;
   the paint lives here, as a host would hold it */
export default function PopoverPaintPreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('Solid')
  const [solid, setSolid] = useState({ value: '#D65D0E', opacity: 100 })
  const [stops, setStops] = useState([{ pos: 0, color: '#D65D0E' }, { pos: 1, color: '#1F3A5F' }])
  const [sel, setSel] = useState(0)
  const [mode, setMode] = useState('fill')
  return (
    <>
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Fill</Button></span>
      <PopoverPaint anchor={anchor} open={open} onClose={() => setOpen(false)} kind={kind} onKind={setKind}
        color={solid.value} opacity={solid.opacity} onChange={setSolid}
        gradient={{
          kind: 'linear', kinds: [{ value: 'linear', label: 'Linear' }], stops, selected: sel, onSelect: setSel,
          background: `linear-gradient(90deg, ${[...stops].sort((a, b) => a.pos - b.pos).map((s) => `${s.color} ${s.pos * 100}%`).join(', ')})`,
          onMove: setStops, onAdd: (pos) => setStops((s) => [...s, { pos, color: '#808080' }]), onRemove: (j) => setStops((s) => s.filter((_, k) => k !== j)),
          onColor: ({ value }) => setStops((s) => s.map((st, k) => (k === sel ? { ...st, color: value } : st))),
        }}
        media={{ mode, modes: [{ value: 'fill', label: 'Fill' }, { value: 'fit', label: 'Fit' }], onMode: setMode }}
        pattern={{ source: 'pattern', sources: [{ value: 'pattern', label: 'Pattern' }] }} />
    </>
  )
}

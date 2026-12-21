import { useState } from 'react'
import { Button, PickerFill } from '@kolkrabbi/kol-component'

export const title = 'Fewer paints'
export const text = 'Pass `kinds` to offer only some paints. Here a stroke takes a colour or a gradient.'

export default function Example() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('Solid')
  const [solid, setSolid] = useState({ value: '#49A0A2', opacity: 100 })
  const [stops, setStops] = useState([{ pos: 0, color: '#F2C14E' }, { pos: 0.5, color: '#E74C3C' }, { pos: 1, color: '#3C8CE7' }])
  const [at, setAt] = useState(1)
  return (
    <>
      <span ref={setAnchor} className="inline-flex">
        <Button size="md" variant="primary" aria-expanded={open} onClick={() => setOpen(!open)}>Stroke</Button>
      </span>
      <PickerFill anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start"
        kinds={['Solid', 'Gradient']} kind={kind} onKind={setKind}
        color={solid.value} opacity={solid.opacity} onChange={setSolid}
        gradient={{
          kind: 'linear', kinds: [{ value: 'linear', label: 'Linear' }], stops, selected: at, onSelect: setAt,
          onMove: setStops,
          onAdd: (pos, color, opacity) => { setStops((s) => [...s, { pos, color, opacity }]); setAt(stops.length) },
          onRemove: (i) => { setStops((s) => s.filter((_, j) => j !== i)); setAt(0) },
          onColor: ({ value, opacity }, i) => setStops((s) => s.map((st, j) => (j === i ? { ...st, color: value, opacity: opacity / 100 } : st))),
        }} />
    </>
  )
}

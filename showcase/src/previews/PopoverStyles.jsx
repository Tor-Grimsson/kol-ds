import { useState } from 'react'
import { Button, PopoverSolid, PopoverStyles } from '@kolkrabbi/kol-component'

export default function PopoverStylesPreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [current, setCurrent] = useState('a')
  const [styles, setStyles] = useState([{ id: 'a', name: 'Accent', color: '#D65D0E', opacity: 1 }, { id: 'b', name: 'Ink', color: '#1F3A5F', opacity: 0.5 }])
  const change = (id, patch) => setStyles((s) => s.map((st) => (st.id === id ? { ...st, ...patch } : st)))
  return (
    <>
      <span ref={setAnchor}><Button aria-expanded={open} onClick={() => setOpen(!open)}>Styles</Button></span>
      <PopoverStyles kind="color" anchor={anchor} open={open} onClose={() => setOpen(false)} styles={styles} current={current}
        onApply={(st) => setCurrent(st.id)} onChange={change} onDelete={(id) => setStyles((s) => s.filter((st) => st.id !== id))} picker={PopoverSolid}
        onCreate={() => { const id = String(Date.now()); setStyles((s) => [...s, { id, name: 'Color', color: '#808080', opacity: 1 }]); return id }} />
    </>
  )
}

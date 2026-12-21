import { useState } from 'react'
import { Button, WindowSwatches } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function WindowSwatchesPreview() {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('#C8553D')
  const [recent, setRecent] = useState([])
  const [custom, setCustom] = useState([])
  const pick = (hex) => { if (hex) setRecent((r) => [hex, ...r.filter((h) => h !== hex)].slice(0, 8)); setValue(hex ? hex.toUpperCase() : null) }
  return (
    <>
      <Button size="xs" aria-expanded={open} onClick={() => setOpen(!open)}>Swatches</Button>
      {open && <WindowSwatches value={value} recent={recent} custom={custom} onPick={pick}
        onAdd={(hex) => setCustom((c) => (c.includes(hex) ? c : [...c, hex]))} onClose={() => setOpen(false)} />}
    </>
  )
}

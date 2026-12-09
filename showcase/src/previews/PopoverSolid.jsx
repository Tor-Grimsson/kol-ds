import { useState } from 'react'
import { Button, PopoverSolid } from '@kolkrabbi/kol-component'

/* PopoverPaint with no paint row, for a colour that is only ever solid; a `library` adds Custom and Libraries */
export default function PopoverSolidPreview() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [color, setColor] = useState({ value: '#D65D0E', opacity: 100 })
  return (
    <>
      <span ref={setAnchor}><Button pressed={open} onClick={() => setOpen(!open)}>Colour</Button></span>
      <PopoverSolid anchor={anchor} open={open} onClose={() => setOpen(false)} color={color.value} opacity={color.opacity} onChange={setColor}
        library={{ styles: [{ id: 'a', name: 'Accent', hex: '#D65D0E' }], colors: ['#D65D0E', '#1F3A5F'], onAdd: () => {} }} />
    </>
  )
}

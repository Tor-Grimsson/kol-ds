import { useState } from 'react'
import { PopoverSolid, Swatch } from '@kolkrabbi/kol-component'

export const title = 'Library'
export const text = 'Pass `library` for Custom and Libraries tabs. The plus saves the colour as a style.'

export default function ColorPickerLibrary() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [color, setColor] = useState({ value: '#1F3A5F', opacity: 100 })
  const [styles, setStyles] = useState([
    { id: 'ink', name: 'Ink', hex: '#121215' },
    { id: 'clay', name: 'Clay', hex: '#AD5038' },
    { id: 'night', name: 'Night', hex: '#1F3A5F' },
  ])
  const add = ({ hex, opacity }) => setStyles((s) => [...s, { id: `style-${s.length}`, name: `Style ${s.length + 1}`, hex, opacity: opacity / 100 }])
  return (
    <div className="flex items-center gap-3">
      <span ref={setAnchor} className="inline-flex">
        <Swatch size={32} hex={color.value} selected={open} aria-label="Background" onClick={() => setOpen(!open)} />
      </span>
      <span className="kol-field-label">Background</span>
      <PopoverSolid anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start"
        color={color.value} opacity={color.opacity} onChange={setColor}
        library={{ styles, colors: ['#F2C14E', '#49A0A2', '#E74C3C', '#3C8CE7'], onAdd: add }} />
    </div>
  )
}

import { useState } from 'react'
import { Button, ColorPicker } from '@kolkrabbi/kol-component'

export const title = 'Gradient, pattern, image and video'
export const text = 'With `anchor` and `open` it opens beside your own button, with a row of paints. It keeps no paint: hand each one in and take each change.'

const KINDS = [{ value: 'linear', label: 'Linear' }, { value: 'radial', label: 'Radial' }]
const MODES = [{ value: 'fill', label: 'Fill' }, { value: 'fit', label: 'Fit' }, { value: 'tile', label: 'Tile' }]
const SOURCES = [{ value: 'dots', label: 'Dots' }, { value: 'lines', label: 'Lines' }, { value: 'grid', label: 'Grid' }]

export default function ColorPickerPaints() {
  const [anchor, setAnchor] = useState(null)
  const [open, setOpen] = useState(false)
  const [kind, setKind] = useState('Gradient')
  const [solid, setSolid] = useState({ value: '#D65D0E', opacity: 100 })
  const [gradientKind, setGradientKind] = useState('linear')
  const [stops, setStops] = useState([{ pos: 0, color: '#D65D0E' }, { pos: 1, color: '#1F3A5F' }])
  const [at, setAt] = useState(0)
  const [image, setImage] = useState(null)
  const [mode, setMode] = useState('fill')
  const [tile, setTile] = useState(25)
  const [source, setSource] = useState('dots')
  const line = [...stops].sort((a, b) => a.pos - b.pos).map((s) => `${s.color} ${s.pos * 100}%`).join(', ')
  return (
    <>
      <span ref={setAnchor} className="inline-flex">
        <Button size="md" variant="secondary" pressed={open} onClick={() => setOpen(!open)}>Fill</Button>
      </span>
      <ColorPicker anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start"
        kind={kind} onKind={setKind}
        color={solid.value} opacity={solid.opacity} onChange={setSolid}
        gradient={{
          kind: gradientKind, kinds: KINDS, onKind: setGradientKind, stops, selected: at, onSelect: setAt,
          background: `linear-gradient(90deg, ${line})`,
          onMove: setStops,
          onAdd: (pos) => { setStops((s) => [...s, { pos, color: '#808080' }]); setAt(stops.length) },
          onRemove: (i) => { setStops((s) => s.filter((_, j) => j !== i)); setAt(0) },
          onColor: ({ value }) => setStops((s) => s.map((st, j) => (j === at ? { ...st, color: value } : st))),
        }}
        media={{
          src: image, preview: image ? { backgroundImage: `url(${image})` } : undefined,
          onFile: (file) => setImage(URL.createObjectURL(file)),
          mode, modes: MODES, onMode: setMode, tile, onTile: setTile,
        }}
        pattern={{ source, sources: SOURCES, onSource: setSource }} />
    </>
  )
}

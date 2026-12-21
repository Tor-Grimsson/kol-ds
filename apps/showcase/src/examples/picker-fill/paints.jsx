import { useRef, useState } from 'react'
import { Button, PickerFill } from '@kolkrabbi/kol-component'

export const title = 'Gradient, pattern, image and video'
export const text = 'With `anchor` and `open` it opens beside your own button, with a row of paints. It keeps no paint: hand each one in and take each change.'

const KINDS = [{ value: 'linear', label: 'Linear' }, { value: 'radial', label: 'Radial' }, { value: 'angular', label: 'Angular' }, { value: 'diamond', label: 'Diamond' }]
const MODES = [{ value: 'fill', label: 'Fill' }, { value: 'fit', label: 'Fit' }, { value: 'tile', label: 'Tile' }]

export default function Example() {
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
  const [pattern, setPattern] = useState({ tile: 'grid', scale: 100, spacing: [0, 0], align: [0, 0] })
  const file = useRef(null)
  return (
    <>
      <span ref={setAnchor} className="inline-flex">
        <Button size="md" variant="primary" aria-expanded={open} onClick={() => setOpen(!open)}>Fill</Button>
      </span>
      <PickerFill anchor={anchor} open={open} onClose={() => setOpen(false)} placement="bottom-start"
        kinds={['Solid', 'Gradient', 'Pattern', 'Image', 'Video']} kind={kind} onKind={setKind}
        color={solid.value} opacity={solid.opacity} onChange={setSolid}
        gradient={{
          kind: gradientKind, kinds: KINDS, onKind: setGradientKind, stops, selected: at, onSelect: setAt,
          onMove: setStops,
          onAdd: (pos, color, opacity) => { setStops((s) => [...s, { pos, color, opacity }]); setAt(stops.length) },
          onRemove: (i) => { setStops((s) => s.filter((_, j) => j !== i)); setAt(0) },
          onColor: ({ value, opacity }, i) => setStops((s) => s.map((st, j) => (j === i ? { ...st, color: value, opacity: opacity / 100 } : st))),
        }}
        media={{
          src: image, preview: image ? { backgroundImage: `url(${image})` } : undefined,
          onFile: (file) => setImage(URL.createObjectURL(file)),
          mode, modes: MODES, onMode: setMode, tile, onTile: setTile,
        }}
        pattern={{ ...pattern, onSelect: () => file.current.click(), onChange: (next) => setPattern((now) => ({ ...now, ...next })) }} />
      <input ref={file} type="file" accept="image/*" className="hidden"
        onChange={(e) => { const src = e.target.files[0]; if (src) setPattern((now) => ({ ...now, src: URL.createObjectURL(src) })) }} />
    </>
  )
}

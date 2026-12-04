import { useState } from 'react'
import { SliderStops } from '@kolkrabbi/kol-component'

export const stage = 'sm'

/* a gradient's stops: press the bar to add, drag a stop off to let it go, Left and Right on a focused stop */
const mix = (a, b, t) => '#' + [0, 2, 4].map((k) => Math.round(parseInt(a.slice(1 + k, 3 + k), 16) * (1 - t) + parseInt(b.slice(1 + k, 3 + k), 16) * t).toString(16).padStart(2, '0')).join('')

export default function SliderStopsPreview() {
  const [stops, setStops] = useState([{ pos: 0, color: '#E74C3C' }, { pos: 0.5, color: '#F59E0B' }, { pos: 1, color: '#3C8CE7' }])
  const [sel, setSel] = useState(0)
  const sorted = [...stops].sort((a, b) => a.pos - b.pos)
  const background = `linear-gradient(to right, ${sorted.map((s) => `${s.color} ${s.pos * 100}%`).join(', ')})`
  const colorAt = (p) => { const r = sorted.findIndex((s) => s.pos >= p); if (r <= 0) return sorted[Math.max(r, 0)].color; const a = sorted[r - 1], b = sorted[r]; return mix(a.color, b.color, (p - a.pos) / (b.pos - a.pos || 1)) }
  return (
    <div className="w-64">
      <SliderStops stops={stops} background={background} selected={sel} onSelect={setSel} onChange={setStops}
        onAdd={(pos) => { setStops((l) => [...l, { pos, color: colorAt(pos) }]); setSel(stops.length) }}
        onRemove={(i) => { setStops((l) => l.filter((_, j) => j !== i)); setSel(0) }} />
    </div>
  )
}

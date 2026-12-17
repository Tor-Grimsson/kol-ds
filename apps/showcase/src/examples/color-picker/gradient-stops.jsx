import { useState } from 'react'
import { SliderStops } from '@kolkrabbi/kol-component'

export const title = 'Gradient stops'
export const text = 'The picker\'s gradient bar, SliderStops, works alone. Press the bar to add a stop; drag one well off the bar to remove it. You build the gradient from the stops and pass it as `background`.'

const mix = (a, b, t) => '#' + [1, 3, 5].map((k) => Math.round(parseInt(a.slice(k, k + 2), 16) * (1 - t) + parseInt(b.slice(k, k + 2), 16) * t).toString(16).padStart(2, '0')).join('')

export default function ColorPickerGradientStops() {
  const [stops, setStops] = useState([{ pos: 0, color: '#E74C3C' }, { pos: 0.5, color: '#F2C14E' }, { pos: 1, color: '#3C8CE7' }])
  const [selected, setSelected] = useState(1)
  const sorted = [...stops].sort((a, b) => a.pos - b.pos)
  const colorAt = (pos) => {
    const i = sorted.findIndex((s) => s.pos >= pos)
    if (i <= 0) return sorted[Math.max(i, 0)].color
    const a = sorted[i - 1], b = sorted[i]
    return mix(a.color, b.color, (pos - a.pos) / (b.pos - a.pos || 1))
  }
  return (
    <div className="flex w-72 flex-col gap-3">
      <SliderStops stops={stops} selected={selected} onSelect={setSelected} onChange={setStops}
        background={`linear-gradient(to right, ${sorted.map((s) => `${s.color} ${s.pos * 100}%`).join(', ')})`}
        onAdd={(pos) => { setStops([...stops, { pos, color: colorAt(pos) }]); setSelected(stops.length) }}
        onRemove={(i) => { setStops(stops.filter((_, j) => j !== i)); setSelected(0) }} />
      <span className="kol-field-description tabular-nums">Stop {selected + 1} at {Math.round((stops[selected]?.pos ?? 0) * 100)}%</span>
    </div>
  )
}

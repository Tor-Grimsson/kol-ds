import { useState } from 'react'
import { ControlGroup, ControlSlider, ControlsCard, LabeledControl } from '@kolkrabbi/kol-component'

export const title = 'A shape tuned with sliders'
export const text = 'A menu, then sliders: the preview follows every move.'

const SHAPES = [{ value: 'square', label: 'Square' }, { value: 'circle', label: 'Circle' }, { value: 'diamond', label: 'Diamond' }]

export default function Example() {
  const [shape, setShape] = useState('square')
  const [size, setSize] = useState(96)
  const [turn, setTurn] = useState(0)
  const radius = shape === 'circle' ? '50%' : 'var(--kol-radius-8)'
  return (
    <ControlsCard size="md" className="w-full" label="Shape" options={SHAPES} value={shape} onChange={setShape}
      preview={<div className="bg-accent-primary transition-[border-radius] duration-200 ease-(--kol-ease-house) motion-reduce:transition-none"
        style={{ width: size, height: size, borderRadius: radius, transform: `rotate(${turn + (shape === 'diamond' ? 45 : 0)}deg)` }} />}>
      <LabeledControl horizontal label="Size"><ControlGroup aria-label="Size" min={32} max={140} value={size} onChange={setSize}><ControlSlider /></ControlGroup></LabeledControl>
      <LabeledControl horizontal label="Turn"><ControlGroup aria-label="Turn" min={0} max={90} value={turn} onChange={setTurn} formatValue={(v) => `${v}°`}><ControlSlider /></ControlGroup></LabeledControl>
    </ControlsCard>
  )
}

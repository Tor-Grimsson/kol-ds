import { useState } from 'react'
import {
  LabeledControlSection, LabeledControl, Slider, PropertyInput, TabsRow, ColorSwatch, Divider,
} from '@kolkrabbi/kol-component'

export const meta = {
  title: 'Inspector panel',
  description: 'An editor inspector with properties, sliders and swatches',
  category: 'panel',
  type: 'reference',
  status: 'active',
  updated: '2026-07-30',
  tags: ['domain/color', 'domain/editor', 'domain/slides', 'pattern/blocks'],
}
export const stage = 'sm'

export default function InspectorPanel() {
  const [x, setX] = useState(707)
  const [y, setY] = useState(499)
  const [opacity, setOpacity] = useState(64)
  const [blend, setBlend] = useState('normal')

  return (
    <div className="flex flex-col gap-5 rounded border border-fg-12 bg-surface-primary p-4">
      <LabeledControlSection variant="inspector" label="POSITION">
        <div className="grid grid-cols-2 gap-3">
          <PropertyInput label="X" type="number" value={x} onChange={(e) => setX(Number(e.target.value))} step={1} />
          <PropertyInput label="Y" type="number" value={y} onChange={(e) => setY(Number(e.target.value))} step={1} />
        </div>
      </LabeledControlSection>
      <Divider />
      <LabeledControlSection variant="inspector" label="APPEARANCE">
        <LabeledControl label={`OPACITY · ${opacity}%`}>
          <Slider min={0} max={100} value={opacity} onChange={setOpacity} variant="minimal" />
        </LabeledControl>
        <TabsRow variant="track" choice
          value={blend}
          onChange={setBlend}
          tabs={[
            { value: 'normal', label: 'Normal' },
            { value: 'multiply', label: 'Multiply' },
            { value: 'screen', label: 'Screen' },
          ]}
        />
      </LabeledControlSection>
      <Divider />
      <LabeledControlSection variant="inspector" label="FILL">
        <div className="flex items-center gap-2">
          {['#0E0E11', '#AD5038', '#3b82f6', '#22c55e', '#FAFAFA'].map((hex) => (
            <ColorSwatch key={hex} hex={hex} selected={hex === '#AD5038'} />
          ))}
        </div>
      </LabeledControlSection>
    </div>
  )
}

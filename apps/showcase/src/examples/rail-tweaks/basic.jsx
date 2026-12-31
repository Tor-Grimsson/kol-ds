import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'

export const height = 384

const shape = (d) => <svg viewBox="0 0 24 24" className="size-full bg-ui-field p-1"><path d={d} fill="currentColor" /></svg>
const SHAPES = [
  { value: 'circle', label: 'Circle', group: 'Basic', preview: shape('M12 2a10 10 0 1 0 0 20a10 10 0 0 0 0-20Z') },
  { value: 'square', label: 'Square', group: 'Basic', preview: shape('M3 3h18v18H3Z') },
  { value: 'triangle', label: 'Triangle', group: 'Basic', preview: shape('M12 3L22 21H2Z') },
  { value: 'kite', label: 'Kite', group: 'More', preview: shape('M12 1L20 9L12 23L4 9Z') },
  { value: 'cross', label: 'Cross', group: 'More', preview: shape('M9 2h6v7h7v6h-7v7H9v-7H2V9h7Z') },
]
const SPEC = {
  Shape: { section: 'Marks', editor: 'shape', options: SHAPES, default: 'circle' },
  Size: { section: 'Marks', editor: 'range', min: 0, max: 100, default: 40 },
  Spacing: { section: 'Marks', editor: 'range', min: 0, max: 64, default: 12 },
  Center: { section: 'Marks', editor: 'point', min: 0, max: 100, default: [50, 50] },
  Outline: { section: 'Marks', editor: 'boolean', default: false },
}

export default function Example() {
  const [values, setValues] = useState({ Shape: 'triangle', Size: 64 })
  const [locks, setLocks] = useState({ Spacing: true })
  const [drives, setDrives] = useState({ Spacing: 'Wave' })
  const dot = (key) => ({
    bound: !!drives[key], mode: drives[key],
    items: ['Constant', 'Wave', 'Noise'].map((label) => ({ label, checked: label === (drives[key] ?? 'Constant'), onClick: () => setDrives({ ...drives, [key]: label === 'Constant' ? undefined : label }) })),
  })
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })}
        dots={{ Size: dot('Size'), Spacing: dot('Spacing') }} locks={locks} onLock={(key) => setLocks({ ...locks, [key]: !locks[key] })} resets />
    </div>
  )
}

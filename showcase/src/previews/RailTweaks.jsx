import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'

/* kol-fxr's tweaks rail (plan-2026-12-08-ds-owns-the-ui 3.2): a spec drawn as rail sections, one row per control */
const SPEC = {
  size: { section: 'Shape', editor: 'range', min: 0, max: 100, step: 1, default: 40, unit: '%' },
  count: { section: 'Shape', editor: 'int', min: 1, max: 12, default: 4 },
  mode: { section: 'Shape', editor: 'enum', options: ['Soft', 'Hard'], default: 'Soft' },
  blend: { section: 'Look', editor: 'enum', options: ['Normal', 'Multiply', 'Screen'], default: 'Normal' },
  outline: { section: 'Look', editor: 'boolean', default: false },
  ink: { section: 'Look', editor: 'color', default: '#e8e4dc' },
  reset: { section: 'Look', editor: 'button', text: 'Reset' },
}

export default function RailTweaksPreview() {
  const [values, setValues] = useState({})
  return (
    <div className="flex w-[240px] flex-col bg-surface-secondary" data-rail="right">
      <RailTweaks spec={SPEC} values={values} onChange={(k, v) => setValues((s) => (k === 'reset' ? {} : { ...s, [k]: v }))} />
    </div>
  )
}

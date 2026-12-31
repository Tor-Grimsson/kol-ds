import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'

export const title = 'Tabs'
export const text = '`tabs` names the sections under each tab. Up to four options are a choice, more are a select, and a slider that crosses 0 fills from 0.'
export const height = 384

const SPEC = {
  Harmony: { section: 'Measures', editor: 'enum', options: ['Golden', 'Silver', 'Thirds', 'Fourths', 'Fifths'], default: 'Golden' },
  Balance: { section: 'Measures', editor: 'range', min: -1, max: 1, step: 0.01, default: 0.5 },
  Join: { section: 'Arcs', editor: 'enum', options: ['Union', 'Flip'], default: 'Union' },
  Ends: { section: 'Arcs', editor: 'enum', options: ['Auto', 'Round', 'Flat'], default: 'Auto' },
  Show: { section: 'Board', editor: 'enum', options: ['Form', 'Line', 'Both', 'None'], default: 'Form' },
  Guides: { section: 'Board', editor: 'boolean', default: true },
}
const TABS = [{ value: 'form', label: 'Form', sections: ['Measures', 'Arcs'] }, { value: 'view', label: 'View', sections: ['Board'] }]

export default function Example() {
  const [values, setValues] = useState({})
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} tabs={TABS} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })} />
    </div>
  )
}

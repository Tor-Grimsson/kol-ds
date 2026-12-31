import { useState } from 'react'
import { RailTweaks } from '@kolkrabbi/kol-component'

export const title = 'No line over a section'
export const text = '`line={false}` leaves out the line over each section, as in a popover\'s foot.'

const SPEC = {
  Width: { section: 'Measures', editor: 'range', min: 0, max: 100, default: 60 },
  Weight: { section: 'Measures', editor: 'range', min: 0, max: 100, default: 32 },
  Join: { section: 'Arcs', editor: 'enum', options: ['Union', 'Flip'], default: 'Union' },
  Round: { section: 'Arcs', editor: 'boolean', default: true },
}

export default function Example() {
  const [values, setValues] = useState({})
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks line={false} spec={SPEC} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })} />
    </div>
  )
}

import { useState } from 'react'
import { PickerFill, RailTweaks } from '@kolkrabbi/kol-component'

export const title = 'Gradient'
export const text = 'A strip of stops, with the picked stop under it. Press the strip to add a stop, and drag one well off it to take it away.'

const SPEC = {
  Colors: { section: 'Gradient', editor: 'gradient', default: [{ pos: 0, color: '#F7E4A0', opacity: 1 }, { pos: 0.5, color: '#7F77F7', opacity: 1 }, { pos: 1, color: '#E8308C', opacity: 1 }] },
}

export default function Example() {
  const [values, setValues] = useState({})
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} picker={PickerFill} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })} />
    </div>
  )
}

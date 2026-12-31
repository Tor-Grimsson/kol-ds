import { useState } from 'react'
import { PickerFill, RailTweaks } from '@kolkrabbi/kol-component'

export const title = 'Colour with opacity'
export const text = 'With `opacity: true` the value is `{ color, opacity }` and the row has a percent beside the hex.'

const SPEC = {
  Color: { section: 'Shape', editor: 'color', opacity: true, default: { color: '#FFFFFF', opacity: 100 } },
  Background: { section: 'Shape', editor: 'color', default: '#1A1A2E' },
}

export default function Example() {
  const [values, setValues] = useState({})
  return (
    <div className="flex w-72 flex-col">
      <RailTweaks spec={SPEC} picker={PickerFill} values={values} onChange={(key, value) => setValues({ ...values, [key]: value })} />
    </div>
  )
}

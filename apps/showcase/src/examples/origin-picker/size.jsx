import { useState } from 'react'
import { OriginPicker } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = 'The square is a field’s height at each size, so it lines up beside one. `2xs` fits a 16 icon.'

export default function OriginPickerSize() {
  const [point, setPoint] = useState([0, 0])
  return (
    <div className="flex items-center gap-4">
      {['2xs', 'xs', 'sm', 'md'].map((s) => <OriginPicker key={s} size={s} value={point} onChange={setPoint} className="[--kol-tone-bg:var(--kol-ui-field)]" />)}
    </div>
  )
}

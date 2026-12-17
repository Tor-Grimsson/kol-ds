import { useState } from 'react'
import { Input, OriginPicker } from '@kolkrabbi/kol-component'

export default function OriginPickerBasic() {
  const [point, setPoint] = useState([0.5, 0.5])
  return (
    <div className="flex items-center gap-2">
      <OriginPicker size="md" value={point} onChange={setPoint} ariaLabel="Transform origin" className="[--kol-tone-bg:var(--kol-ui-field)]" />
      <Input size="md" prefix="X" value={`${point[0] * 100}%`} readOnly chars={5} />
      <Input size="md" prefix="Y" value={`${point[1] * 100}%`} readOnly chars={5} />
    </div>
  )
}

import { useState } from 'react'
import { QuantityInput } from '@kolkrabbi/kol-component'

export const title = 'QuantityInput'

export default function QuantityInputBasic() {
  const [n, setN] = useState(2)
  return (
    <div className="w-44">
      <QuantityInput controls="field" size="md" ariaLabel="Copies" value={n} min={1} max={20} onChange={setN} />
    </div>
  )
}

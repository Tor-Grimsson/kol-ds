import { useState } from 'react'
import { Stroke } from '@kolkrabbi/kol-component'

export const title = 'Fewer rows'
export const text = 'Leave `ends`, `profile` or `mode` out of `value` and their rows go. This is a closed shape.'

export default function StrokeFewerRows() {
  const [value, setValue] = useState({ color: '#AD5038', opacity: 80, align: 'inside', weight: 2, style: 'Dashed', join: 'round', miter: 28.96 })
  return (
    <div className="w-60" data-rail>
      <Stroke value={value} onChange={(part) => setValue((v) => ({ ...v, ...part }))} />
    </div>
  )
}

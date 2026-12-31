import { useState } from 'react'
import { LightPad } from '@kolkrabbi/kol-component'

export const title = 'Size'
export const text = '`size` is the size of the fields, and the pad is as high as the two of them.'
export const height = 384

export default function Example() {
  const [light, setLight] = useState({ angle: 315, strength: 80 })
  return (
    <div className="flex w-48 flex-col gap-4">
      {['xs', 'sm', 'md', 'lg'].map((size) => <LightPad key={size} size={size} {...light} onChange={setLight} />)}
    </div>
  )
}

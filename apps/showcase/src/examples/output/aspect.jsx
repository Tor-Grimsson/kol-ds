import { useState } from 'react'
import { Output } from '@kolkrabbi/kol-component'

export const title = 'Aspect'
export const text = 'The left one keeps its shape, the right one takes any. Hold Shift to turn one into the other. Their place and size are remembered.'
export const height = 480

export default function Example() {
  const [went, setWent] = useState(0)
  const go = () => setWent((n) => n + 1)
  return (
    <div className="relative h-104 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <span className="absolute top-4 left-4 kol-ui-value text-body">Pressed {went}</span>
      <Output floating={{ corner: 'bottom-left', aspect: 'locked', storageKey: 'kol-example-output-locked' }} label="Go to Output, locked" onClick={go} ground="black" />
      <Output floating={{ corner: 'bottom-right', aspect: 'free', storageKey: 'kol-example-output-free' }} label="Go to Output, free" onClick={go} ground="black" />
    </div>
  )
}

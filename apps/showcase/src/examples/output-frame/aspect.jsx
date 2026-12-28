import { useState } from 'react'
import { OutputFrame } from '@kolkrabbi/kol-shell'

export const title = 'Aspect'
export const text = 'The left one keeps its shape, the right one takes any. Hold Shift to turn one into the other. Their place and size are remembered.'
export const height = 480

export default function Example() {
  const [went, setWent] = useState(0)
  const go = () => setWent((n) => n + 1)
  return (
    <div className="relative h-104 w-full overflow-hidden rounded-(--kol-radius-8) bg-ui-field">
      <span className="absolute top-4 left-4 kol-ui-value text-body">Pressed {went}</span>
      <OutputFrame label="Output, locked" corner="bottom-left" aspect="locked" onGo={go} storageKey="kol-example-output-locked" />
      <OutputFrame label="Output, free" corner="bottom-right" aspect="free" onGo={go} storageKey="kol-example-output-free" />
    </div>
  )
}

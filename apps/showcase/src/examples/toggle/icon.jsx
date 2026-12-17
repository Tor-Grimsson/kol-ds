import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Icon'
export const text = 'With only an icon, pass `label`. It is the tooltip.'

export default function ToggleIcon() {
  const [bold, setBold] = useState(true)
  const [italic, setItalic] = useState(false)
  return (
    <div className="flex gap-2">
      <Toggle size="md" icon="bold" label="Bold" pressed={bold} onChange={setBold} />
      <Toggle size="md" icon="italic" label="Italic" pressed={italic} onChange={setItalic} />
    </div>
  )
}

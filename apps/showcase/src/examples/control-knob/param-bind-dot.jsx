import { ControlKnob } from '@kolkrabbi/kol-hardware'
import { useState } from 'react'
import { ParamBindDot } from '@kolkrabbi/kol-component'

export const title = 'ParamBindDot'
export const text = 'The dot beside a value that can move on its own. It fills once the value is bound.'

const SOURCES = [['none', 'Constant'], ['track', 'Keyframes'], ['lfo', 'LFO']]

export default function Example() {
  const [value, setValue] = useState(40)
  const [source, setSource] = useState('lfo')
  return (
    <div className="flex items-start gap-2">
      <ControlKnob aria-label="Opacity" value={value} onChange={setValue} size="lg" />
      <ParamBindDot size="md" label="Opacity" bound={source !== 'none'} mode={SOURCES.find(([k]) => k === source)[1]}
        items={SOURCES.map(([k, label]) => ({ label, checked: source === k, onClick: () => setSource(k) }))} />
    </div>
  )
}

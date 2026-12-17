import { useState } from 'react'
import { Knob, ParamBindDot } from '@kolkrabbi/kol-component'

export const title = 'ParamBindDot'
export const text = 'The dot beside a value that can move on its own. It fills once the value is bound.'

const SOURCES = [['none', 'Constant'], ['track', 'Keyframes'], ['lfo', 'LFO']]

export default function KnobParamBindDot() {
  const [value, setValue] = useState(40)
  const [source, setSource] = useState('lfo')
  return (
    <div className="flex items-start gap-2">
      <Knob label="Opacity" value={value} onChange={setValue} size={64} />
      <ParamBindDot size="md" label="Opacity" bound={source !== 'none'} mode={SOURCES.find(([k]) => k === source)[1]}
        items={SOURCES.map(([k, label]) => ({ label, checked: source === k, onClick: () => setSource(k) }))} />
    </div>
  )
}

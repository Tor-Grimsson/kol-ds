import { useState } from 'react'
import { ChannelStrip, LedKey, Knob, LedToggle } from '@kolkrabbi/kol-hardware'
import { Slider } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function ChannelStripPreview() {
  const [on, setOn] = useState(true)
  const [a, setA] = useState(60)
  const [b, setB] = useState(30)
  const [opacity, setOpacity] = useState(80)
  return (
    <ChannelStrip
      power={<LedToggle value={on} onChange={setOn} label="on" horizontal />}
      controls={<div className="grid grid-cols-2 gap-2"><Knob label="INT" value={a} onChange={setA} size={36} /><Knob label="HUE" value={b} onChange={setB} size={36} /></div>}
      actions={<LedKey icon="save" title="save" iconSize={14} />}
      faders={<Slider label="Opacity" min={0} max={100} value={opacity} onChange={setOpacity} />}
    />
  )
}

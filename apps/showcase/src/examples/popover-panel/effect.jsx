import { useRef, useState } from 'react'
import { Button, ControlGroup, ControlSlider, LabeledControl, LabeledControlSection, PopoverEffect } from '@kolkrabbi/kol-component'

export const title = 'PopoverEffect, a foot from edge to edge'
export const text = '`footBleed` runs the foot to the sides and the bottom of the panel, so sections in it keep their own inset. `line={false}` leaves out the line over a section.'

export default function Example() {
  const anchor = useRef(null)
  const [open, setOpen] = useState(false)
  const [tab, setTab] = useState('Generate')
  const [v, setV] = useState({ weight: 40, slant: 10 })
  const row = (key, label) => (
    <LabeledControl horizontal label={label}>
      <ControlGroup aria-label={label} value={v[key]} onChange={(next) => setV((all) => ({ ...all, [key]: next }))} className="flex-1"><ControlSlider /></ControlGroup>
    </LabeledControl>
  )
  return (
    <>
      <span ref={anchor} className="inline-flex"><Button size="md" variant="primary" onClick={() => setOpen(!open)}>Tune</Button></span>
      <PopoverEffect anchor={anchor} open={open} onClose={() => setOpen(false)} name="Tune" icon="bezier" width={280}
        tabs={['Generate', 'Modify']} tab={tab} onTab={setTab} footBleed
        foot={<>
          <LabeledControlSection variant="rail" label="Stem" line={false}>{row('weight', 'Weight')}</LabeledControlSection>
          <LabeledControlSection variant="rail" label="Angle" line={false}>{row('slant', 'Slant')}</LabeledControlSection>
        </>} />
    </>
  )
}

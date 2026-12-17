import { useState } from 'react'
import { Button, LabeledControl, Slider, WindowFrame } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function WindowFramePreview() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('stripe')
  const [count, setCount] = useState(48)
  const steps = [{ key: 'field', label: 'Field', state: () => 'Radial' }, { key: 'stripe', label: 'Stripe Array', state: () => `${count} rows` }]
  return (
    <>
      <Button size="xs" onClick={() => setOpen(true)}>Open window</Button>
      {open && (
        <WindowFrame movable="preview" title="Stripe Array" kind="Generate" steps={steps} step={step} onStep={setStep} onClose={() => setOpen(false)}
          aside={<p className="kol-ui-help text-oq-64">Preview column</p>}
          footer={<><span className="flex-1" /><Button onClick={() => setOpen(false)}>Cancel</Button><Button variant="accent" onClick={() => setOpen(false)}>Apply</Button></>}>
          <LabeledControl label="Count"><Slider readout="input" value={count} onChange={setCount} min={1} max={120} step={1} aria-label="Count" /></LabeledControl>
        </WindowFrame>
      )}
    </>
  )
}

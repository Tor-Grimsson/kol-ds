import { useState } from 'react'
import { WindowGenerator } from '@kolkrabbi/kol-component'
import { Dots, Opens, dotGroups, dotStart, dotSteps } from '../../samples/windows.jsx'

export const title = 'Generator'
export const text = 'A tool\'s settings in steps, with marks on the picture to drag.'

export default function Example() {
  const [values, setValues] = useState(dotStart)
  const [step, setStep] = useState('field')
  const [live, setLive] = useState(true)
  const tool = { id: 'dots', valueOf: (x) => values[x.bind], set: (x) => (v) => setValues((was) => ({ ...was, [x.bind]: v })), layersFor: () => [] }
  return (
    <Opens label="Generate a pattern">
      {(close) => (
        <WindowGenerator tool={tool} title="Stipple" kind="Screens" steps={dotSteps} step={step} onStep={setStep} groups={dotGroups[step]} canApply
          live={live} onLive={setLive} onReset={() => setValues(dotStart)} onRandomise={() => {}} onCancel={close} onApply={close}
          preview={<Dots {...values} />} lights={values.lights} onLights={(lights) => setValues((was) => ({ ...was, lights }))}
          caption="Lights" description="Dots that gather round each light." />
      )}
    </Opens>
  )
}

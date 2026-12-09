import { useState } from 'react'
import { Button, WindowGenerator } from '@kolkrabbi/kol-component'

export const stage = 'md'

/* the generator window (from kol-fxr, plan-2026-12-09-fxr-forks-home 3.8): a tool's steps, its groups with the A to B
   table, the preview with its centre handle, and the footer; the engine here is a stand-in holding the values */
const CURVES = [{ value: 'linear', label: 'Linear' }, { value: 'ease', label: 'Ease' }]
const LAYOUT = { title: 'Layout', note: 'Placement and rhythm', controls: [
  { id: 'dir', name: 'Direction', type: 'segmented', bind: 'dir', options: [{ value: 'rows', label: 'Rows' }, { value: 'cols', label: 'Columns' }] },
  { id: 'count', name: 'Count', type: 'slider', bind: 'count', min: 1, max: 48, step: 1 },
  { id: 'angle', name: 'Angle', type: 'slider', bind: 'angle', min: -90, max: 90, step: 1, format: (v) => `${v}°` },
] }
const RAMPS = { title: 'Shape ramps', note: 'Interpolate from A to B', controls: [
  { id: 'width', name: 'Width', type: 'ramp', bind: 'width' },
  { id: 'gap', name: 'Gap', type: 'ramp', bind: 'gap' },
] }
const MORE = { title: 'Layout', controls: [{ id: 'align', name: 'Align to path', type: 'toggle' }] }
const STEPS = [{ key: 'stripe', label: 'Stripe Array', state: (p) => `${p.count} rows` }, { key: 'frame', label: 'Frame', state: () => '128 px inset' }]

export default function WindowGeneratorPreview() {
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState('stripe')
  const [live, setLive] = useState(true)
  const [centre, setCentre] = useState([0.5, 0.5])
  const [p, setP] = useState({ dir: 'rows', count: 11, angle: 0, width: { a: 54.4, b: 4.1, curve: 'linear' }, gap: { a: 33, b: 33, curve: 'linear' } })
  const tool = { id: 'generate', valueOf: (x) => p[x.bind], set: (x) => (v) => setP((q) => ({ ...q, [x.bind]: v })), layersFor: () => [], run: () => {} }
  const close = () => setOpen(false)
  return (
    <>
      <Button size="sm" onClick={() => setOpen(true)}>Open window</Button>
      {open && (
        <WindowGenerator tool={tool} title="Stripe Array" kind="Arrays" steps={STEPS} step={step} onStep={setStep} params={p}
          groups={step === 'stripe' ? [LAYOUT, RAMPS] : []} advanced={[MORE]} advancedKey={`preview:${step}`} curves={CURVES}
          onExpand={close} canApply style={{ value: 'stripe', options: [{ value: 'stripe', label: 'Stripe Array' }], onChange: () => {} }}
          live={live} onLive={setLive} onReset={() => {}} onRandomise={() => {}} onCancel={close} onApply={close}
          preview={<div className="size-3/4 bg-[repeating-linear-gradient(var(--kol-surface-on-primary)_0_6px,transparent_6px_14px)]" />}
          centre={centre} onCentre={(u, v) => setCentre([u, v])} caption={`${p.count} rows`}
          description="Rows of bands whose width, gap and ends ramp from A to B." noParam={() => 'No setting for this yet'} />
      )}
    </>
  )
}

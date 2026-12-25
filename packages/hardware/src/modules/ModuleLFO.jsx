import { ModuleRow } from '../frames/ModuleLayout.jsx'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleLFO — The body of the LFO module. The four wave shapes, the rate, depth and offset knobs, the clock input and
 * the output. With its own `shapes`, `knobs` and `clkPort="rst"` it is the Ramp module's body.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {number}   rate, depth, offset   with `onRateChange`, `onDepthChange`, `onOffsetChange`
 * @param {'sin'|'saw'|'tri'|'sqr'} shape, {Function} onShapeChange
 * @param {Array<{value:string, icon:string}>} shapes   the shape keys (default the four waves), in `columns` (default 2)
 * @param {Array<object>} knobs   the knobs, each a knob's own props (default rate, depth and offset); one with a `port` gets a small jack beside it, with `active` and `signalRef`
 * @param {string}   clkPort      the clock input's port (default clk)
 * @param {object}   words        { clk, out }, the two jacks' labels
 * @param {boolean}  syncConnected   the clock input is patched
 * @param {{current:*}} syncInRef, outRef   the jacks' signals
 */
const SHAPES = [
  { value: 'sin', icon: 'wave-sin' }, { value: 'saw', icon: 'wave-saw' },
  { value: 'tri', icon: 'wave-tri' }, { value: 'sqr', icon: 'wave-sqr' },
]

export default function ModuleLFO({ jack, id, shapes = SHAPES, columns = 2, knobs, clkPort = 'clk', words = {}, rate, depth, offset, shape, onRateChange, onDepthChange, onOffsetChange, onShapeChange, syncConnected, syncInRef, outRef }) {
  const Jack = jack ?? JackSocket
  const dials = knobs ?? [
    { value: rate, onChange: onRateChange, label: 'rate' },
    { value: depth, onChange: onDepthChange, label: 'dep' },
    { value: offset, onChange: onOffsetChange, label: 'ofs', bipolar: true },
  ]
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <ModuleIconSelect value={shape} onChange={onShapeChange} columns={columns} items={shapes} />
      {dials.map(({ port, active, signalRef, ...knob }, i) => port
        ? (
          <ModuleRow key={i}>
            <Jack type="in" port={port} moduleId={id} active={active} signalRef={signalRef} size="sm" />
            <ModuleKnob {...knob} />
          </ModuleRow>
        )
        : <ModuleKnob key={i} {...knob} />)}
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port={clkPort} moduleId={id} active={syncConnected} signalRef={syncInRef} label={words.clk ?? 'clk'} />
        <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outRef} label={words.out ?? 'out'} />
      </div>
    </div>
  )
}

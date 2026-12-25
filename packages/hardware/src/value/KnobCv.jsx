import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'
import ControlKnob from './ControlKnob.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import ParamSheet from './ParamSheet.jsx'

/**
 * KnobCv — A CV jack and what it modulates. A CV jack and the knob or slider it modulates. A CV input jack and the knob it modulates, in a row or a column; or the panel slider, in a row the width of its column.
 *
 * @param {'knob'|'slider'} control  what the jack modulates (default knob); a slider takes value, onChange, label, min (0), max (100) and step (1)
 * @param {'horizontal'|'vertical'} direction  the jack beside the knob, or above it (default horizontal)
 * @param {string}   port, moduleId  the jack's address, handed to `jackComponent`
 * @param {boolean}  active           a cable is on the jack
 * @param {object}   signalRef        the jack's live signal
 * @param {'sm'|'md'} jackSize        (default sm)
 * @param {ElementType} jackComponent the wired jack (default the presentational `JackSocket`)
 * @param {string}   labelPlacement   the knob's label placement
 * @param {string}   size             the knob's size, xs, sm, md or lg (default xs)
 * @param {...*}     knobProps        value, onChange, label, min, max, bipolar, labelMinWidth, defaultValue
 */
export default function KnobCv({ control = 'knob', direction = 'horizontal', port, moduleId, active, signalRef, jackSize = 'sm', jackComponent, labelPlacement, size = 'xs', value, onChange, ...knobProps }) {
  const [held, setHeld] = useState(null)
  if (control === 'slider') {
    const { min = 0, max = 100, step = 1, label } = knobProps
    return (
      <div className="flex w-full items-center gap-1">
        <LabeledJack type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} jackComponent={jackComponent} />
        <ControlSlider variant="panel" label={label} min={min} max={max} step={step} value={value} onChange={onChange} onHold={setHeld} />
        {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
      </div>
    )
  }
  return (
    <div className={`flex items-center gap-1 ${direction === 'vertical' ? 'flex-col' : 'flex-row'}`}>
      <LabeledJack type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} jackComponent={jackComponent} />
      <ControlKnob variant="panel" labelPlacement={labelPlacement} size={size} value={value} onChange={onChange} onHold={setHeld} {...knobProps} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </div>
  )
}

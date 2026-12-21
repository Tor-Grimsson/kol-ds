import { useState } from 'react'
import ControlKnob from './ControlKnob.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import ParamSheet from './ParamSheet.jsx'

/**
 * KnobCv — A CV jack and the knob it modulates. A CV input jack and the knob it modulates, in a row or a column.
 *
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
export default function KnobCv({ direction = 'horizontal', port, moduleId, active, signalRef, jackSize = 'sm', jackComponent, labelPlacement, size = 'xs', value, onChange, ...knobProps }) {
  const [held, setHeld] = useState(null)
  return (
    <div className={`flex items-center gap-1 ${direction === 'vertical' ? 'flex-col' : 'flex-row'}`}>
      <LabeledJack type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} jackComponent={jackComponent} />
      <ControlKnob variant="panel" labelPlacement={labelPlacement} size={size} value={value} onChange={onChange} onHold={setHeld} {...knobProps} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </div>
  )
}

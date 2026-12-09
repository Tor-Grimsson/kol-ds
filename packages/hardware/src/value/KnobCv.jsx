import { useState } from 'react'
import { Knob } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import ParamSheet from './ParamSheet.jsx'

/* A CV JACK BESIDE ITS KNOB, from kol-fxr's `src/monitor/modules/parametric/CvKnob.jsx` with its `Knob.jsx` seam
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The consumer's wired jack rides in through `jackComponent`, as
 * LabeledJack's does; a touch hold on the knob opens the `ParamSheet`. */

/**
 * KnobCv — A CV input jack and the knob it modulates, in a row or a column.
 *
 * @param {'horizontal'|'vertical'} direction  the jack beside the knob, or above it (default horizontal)
 * @param {string}   port, moduleId  the jack's address, handed to `jackComponent`
 * @param {boolean}  active           a cable is on the jack
 * @param {object}   signalRef        the jack's live signal
 * @param {'sm'|'md'} jackSize        (default sm)
 * @param {ElementType} jackComponent the wired jack (default the presentational `JackSocket`)
 * @param {string}   labelPlacement   the knob's label placement
 * @param {string}   size             the knob's size (default sm)
 * @param {...*}     knobProps        value, onChange, label, min, max, bipolar, labelMinWidth, defaultValue
 */
export default function KnobCv({ direction = 'horizontal', port, moduleId, active, signalRef, jackSize = 'sm', jackComponent, labelPlacement, size = 'sm', value, onChange, ...knobProps }) {
  const [held, setHeld] = useState(null)
  return (
    <div className={`flex items-center gap-1 ${direction === 'vertical' ? 'flex-col' : 'flex-row'}`}>
      <LabeledJack type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} jackComponent={jackComponent} />
      <Knob variant="panel" labelPlacement={labelPlacement} size={size} value={value} onChange={onChange} onHold={setHeld} {...knobProps} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </div>
  )
}

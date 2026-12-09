import { useState } from 'react'
import { Slider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import ParamSheet from './ParamSheet.jsx'

/* A CV JACK BESIDE ITS SLIDER, from kol-fxr's `src/monitor/modules/parametric/CvSlider.jsx` with its `Fader.jsx` seam
 * (kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The consumer's wired jack rides in through `jackComponent`, as
 * LabeledJack's does; a touch hold on the slider opens the `ParamSheet`. */

/**
 * SliderCv — A CV input jack and the panel slider it modulates, in a row the width of its column.
 *
 * @param {string}   port, moduleId  the jack's address, handed to `jackComponent`
 * @param {boolean}  active           a cable is on the jack
 * @param {object}   signalRef        the jack's live signal
 * @param {'sm'|'md'} jackSize        (default sm)
 * @param {ElementType} jackComponent the wired jack (default the presentational `JackSocket`)
 * @param {string}   label
 * @param {number}   value, min (0), max (100), step (1)
 * @param {Function} onChange
 */
export default function SliderCv({ port, moduleId, active, signalRef, jackSize = 'sm', jackComponent, label, min = 0, max = 100, step = 1, value, onChange }) {
  const [held, setHeld] = useState(null)
  return (
    <div className="flex w-full items-center gap-1">
      <LabeledJack type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} jackComponent={jackComponent} />
      <Slider variant="panel" label={label} min={min} max={max} step={step} value={value} onChange={onChange} onHold={setHeld} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </div>
  )
}

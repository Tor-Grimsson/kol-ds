import { useState } from 'react'
import { ControlSlider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import ParamSheet from './ParamSheet.jsx'

/**
 * SliderCv — A CV jack and the slider it modulates. A CV input jack and the panel slider it modulates, in a row the width of its column.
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
      <ControlSlider variant="panel" label={label} min={min} max={max} step={step} value={value} onChange={onChange} onHold={setHeld} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </div>
  )
}

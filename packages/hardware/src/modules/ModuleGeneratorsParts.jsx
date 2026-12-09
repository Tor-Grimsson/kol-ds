import { useState } from 'react'
import { Knob, Slider } from '@kolkrabbi/kol-component'
import ParamSheet from '../value/ParamSheet.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import IconButton from '../switches/IconButton.jsx'

/* THE GENERATOR FACES' SHARED PARTS, from kol-fxr's `src/monitor/modules/parametric/` (`Knob.jsx`, `Fader.jsx`,
 * `CvKnob.jsx`, `CvSlider.jsx`, `IconSelect.jsx`; kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4), carried as they are.
 * The faces of the generators group read them; not exported from the package. A jack here is the consumer's wired jack,
 * handed in as `jack` and laid by `LabeledJack`. */

/**
 * ModuleKnob — The panel Knob; a touch hold opens `ParamSheet` for it (fxr's seam over the one Knob).
 *
 * @param {string}   variant   the label placement (Knob's `labelPlacement`)
 * @param {'sm'|'md'|'lg'} size  (default sm)
 */
export function ModuleKnob({ variant, size = 'sm', value, onChange, ...props }) {
  const [held, setHeld] = useState(null)
  return (
    <>
      <Knob variant="panel" labelPlacement={variant} size={size} value={value} onChange={onChange} onHold={setHeld} {...props} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </>
  )
}

/**
 * ModuleFader — The panel Slider; a touch hold opens `ParamSheet` for it.
 */
export function ModuleFader({ value, onChange, ...props }) {
  const [held, setHeld] = useState(null)
  return (
    <>
      <Slider variant="panel" value={value} onChange={onChange} onHold={setHeld} {...props} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </>
  )
}

/**
 * ModuleCvKnob — A CV input jack and a knob, in a row or a column.
 *
 * @param {ElementType} jack  the consumer's wired jack
 * @param {'horizontal'|'vertical'} direction  (default horizontal)
 */
export function ModuleCvKnob({ jack, port, moduleId, active, signalRef, value, onChange, label, min, max, bipolar, variant, labelMinWidth, jackSize = 'sm', direction = 'horizontal', defaultValue }) {
  const vertical = direction === 'vertical'
  return (
    <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: 4 }}>
      <LabeledJack jackComponent={jack} type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} />
      <ModuleKnob value={value} onChange={onChange} label={label} min={min} max={max} bipolar={bipolar} variant={variant} labelMinWidth={labelMinWidth} defaultValue={defaultValue} />
    </div>
  )
}

/**
 * ModuleCvSlider — A CV input jack and a horizontal slider.
 *
 * @param {ElementType} jack  the consumer's wired jack
 */
export function ModuleCvSlider({ jack, port, moduleId, active, signalRef, value, onChange, label, min = 0, max = 100, step = 1, jackSize = 'sm' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: '100%' }}>
      <LabeledJack jackComponent={jack} type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} />
      <ModuleFader label={label} min={min} max={max} step={step} value={value} onChange={onChange} />
    </div>
  )
}

/**
 * ModuleIconSelect — A grid of icon keys, one lit.
 *
 * @param {Array<{value:string, icon:string, label?:string}>} items
 * @param {number} columns  (default 2)
 */
export function ModuleIconSelect({ value, onChange, items, columns = 2 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 6 }}>
      {items.map(item => (
        <IconButton
          key={item.value}
          icon={item.icon}
          title={item.label || item.value}
          active={value === item.value}
          onClick={() => onChange(item.value)}
        />
      ))}
    </div>
  )
}

import { useState } from 'react'
import ControlKnob from '../value/ControlKnob.jsx'
import { ControlSlider } from '@kolkrabbi/kol-component'
import ParamSheet from '../value/ParamSheet.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import LedKey from '../switches/LedKey.jsx'

/**
 * ModuleKnob — The panel ControlKnob; a touch hold opens `ParamSheet` for it (fxr's seam over the one ControlKnob).
 *
 * @param {string}   variant   the label placement (ControlKnob's `labelPlacement`)
 * @param {'xs'|'sm'|'md'|'lg'} size  24, 32, 40 or 64 (default xs)
 */
export function ModuleKnob({ variant, size = 'xs', value, onChange, ...props }) {
  const [held, setHeld] = useState(null)
  return (
    <>
      <ControlKnob variant="panel" labelPlacement={variant} size={size} value={value} onChange={onChange} onHold={setHeld} {...props} />
      {held && <ParamSheet {...held} value={value} onChange={onChange} onClose={() => setHeld(null)} />}
    </>
  )
}

/**
 * ModuleFader — The panel ControlSlider; a touch hold opens `ParamSheet` for it.
 */
export function ModuleFader({ value, onChange, ...props }) {
  const [held, setHeld] = useState(null)
  return (
    <>
      <ControlSlider variant="panel" value={value} onChange={onChange} onHold={setHeld} {...props} />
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
        <LedKey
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

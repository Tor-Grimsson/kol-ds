import { Dropdown } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* THE COLORIZER MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/ColorizerModule.jsx` (`ColorizerPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleColorizer — The body of the Colorizer module. Sandin-IP-style colorizer: grayscale scalar in, palette gradient color out. The luma-keyer half of the Sandin pair is deliberately NOT a module — Comparator + Switch already compose it (see 08-slit-echo-dev). 8HP 1U.
 *
 * @param {*}        palette
 * @param {string[]} paletteNames  the palettes the picker offers
 * @param {*}        spread
 * @param {*}        ofs
 * @param {Function} onPalette
 * @param {Function} onSpread
 * @param {Function} onOfs
 * @param {string}   id
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleColorizer({ palette, paletteNames, spread, ofs, onPalette, onSpread, onOfs, id, inConn, inRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0, gap: 4,
    }}>
      <Dropdown size="xs" variant="grey" value={palette} options={paletteNames.map((o) => ({ value: o, label: o }))} onChange={onPalette} />
      <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <Knob value={spread} onChange={onSpread} label="sprd" />
        <Knob value={ofs} onChange={onOfs} label="ofs" />
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}

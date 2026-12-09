import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import PanelKnob from '../value/Knob.jsx'

/* fxr's `parametric/CvKnob.jsx`: a CV jack beside its knob */
function CvKnob({ port, moduleId, active, signalRef, value, onChange, label, min, max, bipolar, variant, labelMinWidth, jackSize = 'sm', direction = 'horizontal', defaultValue, jackComponent, iconComponent, knobComponent: Knob }) {
  const vertical = direction === 'vertical'
  return (
    <div style={{ display: 'flex', flexDirection: vertical ? 'column' : 'row', alignItems: 'center', gap: 4 }}>
      <LabeledJack jackComponent={jackComponent} iconComponent={iconComponent} type="in" port={port} moduleId={moduleId} active={active} signalRef={signalRef} size={jackSize} />
      <Knob value={value} onChange={onChange} label={label} min={min} max={max} bipolar={bipolar} variant={variant} labelMinWidth={labelMinWidth} defaultValue={defaultValue} />
    </div>
  )
}

/* THE RUTTETRA MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/RuttEtraModule.jsx` (`RuttEtraPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleRuttEtra — The body of the RuttEtra module. Scan processor (Rutt/Etra 1972, the Vasulka instrument). Luminance displaces scanlines vertically: bright areas push their line up. CHAINABLE: any signal in → displaced scanline POINTS out. The internal low-res rasterize + luma sample is an implementation detail (ARCHITECTURE §1); the wire protocol sees vectors on both sides. Design doc: .kol/llm-plan/09-rutt-etra-dev.md 10HP 3U, math category.
 *
 * @param {*}        amt
 * @param {*}        res
 * @param {*}        gain
 * @param {Function} onAmt
 * @param {Function} onRes
 * @param {Function} onGain
 * @param {string}   id
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {boolean}  amtConn
 * @param {object}   amtRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} knobComponent  the knob (default the package's panel `Knob`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleRuttEtra({ amt, res, gain, onAmt, onRes, onGain, id, inConn, inRef, amtConn, amtRef, outRef, jackComponent: Jack = JackSocket, knobComponent: Knob = PanelKnob, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', paddingBlock: 6, paddingInline: 0,
    }}>
      <CvKnob {...kit} knobComponent={Knob} port="amt" moduleId={id} active={amtConn} signalRef={amtRef} value={amt} onChange={onAmt} label="amt" />
      <Knob value={res} onChange={onRes} label="lines" />
      <Knob value={gain} onChange={onGain} label="gain" />
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}

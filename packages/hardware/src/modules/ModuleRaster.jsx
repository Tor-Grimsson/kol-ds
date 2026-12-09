import { Stepper } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob, ModuleCvKnob } from './ModuleGeneratorsParts.jsx'

/* THE RASTER MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/RasterModule.jsx` (`RasterPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame`, keeps the pixel ops
 * and draws the screen through `canvasRef`. */

/**
 * ModuleRaster — The body of the Raster module. The screen, then the op stepper, the amount knob with its CV jack,
 * resolution and fade, the input and the pen input.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {string[]} modes   the ops the stepper steps through
 * @param {string}   mode, {Function} onModeChange   `(mode)`
 * @param {number}   amt, res, fade   with `onAmtChange`, `onResChange`, `onFadeChange`
 * @param {boolean}  inConn, penConn, amtConn   which inputs are patched
 * @param {{current:*}} inRef, penRef, amtInRef   their signals
 */
export default function ModuleRaster({ jack, id, canvasRef, modes, mode, amt, res, fade, onModeChange, onAmtChange, onResChange, onFadeChange, inConn, inRef, penConn, penRef, amtConn, amtInRef }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 4 }}>
      <canvas
        ref={canvasRef}
        width={240}
        height={140}
        style={{ flex: 1, width: '100%', borderRadius: 2, border: 'var(--kol-hw-line) solid var(--kol-fg-08)' }}
      />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
        <Stepper size="xs" layout="inline" className="uppercase" options={modes} value={mode} onChange={(e) => onModeChange(e.target.value)} />
        <ModuleCvKnob jack={jack} port="amt" moduleId={id} active={amtConn} signalRef={amtInRef} value={amt} onChange={onAmtChange} label="amt" />
        <ModuleKnob value={res} onChange={onResChange} label="res" />
        <ModuleKnob value={fade} onChange={onFadeChange} label="fade" />
        <LabeledJack jackComponent={jack} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
        <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConn} signalRef={penRef} label="pen" size="sm" />
      </div>
    </div>
  )
}

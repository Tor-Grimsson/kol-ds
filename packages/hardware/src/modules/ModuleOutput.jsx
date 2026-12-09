import { Divider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleKnob } from './ModuleGeneratorsParts.jsx'

/* THE OUTPUT MODULE'S FACE, from kol-fxr's `src/monitor/modules/display/OutputModule.jsx` (`OutputPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and composites the
 * layers on the screen through `canvasRef` (`data-output-canvas` marks it for the patch cover). */

const CHANNELS = ['a', 'b', 'c', 'd']

/**
 * ModuleOutput — The body of the Output module. The screen, then the background CV and knob, trails, the four layer
 * inputs and the pen input.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {object}   canvasRef   the screen; the consumer draws it
 * @param {number}   bg, trails   with `onBgChange`, `onTrailsChange`
 * @param {Object<string, boolean>} connected   the layer inputs patched, by `a` to `d`
 * @param {{current: Object<string, *>}} inputRefs   the layer inputs' signals, by `a` to `d`
 * @param {boolean}  penConnected, bgConnected   which other inputs are patched
 * @param {{current:*}} penRef, bgInRef   their signals
 */
export default function ModuleOutput({ jack, id, canvasRef, bg, trails, onBgChange, onTrailsChange, connected, inputRefs, penConnected, penRef, bgConnected, bgInRef }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      gap: 4,
    }}>

      <canvas
        data-output-canvas
        ref={canvasRef}
        width={240}
        height={140}
        style={{
          flex: 1,
          width: '100%',
          borderRadius: 2,
          border: 'var(--kol-hw-line) solid var(--kol-fg-08)',
        }}
      />

      <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: 6 }}>
        <LabeledJack jackComponent={jack} type="in" port="bg" moduleId={id} active={bgConnected} signalRef={bgInRef} label="cv" size="sm" />
        <ModuleKnob value={bg} onChange={onBgChange} label="bg" />
        <ModuleKnob value={trails} onChange={onTrailsChange} label="trails" />
        <Divider variant="vertical" height="fill" className="py-1.5" />
        {CHANNELS.map(ch => (
          <LabeledJack
            key={ch}
            jackComponent={jack}
            type="in"
            port={ch}
            moduleId={id}
            active={connected[ch]}
            signalRef={{ get current() { return inputRefs.current[ch] } }}
            label={ch}
          />
        ))}
        <Divider variant="vertical" height="fill" className="py-1.5" />
        <LabeledJack jackComponent={jack} type="in" port="pen" moduleId={id} active={penConnected} signalRef={penRef} label="pen" size="sm" />
      </div>
    </div>
  )
}

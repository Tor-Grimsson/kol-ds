import { Output } from '@kolkrabbi/kol-component'
import JackSocket from '../indicators/JackSocket.jsx'
import LED from '../indicators/LED.jsx'
import FlipToggle from '../switches/FlipToggle.jsx'
import LedToggle from '../switches/LedToggle.jsx'
import { ModuleKnob } from '../modules/ModuleGeneratorsParts.jsx'

const readout = (v) => (typeof v === 'number' ? (Number.isInteger(v) ? v : v.toFixed(1)) : v)

function Mark({ marking, shown, onMark, name }) {
  if (!marking) return null
  const on = !!shown?.has(name)
  return <button type="button" data-mark={name} aria-pressed={on} aria-label="Show on the closed unit" onClick={() => onMark?.(name)} className="kol-hw-mark size-1.5 shrink-0 cursor-pointer" />
}

function Port({ type, id, port, label, active, signalRef, jack: Jack, mark }) {
  return (
    <div className={`flex items-center gap-1.5 ${type === 'out' ? 'flex-row-reverse' : ''}`}>
      <Jack type={type} port={port} moduleId={id} active={active} signalRef={signalRef} size="sm" />
      <span className="kol-hw-word">{label ?? port}</span>
      <Mark {...mark} name={`${id}:${type}:${port}`} />
    </div>
  )
}

/**
 * ModuleBody: A module's body from its parts list. One body for any module: inputs down the left, outputs down the
 * right, the controls between them and a screen above. It is as big as what is in it, so it fits a
 * `ModuleFrame variant="outline"` on a canvas. From kol-monitor's open field.
 *
 * @param {string}  id        the module's id, handed to the jacks
 * @param {Array}   ins       `{ port, label, active, signalRef }` for each input
 * @param {Array}   outs      `{ port, label, signalRef }` for each output
 * @param {Array}   knobs     `{ label, value, onChange, min, max, bipolar, defaultValue, cv }`; `cv` is the input beside it, `{ port, active, signalRef }`
 * @param {Array}   flips     `{ labelA, labelB, value, onChange, led }`, a two-way switch, up is `labelA` and true; `led` is `{ on, color }`
 * @param {Array}   toggles   `{ label, value, onChange }`
 * @param {Array}   selects   `{ label, value, onChange, options }`, one of a few, `options` as `{ value, label }`
 * @param {Array}   leds      `{ label, on, color }`
 * @param {object}  screen    `{ canvasRef, width, height, attrs }`, the module's own canvas, drawn by its engine
 * @param {number}  columns   how many controls stand side by side (default 3)
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {boolean} compact   in a closed `ModuleUnit`: only the parts in `shown`; the screen stays mounted and hidden
 * @param {boolean} marking   each jack and knob has a dot that puts it in `shown`
 * @param {Set}     shown     the parts shown on the closed unit, as `id:in:port`, `id:out:port` and `id:knob:label`
 * @param {Function} onMark   `(name) => void`, a dot was pressed
 */
export default function ModuleBody({
  id, ins = [], outs = [], knobs = [], flips = [], toggles = [], selects = [], leds = [], screen, columns = 3,
  jack: Jack = JackSocket, compact = false, marking = false, shown, onMark,
}) {
  if (compact) {
    const has = (k) => !!shown?.has(`${id}:${k}`)
    ins = ins.filter((p) => has(`in:${p.port}`))
    outs = outs.filter((p) => has(`out:${p.port}`))
    knobs = knobs.filter((k) => has(`knob:${k.label}`) || (k.cv && has(`in:${k.cv.port}`)))
    flips = toggles = selects = leds = []
  }
  const mark = { marking, shown, onMark }
  const controls = knobs.length + flips.length + toggles.length + selects.length + leds.length
  return (
    <div data-module-parts className={`flex flex-col gap-2 ${compact ? '' : 'p-1.5'}`.trim()}>
      {screen && (
        <Output canvasRef={screen.canvasRef} canvasAttrs={screen.attrs} width={screen.width ?? 320} height={screen.height ?? 180} aspect={null} ground="none" radius={0}
          className="kol-hw-screen" style={{ display: compact ? 'none' : 'flex', flex: 'none', width: screen.width ?? 320, height: screen.height ?? 180, overflow: 'hidden' }} />
      )}
      <div className="flex items-stretch gap-4">
        {ins.length > 0 && (
          <div className="flex flex-col justify-center gap-2">
            {ins.map((p) => <Port key={p.port} type="in" id={id} jack={Jack} mark={mark} {...p} />)}
          </div>
        )}
        {controls > 0 && (
          <div className="grid flex-1 items-start justify-items-center gap-x-3 gap-y-2" style={{ gridTemplateColumns: `repeat(${Math.min(columns, controls)}, auto)` }}>
            {selects.map((s) => (
              <div key={s.label} className="col-span-full flex flex-col items-center gap-1">
                <span className="kol-hw-word">{s.label}</span>
                <div className="flex flex-wrap justify-center gap-1">
                  {s.options.map((o) => (
                    <button key={o.value} type="button" onClick={() => s.onChange(o.value)} aria-pressed={s.value === o.value} className="kol-hw-word kol-hw-option cursor-pointer px-1.5 py-0.5">{o.label ?? o.value}</button>
                  ))}
                </div>
              </div>
            ))}
            {knobs.map(({ cv, label, ...k }) => (
              <div key={label} className="flex flex-col items-center gap-0.5">
                <div className="flex items-center gap-1">
                  {cv && <Jack type="in" port={cv.port} moduleId={id} active={cv.active} signalRef={cv.signalRef} size="sm" />}
                  <ModuleKnob size="sm" {...k} />
                </div>
                <span className="flex items-center gap-1"><span className="kol-hw-word">{label}</span><Mark {...mark} name={`${id}:knob:${label}`} /></span>
                <span className="kol-hw-word kol-hw-word--value tabular-nums">{readout(k.value)}</span>
              </div>
            ))}
            {flips.map((f, i) => (
              <div key={i} className="flex items-center gap-1">
                {f.led && <LED active={!!f.led.on} size="sm" color={f.led.color} />}
                <FlipToggle value={!!f.value} onChange={f.onChange} labelA={f.labelA} labelB={f.labelB} />
              </div>
            ))}
            {toggles.map((t, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <LedToggle value={!!t.value} size="sm" onChange={() => t.onChange(!t.value)} />
                <span className="kol-hw-word">{t.label}</span>
              </div>
            ))}
            {leds.map((l) => (
              <div key={l.label} className="flex flex-col items-center gap-1">
                <LED active={!!l.on} size="sm" color={l.color} />
                <span className="kol-hw-word">{l.label}</span>
              </div>
            ))}
          </div>
        )}
        {outs.length > 0 && (
          <div className="ml-auto flex flex-col justify-center gap-2">
            {outs.map((p) => <Port key={p.port} type="out" id={id} jack={Jack} mark={mark} {...p} />)}
          </div>
        )}
      </div>
    </div>
  )
}

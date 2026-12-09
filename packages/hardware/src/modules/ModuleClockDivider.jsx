import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE CLOCK DIVIDER MODULE'S FACE, from kol-fxr's `src/monitor/modules/control/ClockDividerModule.jsx`
 * (`ClockDividerPanel`; kol-ds-ui plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its
 * `ModuleFrame` and keeps the dividing. */

const DIVS = [1, 2, 3, 4, 5, 6, 7, 8]

/**
 * ModuleClockDivider — The body of the Clock Divider module. The clock input, the eight division outputs, and the
 * rotate and reset inputs.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {boolean}  inConn, rotConn, rstConn   which inputs are patched
 * @param {{current:*}} inRef, rotRef, rstRef   the inputs' signals
 * @param {Object<number, {current:*}>} outRefs  the division outputs' signals, by division 1 to 8
 */
export default function ModuleClockDivider({ jack, id, inConn, inRef, rotConn, rotRef, rstConn, rstRef, outRefs }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'space-between', height: '100%', padding: '4px 0',
    }}>
      <LabeledJack jackComponent={jack} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 3, alignItems: 'center' }}>
        {DIVS.map(d => (
          <LabeledJack key={d} jackComponent={jack} type="out" port={`d${d}`} moduleId={id} signalRef={outRefs[d]} label={d === 1 ? '1' : `1/${d}`} />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <LabeledJack jackComponent={jack} type="in" port="rot" moduleId={id} active={rotConn} signalRef={rotRef} label="rot" />
        <LabeledJack jackComponent={jack} type="in" port="rst" moduleId={id} active={rstConn} signalRef={rstRef} label="rst" />
      </div>
    </div>
  )
}

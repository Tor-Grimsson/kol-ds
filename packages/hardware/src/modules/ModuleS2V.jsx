import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'
import IconButton from '../switches/IconButton.jsx'

const MODES = [
  { value: 'bar', icon: 'gen-gradient', label: 'Bar' },
  { value: 'gauge', icon: 'circle', label: 'Gauge' },
  { value: 'plot', icon: 'wave-sin', label: 'Plot' },
  { value: 'meter', icon: 'minus', label: 'Meter' },
  { value: 'scatter', icon: 'ptrn-dot', label: 'Scatter' },
]

/* fxr's `parametric/IconSelect.jsx`: a grid of icon buttons, one per mode */
function IconSelect({ value, onChange, items, columns = 2, iconComponent }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: `repeat(${columns}, 1fr)`, gap: 6 }}>
      {items.map(item => (
        <IconButton
          key={item.value}
          iconComponent={iconComponent}
          icon={item.icon}
          title={item.label || item.value}
          active={value === item.value}
          onClick={() => onChange(item.value)}
        />
      ))}
    </div>
  )
}

/* THE S2V MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/S2VModule.jsx` (`S2VPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleS2V — The body of the S2V module. Scalar to Visual converter 6HP 1U. Takes up to 4 scalar inputs, outputs points geometry. Modes: bar, gauge, plot, meter, scatter.
 *
 * @param {*}        mode
 * @param {Function} onModeChange
 * @param {string}   id
 * @param {boolean}  aConn
 * @param {object}   aRef
 * @param {boolean}  bConn
 * @param {object}   bRef
 * @param {boolean}  cConn
 * @param {object}   cRef
 * @param {boolean}  dConn
 * @param {object}   dRef
 * @param {object}   outRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleS2V({ mode, onModeChange, id, aConn, aRef, bConn, bRef, cConn, cRef, dConn, dRef, outRef, jackComponent: Jack = JackSocket, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 0, gap: 4 }}>
      <div style={{ paddingBottom: 2 }}>
        <IconSelect iconComponent={Icon} value={mode} onChange={onModeChange} columns={5} items={MODES} />
      </div>
      <Divider />
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 4 }}>
          <LabeledJack {...kit} type="in" port="a" moduleId={id} active={aConn} signalRef={aRef} label="a" />
          <LabeledJack {...kit} type="in" port="b" moduleId={id} active={bConn} signalRef={bRef} label="b" />
          <LabeledJack {...kit} type="in" port="c" moduleId={id} active={cConn} signalRef={cRef} label="c" />
          <LabeledJack {...kit} type="in" port="d" moduleId={id} active={dConn} signalRef={dRef} label="d" />
        </div>
        <LabeledJack {...kit} type="out" port="out" moduleId={id} signalRef={outRef} label="out" />
      </div>
    </div>
  )
}

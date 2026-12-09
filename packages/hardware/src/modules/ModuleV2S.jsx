import { Divider } from '@kolkrabbi/kol-component'
import { IconLoader } from '@kolkrabbi/kol-icons'
import JackSocket from '../indicators/JackSocket.jsx'
import LabeledJack from '../indicators/LabeledJack.jsx'

/* THE V2S MODULE'S FACE, from kol-fxr's `src/monitor/modules/math/V2SModule.jsx` (`V2SPanel`; kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 4.4). The body only: the consumer lays it in its `ModuleFrame` and keeps the engine,
 * the state and the patching. */

/**
 * ModuleV2S — The body of the V2S module. Visual to Scalar converter 4HP 1U. Takes points input, outputs scalar analysis values. Outputs: CNT (point count), X (center of mass X), Y (center of mass Y), AREA (bounding box area).
 *
 * @param {string}   id
 * @param {boolean}  inConn
 * @param {object}   inRef
 * @param {object}   cntRef
 * @param {object}   xRef
 * @param {object}   yRef
 * @param {object}   areaRef
 * @param {ElementType} jackComponent  the jack, wired by the consumer (default the package's `JackSocket`)
 * @param {ElementType} iconComponent  the icon renderer (default kol-icons `IconLoader`)
 */
export default function ModuleV2S({ id, inConn, inRef, cntRef, xRef, yRef, areaRef, jackComponent: Jack = JackSocket, iconComponent: Icon = IconLoader }) {
  const kit = { jackComponent: Jack, iconComponent: Icon }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%', paddingBlock: 4, paddingInline: 4, gap: 4 }}>
      <LabeledJack {...kit} type="in" port="in" moduleId={id} active={inConn} signalRef={inRef} label="in" labelPosition="right" />
      <Divider />
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 4 }}>
        <LabeledJack {...kit} type="out" port="cnt" moduleId={id} signalRef={cntRef} label="cnt" />
        <LabeledJack {...kit} type="out" port="x" moduleId={id} signalRef={xRef} label="x" />
        <LabeledJack {...kit} type="out" port="y" moduleId={id} signalRef={yRef} label="y" />
        <LabeledJack {...kit} type="out" port="area" moduleId={id} signalRef={areaRef} label="area" />
      </div>
    </div>
  )
}

import { Divider } from '@kolkrabbi/kol-component'
import LabeledJack from '../indicators/LabeledJack.jsx'
import { ModuleIconSelect } from './ModuleGeneratorsParts.jsx'

/**
 * ModuleLogic — The body of the Logic module. The six gates (and, or, xor, not, nand, nor), the two inputs and the
 * output.
 *
 * @param {ElementType} jack  the consumer's wired jack (default the presentational `JackSocket`)
 * @param {string}   id      the module's id, the jacks' `moduleId`
 * @param {string}   mode, {Function} onModeChange
 * @param {boolean}  aConnected, bConnected   which inputs are patched
 * @param {{current:*}} aInRef, bInRef, outputRef   the jacks' signals
 */
export default function ModuleLogic({ jack, id, mode, onModeChange, aConnected, aInRef, bConnected, bInRef, outputRef }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <ModuleIconSelect value={mode} onChange={onModeChange} columns={3} items={[
          { value: 'and', icon: 'logic-and' }, { value: 'or', icon: 'logic-or' }, { value: 'xor', icon: 'logic-xor' },
          { value: 'not', icon: 'logic-not' }, { value: 'nand', icon: 'logic-nand' }, { value: 'nor', icon: 'logic-nor' },
        ]} />
        <Divider className="pt-1" />
        <div style={{ display: 'flex', alignItems: 'stretch', gap: 8 }}>
          <LabeledJack jackComponent={jack} type="in" port="a" moduleId={id} active={aConnected} signalRef={aInRef} label="a" />
          <LabeledJack jackComponent={jack} type="in" port="b" moduleId={id} active={bConnected} signalRef={bInRef} label="b" />
          <Divider variant="vertical" height="fill" className="py-1.5" />
          <LabeledJack jackComponent={jack} type="out" port="out" moduleId={id} signalRef={outputRef} label="out" />
        </div>
      </div>
    </div>
  )
}

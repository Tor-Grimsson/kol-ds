import { useState } from 'react'
import { ModalProvider, PatchTable, RailRack, RailRackPresets, RailRackView } from '@kolkrabbi/kol-component'

export const stage = 'lg'

const DEFS = { clock: { label: 'Clock' }, lfo: { label: 'LFO' }, mixer: { label: 'Mixer' } }
const ROWS = [{ id: 'row', modules: [{ id: 'a', type: 'clock' }, { id: 'b', type: 'lfo' }, { id: 'c', type: 'mixer' }] }]
const REGISTRY = { current: new Map([
  ['a', { outputs: { out: { type: 'gate' } } }],
  ['b', { inputs: { cv: { type: 'cv' } }, outputs: { out: { type: 'cv' } } }],
  ['c', { inputs: { in1: { type: 'cv' } } }],
]) }
const CABLES = [
  { fromModuleId: 'a', fromPort: 'out', toModuleId: 'b', toPort: 'cv' },
  { fromModuleId: 'b', fromPort: 'out', toModuleId: 'c', toPort: 'in1' },
]

export default function RailRackPreview() {
  const [connections, setConnections] = useState(CABLES)
  const [adding, setAdding] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [visible, setVisible] = useState('on')
  const [locked, setLocked] = useState(false)
  const [current, setCurrent] = useState('Init')
  const without = (to, toPort) => (all) => all.filter((c) => c.toModuleId !== to || c.toPort !== toPort)
  const patching = {
    connections,
    addConnection: (fromModuleId, fromPort, toModuleId, toPort) => setConnections((all) => [...without(toModuleId, toPort)(all), { fromModuleId, fromPort, toModuleId, toPort }]),
    removeConnection: (to, toPort) => setConnections(without(to, toPort)),
  }
  return (
    <ModalProvider>
      <div className="flex h-[480px] justify-end">
        <RailRack>
          <PatchTable rows={ROWS} adding={adding} onAdding={setAdding} registry={REGISTRY} patching={patching} defs={DEFS} />
          <RailRackPresets rack={{ loadPreset() {} }} routing={{ loadPatch: setConnections }} current={current} onPick={setCurrent} presets={{ Init: { connections: [] }, Drift: { connections: CABLES } }} />
          <RailRackView zoom={zoom} onZoomChange={setZoom} cableVisibility={visible} onCableVisibility={setVisible} cableLocked={locked} onCableLocked={setLocked} />
        </RailRack>
      </div>
    </ModalProvider>
  )
}

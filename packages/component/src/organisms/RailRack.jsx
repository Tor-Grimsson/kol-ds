import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import Input from '../atoms/Input.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import { useModal } from '../molecules/Modal.jsx'
import PatchTable from './PatchTable.jsx'
import Rail from './Rail.jsx'
import { RowAction } from './RailModules.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/**
 * RailRackView: A rack rail's view settings. The Zoom and Cables rows: the first section of `RailRack`, or a child of it.
 *
 * @param {number}   [zoom]              the rack's zoom, 1 is 100%
 * @param {Function} [onZoomChange]      `(zoom) => void`
 * @param {'on'|'trans'|'off'} [cableVisibility]  how the cables are drawn
 * @param {Function} [onCableVisibility] `(value) => void`
 * @param {boolean}  [cableLocked]       the cables take no press
 * @param {Function} [onCableLocked]     `(locked) => void`
 */
export function RailRackView({ zoom, onZoomChange, cableVisibility, onCableVisibility, cableLocked, onCableLocked }) {
  return (
    <LabeledControlSection variant="editor" label="View">
      <LabeledControl horizontal label="Zoom">
        <Button size="xs" iconOnly="minus" aria-label="Zoom out" onClick={() => onZoomChange?.(Math.max(0.5, (zoom || 1) - 0.1))} />
        <Input size="xs" value={String(Math.round((zoom || 1) * 100))} suffix="%" inputMode="numeric" aria-label="Zoom" className="min-w-0 flex-1"
          onCommit={(v) => { const n = parseInt(v, 10); if (!isNaN(n)) onZoomChange?.(Math.min(2, Math.max(0.5, n / 100))) }} />
        <Button size="xs" iconOnly="plus" aria-label="Zoom in" onClick={() => onZoomChange?.(Math.min(2, (zoom || 1) + 0.1))} />
      </LabeledControl>
      <LabeledControl horizontal label="Cables">
        <Toggle icon="unlock" iconOn="lock" label="Cable lock" pressed={!!cableLocked} onChange={onCableLocked} />
        <MenuDropdown fused={false} className="min-w-0 flex-1" value={cableVisibility} onChange={onCableVisibility} ariaLabel="Cable visibility"
          options={[{ value: 'on', label: 'On' }, { value: 'trans', label: 'Trans' }, { value: 'off', label: 'Off' }]} />
      </LabeledControl>
    </LabeledControlSection>
  )
}

/**
 * RailRackPresets: The patches a rack can open. The presets, then the saved ones, with Export and Import in its head: the
 * last section of `RailRack`, or a child of it.
 *
 * @param {Object}   rack            `{ loadPreset }`
 * @param {Object}   [routing]       `{ loadPatch }`
 * @param {string}   [current]       the open one, a preset's name or a saved patch's id
 * @param {Function} [onPick]        `(name) => void`, one was opened
 * @param {Object}   [presets]       name: patch
 * @param {Array}    [library]       the saved patches, `[{ id, name, data }]`
 * @param {Function} [onRemoveSaved] `(id) => void`
 * @param {Function} [onExport]      the Export press
 * @param {Function} [onImport]      async: reads and applies a file, and throws on one that is not a patch
 */
export function RailRackPresets({ rack, routing, current, onPick, presets = {}, library = [], onRemoveSaved, onExport, onImport }) {
  const modal = useModal()
  const load = (name, p) => {
    if (p.rows) rack.loadPreset(p)
    routing?.loadPatch(p.connections || [])
    onPick?.(name)
  }

  return (
    <LabeledControlSection variant="editor" label="Presets" end={
      <span className="flex gap-1">
        <Button size="xs" variant="ghost" onClick={() => onExport?.()}>Export</Button>
        <Button size="xs" variant="ghost" onClick={async () => {
          try { await onImport?.() } catch { await modal?.alert("That file isn't a Monitor patch.") }
        }}>Import</Button>
      </span>
    }>
      {Object.keys(presets).map((name) => (
        <NavRow size="xs" key={name} label={name} count={presets[name].connections?.length ?? 0} selected={name === current} onClick={() => load(name, presets[name])} />
      ))}
      {library.map((item) => (
        <RowAction key={item.id} label={item.name} count={item.data.connections?.length ?? 0} active={item.id === current} onClick={() => load(item.id, item.data)}
          action={<Button size="xs" iconOnly="x" aria-label={`Delete ${item.name}`} onClick={async () => {
            if (!modal || await modal.confirm(`Delete ${item.name}?`, { okLabel: 'Delete' })) onRemoveSaved?.(item.id)
          }} />} />
      ))}
    </LabeledControlSection>
  )
}

/**
 * RailRack: A rack's settings rail. kol-fxr's Monitor right Rail (its plan 61 W6), lifted 2026-12-09
 * (plan-2026-12-08-ds-owns-the-ui 3.2). Its sections are your children: `RailRackView`, `PatchTable`, `RailRackPresets` or
 * a `LabeledControlSection variant="editor"` of your own, in your order. With no children it draws those three from the
 * props below. The Patch table reads the app's live registry (`registry`, a ref to a Map of id to { inputs, outputs })
 * and its routing (`patching` { connections, addConnection(from, fromPort, to, toPort), removeConnection(to, toPort) });
 * a port list shows each port's type. Its add row opens on the section's plus (`adding`, `onAdding`).
 *
 * The app's model arrives as props: `rack` ({ rows, loadPreset }), `routing` ({ connections, loadPatch }), `defs` (type:
 * { label }), `presets` (name: patch), `library` (the saved patches [{ id, name, data }]), `onRemoveSaved(id)`,
 * `onExport()`, and `onImport()` (async: reads and applies a file, and throws on one that is not a patch).
 */
export default function RailRack({
  children, rack, routing, current, onPick, zoom, onZoomChange, cableVisibility, onCableVisibility, cableLocked, onCableLocked, adding, onAdding,
  registry, patching, defs = {}, presets = {}, library = [], onRemoveSaved, onExport, onImport,
}) {
  return (
    <Rail mode="docked" side="right" aria-label="Rack" header={<RailHeader docked title="Rack" />}>
      {children ?? <>
        <RailRackView zoom={zoom} onZoomChange={onZoomChange} cableVisibility={cableVisibility} onCableVisibility={onCableVisibility} cableLocked={cableLocked} onCableLocked={onCableLocked} />
        <PatchTable rows={rack.rows} adding={adding} onAdding={(v) => onAdding?.(v)} registry={registry} patching={patching} defs={defs} />
        <RailRackPresets rack={rack} routing={routing} current={current} onPick={onPick} presets={presets} library={library} onRemoveSaved={onRemoveSaved} onExport={onExport} onImport={onImport} />
      </>}
    </Rail>
  )
}

import { useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Toggle from '../atoms/Toggle.jsx'
import Input from '../atoms/Input.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import { useModal } from '../molecules/Modal.jsx'
import Rail from './Rail.jsx'
import { RowAction } from './RailModules.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/**
 * RailRack — A rack's settings rail. kol-fxr's Monitor right Rail (its plan 61 W6), lifted 2026-12-09
 * (plan-2026-12-08-ds-owns-the-ui 3.2): one Rail of sections, View, Patch table and Presets. The Patch table reads the
 * app's live registry (`registry`, a ref to a Map of id to { inputs, outputs }) and its routing (`patching` {
 * connections, addConnection(from, fromPort, to, toPort), removeConnection(to, toPort) }); a port list shows each port's
 * type. Its add row opens on the section's plus (`adding`, `onAdding`).
 *
 * The app's model arrives as props: `rack` ({ rows, loadPreset }), `routing` ({ connections, loadPatch }), `defs` (type:
 * { label }), `presets` (name: patch), `library` (the saved patches [{ id, name, data }]), `onRemoveSaved(id)`,
 * `onExport()`, and `onImport()` (async: reads and applies a file, and throws on one that is not a patch).
 */
const VIRTUAL_LABELS = { stagecv: 'Stage CV', monitor: 'Monitor' }
const portOptions = (ports) => Object.entries(ports || {}).map(([port, meta]) => ({ value: port, label: `${port}, ${meta?.type || '?'}` }))
const placeholder = (label) => [{ value: '', label }]
const action = (icon, label, onClick) => <Button size="xs" iconOnly={icon} aria-label={label} onClick={onClick} className="size-4!" />

function PatchTable({ rows, adding, registry, patching = {}, defs }) {
  const { connections = [], addConnection, removeConnection } = patching

  const modules = useMemo(() => {
    const seen = {}
    const all = rows.flatMap((r) => r.modules || [])
    const count = {}
    all.forEach((m) => { count[m.type] = (count[m.type] || 0) + 1 })
    const list = all.map((m) => {
      const base = defs[m.type]?.label || m.type
      seen[m.type] = (seen[m.type] || 0) + 1
      return { value: m.id, label: count[m.type] > 1 ? `${base} ${seen[m.type]}` : base }
    })
    const inRows = new Set(list.map((m) => m.value))
    const virtual = [...registry.current.keys()].filter((id) => !inRows.has(id)).map((id) => ({ value: id, label: VIRTUAL_LABELS[id] || id }))
    return [...list, ...virtual]
  }, [rows, registry, adding, defs])
  const labelOf = (id) => modules.find((m) => m.value === id)?.label || id

  const [pick, setPick] = useState({ from: '', fromPort: '', to: '', toPort: '' })
  const outs = portOptions(registry.current.get(pick.from)?.outputs)
  const ins = portOptions(registry.current.get(pick.to)?.inputs)
  const pickFrom = (from) => setPick((p) => ({ ...p, from, fromPort: portOptions(registry.current.get(from)?.outputs)[0]?.value || '' }))
  const pickTo = (to) => setPick((p) => ({ ...p, to, toPort: portOptions(registry.current.get(to)?.inputs)[0]?.value || '' }))
  const canAdd = pick.from && pick.fromPort && pick.to && pick.toPort

  return <>
    {connections.length === 0 && <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-surface-on-primary">No cables</span>}
    {connections.map((c) => (
      <RowAction key={`${c.toModuleId}:${c.toPort}`} label={`${labelOf(c.fromModuleId)} ${c.fromPort} → ${labelOf(c.toModuleId)} ${c.toPort}`}
        action={<Button size="xs" iconOnly="x" aria-label="Remove cable" onClick={() => removeConnection(c.toModuleId, c.toPort)} />} />
    ))}
    {adding && <>
      <LabeledControl label="From">
        <MenuDropdown fused={false} className="min-w-0 flex-1" options={placeholder('From module').concat(modules)} value={pick.from} onChange={pickFrom} ariaLabel="From module" />
        <MenuDropdown fused={false} className="w-16" options={outs.length ? outs : placeholder('out')} value={pick.fromPort} onChange={(fromPort) => setPick((p) => ({ ...p, fromPort }))} ariaLabel="From port" />
      </LabeledControl>
      <LabeledControl label="To">
        <MenuDropdown fused={false} className="min-w-0 flex-1" options={placeholder('To module').concat(modules)} value={pick.to} onChange={pickTo} ariaLabel="To module" />
        <MenuDropdown fused={false} className="w-16" options={ins.length ? ins : placeholder('in')} value={pick.toPort} onChange={(toPort) => setPick((p) => ({ ...p, toPort }))} ariaLabel="To port" />
      </LabeledControl>
      <Button size="xs" disabled={!canAdd} onClick={() => addConnection(pick.from, pick.fromPort, pick.to, pick.toPort)}>Add cable</Button>
    </>}
  </>
}

export default function RailRack({
  rack, routing, current, onPick, zoom, onZoomChange, cableVisibility, onCableVisibility, cableLocked, onCableLocked, adding, onAdding,
  registry, patching, defs = {}, presets = {}, library = [], onRemoveSaved, onExport, onImport,
}) {
  const modal = useModal()
  const load = (name, p) => {
    if (p.rows) rack.loadPreset(p)
    routing?.loadPatch(p.connections || [])
    onPick?.(name)
  }

  return (
    <Rail mode="docked" side="right" aria-label="Rack" header={<RailHeader docked title="Rack" />}>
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

      <LabeledControlSection variant="editor" label="Patch table" end={action('plus', 'Add cable', () => onAdding?.(!adding))}>
        <PatchTable rows={rack.rows} adding={adding} registry={registry} patching={patching} defs={defs} />
      </LabeledControlSection>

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
    </Rail>
  )
}

import { useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { RowAction } from './RailModules.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/* taxonomy-ok: organism, a list of cables with the fields that add one, for a Rail's section */
const VIRTUAL_LABELS = { stagecv: 'Stage CV', monitor: 'Monitor' }
const portOptions = (ports) => Object.entries(ports || {}).map(([port, meta]) => ({ value: port, label: `${port}, ${meta?.type || '?'}` }))
const placeholder = (label) => [{ value: '', label }]

/**
 * PatchTable: A rack's cables as rows. Each has a press that takes it out, and with `adding` the fields for a new one
 * stand under them. With `onAdding` it is a Rail's whole section, the title and the plus that shows those fields; without
 * it, the rows alone, for a `LabeledControlSection` of your own. `RailRack` draws it.
 *
 * @param {Array}   rows      the rack's rows, `[{ modules: [{ id, type }] }]`
 * @param {boolean} [adding]  shows the fields for a new cable
 * @param {Function} [onAdding]  `(adding) => void`, the plus is pressed; with it the part draws its own section
 * @param {Object}  registry  a ref to a Map of module id to `{ inputs, outputs }`
 * @param {Object}  patching  `{ connections, addConnection(from, fromPort, to, toPort), removeConnection(to, toPort) }`
 * @param {Object}  defs      each type's `{ label }`
 */
export default function PatchTable({ rows, adding, onAdding, registry, patching = {}, defs = {} }) {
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

  const body = <>
    {connections.length === 0 && <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-surface-on-primary">No cables</span>}
    {connections.map((c) => (
      <RowAction key={`${c.toModuleId}:${c.toPort}`} label={`${labelOf(c.fromModuleId)} ${c.fromPort} → ${labelOf(c.toModuleId)} ${c.toPort}`}
        action={<Button size="xs" iconOnly="x" aria-label="Remove cable" className="[--kol-tooltip-placement:top]" onClick={() => removeConnection(c.toModuleId, c.toPort)} />} />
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
  if (!onAdding) return body
  return (
    <LabeledControlSection variant="editor" label="Patch table"
      end={<Button size="xs" iconOnly="plus" aria-label="Add cable" onClick={() => onAdding(!adding)} className="size-4!" />}>
      {body}
    </LabeledControlSection>
  )
}

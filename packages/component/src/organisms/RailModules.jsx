import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import Rail from './Rail.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/**
 * RailModules — A rack's module browser rail. kol-fxr's Monitor left Rail (its plan 61 W6), lifted 2026-12-09
 * (plan-2026-12-08-ds-owns-the-ui 3.2). Three views as the Rail's tabs:
 *   EDIT     Case (the case width and the rows) and Parked (modules taken out of the rack, each drawn whole: a press
 *            returns it, the trash deletes it)
 *   RACK     the modules in this rack, row by row, each with a trash that deletes it; search at the top
 *   LIBRARY  every module; Add drops it into the first row with room; search at the top
 * Right-click on a module here opens the app's module menu.
 *
 * The rack's model arrives as props: `defs` (type: { label, category, hp, u, component }), `categories` (the library's
 * order), `hpToPx(hp)` (a module's drawn width at 1x), `totalHp` (the rack's full width, for a module's aspect),
 * `menu` ({ openAt(event, { mod, parked }), element }: the app's module menu), and the writes `onSetCaseHp`, `onReturn`,
 * `onDelete`, `onAddRow`, `onRemoveRow`, `onSetRowHeight`, `onAddModule(type, rowId)`.
 */
const VIEWS = [{ value: 'edit', label: 'Edit' }, { value: 'rack', label: 'Rack' }, { value: 'library', label: 'Library' }]
const title = (s) => s[0].toUpperCase() + s.slice(1)
const used = (row) => row.modules.reduce((s, m) => s + m.hp, 0)

/* a list row with a button at its end: NavRow is itself a button, so the button lies over the row's end and the row
   keeps a space for it */
export function RowAction({ action, space = 'w-6', active, ...row }) {
  return (
    <div className="relative">
      <NavRow size="xs" {...row} selected={!!active} trailing={<span className={`${space} shrink-0`} />} />
      <span className="absolute inset-y-0 right-2 flex items-center">{action}</span>
    </div>
  )
}

/* the parked shelf's module height in the Rail */
const SHELF_H = 160

export default function RailModules({ modules, rows, caseHp, totalHp, defs = {}, categories = [], hpToPx, menu, onSetCaseHp, onReturn, onDelete, onAddRow, onRemoveRow, onSetRowHeight, onAddModule }) {
  const [view, setView] = useState('library')
  const [searchText, setSearchText] = useState('')
  caseHp ??= totalHp
  /* a module's drawn size at 1x: its HP wide, its U tall (the rack's own aspect) */
  const nativeSize = (hp, u) => {
    const w = hpToPx(hp)
    return { w, h: (w * totalHp) / (hp * (u === 1 ? 12 : 4)) }
  }

  const q = searchText.trim().toLowerCase()
  const matches = (type) => !q || defs[type]?.label?.toLowerCase().includes(q) || type.toLowerCase().includes(q)
  const roomFor = (def) => rows?.find((r) => r.height === (def.u === 1 ? '1u' : '3u') && used(r) + def.hp <= caseHp)

  const search = (
    <div className="px-4 pb-3">
      <Input size="sm" iconLeft="search" placeholder="Search…" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
    </div>
  )

  return (
    <Rail mode="docked" side="left" aria-label="Modules"
      header={<>
        <RailHeader docked title={VIEWS.find((v) => v.value === view)?.label} />
        <div className="flex px-4 pb-3">
          <TabsRow variant="track" fill className="w-full" value={view} onChange={setView} tabs={VIEWS} />
        </div>
      </>}
    >
      <div className="contents">
        {view === 'library' && <>
          {search}
          {categories.map((cat) => {
            const list = Object.entries(defs).filter(([t, d]) => d.category === cat && matches(t))
            if (list.length === 0) return null
            return (
              <LabeledControlSection variant="editor" key={cat} label={title(cat)}>
                {list.map(([type, def]) => {
                  const row = roomFor(def)
                  return <RowAction key={type} label={def.label} count={`${def.hp}HP ${def.u}U`} space={row ? 'w-12' : 'w-18'}
                    action={<Button tone="ghost" disabled={!row} onClick={() => row && onAddModule?.(type, row.id)}>{row ? 'Add' : 'No room'}</Button>} />
                })}
              </LabeledControlSection>
            )
          })}
        </>}

        {view === 'rack' && <>
          {search}
          {rows?.map((row, i) => {
            const mods = [...row.modules].sort((a, b) => a.offset - b.offset).filter((m) => matches(m.type))
            return (
              <LabeledControlSection variant="editor" key={row.id} label={`Row ${i + 1}, ${row.height.toUpperCase()}, ${used(row)}/${caseHp}HP`}>
                {mods.map((m) => {
                  const label = defs[m.type]?.label ?? m.type
                  return (
                    <div key={m.id} data-rack-row-id={m.id} className="contents" onContextMenu={(e) => menu?.openAt(e, { mod: m })}>
                      <RowAction label={label} count={`${m.hp}HP`}
                        action={<Button iconOnly="trash" aria-label={`Delete ${label}`} onClick={() => onDelete?.(m.id)} />} />
                    </div>
                  )
                })}
                {mods.length === 0 && <span className="font-mono text-[12px] leading-4 text-surface-on-primary">Empty</span>}
              </LabeledControlSection>
            )
          })}
        </>}

        {view === 'edit' && <>
          <LabeledControlSection variant="editor" label="Case">
            {/* the case width, edited here; never narrower than what is mounted: the rack clamps */}
            <LabeledControl horizontal label="Case">
              <Input size="sm" value={String(caseHp)} suffix="HP" inputMode="numeric" aria-label="Case width" onCommit={(v) => onSetCaseHp?.(v)} />
            </LabeledControl>
            {rows?.map((row, i) => (
              <LabeledControl horizontal key={row.id} label={`Row ${i + 1}`}>
                <Button onClick={() => onSetRowHeight?.(row.id, row.height === '1u' ? '3u' : '1u')}>{row.height.toUpperCase()}</Button>
                <span className="font-mono text-[12px] leading-4 text-surface-on-primary">{used(row)}hp</span>
                {rows.length > 1 && <Button iconOnly="x" aria-label="Remove row" onClick={() => onRemoveRow?.(row.id)} />}
              </LabeledControl>
            ))}
            <div className="flex gap-2">
              <Button iconLeft="plus" onClick={() => onAddRow?.('3u')}>3U row</Button>
              <Button iconLeft="plus" onClick={() => onAddRow?.('1u')}>1U row</Button>
            </div>
          </LabeledControlSection>
          <LabeledControlSection variant="editor" label="Parked">
            {modules.length === 0 && <span className="font-mono text-[12px] leading-4 text-surface-on-primary">Nothing parked</span>}
            {modules.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {modules.map((mod) => {
                  const def = defs[mod.type]
                  if (!def) return null
                  const Comp = def.component
                  const { w, h } = nativeSize(mod.hp, def.u || 3)
                  const k = SHELF_H / h
                  return (
                    <div
                      key={mod.id}
                      data-parked-id={mod.id}
                      onClick={() => onReturn(mod.id)}
                      onContextMenu={(e) => menu?.openAt(e, { mod, parked: true })}
                      /* a parked module is a picture you press to return; `transform`, not `zoom`: the module lays out at
                         its native size and its canvases measure it, the scale is paint-only */
                      className="group relative shrink-0 cursor-pointer opacity-80 transition-opacity hover:opacity-100"
                      style={{ width: w * k, height: SHELF_H }}
                    >
                      <div style={{ width: w, height: h, transform: `scale(${k})`, transformOrigin: 'top left' }}><Comp id={mod.id} /></div>
                      <div className="absolute top-0 right-0 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button iconOnly="trash" aria-label={`Delete ${def.label}`} onClick={(e) => { e.stopPropagation(); onDelete?.(mod.id) }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </LabeledControlSection>
        </>}
      </div>
      {menu?.element}
    </Rail>
  )
}

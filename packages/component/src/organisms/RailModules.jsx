import { useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import TabsRow from '../molecules/TabsRow.jsx'
import Rail from './Rail.jsx'
import {LabeledControlSection } from './SettingsPanel.jsx'

/**
 * RailModules: A rack's module browser rail. kol-fxr's Monitor left Rail (its plan 61 W6), lifted 2026-12-09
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
 *
 * `tabs` is the views to show, in order (`['rack', 'library']` leaves Edit out); one view has no tabs. With `draggable` a
 * Library row drags onto your canvas: the drop reads the module's type with `e.dataTransfer.getData(MODULE_DRAG)`.
 * `children` are the Edit view's sections in your order, `RailModulesCase`, `RailModulesParked` or your own; with none it
 * draws those two.
 */
const VIEWS = [{ value: 'edit', label: 'Edit' }, { value: 'rack', label: 'Rack' }, { value: 'library', label: 'Library' }]
export const MODULE_DRAG = 'application/x-kol-module'
const title = (s) => s[0].toUpperCase() + s.slice(1)
const used = (row) => row.modules.reduce((s, m) => s + m.hp, 0)

export function RowAction({ action, space = 'w-6', active, onDragStart, ...row }) {
  return (
    <div className={`relative mobile:-mx-2 ${onDragStart ? 'cursor-grab' : ''}`.trim()} draggable={onDragStart ? true : undefined} onDragStart={onDragStart}>
      <NavRow size="xs" as={row.onClick ? undefined : 'div'} className={row.onClick || onDragStart ? '' : 'cursor-default'} {...row} selected={!!active} trailing={<span className={`${space} shrink-0`} />} />
      <span className="absolute inset-y-0 right-2 flex items-center">{action}</span>
    </div>
  )
}

const SHELF_H = 160

/**
 * RailModulesCase: A rack's case settings. Its width and its rows; a section of `RailModules`' Edit view.
 *
 * @param {Array}    rows              the rack's rows, `[{ id, height, modules }]`
 * @param {number}   caseHp            the case's width
 * @param {Function} [onSetCaseHp]     `(hp) => void`
 * @param {Function} [onAddRow]        `(height) => void`, '3u' or '1u'
 * @param {Function} [onRemoveRow]     `(id) => void`
 * @param {Function} [onSetRowHeight]  `(id, height) => void`
 */
export function RailModulesCase({ rows, caseHp, onSetCaseHp, onAddRow, onRemoveRow, onSetRowHeight }) {
  return (
    <LabeledControlSection variant="editor" label="Case">
      <LabeledControl horizontal label="Case">
        <Input size="xs" value={String(caseHp)} suffix="HP" inputMode="numeric" aria-label="Case width" onCommit={(v) => onSetCaseHp?.(v)} />
      </LabeledControl>
      {rows?.map((row, i) => (
        <LabeledControl horizontal key={row.id} label={`Row ${i + 1}`}>
          <Button onClick={() => onSetRowHeight?.(row.id, row.height === '1u' ? '3u' : '1u')}>{row.height.toUpperCase()}</Button>
          <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-surface-on-primary">{used(row)}hp</span>
          {rows.length > 1 && <Button iconOnly="x" aria-label="Remove row" onClick={() => onRemoveRow?.(row.id)} />}
        </LabeledControl>
      ))}
      <div className="flex gap-2">
        <Button iconLeft="plus" onClick={() => onAddRow?.('3u')}>3U row</Button>
        <Button iconLeft="plus" onClick={() => onAddRow?.('1u')}>1U row</Button>
      </div>
    </LabeledControlSection>
  )
}

/**
 * RailModulesParked: Modules taken out of the rack. A section of `RailModules`' Edit view: each is drawn whole, a press
 * returns it and the trash deletes it.
 *
 * @param {Array}    modules     the parked modules, `[{ id, type, hp }]`
 * @param {Object}   defs        type: { label, u, component }
 * @param {Function} hpToPx      `(hp) => number`, a module's drawn width at 1x
 * @param {number}   totalHp     the rack's full width, for a module's aspect
 * @param {Object}   [menu]      `{ openAt(event, { mod, parked }) }`, the app's module menu
 * @param {Function} onReturn    `(id) => void`
 * @param {Function} [onDelete]  `(id) => void`
 */
export function RailModulesParked({ modules, defs = {}, hpToPx, totalHp, menu, onReturn, onDelete }) {
  const nativeSize = (hp, u) => {
    const w = hpToPx(hp)
    return { w, h: (w * totalHp) / (hp * (u === 1 ? 12 : 4)) }
  }
  return (
    <LabeledControlSection variant="editor" label="Parked">
      {modules.length === 0 && <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-surface-on-primary">Nothing parked</span>}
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
  )
}

export default function RailModules({ modules, rows, caseHp, totalHp, defs = {}, categories = [], hpToPx, menu, tabs = ['edit', 'rack', 'library'], draggable = false, onSetCaseHp, onReturn, onDelete, onAddRow, onRemoveRow, onSetRowHeight, onAddModule, children }) {
  const views = tabs.map((t) => VIEWS.find((v) => v.value === t)).filter(Boolean)
  const [picked, setView] = useState('library')
  const view = views.some((v) => v.value === picked) ? picked : views[0]?.value
  const [searchText, setSearchText] = useState('')
  caseHp ??= totalHp

  const q = searchText.trim().toLowerCase()
  const matches = (type) => !q || defs[type]?.label?.toLowerCase().includes(q) || type.toLowerCase().includes(q)
  const roomFor = (def) => rows?.find((r) => r.height === (def.u === 1 ? '1u' : '3u') && used(r) + def.hp <= caseHp)

  const search = (
    <div className="px-4 pb-3">
      <Input type="search" placeholder="Search…" value={searchText} onChange={(e) => setSearchText(e.target.value)} />
    </div>
  )

  return (
    <Rail mode="docked" side="left" aria-label="Modules"
      header={<>
        <RailHeader docked title={VIEWS.find((v) => v.value === view)?.label} />
        {views.length > 1 && (
          <div className="flex px-4 pb-3">
            <TabsRow variant="track" fill className="w-full" value={view} onChange={setView} tabs={views} />
          </div>
        )}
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
                  return <RowAction key={type} label={def.label} count={`${def.hp}HP ${def.u}U`} space={row ? 'w-12' : 'w-18 mobile:w-24'}
                    onDragStart={draggable ? (e) => { e.dataTransfer.setData(MODULE_DRAG, type); e.dataTransfer.effectAllowed = 'copy' } : undefined}
                    action={<Button variant="ghost" disabled={!row} onClick={() => row && onAddModule?.(type, row.id)}>{row ? 'Add' : 'No room'}</Button>} />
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
                {mods.length === 0 && <span className="font-[family-name:var(--kol-type-text-font,var(--kol-font-family-mono))] text-[12px] leading-4 text-surface-on-primary">Empty</span>}
              </LabeledControlSection>
            )
          })}
        </>}

        {view === 'edit' && (children ?? <>
          <RailModulesCase rows={rows} caseHp={caseHp} onSetCaseHp={onSetCaseHp} onAddRow={onAddRow} onRemoveRow={onRemoveRow} onSetRowHeight={onSetRowHeight} />
          <RailModulesParked modules={modules} defs={defs} hpToPx={hpToPx} totalHp={totalHp} menu={menu} onReturn={onReturn} onDelete={onDelete} />
        </>)}
      </div>
      {menu?.element}
    </Rail>
  )
}

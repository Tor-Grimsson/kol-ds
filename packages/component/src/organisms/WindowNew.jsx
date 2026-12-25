import { useEffect, useMemo, useState } from 'react'
import Button from '../atoms/Button.jsx'
import Input from '../atoms/Input.jsx'
import Switch from '../atoms/Switch.jsx'
import LabeledControl from '../molecules/LabeledControl.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'

/**
 * WindowNew — The New file window. The New file window (kol-fxr plan 116, after Affinity's): the kinds down the left, the kind's sizes as
 * tiles in groups, and the picked size beside them to change before Create. A double-click on a tile, or Enter,
 * creates; Escape closes.
 *
 * @param {boolean}  open
 * @param {Function} onClose
 * @param {{key: string, label: string, transparent?: boolean}[]} kinds  the file kinds; the left column. `transparent: false` hides Transparent background for that kind
 * @param {string}   kind                          the kind shown
 * @param {Function} onKind                        `(key) => void`
 * @param {{title: string, presets: {id: string, name: string, w: number, h: number}[]}[]} groups  the kind's sizes
 * @param {{id: string, name: string, w: number, h: number}[]} [mine]  the user's own, shown first as My presets
 * @param {Function} [onSaveMine]                  `({ name, w, h }) => void`; without it there is no Save button
 * @param {Function} onCreate                      `({ kind, w, h, transparent }) => void`
 */
const MAX = 16384
const clamp = (n) => Math.max(1, Math.min(MAX, Math.round(Number(n) || 0)))

function Tile({ p, selected, onPick, onCreate }) {
  const k = 64 / Math.max(p.w, p.h)
  return (
    <button type="button" onClick={onPick} onDoubleClick={onCreate} aria-pressed={selected}
      className={`flex min-w-0 flex-col items-center gap-2 rounded-[var(--kol-radius-8)] p-3 outline-none focus-visible:outline-solid focus-visible:outline-1 ${selected ? 'bg-(--kol-oq-8) ring-1 ring-(--kol-accent-primary)' : 'hover:bg-(--kol-oq-4)'}`}
      data-preset={p.id}>
      <span className="flex size-16 items-center justify-center">
        <span className="block rounded-[var(--kol-radius-2)] bg-surface-on-primary" style={{ width: Math.max(4, p.w * k), height: Math.max(4, p.h * k) }} />
      </span>
      <span className="w-full truncate text-center kol-ui-label text-surface-on-primary">{p.name}</span>
      <span className="kol-ui-help whitespace-nowrap text-oq-64">{p.w} × {p.h}</span>
    </button>
  )
}

export default function WindowNew({ open = true, onClose, kinds, kind, onKind, groups, mine = [], onSaveMine, onCreate }) {
  const all = useMemo(() => [...(mine.length ? [{ title: 'My presets', presets: mine }] : []), ...(groups ?? [])], [mine, groups])
  const first = all[0]?.presets[0] ?? null
  const [pick, setPick] = useState(first?.id ?? null)
  const [size, setSize] = useState(first ? { w: first.w, h: first.h } : { w: 1080, h: 1080 })
  const [transparent, setTransparent] = useState(false)
  const [q, setQ] = useState('')

  const startOnFirstSize = () => { if (first) { setPick(first.id); setSize({ w: first.w, h: first.h }) } }
  useEffect(startOnFirstSize, [kind]) // eslint-disable-line react-hooks/exhaustive-deps

  const picked = all.flatMap((g) => g.presets).find((p) => p.id === pick)
  const name = picked && picked.w === size.w && picked.h === size.h ? picked.name : 'Custom'
  const hit = (p) => !q.trim() || `${p.name} ${p.w} ${p.h}`.toLowerCase().includes(q.trim().toLowerCase())
  const choose = (p) => { setPick(p.id); setSize({ w: p.w, h: p.h }) }
  const canClear = kinds.find((k) => k.key === kind)?.transparent !== false
  const create = (s = size) => onCreate({ kind, w: clamp(s.w), h: clamp(s.h), transparent: canClear && transparent })

  return (
    <ModalDialog open={open} onClose={onClose} variant="settings" title="New" width={880} height={600} movable="new-file"
      sections={kinds.map((k) => ({ key: k.key, label: k.label }))} section={kind} onSection={onKind} sectionsLabel="Kinds"
      headerEnd={<Input type="search" size="xs" placeholder="Search sizes" aria-label="Search sizes" value={q} onChange={(e) => setQ(e.target.value)} className="w-48" data-search-sizes />}
      aside={(
        <form className="flex flex-col gap-4" data-new-detail onSubmit={(e) => { e.preventDefault(); create() }}>
          <h3 className="kol-ui-title text-surface-on-primary" data-new-name>{name}</h3>
          <div className="flex items-end gap-2">
            <LabeledControl label="Width"><Input size="xs" type="number" min={1} max={MAX} aria-label="Width" value={size.w} onChange={(e) => setSize((s) => ({ ...s, w: e.target.value }))} onBlur={() => setSize((s) => ({ ...s, w: clamp(s.w) }))} className="w-full" /></LabeledControl>
            <LabeledControl label="Height"><Input size="xs" type="number" min={1} max={MAX} aria-label="Height" value={size.h} onChange={(e) => setSize((s) => ({ ...s, h: e.target.value }))} onBlur={() => setSize((s) => ({ ...s, h: clamp(s.h) }))} className="w-full" /></LabeledControl>
            <Button size="xs" iconOnly="swap" aria-label="Swap width and height" onClick={() => setSize((s) => ({ w: s.h, h: s.w }))} data-new-swap />
          </div>
          {canClear && <label className="flex items-center justify-between gap-3"><span className="kol-ui-label text-surface-on-primary">Transparent background</span><Switch size="xs" aria-label="Transparent background" checked={transparent} onChange={setTransparent} /></label>}
          <button type="submit" hidden />
        </form>
      )}
      footer={(
        <>
          {onSaveMine && <Button onClick={() => onSaveMine({ name: `${clamp(size.w)} × ${clamp(size.h)}`, w: clamp(size.w), h: clamp(size.h) })} data-new-save>Save to My presets</Button>}
          <span className="flex-1" />
          <Button onClick={onClose}>Cancel</Button>
          <Button variant="accent" onClick={() => create()} data-new-create>Create</Button>
        </>
      )}>
      <div className="flex flex-col gap-6" data-window="new">
        {all.map((g) => {
          const shown = g.presets.filter(hit)
          return shown.length > 0 && (
            <section key={g.title} className="flex flex-col gap-2" data-new-group={g.title}>
              <h3 className="kol-ui-label text-oq-64">{g.title}</h3>
              <div className="grid grid-cols-4 gap-2">
                {shown.map((p) => <Tile key={p.id} p={p} selected={p.id === pick} onPick={() => choose(p)} onCreate={() => create({ w: p.w, h: p.h })} />)}
              </div>
            </section>
          )
        })}
      </div>
    </ModalDialog>
  )
}

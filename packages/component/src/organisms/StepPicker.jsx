import { useEffect, useMemo, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import NavRow from '../molecules/NavRow.jsx'
import { ModalDialog } from '../molecules/Modal.jsx'

/**
 * StepPicker — Morph's add-step picker (from kol-fxr's `morphScreen/StepPicker.jsx`, plan-2026-12-08-ds-owns-the-ui 3.2): a
 * window titled "Add step", a search field, the rows under their group's heading. The empty field lists the rows that are
 * not in a category, then one row per category (its count at the right); a category opens its rows, All categories goes
 * back; a query searches every row. Up, Down and Enter move and pick. The query and the open category reset on close.
 *
 *   open, onClose
 *   rows        `[{ id, label, group, hint, category }]` in list order; `category: true` lists the row under its `group`
 *               as a category until a query finds it
 *   onPick(row) a row picked (the host adds the step and closes the window)
 */
export default function StepPicker({ open = false, onClose, rows = [], onPick }) {
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState(null)
  useEffect(() => { if (!open) { setQuery(''); setCat(null) } }, [open])

  const suggestions = useMemo(() => {
    if (cat) return [{ id: 'back', label: 'All categories', icon: 'arrow-left', group: cat, keepOpen: true }, ...rows.filter((r) => r.category && r.group === cat)]
    const counts = new Map()
    for (const r of rows) if (r.category) counts.set(r.group, (counts.get(r.group) ?? 0) + 1)
    const cats = [...counts].map(([g, n]) => ({ id: `cat:${g}`, label: g, icon: 'arrow-right', group: 'Categories', hint: `${n}`, cat: g, keepOpen: true }))
    return [...rows.filter((r) => !r.category), ...cats]
  }, [rows, cat])

  const needle = query.trim().toLowerCase()
  const list = needle ? rows.filter((r) => [r.label, r.group, r.hint].some((s) => s && s.toLowerCase().includes(needle))) : suggestions
  const [hi, setHi] = useState(0)
  useEffect(() => { setHi(0) }, [needle, cat, open])
  /* the field takes the focus once the Modal has taken it for its shell */
  const field = useRef(null)
  useEffect(() => { if (open) setTimeout(() => field.current?.focus(), 0) }, [open])

  const onSelect = (row) => {
    if (!row) return
    if (row.keepOpen) { setCat(row.cat ?? null); return }
    onPick?.(row)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setHi((h) => Math.min(list.length - 1, h + 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setHi((h) => Math.max(0, h - 1)) }
    else if (e.key === 'Enter') { e.preventDefault(); onSelect(list[hi]) }
  }

  /* rows under their group's heading, in list order */
  const groups = []
  list.forEach((r, i) => {
    if (groups[groups.length - 1]?.name !== r.group) groups.push({ name: r.group, rows: [] })
    groups[groups.length - 1].rows.push([r, i])
  })

  return (
    <ModalDialog open={open} onClose={onClose} title="Add step">
      <div className="flex flex-col gap-3 px-4 pb-4" data-step-picker>
        <Input size="sm" ref={field} iconLeft="search" placeholder="Search presets and files" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey} aria-label="Search presets and files" />
        <div className="flex max-h-96 flex-col gap-3 overflow-y-auto">
          {groups.map((g) => (
            <div key={g.name} className="flex flex-col gap-1">
              <h3 className="kol-ui-meta px-2 text-oq-64">{g.name}</h3>
              {g.rows.map(([r, i]) => (
                <NavRow size="xs"
                  key={r.id}
                  icon={r.icon}
                  label={r.label}
                  selected={i === hi}
                  onClick={() => onSelect(r)}
                  trailing={r.hint && <span className="kol-ui-meta shrink-0 truncate font-mono text-oq-64">{r.hint}</span>}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </ModalDialog>
  )
}

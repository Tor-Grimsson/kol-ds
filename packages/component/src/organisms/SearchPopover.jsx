import { useEffect, useRef, useState } from 'react'
import Input from '../atoms/Input.jsx'
import Button from '../atoms/Button.jsx'
import Tag from '../atoms/Tag.jsx'
import IconFrame from '../atoms/IconFrame.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import { Menu } from '../molecules/Menu.jsx'
import { PopoverLayer, Tooltip } from '../utilities/Popover.jsx'
import { IconLoader } from '@kolkrabbi/kol-icons'

/**
 * SearchPopover — A search panel over its field. a file-browser search panel over its field (as kol-fxr's Home draws it; moved into KOL by
 * plan-2026-12-06-media-kolbox 10.1 from fxr's `HomeRail.jsx` SearchPanel, the data as props).
 *
 *   <SearchPopover anchor={fieldBox} open={open} onClose={close} query={q} onQueryChange={setQ}
 *     filters={[{ id: 'type', label: 'Type:', value, hint: 'Filter by type', groups }]}
 *     searches={['poster']} onSearch={(q) => keep(q)}
 *     files={[{ id, name, tile: { name: 'file', color }, folder, edited: 'Edited 2 days ago', onOpen }]} />
 *
 *   anchor        what the panel lies over (an element, or `{ getBoundingClientRect, contains }`); placement `over`
 *   query         the field's value; `onQueryChange(text)`; `onClear` the x's press (default: an empty query)
 *   filters       a row each, its chip opening the filter's menu (`label`, `value` beside it, `hint` at the right): `groups`, or
 *                 `menu()` for the Menu's props made when it opens (`groups`, `search`, `closeOnSelect`)
 *   searches      the kept searches, newest first (the clock rows); a press puts it in the field; `onForget(q)` draws each one's x
 *   onSearch(q)   Enter in the field, or a file opened: the host keeps the search
 *   onSubmit(q)   the results: Enter in the field, a kept search, and the last row (`allLabel`); the panel closes. Unset, Enter
 *                 only keeps the search
 *   files         the rows under the searches: `tile` (IconFrame's props, at its 16 step) or `leading` (any node), `folder` and
 *                 `edited` its second line; `note` in their place, `disabled` a row that cannot be opened (locked, deleted)
 *   empty         the line in place of the rows (nothing matches, still searching)
 *
 * THE KEYS: the arrows move the lit row through every row, Enter presses it (no row lit: the search itself), Escape closes.
 * `useSearch` returns all of this as `field.recent`.
 *
 * Its look is the theme's: 380 (`--kol-search-popover-w`), the overlay surface at radius 13 (`.kol-overlay-surface`), the
 * field 32 high, corners 8, its glyph and text on the rows' line (`.kol-search-field`), the Recent label the help role in its ink, lg OptionRows and Tags.
 */
export default function SearchPopover({ anchor, open, onClose, query = '', onQueryChange, onClear, filters = [], searches = [], onSearch, onSubmit, onForget, files = [], empty, allLabel, placeholder = 'Search', recentLabel = 'Recent' }) {
  const [menu, setMenu] = useState(null)
  const [lit, setLit] = useState(-1)
  const chips = useRef({})
  const input = useRef(null)
  const box = useRef(null)
  useEffect(() => { setLit(-1) }, [query, open])
  const keep = (q) => { if (q.trim()) onSearch?.(q.trim()) }
  const go = (q) => { if (onSubmit) { onSubmit(q); onClose?.() } else keep(q) }
  const rows = [
    ...filters.map((f) => ({ id: `f:${f.id}`, run: () => setMenu(f.id) })),
    ...searches.map((q) => ({ id: `q:${q}`, run: () => { onQueryChange?.(q); if (onSubmit) go(q); else onSearch?.(q) } })),
    ...files.map((f) => ({ id: f.id, disabled: f.disabled, run: () => { keep(query); onClose?.(); f.onOpen?.() } })),
    ...(allLabel && onSubmit ? [{ id: 'all', run: () => go(query) }] : []),
  ]
  const at = rows[lit]?.id
  const of = (id) => { const r = rows.find((x) => x.id === id); return { as: 'button', size: 'lg', active: at === id, disabled: r.disabled, 'aria-disabled': r.disabled || undefined, 'data-search-row': id, onClick: r.disabled ? undefined : r.run } }
  const step = (by) => {
    let n = lit
    for (let i = 0; i < rows.length; i++) { n = n < 0 && by < 0 ? rows.length - 1 : (n + by + rows.length) % rows.length; if (!rows[n].disabled) break }
    setLit(n)
    box.current?.querySelector(`[data-search-row="${CSS.escape(rows[n]?.id ?? '')}"]`)?.scrollIntoView({ block: 'nearest' })
  }
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (rows.length) step(e.key === 'ArrowDown' ? 1 : -1) }
    if (e.key !== 'Enter' || e.nativeEvent.isComposing) return
    e.preventDefault()
    if (rows[lit]) rows[lit].run()
    else { go(query); onClose?.() }
  }
  const shown = filters.find((f) => f.id === menu)
  const { groups, ...menuProps } = shown ? shown.menu?.() ?? { groups: shown.groups } : {}
  return (
    <PopoverLayer anchor={anchor} open={open} onClose={onClose} placement="over" kind="search">
      <section ref={box} role="dialog" aria-label={placeholder} data-search-popover
        className="kol-overlay-surface kol-search-popover flex max-h-[calc(100vh-var(--kol-spacing-4))] w-[var(--kol-search-popover-w)] max-w-[calc(100vw-var(--kol-spacing-2))] flex-col rounded-[var(--kol-radius-13)] p-2">
        <Input ref={input} size="md" preset="rail" iconLeft="search" type="search" placeholder={placeholder} aria-label={placeholder} autoFocus value={query}
          className="kol-search-field shrink-0" onChange={(e) => onQueryChange?.(e.target.value)} onClear={onClear ?? (() => onQueryChange?.(''))} onKeyDown={onKeyDown} />
        <div className="flex min-h-0 flex-col overflow-y-auto">
          <div className="flex flex-col pt-2">
            {filters.map((f) => (
              <OptionRow key={f.id} {...of(`f:${f.id}`)} data-search-filter={f.id} hint={f.hint}
                label={<Tag ref={(el) => { chips.current[f.id] = el }} variant="tertiary" hash={false}>{f.label}{f.value && <span className="kol-search-popover-value">{f.value}</span>}</Tag>} />
            ))}
          </div>
          {(searches.length > 0 || files.length > 0 || empty) && <div className="kol-search-popover-label kol-ui-help px-3 pt-3 pb-2">{recentLabel}</div>}
          <div className="flex flex-col">
            {searches.map((q) => (
              <div key={q} className="group relative flex *:flex-1">
                <OptionRow {...of(`q:${q}`)} className={onForget ? 'pr-9!' : ''} leading={<IconLoader name="clock" size={16} />} label={q} />
                {onForget && <Button size="sm" iconOnly="x" iconSize={12} aria-label={`Forget ${q}`} onClick={() => { onForget(q); input.current?.focus() }}
                  className="absolute! top-2 right-2 flex-none! opacity-0 group-hover:opacity-100 focus-visible:opacity-100 max-md:opacity-100" />}
              </div>
            ))}
            {files.map((f) => (
              <OptionRow key={f.id} {...of(f.id)} data-search-file label={f.name?.length > 40 ? <Tooltip asChild label={f.name}><span className="block truncate">{f.name}</span></Tooltip> : f.name}
                leading={f.leading ?? <IconFrame size="3xs" {...f.tile} />}
                description={f.note ?? <span className="inline-flex gap-1.5"><span>{f.folder}</span><span>{f.edited}</span></span>} />
            ))}
            {empty && <p role="status" className="kol-ui-body px-3 py-2 text-oq-64">{empty}</p>}
            {allLabel && onSubmit && <OptionRow {...of('all')} data-search-all leading={<IconLoader name="search" size={16} />} label={allLabel} />}
          </div>
        </div>
      </section>
      {shown && (
        <Menu key={shown.id} aria-label={shown.hint} anchor={chips.current[shown.id]} open {...menuProps}
          onClose={() => { setMenu(null); input.current?.focus() }} onSelect={(r) => r.run?.()} groups={groups} />
      )}
    </PopoverLayer>
  )
}

import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Button, CommandOverlay, Menu, Tooltip } from '@kolkrabbi/kol-component'

export const menuItems = (items) => items.map((it) => (it === '-' ? { divider: true } : it.heading ? { heading: it.heading } : it.items ? { label: it.label, items: menuItems(it.items) } : { label: it[0], onClick: it[1], kbd: it[2] ?? '', checked: it.length < 4 ? undefined : !!it[3], disabled: !it[1] }))
export const barMenus = (menus) => menus.map(([label, items]) => ({ label, items: menuItems(items) }))
const mainRow = (it) => (it.items
  ? { label: it.label, submenu: [{ rows: it.items.filter((r) => r !== '-').map(mainRow) }] }
  : { label: it[0], run: it[1] ?? undefined, shortcut: it[2] || undefined, check: it.length < 4 ? undefined : !!it[3], disabled: !it[1] })
export const mainMenus = (menus) => menus.map(([label, items]) => ({
  label,
  groups: items.reduce((gs, it) => {
    if (it === '-' || it.heading) gs.push({ title: it.heading, rows: [] }); else gs[gs.length - 1].rows.push(mainRow(it))
    return gs
  }, [{ rows: [] }]).filter((g) => g.rows.length),
}))

export function ToolRow({ children, more = [], end }) {
  const line = useRef(null), at = useRef(null)
  const [over, setOver] = useState(false), [open, setOpen] = useState(false)
  useLayoutEffect(() => {
    const el = line.current
    const read = () => setOver([...el.children].map((c) => (c.inert = c.offsetTop >= 48)).some(Boolean))
    read()
    const ro = new ResizeObserver(read); ro.observe(el)
    return () => ro.disconnect()
  })
  return (
    <div className="flex h-12 shrink-0 items-center gap-2 bg-surface-secondary px-6" role="toolbar" aria-label="Toolbar">
      <div ref={line} className="relative flex h-12 min-w-0 flex-1 flex-wrap content-start items-center gap-x-2 gap-y-12 overflow-hidden">
        <span className="-mr-2 h-12 w-0" />
        {children}
      </div>
      {over && more.length > 0 && <>
        <span ref={at} className="flex shrink-0">
          <Tooltip asChild label="More tools"><Button size="xs" iconOnly="more" aria-label="More tools" aria-expanded={open} onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((o) => !o)} /></Tooltip>
        </span>
        {open && <Menu open anchor={at} aria-label="More tools" items={menuItems(more)} onClose={() => setOpen(false)} />}
      </>}
      {end}
    </div>
  )
}

export function CommandPalette({ menus, onClose }) {
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  const all = useMemo(() => menus.flatMap(([group, items]) => { let title = null; return items.flatMap((it) => {
    if (it === '-' || it.heading) { title = it.heading ?? null; return [] }
    if (it.items) return it.items.filter((r) => r[1]).map((r) => ({ label: `${group}: ${it.label}, ${r[0]}`, run: r[1], hint: r[2] }))
    return it[1] ? [{ label: `${group}: ${title ? `${title}, ` : ''}${it[0]}`, run: it[1], hint: it[2] }] : []
  }) }), [menus])
  const list = useMemo(() => { const n = q.trim().toLowerCase(); return n ? all.filter((c) => n.split(/\s+/).every((w) => c.label.toLowerCase().includes(w))) : all }, [all, q])
  return (
    <CommandOverlay mode="commands" open aria-label="Commands" placeholder="Type a command" onClose={onClose}
      query={q} onQueryChange={(v) => { setQ(v); setAt(0) }} results={list} active={at} onActive={setAt}
      onSelect={(c) => { onClose(); c?.run() }} empty={!list.length ? 'No command matches.' : null} />
  )
}

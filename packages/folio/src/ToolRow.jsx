/* The writer's chrome that needs no library: the menus as data, the tool row and the command list. Its own file so a
   host that takes only the writer (kol-fxr) can import it: EditorChrome.jsx reads the host's library as it loads
   (plan-2026-12-09-writer-phone-tools 2.1). EditorChrome re-exports all four. */
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Button, CommandOverlay, Menu, Tooltip } from '@kolkrabbi/kol-component'

/* ── menus: [label, fn, keys, checked] or '-', as Write's menus are written. `menuItems` turns them into Menu's
   `items` (the right-click menu, the tool row's More); `barMenus` turns [label, items] into the menu bar's
   `{ label, items }`. A row with no fn is disabled; a row with a fourth field carries a check. ── */
/* `{ heading }` starts a titled group (the Menu's own group title), as Insert's Placeholder text (plan 66 9.1) */
/* a row that opens a list is `{ label, items }`, its items rows again (Format's Size and Style, plan-2026-12-09-writer-phone-tools 1.1) */
export const menuItems = (items) => items.map((it) => (it === '-' ? { divider: true } : it.heading ? { heading: it.heading } : it.items ? { label: it.label, items: menuItems(it.items) } : { label: it[0], onClick: it[1], kbd: it[2] ?? '', checked: it.length < 4 ? undefined : !!it[3], disabled: !it[1] }))
export const barMenus = (menus) => menus.map(([label, items]) => ({ label, items: menuItems(items) }))
/* the same menus as a main menu takes them (kol-fxr's wave mark, MenuMain): `{ label, groups }`, a `{ heading }` starting
   a titled group, a row that opens a list its submenu (fxr source: kol-fxr src/writer/EditorChrome.jsx, plan-2026-12-09-fxr-forks-home 2.2b) */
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

/* the toolbar's tools on one line. A tool that does not fit wraps under the row, out of sight (a zero-wide strut makes
   the first line the row's full 48, so the second starts below it), and a More button then opens the same commands as a
   menu: nothing is cut in half and nothing is lost when a rail is dragged wide */
export function ToolRow({ children, more = [], end }) {
  const line = useRef(null), at = useRef(null)
  const [over, setOver] = useState(false), [open, setOpen] = useState(false)
  useLayoutEffect(() => {
    const el = line.current
    /* 48: the row's height, where the wrapped line starts. A wrapped tool is also taken out of the Tab order */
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
          <Tooltip asChild label="More tools"><Button size="sm" iconOnly="more" aria-label="More tools" pressed={open} onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((o) => !o)} /></Tooltip>
        </span>
        {open && <Menu open anchor={at} aria-label="More tools" items={menuItems(more)} onClose={() => setOpen(false)} />}
      </>}
      {end}
    </div>
  )
}

/* ── the command list (19.5, ⇧⌘P or F1): every menu item by name, filtered as you type, like VS Code's palette;
   CommandOverlay kolbox, this host keeps the query, the lit row and the list ── */
export function CommandPalette({ menus, onClose }) {
  const [q, setQ] = useState('')
  const [at, setAt] = useState(0)
  /* a row under a titled group is named with its title: Insert: Placeholder text, A page */
  const all = useMemo(() => menus.flatMap(([group, items]) => { let title = null; return items.flatMap((it) => {
    if (it === '-' || it.heading) { title = it.heading ?? null; return [] }
    /* a row that opens a list: each of its rows, named with the row (Format: Size, 24 pt) */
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

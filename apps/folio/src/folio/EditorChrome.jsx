/* fxr source: kol-fxr src/writer/EditorChrome.jsx (plan-2026-12-06-folio-home 4.2, carried as it is). Write's one set of
   chrome (plan W16; plan 65 on fxr's parts): the tool row, the library Rail (W17), the command list, and the menus as data.
   fxr's own parts are KOL's here: its Rail KOL's docked `Rail`, its section KOL's `LabeledControlSection` (variant
   `editor`, the look fxr's copy has), its find bar and status bar KOL's `FindBar` and `StatusBar` (FolioWrite draws them).
   fxr hands its menus to its main menu; folio keeps a menu bar (KOL `MenuBar`), so `barMenus` turns them into its
   `{ label, items }`. fxr's `LibraryTree` is `RailLibrary` here: `LibraryTree` is the reader's (FolioDocument), kept as
   it was. Every format (Markdown, Text, Code) renders these same parts; only the writing surface and its toolbar change. */
import { useLayoutEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Button, CommandOverlay, Input, LabeledControlSection, Menu, Rail, Tooltip, TreeRow } from '@kolkrabbi/kol-component'
import { Icon } from './parts'
import { SHELVES, DOCS } from './shelf'

/* ── menus: [label, fn, keys, checked] or '-', as Write's menus are written. `menuItems` turns them into Menu's
   `items` (the right-click menu, the tool row's More); `barMenus` turns [label, items] into the menu bar's
   `{ label, items }`. A row with no fn is disabled; a row with a fourth field carries a check. ── */
/* `{ heading }` starts a titled group (the Menu's own group title), as Insert's Placeholder text (plan 66 9.1) */
export const menuItems = (items) => items.map((it) => (it === '-' ? { divider: true } : it.heading ? { heading: it.heading } : { label: it[0], onClick: it[1], kbd: it[2] ?? '', checked: it.length < 4 ? undefined : !!it[3], disabled: !it[1] }))
export const barMenus = (menus) => menus.map(([label, items]) => ({ label, items: menuItems(items) }))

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
    <div className="flex h-12 shrink-0 items-center gap-2 bg-panel px-6" role="toolbar" aria-label="Toolbar">
      <div ref={line} className="relative flex h-12 min-w-0 flex-1 flex-wrap content-start items-center gap-x-2 gap-y-12 overflow-hidden">
        <span className="-mr-2 h-12 w-0" />
        {children}
      </div>
      {over && more.length > 0 && <>
        <span ref={at} className="flex shrink-0">
          <Tooltip variant="kolbox" asChild label="More tools"><Button variant="kolbox" iconOnly="more" aria-label="More tools" pressed={open} onMouseDown={(e) => e.preventDefault()} onClick={() => setOpen((o) => !o)} /></Tooltip>
        </span>
        {open && <Menu variant="kolbox" open anchor={at} aria-label="More tools" items={menuItems(more)} onClose={() => setOpen(false)} />}
      </>}
      {end}
    </div>
  )
}

/* ── the library rail (W17; plan 65 1.1 on fxr's parts): the Editor's left rail, `Rail` with the file's `header`, the
   Filter field, then the shelves (NavRow sm, 28, their press opens and closes them) with their documents under them
   (TreeRow sm, 28, the open document the tree's chosen row). Folio's shelves and documents (shelf.js), its router ── */
export function RailLibrary({ current, onContext, header, onNew }) {
  const navigate = useNavigate()
  const pathOf = (d) => `/edit/${d.collection}/${d.id}`
  const [q, setQ] = useState('')
  /* the filter opens from the first section's head, as the Editor's find does from Pages, and closes empty */
  const [finding, setFinding] = useState(false)
  const closeFind = () => { setFinding(false); setQ('') }
  const docs = useMemo(() => {
    const n = q.trim().toLowerCase()
    return DOCS.filter((d) => !d.hidden && (!n || d.title.toLowerCase().includes(n)))
  }, [q])
  /* the section actions are bare 16 glyphs, as LeftRail's are */
  const action = (icon, label, onClick, pressed) => <Button variant="kolbox" iconOnly={icon} aria-label={label} pressed={pressed} onClick={onClick} className="size-4!" />
  const shelves = SHELVES.map((s) => [s, docs.filter((d) => d.shelf === s.id)]).filter(([, list], i) => list.length || (i === 0 && !SHELVES.some((x) => docs.some((d) => d.shelf === x.id))))
  return (
    <Rail mode="docked" side="left" aria-label="Library" header={header}>
      {finding && (
        <div className="px-4 pt-1 pb-2">
          {/* the DS's md field is its search field: it is built to carry its glyph, which is what insets the text */}
          <Input variant="kolbox" size="md" text iconLeft="search" autoFocus aria-label="Filter the library" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Escape') { e.stopPropagation(); closeFind() } }} className="w-full" />
        </div>
      )}
      {/* a shelf is a section, as Pages and Layers are on the Editor; a document's row has one state, hover (the open
          one is named in the header) */}
      {shelves.map(([s, list], i) => (
        <LabeledControlSection variant="editor" key={s.id} label={s.label} end={i === 0 && <>{action('search', 'Filter', () => (finding ? closeFind() : setFinding(true)), finding)}{onNew && action('plus', 'New document', onNew)}</>}>
          {list.length > 0 && (
            <nav className="-mx-1.5 flex flex-col">
              {list.map((d) => {
                const path = pathOf(d)
                return <TreeRow list key={d.key} size="sm" label={d.title} aria-current={path === current ? 'page' : undefined} onClick={() => navigate(path)} onContextMenu={(e) => onContext?.(e, path, d.title)} />
              })}
            </nav>
          )}
        </LabeledControlSection>
      ))}
    </Rail>
  )
}

/* ── the library as a tree, the READER's (FolioDocument's left rail, W17 and 7.1), as it was before W4: shelves as
   folders, their documents under them; `reading` links each to its reader page instead of its editor ── */
export function LibraryTree({ current, onContext, reading = false, className = 'min-h-0 border-r border-border' }) {
  const pathOf = (d) => (reading ? d.href : `/edit/${d.collection}/${d.id}`)
  const [q, setQ] = useState('')
  const docs = useMemo(() => {
    const n = q.trim().toLowerCase()
    return DOCS.filter((d) => !d.hidden && (!n || d.title.toLowerCase().includes(n)))
  }, [q])
  const [shut, setShut] = useState(() => new Set(SHELVES.map((s) => s.id).filter((id) => id !== DOCS.find((d) => pathOf(d) === current)?.shelf)))
  const toggle = (id) => setShut((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n })
  return (
    /* the library's edge: a bare aside (Rail's folio build until kol-component 0.391.0 drew exactly this, plan-2026-11-29-one-set-fold W4) */
    <aside aria-label="Library" className={`flex min-w-0 flex-col overflow-hidden ${className}`.trim()}>
      <div className="shrink-0 px-[16px] pb-[8px] pt-[16px]">
        <Input variant="kolbox" size="md" aria-label="Filter the library" placeholder="Filter" value={q} onChange={(e) => setQ(e.target.value)} className="w-full" />
      </div>
      <nav className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-[8px] pb-[24px]">
        {SHELVES.map((s) => {
          const list = docs.filter((d) => d.shelf === s.id)
          if (!list.length) return null
          const open = q.trim() || !shut.has(s.id)
          return (
            <div key={s.id}>
              {/* the shelf row (TreeRow's folio build until kol-component 0.393.0 drew exactly this, plan-2026-11-29-one-set-fold W5) */}
              <button type="button" aria-expanded={Boolean(open)} onClick={() => toggle(s.id)} className="kol-tree-row--folio kol-tree-row--folio-shelf flex h-[32px] w-full items-center gap-[8px] rounded-[3px] px-[8px] text-left">
                <Icon name={open ? 'chevron-down' : 'chevron-right'} size={12} />{s.label}<span className="kol-tree-row-count ml-auto">{list.length}</span>
              </button>
              {open && list.map((d) => {
                const path = pathOf(d)
                return <Link key={d.key} to={path} aria-current={path === current ? 'page' : undefined} title={d.title} onContextMenu={(e) => onContext?.(e, path, d.title)} className={`kol-tree-row--folio${path === current ? ' is-active' : ''} block truncate rounded-[3px] py-[6px] pl-[28px] pr-[8px]`}>{d.title}</Link>
              })}
            </div>
          )
        })}
      </nav>
    </aside>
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
    return it[1] ? [{ label: `${group}: ${title ? `${title}, ` : ''}${it[0]}`, run: it[1], hint: it[2] }] : []
  }) }), [menus])
  const list = useMemo(() => { const n = q.trim().toLowerCase(); return n ? all.filter((c) => n.split(/\s+/).every((w) => c.label.toLowerCase().includes(w))) : all }, [all, q])
  return (
    <CommandOverlay variant="kolbox" mode="commands" open aria-label="Commands" placeholder="Type a command" onClose={onClose}
      query={q} onQueryChange={(v) => { setQ(v); setAt(0) }} results={list} active={at} onActive={setAt}
      onSelect={(c) => { onClose(); c?.run() }} empty={!list.length ? 'No command matches.' : null} />
  )
}

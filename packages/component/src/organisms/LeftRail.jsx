import { useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import NavRow from '../molecules/NavRow.jsx'
import RailHeader from '../molecules/RailHeader.jsx'
import TreeRow from '../molecules/TreeRow.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import { RailResizeSplit } from '../utilities/RailResize.jsx'
import Rail from './Rail.jsx'
import { SwitcherTools } from './RailSwitcher.jsx'
import { LabeledControlSection } from './SettingsPanel.jsx'

/**
 * LeftRail — The Pages and Layers rail. kol-fxr's editor left rail (its Figma plan 7.1, 16.1), lifted 2026-12-09
 * (plan-2026-12-08-ds-owns-the-ui 3.2). The Rail shell with content in its slots; the editor's state arrives as props.
 *
 * variant editor: the file header (the title, and under it `place`, the folder the open file lives in or "Draft saved"
 *   or "Not saved", the app's words), Pages, the Layers tree.
 *   file, onCollapse (the header's Minimize UI button); collapsed: nothing (the screen draws RailPill over the canvas);
 *   pages [{ id, label, selected, onClick, onContextMenu }], onAddPage, onMovePage(id, delta) (a page row dragged, one
 *   undo step); layers [{ id, label, icon, depth, open, selected, onClick }] (open undefined for a layer with no
 *   children). list: a node drawn in the Layers section in the place of those rows. float { pages, layers }: draws only
 *   those sections, each its own floating piece (the undocked state), with no header and no Rail.
 *   finding, find (a node), onFind: while `finding`, `find` takes the place of Pages and Layers (undocked as the one
 *   piece); Pages' search icon calls `onFind`. onCollapseAll: the Layers header's collapse-all button, drawn only while
 *   `layersOpen` (or, with no `list`, while a layer row is open). Docked with two pages or more, Pages and Layers share
 *   the rail's height through RailResizeSplit under `splitToken`.
 *   tool, onTool(value | null), inserts (a node): the switcher's Inserts button swaps the body for `inserts`.
 *   shortcuts { minimize, collapseLayers, inserts }: the key labels the tooltips and the switcher show.
 * variant labs: the lab picker alone. rows: the catalog [{ key, icon, label, run, active, sub? }], a row with `sub`
 *   opens its list; onPick(row).
 */
export default function LeftRail({ variant = 'editor', ...props }) {
  return variant === 'labs' ? <LabsPicker {...props} /> : <Document {...props} />
}

/* the header's collapse and the section actions are bare glyphs: 16 glyphs in 24 boxes 4 apart (the section sets the 24) */
const action = (icon, label, onClick) => <Button iconOnly={icon} aria-label={label} onClick={onClick} className="size-4!" />

function Document({
  file, place, onCollapse, collapsed = false, float, pages = [], onAddPage, onMovePage, layers = [], list, onCollapseAll,
  layersOpen, finding = false, find, onFind, tool = null, onTool, inserts, shortcuts = {}, splitToken = 'kol-kolbox-pages',
}) {
  if (collapsed) return null
  const anyOpen = list ? !!layersOpen : layers.some((l) => l.open)
  const tools = [{ value: 'inserts', icon: 'plus-square', label: 'Inserts', shortcut: shortcuts.inserts }]
  const findSection = finding && find
  const pagesSection = pages.length > 1 ? <Pages pages={pages} onAddPage={onAddPage} onMovePage={onMovePage} onFind={onFind} /> : (
    <LabeledControlSection variant="editor" label="Pages" collapsible end={action('plus', 'Add page', onAddPage)} />
  )
  const layersSection = (
    <LabeledControlSection variant="editor" label="Layers" collapsible end={onCollapseAll && anyOpen && <Tooltip label="Collapse layers" shortcut={shortcuts.collapseLayers} triggerClassName="inline-flex">{action('collapse-layers', 'Collapse layers', onCollapseAll)}</Tooltip>}>
      {list ?? layers.map((l) => <TreeRow list key={l.id} tree icon={l.icon} label={l.label} depth={l.depth} expanded={l.open} active={l.selected} onClick={l.onClick} />)}
    </LabeledControlSection>
  )
  /* undocked: each chosen section a floating piece on the one floating surface, stacked under the pill */
  if (float) {
    const piece = (key, node) => <div key={key} className="kol-overlay-surface flex max-h-full min-h-0 w-(--kol-rail-docked-w) flex-col overflow-y-auto rounded-[var(--kol-radius-12)] bg-surface-secondary" data-rail="left" data-float-piece={key}>{node}</div>
    if (finding) return piece('find', findSection)
    return [float.pages && piece('pages', pagesSection), float.layers && piece('layers', layersSection)].filter(Boolean)
  }
  return (
    <Rail mode="docked"
      side="left"
      aria-label="Layers"
      header={<RailHeader docked size="sm" title={file} subtitle={<span data-file-place>{place}</span>} actions={onCollapse && <Tooltip label="Minimize UI" shortcut={shortcuts.minimize} triggerClassName="mt-1 mr-2 inline-flex"><Button iconOnly="panel-left" aria-label="Minimize UI" onClick={onCollapse} iconSize={16} /></Tooltip>} />}
    >
      {/* Pages opens closed: with the one page a file starts with, the section is its title and a plus and nothing
          else. The plus adds a page, and from then on the list and the search are there. */}
      <SwitcherTools items={tools} value={tool} onSelect={(r) => onTool?.(tool === r.value ? null : r.value)} />
      {tool === 'inserts' ? inserts : <>
      {finding ? findSection : pages.length > 1 ? <RailResizeSplit token={splitToken}>{pagesSection}{layersSection}</RailResizeSplit> : <>{pagesSection}{layersSection}</>}
      </>}
    </Rail>
  )
}

/* PAGES: the search icon calls `onFind`. A page row's right click is the screen's (`onContextMenu` on the row). THE
   DRAG: a press on a row and 4 px of travel lift it, by mouse or by a finger held still; the line between rows is the
   one Layers draws; release moves the page there through `onMovePage(id, delta)`, Escape cancels. */
function Pages({ pages, onAddPage, onMovePage, onFind }) {
  const [drag, setDrag] = useState(null)
  const listRef = useRef(null)
  const swallow = useRef(false)
  /* the drop under a client y: { id, pos } of the row and its half, or null on the dragged row itself */
  const placeAt = (dragId, y) => {
    const rows = [...(listRef.current?.querySelectorAll('[data-page-row]') ?? [])]
    if (!rows.length) return null
    const row = rows.find((r) => { const b = r.getBoundingClientRect(); return y >= b.top && y < b.bottom }) ?? (y < rows[0].getBoundingClientRect().top ? rows[0] : rows[rows.length - 1])
    const id = row.getAttribute('data-page-row')
    if (id === dragId) return null
    const b = row.getBoundingClientRect()
    return { id, pos: y < b.top + b.height / 2 ? 'above' : 'below' }
  }
  const down = (e, id) => {
    if (e.button !== 0) return
    const row = e.currentTarget, pid = e.pointerId, x0 = e.clientX, y0 = e.clientY
    let lifted = false, over = null
    const move = (ev) => {
      if (ev.pointerId !== pid) return
      if (!lifted) {
        if (Math.hypot(ev.clientX - x0, ev.clientY - y0) < 4) return
        lifted = true
        row.setPointerCapture?.(pid)
        document.documentElement.style.cursor = 'grabbing'
      }
      over = placeAt(id, ev.clientY)
      setDrag({ id, over })
    }
    const end = (drop) => (ev) => {
      if (ev.pointerId !== undefined && ev.pointerId !== pid) return
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerup', up)
      document.removeEventListener('pointercancel', cancel)
      document.removeEventListener('keydown', esc, true)
      document.documentElement.style.cursor = ''
      if (lifted) {
        swallow.current = true
        setTimeout(() => { swallow.current = false }, 0)
        if (drop && over) {
          const from = pages.findIndex((p) => p.id === id), at = pages.findIndex((p) => p.id === over.id)
          const to = over.pos === 'above' ? (at > from ? at - 1 : at) : (at > from ? at : at + 1)
          if (to !== from) onMovePage?.(id, to - from)
        }
      }
      setDrag(null)
    }
    const up = end(true), cancel = end(false)
    const esc = (ev) => { if (ev.key === 'Escape' && lifted) { ev.preventDefault(); ev.stopPropagation(); cancel(ev) } }
    document.addEventListener('pointermove', move)
    document.addEventListener('pointerup', up)
    document.addEventListener('pointercancel', cancel)
    document.addEventListener('keydown', esc, true)
  }
  /* docked, the line under the list drags to share the rail's height with Layers (RailResizeSplit); undocked, Pages holds its 165 */
  return (
    <LabeledControlSection variant="editor" label="Pages" collapsible className="in-data-float-piece:min-h-[165px]" end={<span className="flex items-center gap-1">{action('search', 'Find', onFind)}{action('plus', 'Add page', onAddPage)}</span>}>
      <div ref={listRef} className="flex flex-col gap-2">
        {pages.map((p) => {
          const pos = drag?.over?.id === p.id ? drag.over.pos : null
          return (
            <div key={p.id} data-page-row={p.id} onPointerDown={(e) => down(e, p.id)}
              onClickCapture={(e) => { if (swallow.current) { swallow.current = false; e.stopPropagation(); e.preventDefault() } }}
              className={`relative rounded-[var(--kol-radius-4)] ${drag?.id === p.id ? 'opacity-40' : ''}
                ${pos === 'above' ? 'before:absolute before:inset-x-1 before:-top-px before:z-10 before:h-0.5 before:bg-accent-primary' : ''}
                ${pos === 'below' ? 'after:absolute after:inset-x-1 after:-bottom-px after:z-10 after:h-0.5 after:bg-accent-primary' : ''}`}>
              <NavRow size="xs" label={p.label} selected={p.selected} onClick={p.onClick} onContextMenu={p.onContextMenu} data-page-id={p.id} />
            </div>
          )
        })}
      </div>
    </LabeledControlSection>
  )
}

/**
 * RailPill — The collapsed rail's pill. From kol-fxr's LeftRail.jsx (its plan-2026-11-19 C4.3), lifted with it: over the
 * canvas at its top left, on the one floating surface: the mark (the accent tile at the control height), the file
 * `name`, and the same panel icon the rail's header carries, which brings the rail back (`onExpand`). With `onMark`
 * (and `markRef`) the mark opens the main menu; `children` are the floating pieces stacked under it.
 */
export function RailPill({ name, onExpand, onMark, markRef, children }) {
  const mark = <span className="inline-flex size-(--kol-ctl) shrink-0 items-center justify-center rounded-[var(--kol-radius-4)] bg-accent-primary text-(--kol-accent-on-primary)"><IconLoader name="wave" size={16} /></span>
  return (
    <div className="pointer-events-none absolute top-3 bottom-3 left-3 z-10 flex flex-col items-start gap-2 *:pointer-events-auto" data-rail-pill-stack>
      <div className="kol-overlay-surface flex h-8 max-w-60 shrink-0 items-center gap-2 rounded-[var(--kol-radius-12)] bg-surface-secondary pr-2 pl-1" data-rail-pill>
        {onMark ? <Button ref={markRef} variant="accent" iconOnly="wave" aria-label="Main menu" aria-haspopup="menu" onClick={onMark} data-mark /> : <span className="flex" data-mark>{mark}</span>}
        <span className="kol-ui-row min-w-0 truncate text-surface-on-primary">{name}</span>
        <Button iconOnly="panel-left" aria-label="Expand" onClick={onExpand} className="size-4! shrink-0" />
      </div>
      {children}
    </div>
  )
}

function LabsPicker({ rows = [], onPick }) {
  /* a category opens its list in place; the list holding the open lab is open */
  const [expanded, setExpanded] = useState(() => new Set())
  const activeSection = rows.find((r) => r.sub?.some((s) => s.active))?.key
  useEffect(() => { if (activeSection) setExpanded((cur) => new Set(cur).add(activeSection)) }, [activeSection])
  const toggle = (key) => setExpanded((cur) => { const n = new Set(cur); if (n.has(key)) n.delete(key); else n.add(key); return n })

  return (
    <Rail mode="docked" side="left" aria-label="Labs">
      <nav className="flex flex-col gap-2 p-2" data-lab-picker>
        {rows.map((r) => {
          const open = r.sub ? expanded.has(r.key) : undefined
          return (
            <div key={r.key} className="flex flex-col gap-2">
              <TreeRow list tree icon={r.icon} label={r.label} expanded={open} active={!r.sub && !!r.active} onClick={() => (r.sub ? toggle(r.key) : onPick?.(r))} />
              {open && r.sub.map((s) => <TreeRow list key={s.key} tree depth={1} icon={s.icon} label={s.label} active={!!s.active} onClick={() => onPick?.(s)} />)}
            </div>
          )
        })}
      </nav>
    </Rail>
  )
}

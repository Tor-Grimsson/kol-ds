import { memo, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ContentCard, FilesList, FolderCard } from '@kolkrabbi/kol-component'
import CatalogGrid from './CatalogGrid.jsx'

/* taxonomy-ok: organism, the listing of a file browser with its selection, shared by ChassisHome and CatalogLibrary */
/**
 * CatalogListing: A file browser's listing and its selection. moved out of ChassisHome as it was (kol-fxr plan 115 3.1:
 * the Library's files act like Home's): the `cards` on the grid (a `folder` card is a FolderCard) or as a list, a
 * FilesList of them with `columns`; or the host's own `list`, a function of the verbs, or a node (`null` draws nothing).
 * A click selects, Cmd adds, Shift takes the range, a drag on the ground draws a
 * band; the host holds the selection (`selected`, a Set of ids, and `onSelect(next)`), and a new `scope` forgets the
 * range's start. A right-click on a file not selected selects it first. `draggable` files drag as `dragType`, onto a
 * folder card (`onDropFolder(ids, folderId)`); Delete and Backspace hand the selection to `onDelete(ids)`. A card's
 * `media` is its cover in place of `thumb` and its `meta` its line of text, as ContentCard's. Its `foot` is a row of
 * controls under them on the grid alone, 24 high, whose presses neither select nor open the card.
 * `fit` is how the covers fill their place (`cover`, or `contain`: the whole picture, 8 round it, on the cover's ground)
 * and `coverRatio` that place's shape, a CSS ratio (`16 / 9` unset).
 * A card whose object is the same one as before is not drawn again when another is selected: a host that builds its
 * `cards` once, and its `columns`, keeps a click cheap. From 200 cards on the grid and the FilesList draw only the rows
 * near the screen, two screens over and under it, and hold the place of the others; the rows are taken to be one height.
 * A host's own `list` draws what it draws.
 */
const NEAR_FROM = 200
const LIST_FIRST = 40

const NAME_MODIFIED = [{ accessor: 'name' }, { accessor: 'modified' }]
const NAME_META_MODIFIED = [NAME_MODIFIED[0], { accessor: 'meta' }, NAME_MODIFIED[1]]
const rowsHeld = new WeakMap()
const rowOf = (f) => {
  if (!rowsHeld.has(f)) rowsHeld.set(f, { ...f, icon: f.media != null ? <span className="flex size-4 shrink-0 overflow-hidden rounded-(--kol-radius-4)" data-file-row-media>{f.media}</span> : f.icon ?? (f.folder ? 'folder-solid' : undefined) })
  return rowsHeld.get(f)
}

const Card = memo(function Card({ f, selected, fit, coverRatio, onPick, ...verbs }) {
  if (f.folder) return <FolderCard folder={f} {...verbs} />
  return <ContentCard file={f} media={f.media} meta={f.meta} foot={f.foot} fit={fit} inset={fit === 'contain'} coverRatio={coverRatio} selected={selected} onSelect={onPick} {...verbs} />
})

function useNearScreen(boxRef, count, on, view) {
  const [near, setNear] = useState(null)
  useLayoutEffect(() => {
    if (!on) { setNear(null); return undefined }
    const list = boxRef.current?.querySelector(view === 'grid' ? '[role="list"]' : '[data-file-list] [role="rowgroup"]')
    if (!list) return undefined
    let scroller = list.parentElement
    while (scroller && !/auto|scroll/.test(getComputedStyle(scroller).overflowY)) scroller = scroller.parentElement
    let frame = 0
    const measure = () => {
      frame = 0
      const tall = list.querySelector(view === 'grid' ? '[data-file-card]' : '.kol-file-row')?.getBoundingClientRect().height
      if (!tall) return
      const cs = getComputedStyle(list)
      const cols = cs.gridTemplateColumns.split(' ').length
      const gap = parseFloat(cs.rowGap) || 0
      const row = tall + gap
      const top = scroller ? Math.max(0, scroller.getBoundingClientRect().top) : 0
      const high = scroller ? Math.min(scroller.clientHeight, window.innerHeight) : window.innerHeight
      const from = top - list.getBoundingClientRect().top - (parseFloat(cs.paddingTop) || 0)
      const rows = Math.ceil(count / cols)
      const first = Math.max(0, Math.min(rows - 1, Math.floor((from - 2 * high) / row)))
      const last = Math.max(first, Math.min(rows - 1, Math.ceil((from + 3 * high) / row)))
      setNear((n) => (n && n.view === view && n.cols === cols && n.row === row && n.first === first && n.last === last ? n : { view, cols, row, gap, first, last }))
    }
    const ask = () => { frame ||= requestAnimationFrame(measure) }
    measure()
    window.addEventListener('scroll', ask, { passive: true, capture: true })
    const sized = new ResizeObserver(ask)
    sized.observe(list)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', ask, { capture: true }); sized.disconnect() }
  }, [on, count, view]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!on || near?.view !== view) return null
  const end = Math.ceil(count / near.cols) - 1
  return { ...near, rows: end + 1, first: Math.min(near.first, end), last: Math.min(near.last, end) }
}

export default function CatalogListing({
  view = 'grid', cards = [], cardProps = {}, list, columns, gridClassName, fit = 'cover', coverRatio,
  selected = new Set(), onSelect, scope, dragType, draggable = false, onDropFolder, onDelete,
}) {
  const sel = selected
  const setSel = (next) => onSelect?.(next)
  const last = useRef(null)
  const boxRef = useRef(null)
  const [band, setBand] = useState(null)
  const [dropOver, setDropOver] = useState(null)
  useEffect(() => { last.current = null }, [scope])
  const ids = cards.map((f) => f.id)
  const itemOf = (t) => t?.closest?.('[data-file-card], [data-file-row]')
  const idOf = (el) => el.getAttribute('data-file-card') ?? el.getAttribute('data-file-row')
  const pick = (id, e) => {
    if (e.shiftKey && last.current && ids.includes(last.current)) {
      const a = ids.indexOf(last.current), b = ids.indexOf(id)
      setSel(new Set(ids.slice(Math.min(a, b), Math.max(a, b) + 1)))
      return
    }
    last.current = id
    if (e.metaKey || e.ctrlKey) { const n = new Set(sel); if (n.has(id)) n.delete(id); else n.add(id); setSel(n) }
    else setSel(new Set([id]))
  }
  const onMenu = cardProps.onMenu && ((f, e) => {
    if (!sel.has(f.id)) { setSel(new Set([f.id])); last.current = f.id }
    cardProps.onMenu(f, e)
  })
  const verbs = { ...cardProps, ...(onMenu ? { onMenu } : {}) }
  const live = useRef({})
  live.current = { pick, verbs }
  const held = useRef({})
  const cardVerbs = Object.fromEntries(Object.entries(verbs).filter(([, v]) => v !== undefined).map(([k, v]) => [k, typeof v === 'function' ? (held.current[k] ??= (...a) => live.current.verbs[k]?.(...a)) : v]))
  const onPick = (held.current[' pick'] ??= (x, e) => live.current.pick(x.id, e))
  const windowed = (view === 'grid' || list === undefined) && cards.length >= NEAR_FROM
  const near = useNearScreen(boxRef, cards.length, windowed, view)
  const drawn = !windowed ? cards : near ? cards.slice(near.first * near.cols, (near.last + 1) * near.cols) : cards.slice(0, view === 'grid' ? NEAR_FROM : LIST_FIRST)
  const heightOf = (rows) => (near && rows > 0 ? rows * near.row - near.gap : 0)
  const over = heightOf(near?.first)
  const under = heightOf(near ? near.rows - 1 - near.last : 0)
  const hold = (height, key) => height > 0 && <div key={key} aria-hidden className="col-span-full" style={{ height }} data-file-hold />
  const onBoxClick = (e) => {
    if (e.target.closest('button, input')) return
    const el = itemOf(e.target)
    if (el) { const id = idOf(el); if (el.hasAttribute('data-file-row') || cards.find((f) => f.id === id)?.folder) pick(id, e) }
    else if (!band?.moved) setSel(new Set())
  }
  const onBoxDown = (e) => {
    if (e.button !== 0 || !e.currentTarget.contains(e.target) || itemOf(e.target) || e.target.closest('button, input')) return
    const x0 = e.clientX, y0 = e.clientY
    const before = e.metaKey || e.ctrlKey || e.shiftKey ? new Set(sel) : new Set()
    const els = [...(boxRef.current?.querySelectorAll('[data-file-card], [data-file-row]') ?? [])]
    const move = (m) => {
      const r = { left: Math.min(x0, m.clientX), top: Math.min(y0, m.clientY), right: Math.max(x0, m.clientX), bottom: Math.max(y0, m.clientY) }
      if (r.right - r.left < 3 && r.bottom - r.top < 3) return
      setBand({ ...r, moved: true })
      const hit = new Set(before)
      els.forEach((el) => { const b = el.getBoundingClientRect(); if (b.left < r.right && b.right > r.left && b.top < r.bottom && b.bottom > r.top) hit.add(idOf(el)) })
      setSel(hit)
    }
    const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); setTimeout(() => setBand(null)) }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
  }
  const onBoxDragStart = (e) => {
    const el = itemOf(e.target)
    if (!el || !dragType) return
    const id = idOf(el)
    const moving = sel.has(id) ? [...sel] : [id]
    if (!sel.has(id)) setSel(new Set([id]))
    e.dataTransfer.setData(dragType, JSON.stringify(moving))
    e.dataTransfer.effectAllowed = 'move'
  }
  const folderCardOf = (e) => { const el = onDropFolder && dragType && e.dataTransfer.types.includes(dragType) && itemOf(e.target); return el ? idOf(el) : null }
  const onBoxDragOver = (e) => { const id = folderCardOf(e); if (!id) return; e.preventDefault(); e.dataTransfer.dropEffect = 'move'; setDropOver(id) }
  const onBoxDrop = (e) => { const id = folderCardOf(e); setDropOver(null); if (!id) return; e.preventDefault(); onDropFolder(JSON.parse(e.dataTransfer.getData(dragType)), id) }
  useEffect(() => {
    boxRef.current?.querySelectorAll('[data-file-card], [data-file-row]').forEach((el) => {
      const id = idOf(el)
      el.toggleAttribute('data-selected', sel.has(id))
      el.toggleAttribute('data-drop-over', dropOver === id)
      el.draggable = draggable
    })
  })
  useEffect(() => {
    const on = (e) => {
      if (!['Delete', 'Backspace'].includes(e.key) || !sel.size || !onDelete || e.target.closest?.('input, textarea, [contenteditable]')) return
      e.preventDefault()
      onDelete([...sel])
    }
    window.addEventListener('keydown', on)
    return () => window.removeEventListener('keydown', on)
  })

  return (
    <div ref={boxRef} className="relative flex min-h-0 flex-1 flex-col [&_[data-file-card][data-selected]]:border-accent-primary [&_[data-file-card][data-selected]]:outline-1 [&_[data-file-card][data-selected]]:outline-accent-primary [&_[data-file-card][data-selected]]:outline-solid [&_[data-file-card][data-drop-over]]:border-accent-primary [&_[data-file-card][data-drop-over]]:bg-accent-tint [&_[data-file-row][data-selected]]:bg-accent-tint"
      onClick={onBoxClick} onPointerDown={onBoxDown} onDragStart={onBoxDragStart} onDragOver={onBoxDragOver} onDragLeave={() => setDropOver(null)} onDrop={onBoxDrop} data-file-box>
      {view === 'grid'
        ? <CatalogGrid browser className={gridClassName}>{hold(over, 'over')}{drawn.map((f) => <Card key={f.id} f={f} selected={!f.folder && sel.has(f.id)} fit={fit} coverRatio={coverRatio} onPick={onPick} {...cardVerbs} />)}{hold(under, 'under')}</CatalogGrid>
        : list === undefined
          ? <FilesList rows={drawn.map(rowOf)} columns={columns ?? (cards.some((f) => f.meta != null) ? NAME_META_MODIFIED : NAME_MODIFIED)} hold={{ over, under }} {...cardVerbs} />
          : typeof list === 'function' ? list(verbs) : list}
      {band?.moved && <div aria-hidden className="pointer-events-none fixed z-30 border border-accent-primary bg-accent-tint" style={{ left: band.left, top: band.top, width: band.right - band.left, height: band.bottom - band.top }} data-select-band />}
    </div>
  )
}

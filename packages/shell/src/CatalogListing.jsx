import { useEffect, useRef, useState } from 'react'
import { ContentCard, FolderCard } from '@kolkrabbi/kol-component'
import CatalogGrid from './CatalogGrid.jsx'

/* taxonomy-ok: organism, the listing of a file browser with its selection, shared by ChassisHome and CatalogLibrary */
/**
 * CatalogListing: A file browser's listing and its selection. moved out of ChassisHome as it was (kol-fxr plan 115 3.1:
 * the Library's files act like Home's): the `cards` on the grid (a `folder` card is a FolderCard) or the host's `list`,
 * a function of the verbs, or a node. A click selects, Cmd adds, Shift takes the range, a drag on the ground draws a
 * band; the host holds the selection (`selected`, a Set of ids, and `onSelect(next)`), and a new `scope` forgets the
 * range's start. A right-click on a file not selected selects it first. `draggable` files drag as `dragType`, onto a
 * folder card (`onDropFolder(ids, folderId)`); Delete and Backspace hand the selection to `onDelete(ids)`. A card's
 * `media` is its cover in place of `thumb` and its `meta` its line of text, as ContentCard's.
 */
export default function CatalogListing({
  view = 'grid', cards = [], cardProps = {}, list, gridClassName,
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
  const onBoxClick = (e) => {
    if (e.target.closest('button, input')) return
    const el = itemOf(e.target)
    if (el) { const id = idOf(el); if (el.hasAttribute('data-file-row') || cards.find((f) => f.id === id)?.folder) pick(id, e) }
    else if (!band?.moved) setSel(new Set())
  }
  const onBoxDown = (e) => {
    if (e.button !== 0 || itemOf(e.target) || e.target.closest('button, input')) return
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
        ? <CatalogGrid browser className={gridClassName}>{cards.map((f) => (f.folder ? <FolderCard key={f.id} folder={f} {...verbs} /> : <ContentCard key={f.id} file={f} media={f.media} meta={f.meta} fit="cover" selected={sel.has(f.id)} onSelect={(x, e) => pick(x.id, e)} {...verbs} />))}</CatalogGrid>
        : typeof list === 'function' ? list(verbs) : list}
      {band?.moved && <div aria-hidden className="pointer-events-none fixed z-30 border border-accent-primary bg-accent-tint" style={{ left: band.left, top: band.top, width: band.right - band.left, height: band.bottom - band.top }} data-select-band />}
    </div>
  )
}

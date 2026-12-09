import { useEffect, useRef, useState } from 'react'
import { ContentCard, FolderCard, SectionText } from '@kolkrabbi/kol-component'
import CatalogGrid from './CatalogGrid.jsx'
import CatalogPage from './CatalogPage.jsx'

/* taxonomy-ok: organism — a whole page: the file browser beside its rail, its head, and the listing with its selection */
/**
 * CatalogHome — an app's Home, the file browser (Figma's), from kol-fxr's `editor/pages/Home.jsx` (kol-ds-ui
 * plan-2026-12-09-fxr-forks-home 3.13): `CatalogPage browser` with the host's `sidebar` and `topBar`; then the head,
 * a list's 24 row (`listTop`: the `lead` at its left, the `filters` at its right) or the title row (`title`, the host's
 * `glyph`, or the `mark` in its 40 square with a `tag` after the name; `titleMenu`; the `filters` at the right); then the
 * listing, the `cards` on the grid (a `folder` card is a FolderCard) or the host's `list`.
 *
 * SEVERAL FILES, as Figma's file browser: a press selects one, shift a range from the last pressed, cmd adds or takes
 * one away, a drag over the empty ground selects what it crosses (the band), a press on the ground clears. The page
 * draws the selection; the host holds it (`selected`, a Set of ids, and `onSelect(next)`), and a new `scope` (the
 * place on screen) forgets the range's start. A right-click on a file not selected selects it first. `draggable`: a card
 * or row drags the selection (or itself) as `dragType`; `onDropFolder(ids, folderId)`: a folder card takes it, lit while
 * it is over it. `onDelete(ids)`: Delete and Backspace hand the selection over, never while typing.
 *
 * @param {ReactNode} sidebar, topBar   the host's rail and top bar
 * @param {boolean}  listTop            the list's row in place of the title row
 * @param {ReactNode} [lead]            the list row's left (Trash's tabs)
 * @param {ReactNode} [filters]         the head's right (dropdowns, the view buttons)
 * @param {ReactNode} [title]  [glyph]  [mark]  [tag]  [titleMenu]
 * @param {'grid'|'list'} view
 * @param {Array}    cards              ContentCard's `file`s (or FolderCard's `folder`s), on the grid
 * @param {Object}   [cardProps]        the cards' verbs (onOpen, onDownload, onStar, onSettings, onRemove, onMenu)
 * @param {Function} [list]             `(cardProps) => node`, the list view, given the verbs the page wraps
 * @param {string}   [gridClassName]
 * @param {Set}      selected           `onSelect(next)`, `scope`
 * @param {string}   [dragType]  [draggable]  [onDropFolder]  [onDelete]
 * @param {ReactNode} [children]        after the listing (the host's rail, menus, search)
 */
export default function CatalogHome({
  sidebar, topBar, listTop = false, lead, filters, title, glyph, mark, tag, titleMenu,
  view = 'grid', cards = [], cardProps = {}, list, gridClassName,
  selected = new Set(), onSelect, scope, dragType, draggable = false, onDropFolder, onDelete, children,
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
  /* a press on a card or row picks it; on the ground it clears (a band drag has already chosen) */
  const onBoxClick = (e) => {
    if (e.target.closest('button, input')) return
    const el = itemOf(e.target)
    /* a file card picks itself (ContentCard's onSelect); a folder card and a row are picked here */
    if (el) { const id = idOf(el); if (el.hasAttribute('data-file-row') || cards.find((f) => f.id === id)?.folder) pick(id, e) }
    else if (!band?.moved) setSel(new Set())
  }
  /* the band over the empty ground: what it crosses is selected (cmd or shift adds to the selection there was) */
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
  /* a card or row drags the selection (or itself) out; a folder card takes it */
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
  /* the selection's marks on the cards and rows, which take none of their own: selected, lit as a drop target, draggable */
  useEffect(() => {
    boxRef.current?.querySelectorAll('[data-file-card], [data-file-row]').forEach((el) => {
      const id = idOf(el)
      el.toggleAttribute('data-selected', sel.has(id))
      el.toggleAttribute('data-drop-over', dropOver === id)
      el.draggable = draggable
    })
  })
  /* Delete and Backspace hand the selection over, never while typing */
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
    <CatalogPage browser sidebar={sidebar}>
      {topBar}
      {/* a list's top: no folder glyph, no large title; one 24 row 20 under the bar, the filters at its right */}
      {listTop ? (
        <div className="mt-5 flex h-6 shrink-0 items-center justify-end gap-2 pl-8 pr-[34px] max-md:h-auto max-md:flex-wrap max-md:px-4" data-browser-list-row>
          {lead && <div className="mr-auto flex" data-trash-tabs>{lead}</div>}
          {filters}
        </div>
      ) : (
        <SectionText pageHeader
          /* the mark's page (Figma's All folders): the mark in a 40 square with corners 4, the name large, the tag 12 after it */
          headline={mark ? <span className="flex items-center gap-3">{title}{tag}</span> : title}
          glyph={mark ? <span className="flex size-10 shrink-0 items-center justify-center rounded-[var(--kol-radius-4)] border border-ui-line bg-ui-field text-surface-on-primary" data-home-mark>{mark}</span> : glyph}
          menu={titleMenu}
          actions={filters}
        />
      )}
      <div ref={boxRef} className="relative flex min-h-0 flex-1 flex-col [&_[data-file-card][data-selected]]:border-accent-primary [&_[data-file-card][data-selected]]:outline-1 [&_[data-file-card][data-selected]]:outline-accent-primary [&_[data-file-card][data-selected]]:outline-solid [&_[data-file-card][data-drop-over]]:border-accent-primary [&_[data-file-card][data-drop-over]]:bg-accent-tint [&_[data-file-row][data-selected]]:bg-accent-tint"
        onClick={onBoxClick} onPointerDown={onBoxDown} onDragStart={onBoxDragStart} onDragOver={onBoxDragOver} onDragLeave={() => setDropOver(null)} onDrop={onBoxDrop} data-file-box>
        {view === 'grid'
          ? <CatalogGrid browser className={gridClassName}>{cards.map((f) => (f.folder ? <FolderCard key={f.id} folder={f} {...verbs} /> : <ContentCard key={f.id} file={f} fit="cover" selected={sel.has(f.id)} onSelect={(x, e) => pick(x.id, e)} {...verbs} />))}</CatalogGrid>
          : list?.(verbs)}
        {band?.moved && <div aria-hidden className="pointer-events-none fixed z-30 border border-accent-primary bg-accent-tint" style={{ left: band.left, top: band.top, width: band.right - band.left, height: band.bottom - band.top }} data-select-band />}
      </div>
      {children}
    </CatalogPage>
  )
}

import useCoarsePointer from '../hooks/useCoarsePointer.js'
import Button from '../atoms/Button.jsx'
import { Fragment, useEffect, useRef, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import { KIND_GLYPH } from '../molecules/KindPreview.jsx'
import MediaViewer from './MediaViewer.jsx'
import FileIcon from '../atoms/FileIcon.jsx'
import OptionRow from '../molecules/OptionRow.jsx'
import ContentText from '../molecules/ContentText.jsx'
import { formatLength } from '../molecules/PlayTile.jsx'
import { kindOf as dsKindOf, KIND_LABEL as DS_KIND_LABEL } from '../utilities/mediaKinds.js'
import useGrabEdge from '../hooks/useGrabEdge.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import useMarquee from '../hooks/useMarquee.js'
import { GRAB_COLUMN } from '../utilities/motion.js'

const defaultKindOf = dsKindOf
const DEFAULT_KIND_LABEL = DS_KIND_LABEL
const defaultFormatSize = (bytes) => {
  if (bytes == null) return '—'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
}

export function stackRows(objects, base, isExpanded, partition, cap = INDENT_CAP) {
  const rows = []
  const walk = (level, depth) => {
    const { folders, files } = partition(objects.filter((o) => o.key.startsWith(level)), level)
    folders.forEach((f) => {
      const path = level + f
      const open = depth < cap && isExpanded(path)
      rows.push({ kind: 'folder', key: path, level, name: f, depth, open })
      if (open) walk(path, depth + 1)
    })
    files.forEach((o) => rows.push({ kind: 'file', key: o.key, o, depth, level }))
    if (!folders.length && !files.length) rows.push({ kind: 'empty', key: level + '·empty', depth })
  }
  walk(base, 0)
  return rows
}

const defaultFormatDate = (v) => {
  if (!v) return ''
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? String(v) : d.toISOString().slice(0, 10)
}
const defaultPartition = (objects, prefix) => {
  const folderSet = new Set()
  const files = []
  for (const o of objects) {
    const rel = prefix ? o.key.slice(prefix.length) : o.key
    const slash = rel.indexOf('/')
    if (slash !== -1) folderSet.add(rel.slice(0, slash + 1))
    else files.push({ ...o, displayKey: o.displayKey ?? o.displayName ?? rel })
  }
  return { folders: [...folderSet].sort(), files }
}
const isImage = (o) => (o.contentType || '').startsWith('image/')
export const isFileDrag = (e) => [...(e.dataTransfer?.types ?? [])].includes('Files')

const COL_ICON = { image: 'image', video: 'video', audio: 'file', playlist: 'video' }

const INDENT_CAP = 3

const ZONE_BOX = 44

function Row({
  icon, label, active, trail = false, cursor = false, trailing, onClick, muted = false, size = 'md',
  indent = 0, meta, zones = false, thumb, onDisclose, disclosed, onContextMenu, drop, dropFiles, markKey,
}) {
  const touch = useCoarsePointer()
  const [over, setOver] = useState(false)
  const takesFiles = (e) => dropFiles && isFileDrag(e)
  const dropProps = drop || dropFiles ? {
    draggable: !!drop,
    onDragStart: drop ? (e) => { e.stopPropagation(); drop.onDragStart(e, drop.path) } : undefined,
    onDragOver: (e) => { if (takesFiles(e) || (drop && !isFileDrag(e) && drop.canDrop(drop.path))) { e.preventDefault(); setOver(true) } },
    onDragLeave: () => setOver(false),
    onDrop: (e) => {
      setOver(false)
      if (takesFiles(e)) { e.preventDefault(); e.stopPropagation(); dropFiles(e.dataTransfer.files); return }
      if (!drop || isFileDrag(e) || !drop.canDrop(drop.path)) return
      e.preventDefault(); e.stopPropagation()
      drop.onDrop(drop.path)
    },
  } : {}
  if (!zones) return (
    <OptionRow
      as="li"
      size={size}
      type="kol-item-name"
      hover={false}
      selected={active && !trail}
      trail={active && trail}
      muted={muted && !cursor}
      icon={icon}
      label={label}
      hint={meta}
      trailing={<>{trailing}{touch && onContextMenu && <Button variant="ghost" iconOnly="more" aria-label="More actions" onClick={onContextMenu} className="shrink-0 -my-2 -mr-2" />}</>}
      onContextMenu={onContextMenu}
      {...dropProps}
      data-marquee-key={markKey}
      data-drop-over={over || undefined}
      className={`kol-column-browser-row${active ? ' is-selected' : ''}${cursor ? ' is-cursor' : ''}`}
      onClick={onClick}
      style={indent ? { paddingLeft: `calc(var(--kol-spacing-4) + ${indent} * var(--kol-spacing-5))` } : undefined}
    />
  )
  return (
    <li
      onContextMenu={onContextMenu}
      {...dropProps}
      data-marquee-key={markKey}
      data-drop-over={over || undefined}
      className={`kol-column-browser-row flex items-center gap-2 cursor-pointer transition-colors${
        zones ? ' kol-column-browser-row--zones px-4' : ' px-4 py-3'}${
        active ? ' is-selected' : ''}${cursor ? ' is-cursor' : ''} ${
        active || cursor || !muted ? 'text-fg-default' : 'text-meta'
      }`}
      onClick={onClick}
      style={indent ? { paddingLeft: `calc(var(--kol-spacing-4) + ${indent} * var(--kol-spacing-5))` } : undefined}
    >
      {zones && (onDisclose ? (
        <button
          type="button"
          onClick={(e) => { e.stopPropagation(); onDisclose() }}
          aria-expanded={!!disclosed}
          aria-label={disclosed ? 'Collapse folder' : 'Expand folder'}
          className="kol-column-browser-disclose shrink-0 inline-flex items-center justify-center"
          style={{ width: 14, alignSelf: 'stretch', color: 'var(--kol-accent-primary)' }}
        >
          <IconLoader name={disclosed ? 'chevron-down' : 'chevron-right'} size={12} />
        </button>
      ) : (
        <span aria-hidden="true" className="shrink-0" style={{ width: 14 }} />
      ))}

      {zones ? (
        <span
          className="kol-column-browser-thumb shrink-0 inline-flex items-center justify-center overflow-hidden"
          style={{ width: ZONE_BOX, height: ZONE_BOX, borderRadius: 5, background: thumb ? 'var(--kol-oq-04)' : 'transparent' }}
        >
          {thumb ?? <IconLoader name={icon} size={ZONE_BOX} className="text-oq-48" />}
        </span>
      ) : (
        <span className="w-5 shrink-0 flex items-center justify-center text-oq-48">
          <IconLoader name={icon} size={18} />
        </span>
      )}

      <ContentText
        form="row"
        title={label}
        {...(typeof meta === 'object' && meta ? meta : { date: meta || null })}
        gap={2}
        titleClass="kol-mono-12 truncate"
        dateClass="kol-helper-10 text-meta truncate"
        sizeClass="kol-helper-10 text-meta truncate"
        className="flex-1"
      />

      {zones ? <span className="shrink-0 inline-flex justify-end" style={{ width: 20 }}>{trailing}</span> : trailing}
      {touch && onContextMenu && <Button variant="ghost" iconOnly="more" aria-label="More actions" onClick={onContextMenu} className="shrink-0 -my-2 -mr-2" />}
    </li>
  )
}

function Preview({ o, urlOf, kindOf, kindLabel, formatSize, formatDate, renderPreview, renderDetails, width }) {
  const [dims, setDims] = useState(null)
  const kind = kindOf(o)
  const src = isImage(o) ? urlOf?.(o) : null
  const sized = src || kind === 'video'
  const timed = kind === 'video' || kind === 'audio'
  const facts = [
    ['Kind', kindLabel[kind] || 'file'],
    ['Type', o.contentType || '—'],
    ['Size', formatSize(o.size)],
    ...(sized ? [['Dimensions', dims?.w ? `${dims.w} × ${dims.h} px` : '…']] : []),
    ...(timed ? [['Length', dims?.len != null ? formatLength(dims.len) : '…']] : []),
    ['Date', formatDate(o.uploaded) || '—'],
  ]
  return (
    <div className="kol-column-browser-preview shrink-0 overflow-y-auto p-[var(--kol-column-preview-pad,16px)] flex flex-col gap-[var(--kol-column-preview-gap,16px)]" style={{ width }}>
      {src && !renderPreview ? (
        <div className="kol-column-browser-preview-media w-full aspect-[var(--kol-column-preview-aspect,1)] bg-[var(--kol-column-browser-preview-well,var(--kol-fg-04))] rounded flex items-center justify-center overflow-hidden"
          onLoadCapture={(e) => { if (e.target?.tagName === 'IMG') setDims({ w: e.target.naturalWidth, h: e.target.naturalHeight }) }}>
          <MediaViewer variant="inline" file={o} url={src} />
        </div>
      ) : (
        <div
          className="kol-column-browser-preview-media kol-column-browser-media w-full min-h-[var(--kol-column-preview-media-min,160px)] max-h-[var(--kol-column-preview-media-max,60vh)] overflow-auto rounded bg-[var(--kol-column-browser-preview-well,var(--kol-oq-04))] flex items-center justify-center"
          onLoadCapture={(e) => { if (e.target?.tagName === 'IMG') setDims({ w: e.target.naturalWidth, h: e.target.naturalHeight }) }}
          onLoadedMetadataCapture={(e) => {
            const t = e.target
            if (t?.tagName === 'VIDEO') setDims({ w: t.videoWidth, h: t.videoHeight, len: t.duration })
            else if (t?.tagName === 'AUDIO') setDims({ len: t.duration })
          }}
        >
          {renderPreview ? renderPreview(o) : <MediaViewer variant="inline" file={o} url={urlOf?.(o)} kindOf={kindOf} kindLabel={kindLabel} />}
        </div>
      )}
      <div className="kol-column-browser-preview-facts flex flex-col gap-4">
      <p className="kol-preview-name kol-mono-12 break-all">{o.displayKey ?? o.key}</p>
      <dl className="flex flex-col gap-1">
        {facts.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 kol-mono-12">
            <dt className="kol-preview-label">{k}</dt>
            <dd className="kol-preview-value text-right break-all">{v}</dd>
          </div>
        ))}
      </dl>
      {renderDetails && (
        <div onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
          {renderDetails(o)}
        </div>
      )}
      </div>
    </div>
  )
}

/**
 * ResizeHandle — A line to drag that resizes what is beside it. It shows when the pointer comes near.
 *
 * @param {'x'|'y'}  axis      `x` sits on the right edge of what it sizes and drags sideways; `y` sits on the bottom edge and drags up and down
 * @param {Function} onDrag    `(distance) => void` while dragging, in pixels from where the drag began
 * @param {Function} [onEnd]   called when the drag ends
 */
export function ResizeHandle({ axis, onDrag, onEnd }) {
  const [dragging, setDragging] = useState(false)
  const start = useRef(null)
  const ref = useRef(null)
  useGrabEdge(ref, { axis: axis === 'x' ? 'y' : 'x', ...GRAB_COLUMN })
  return (
    <div
      ref={ref}
      className={`kol-column-browser-resize-${axis} ${dragging ? 'is-dragging' : ''}`.trim()}
      role="separator"
      aria-orientation={axis === 'x' ? 'vertical' : 'horizontal'}
      onPointerDown={(e) => { e.preventDefault(); e.currentTarget.setPointerCapture(e.pointerId); start.current = axis === 'x' ? e.clientX : e.clientY; setDragging(true) }}
      onPointerMove={(e) => { if (start.current == null) return; onDrag((axis === 'x' ? e.clientX : e.clientY) - start.current) }}
      onPointerUp={(e) => { e.currentTarget.releasePointerCapture(e.pointerId); start.current = null; setDragging(false); onEnd?.() }}
      onPointerCancel={() => { start.current = null; setDragging(false); onEnd?.() }}
    />
  )
}

const MIN_H = 240
const MIN_W = 160
const PREVIEW_W = 320

/**
 * ColumnBrowser — Finder-style columns over a bucket. Finder-style Miller columns over a flat key space (kol-r2b2's
 * `src/ColumnBrowser.jsx`, built and ruled there first — user 2026-08-27: "make
 * it locally first, then ship it" — and shipped verbatim; ticket ColumnBrowser).
 * The listing surface's FOLDER view: it replaces the folder rows above the
 * files, it is not a card layout.
 *
 * One column per path segment of `prefix`: column 0 is the root level, column
 * k the contents of the k-th folder on the path. Picking a folder sets the
 * prefix to it (and so truncates deeper columns); picking a file highlights it
 * and opens a PREVIEW column on the right — the image and its facts, as Finder
 * does.
 *
 * Keyboard, Finder's: ↑/↓ move within the column (a folder opens its column as
 * you land on it, a file previews), → steps into the open folder's column,
 * ← steps back to the parent column. Space = Quick Look: `onQuickLook({ files,
 * index })` over the column's files; while it is open ↑/↓ step the file off
 * `window` (the overlay holds focus) and space closes — the opening keystroke
 * bubbles from here and is ignored.
 *
 * Rows wear the DS Table's cell metrics (12px 16px, mono 12) with NO divider —
 * the row is a rounded pill on a constant 4px inset, so selecting never shifts
 * the layout (BrowsePageRulingsAndSeams, 2026-09-02). ONE fill on screen and it
 * means selected: hover and the bare keyboard cursor paint nothing, the trail is
 * `fg-02` and the deepest column holding a selection is `fg-04`.
 * Height defaults to 528px = 12 rows × 44px (user ruling); columns scroll. Both
 * the height and every column's width are DRAGGABLE, Finder-style
 * (ColumnBrowserResize, kol-r2b2 2026-08-27 — user: "column height drag yes and
 * individual column width drag" · "that should be a set in ds"): a strip along
 * the browser's bottom edge (`row-resize`) and one on each column's right edge
 * (`col-resize`, the border already there is the visual — the strip is the hit
 * area). Each strip carries the estate's GRAB PILL: hidden at rest, woken by
 * pointer PROXIMITY (`useGrabEdge`, the rail's hook) and travelling along the
 * line to meet the cursor. Pointer events with `setPointerCapture`, no library;
 * native CSS `resize:` was rejected.
 *
 * The app-owned bits are SEAMS with working defaults: `urlOf(o)` (the preview
 * image — no URL, no image), `kindOf(o)` (image / video / audio / file from
 * `contentType`), `kindLabel`, `formatSize`, `partition(objects, level)`.
 *
 * @param {Array<{key: string, size?: number, uploaded?: string, contentType?: string}>} objects  the flat key space
 * @param {string}   prefix       the open folder path ('' = root, 'a/b/' = two deep)
 * @param {Function} onPrefix     (prefix) => void
 * @param {{files: object[], index: number}|null} quickLook   the open Quick Look, or null
 * @param {Function} onQuickLook  (quickLook|null) => void — space opens / closes, ↑/↓ step while open
 * @param {Function} onFolderLook  (prefix) => void — Space with no file picked: the open folder's Quick Look
 * @param {Function} onPick       (file|null) => void — the picked file whenever it changes (a folder pick or an outside prefix change → null)
 * @param {Function} urlOf        (o) => string — the object's public URL for the preview image
 * @param {Function} kindOf       (o) => 'image' | 'video' | 'audio' | string
 * @param {Object}   kindLabel    kind → label shown when there is no visual preview
 * @param {Function} formatSize   (bytes) => string
 * @param {Function} formatDate   (isoString) => string — the row/preview date, ISO date-only by default
 * @param {Function} partition    (objects, level) => { folders: string[], files: object[] }
 * @param {Function} renderPreview  (file) => ReactNode — replaces the preview column's media frame (the facts stay — Dimensions and Length are read off whatever <img> / <video> / <audio> the node loads); without it the file draws through `MediaViewer variant="inline"` (an image, KOL's player for video and audio, KindPreview for the rest)
 * @param {Function} renderDetails  (file) => ReactNode — rows under the preview column's facts (tags, an Edit action); absent, nothing is added
 * @param {number|string} height    controlled height — px as a number, or ANY CSS length (`'100%'`, `'60vh'`,
 *                                  `'calc(100dvh - 240px)'`) so the browser can fill the space it is given
 *                                  (kol-client-olina 2026-09-22); a CSS length draws no height grabber;
 *                                  omit for uncontrolled
 * @param {number}   defaultHeight  uncontrolled start height (528); min 240
 * @param {Function} onHeightChange (px) => void — on every drag step, always px; the consumer persists it
 * @param {number}   columnWidth    every column's start width (260); the preview column starts at 320; min 160
 * @param {Object}   columnWidths   the CONTROLLED counterpart to `onColumnResize` (ColumnBrowserWidthsPersist,
 *                                  kol-r2b2 2026-08-27): a map keyed by column index plus `'preview'` —
 *                                  `{ 0: 300, 2: 190, preview: 420 }` — the same shape the callback reports,
 *                                  so a consumer hands back what it stored. A key with no column is ignored;
 *                                  any column it does not name falls back to the drag state, then `columnWidth`
 * @param {Function} onColumnResize (index, px) => void — the column's index, or `'preview'`
 * @param {'inline'|'dock'} previewPlacement  the preview column after the last column (default), or docked at the right edge, the columns scrolling to its left; empty until something is shown
 * @param {Function} onDropFiles   (files, folderPath) => void — OS files dropped on a folder row or column; the consumer uploads
 * @param {string}   className    extra classes on the browser
 *
 * @param {Function} thumbnailFor  (o) => node — the 44px tile's content below the breakpoint; null falls back to the kind glyph. WHERE a thumbnail comes from is the consumer's: R2 and B2 serve originals, so a 44px tile can mean a 2 MB download
 * NOTE, both seams: the key/prefix they receive is the one the browser was GIVEN, verbatim. A
 * consumer that mounts a virtual root above real storage (multi-bucket browse hands these
 * `KOL-R2B2/<label>/…`) must strip its own prefix before it can look anything up or build a URL —
 * the browser has no idea which part of a path is yours (kol-r2b2 2026-09-04).
 * @param {Function} folderMeta  (prefix, view) => string — a folder's own meta line (`date · N items` in list, `N items` in grid). A SEAM, not a computation: counting by prefix is O(n) per folder, and a consumer that already holds a folder tree answers it for free
 * @param {boolean} tapSelects  below the breakpoint a file tap selects only, no Quick Look (a picker)
 * @param {'list'|'grid'} stackView  the mobile view below the breakpoint (default 'list'); `grid` is 3-up tiles, flat — a grid has nowhere to put an inline child list
 *
 * BELOW `md` (768) THIS IS A DIFFERENT TREE — one full-width inline-expanding
 * list, not columns (`ColumnBrowserStackMode`, kol-r2b2 2026-09-03, user-ruled
 * inline expand over push). `height` / `defaultHeight` / `onHeightChange`,
 * `columnWidth` / `columnWidths` / `onColumnResize` and the resize handles are
 * all DESKTOP-ONLY and inert there: a stored height is a value someone dragged
 * on a desktop, and the list takes the viewport instead. A file tap fires
 * `onQuickLook` rather than opening the preview column, so the consumer's
 * existing full-screen inspector is the phone's preview. Everything else —
 * `prefix`/`onPrefix`, `onPick`, the seams, the keyboard on a device that has
 * one — is unchanged.
 */
export default function ColumnBrowser({
  objects = [],
  prefix = '',
  onPrefix = () => {},
  quickLook = null,
  onQuickLook,
  onFolderLook,
  onPick,
  picked: pickedIn,
  urlOf,
  kindOf = defaultKindOf,
  kindLabel = DEFAULT_KIND_LABEL,
  formatSize = defaultFormatSize,
  formatDate = defaultFormatDate,
  partition = defaultPartition,
  renderPreview,
  renderDetails,
  renderFolderPreview,
  previewPlacement = 'inline',
  height,
  defaultHeight = 528,
  onHeightChange,
  columnWidth = 260,
  columnWidths,
  onColumnResize,
  onRowContextMenu,
  dragFor,
  onDropFiles,
  selectedKeys,
  onSelectKeys,
  onSelectClick,
  folderIcon,
  rowSize = 'md',
  thumbnailFor,
  folderMeta,
  stackView = 'list',
  tapSelects = false,
  autoFocus = false,
  className = '',
}) {
  const touch = useCoarsePointer()
  const [ownH, setOwnH] = useState(defaultHeight)
  const h = height ?? ownH
  const [widths, setWidths] = useState({})
  const widthOf = (i) => columnWidths?.[i] ?? widths[i] ?? (i === 'preview' ? PREVIEW_W : columnWidth)
  const dragBase = useRef(null)
  const resizeCol = (i) => (dx) => {
    if (dragBase.current == null) dragBase.current = columnWidths?.[i] ?? widths[i] ?? (i === 'preview' ? PREVIEW_W : rootRef.current?.querySelectorAll('.kol-column-browser-column')[i]?.getBoundingClientRect().width ?? columnWidth)
    const w = Math.max(MIN_W, Math.round(dragBase.current + dx))
    setWidths((prev) => (prev[i] === w ? prev : { ...prev, [i]: w }))
    onColumnResize?.(i, w)
  }
  const resizeH = (dy) => {
    if (dragBase.current == null) dragBase.current = typeof h === 'number' ? h : (rootRef.current?.getBoundingClientRect().height ?? MIN_H)
    const next = Math.max(MIN_H, Math.round(dragBase.current + dy))
    if (height == null) setOwnH(next)
    onHeightChange?.(next)
  }
  const endDrag = () => { dragBase.current = null }
  const [picked, setPicked] = useState(null)
  const pick = (o) => { setPicked(o); onPick?.(o) }
  const keepCursor = useRef(false)
  const pickFile = (level, o) => {
    pick(o)
    if (prefix !== level) { keepCursor.current = true; pickedByCollapse.current = true; onPrefix(level) }
  }
  const pickedByCollapse = useRef(false)
  const pickedInKey = typeof pickedIn === 'string' ? pickedIn : pickedIn?.key ?? null
  useEffect(() => {
    if (pickedIn === undefined || (picked?.key ?? null) === pickedInKey) return
    const o = typeof pickedIn === 'string' ? objects.find((x) => x.key === pickedIn) : pickedIn
    if (!o) { setPicked(null); return }
    const level = o.key.slice(0, o.key.lastIndexOf('/') + 1)
    setPicked(o)
    setCursor(seedCursor(level))
    if (prefix !== level) { keepCursor.current = true; pickedByCollapse.current = true; onPrefix(level) }
  }, [pickedInKey]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (pickedByCollapse.current) { pickedByCollapse.current = false; return } if (picked) pick(null) }, [prefix]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { setExpanded((prev) => (prev.size ? new Set() : prev)) }, [prefix])
  const levelsOf = (pfx) => {
    const out = ['']
    if (pfx) {
      const segs = pfx.replace(/\/$/, '').split('/')
      segs.forEach((_, i) => out.push(segs.slice(0, i + 1).join('/') + '/'))
    }
    return out
  }
  const itemsAt = (level) => {
    const { folders, files } = partition(objects.filter((o) => o.key.startsWith(level)), level)
    return [...folders.map((f) => ({ type: 'folder', name: f })), ...files.map((o) => ({ type: 'file', o }))]
  }
  const seedCursor = (pfx) => {
    const lv = levelsOf(pfx)
    if (pickedInKey?.startsWith(pfx) && !pickedInKey.slice(pfx.length).includes('/')) {
      const idx = itemsAt(pfx).findIndex((it) => it.type === 'file' && it.o.key === pickedInKey)
      if (idx >= 0) return { col: lv.length - 1, idx }
    }
    if (lv.length < 2) return { col: 0, idx: 0 }
    const col = lv.length - 2
    const opened = lv[col + 1].slice(lv[col].length)
    const idx = itemsAt(lv[col]).findIndex((it) => it.type === 'folder' && it.name === opened)
    return { col, idx: Math.max(0, idx) }
  }
  const [cursor, setCursor] = useState(() => seedCursor(prefix))
  const revealCol = useRef(null)
  const arrowTo = (c) => { revealCol.current = c.col; setCursor(c) }
  useEffect(() => {
    if (keepCursor.current) { keepCursor.current = false; return }
    setCursor(seedCursor(prefix))
  }, [prefix, objects.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const [cursorActive, setCursorActive] = useState(false)
  const [expanded, setExpanded] = useState(() => new Set())
  const toggleExpanded = (path) => setExpanded((prev) => {
    const next = new Set(prev)
    if (!next.delete(path)) next.add(path)
    return next
  })
  const rootRef = useRef(null)
  useEffect(() => { if (autoFocus) rootRef.current?.focus({ preventScroll: true }) }, [autoFocus, prefix])

  const selectOnly = (key) => onSelectKeys?.(key ? [key] : [], false)
  const land = (level, item) => {
    if (!item) return
    if (item.type === 'folder') { pick(null); selectOnly(level + item.name); onPrefix(level + item.name) }
    else { selectOnly(item.o.key); pickFile(level, item.o) }
  }

  const shiftAnchor = useRef(null)
  const onKeyDown = (e) => {
    const el = e.target
    if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return
    if (e.metaKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault()
      if (e.key === 'ArrowUp') return onKeyDown({ key: 'ArrowLeft', preventDefault() {} })
      if (picked) return onKeyDown({ key: ' ', preventDefault() {} })
      return onKeyDown({ key: 'ArrowRight', preventDefault() {} })
    }
    if (e.key === ' ' && !picked && onFolderLook) { e.preventDefault(); onFolderLook(prefix); return }
    if (e.key === ' ' && picked) {
      e.preventDefault()
      const siblings = itemsAt(levelsOf(prefix)[cursor.col] ?? '').filter((it) => it.type === 'file').map((it) => it.o)
      onQuickLook?.({ files: siblings, index: Math.max(0, siblings.findIndex((o) => o.key === picked.key)) })
      return
    }
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    setCursorActive(true)
    const lv = levelsOf(prefix)
    const col = Math.min(cursor.col, lv.length - 1)
    const items = itemsAt(lv[col])
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const idx = Math.max(0, Math.min(items.length - 1, cursor.idx + (e.key === 'ArrowDown' ? 1 : -1)))
      if (e.shiftKey && onSelectKeys) {
        const sa = shiftAnchor.current
        if (!sa || sa.col !== col || sa.last !== cursor.idx) shiftAnchor.current = { col, idx: cursor.idx }
        shiftAnchor.current.last = idx
        const a = shiftAnchor.current.idx
        const keyOf = (it) => (it.type === 'folder' ? lv[col] + it.name : it.o.key)
        arrowTo({ col, idx })
        onSelectKeys(items.slice(Math.min(a, idx), Math.max(a, idx) + 1).map(keyOf), false)
        return
      }
      shiftAnchor.current = null
      if (idx === cursor.idx && col === cursor.col) return
      arrowTo({ col, idx })
      land(lv[col], items[idx])
    } else if (e.key === 'ArrowRight') {
      if (lv[col + 1]) {
        const next = itemsAt(lv[col + 1])
        arrowTo({ col: col + 1, idx: 0 })
        land(lv[col + 1], next[0])
      }
    } else if (col > 0) {
      const parentItems = itemsAt(lv[col - 1])
      const opened = lv[col].slice(lv[col - 1].length)
      const idx = Math.max(0, parentItems.findIndex((it) => it.type === 'folder' && it.name === opened))
      arrowTo({ col: col - 1, idx })
      pick(null)
      selectOnly(lv[col])
      onPrefix(lv[col])
    }
  }
  useEffect(() => {
    if (!quickLook) return
    const onKey = (e) => {
      if (rootRef.current?.contains(e.target)) return
      if (e.key === ' ') { e.preventDefault(); onQuickLook?.(null); return }
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return
      e.preventDefault()
      const lv = levelsOf(prefix)
      const col = Math.min(cursor.col, lv.length - 1)
      const items = itemsAt(lv[col])
      let idx = cursor.idx
      const step = e.key === 'ArrowDown' ? 1 : -1
      do { idx += step } while (items[idx] && items[idx].type !== 'file')
      if (!items[idx]) return
      setCursor({ col, idx })
      pick(items[idx].o)
      selectOnly(items[idx].o.key)
      const siblings = items.filter((it) => it.type === 'file').map((it) => it.o)
      onQuickLook?.({ files: siblings, index: siblings.findIndex((o) => o.key === items[idx].o.key) })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const levels = levelsOf(prefix)
  const shown = quickLook ? quickLook.files[quickLook.index] : picked
  const folderPane = !shown && renderFolderPreview ? renderFolderPreview(prefix, widthOf('preview')) : null

  const stack = useMediaQuery('(max-width: 767px)')
  const marquee = useMarquee({
    enabled: !!onSelectKeys,
    onSelect: (keys, additive) => onSelectKeys?.(keys, additive),
  })
  const isPicked = (key) => selectedKeys?.has(key)
  useEffect(() => {
    if (revealCol.current == null) return
    const ul = marquee.ref.current?.querySelectorAll(':scope > .kol-column-browser-column')[revealCol.current]
    revealCol.current = null
    ul?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }, [cursor]) // eslint-disable-line react-hooks/exhaustive-deps
  const walked = useRef(false)
  useEffect(() => {
    if (!walked.current) { walked.current = true; return }
    const strip = marquee.ref.current
    const end = strip?.querySelector(':scope > .kol-column-browser-preview-fill') ?? [...(strip?.querySelectorAll(':scope > .kol-column-browser-column') ?? [])].pop()
    end?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior: 'smooth' })
  }, [prefix, shown?.key]) // eslint-disable-line react-hooks/exhaustive-deps

  if (stack) {
    const base = prefix
    const parent = levels.length > 1 ? levels[levels.length - 2] : null

    const rows = stackRows(objects, base, stackView === 'grid' ? () => false : (path) => expanded.has(path), partition)

    const metaOf = (o) => ({ date: formatDate(o.uploaded) || null, size: o.size != null ? formatSize(o.size) : null })

    return (
      <div
        className={`kol-column-browser kol-column-browser--stack flex flex-col ${className}`.trim()}
      >
        {parent != null && (
          <button
            type="button"
            onClick={() => onPrefix(parent)}
            className="kol-column-browser-back flex items-center gap-2 px-4 py-3 border-b text-fg-default"
            style={{ borderColor: 'var(--kol-oq-08)' }}
          >
            <IconLoader name="chevron-left" size={14} className="text-oq-48" />
            <span className="kol-mono-12 truncate">
              {parent === '' ? 'All files' : parent.replace(/\/$/, '').split('/').pop()}
            </span>
          </button>
        )}
        {stackView === 'grid' ? (
          <div className="kol-column-browser-grid flex-1 overflow-y-auto">
            {rows.filter((r) => r.kind !== 'empty').map((r) => {
              const isFolder = r.kind === 'folder'
              const o = r.o
              const menu = onRowContextMenu && ((e) => onRowContextMenu(e, isFolder ? { type: 'folder', path: r.level + r.name } : { type: 'file', path: o.key, o }))
              return (
                <div key={r.key} className="relative min-w-0">
                <button
                  type="button"
                  className={`kol-column-browser-tile w-full${!isFolder && shown?.key === o.key ? ' is-selected' : ''}`}
                  onContextMenu={menu}
                  onClick={() => {
                    if (isFolder) { onPrefix(r.level + r.name); return }
                    const files = itemsAt(r.level ?? '').filter((it) => it.type === 'file').map((it) => it.o)
                    pick(o)
                    if (tapSelects) return
                    onQuickLook?.({ files: files.length ? files : [o], index: Math.max(0, files.findIndex((f) => f.key === o.key)) })
                  }}
                >
                  <span className="kol-column-browser-tile-box">
                    {isFolder
                      ? <IconLoader name="folder-solid" size={28} className="text-oq-48" />
                      : (thumbnailFor?.(o) ?? <IconLoader name={COL_ICON[kindOf(o)] || 'file'} size={28} className="text-oq-48" />)}
                  </span>
                  <span className="kol-mono-12 truncate">{isFolder ? r.name.replace(/\/$/, '') : (o.displayKey ?? o.key)}</span>
                  <span className="kol-helper-10 text-meta truncate">
                    {isFolder ? folderMeta?.(r.level + r.name, 'grid') : (o.size != null ? formatSize(o.size) : '')}
                  </span>
                </button>
                {touch && menu && <Button variant="primary" iconOnly="more" aria-label="More actions" onClick={menu} className="shrink-0 absolute top-1 right-1" />}
                </div>
              )
            })}
          </div>
        ) : (
        <ul className="kol-column-browser-column flex-1 overflow-y-auto"
          onContextMenu={(e) => onRowContextMenu?.(e, { type: 'level', path: prefix })}>
          {rows.map((r) =>
            r.kind === 'empty' ? (
              <li key={r.key} className="min-h-12" />
            ) : r.kind === 'folder' ? (
              <Row
                key={r.key}
                zones
                icon={folderIcon?.(r.level + r.name) ?? 'folder-solid'}
                label={r.name.replace(/\/$/, '')}
                indent={r.depth}
                active={r.open}
                meta={folderMeta?.(r.level + r.name)}
                disclosed={r.open}
                onDisclose={r.depth < INDENT_CAP ? () => toggleExpanded(r.key) : undefined}
                onContextMenu={onRowContextMenu && ((e) => onRowContextMenu(e, { type: 'folder', path: r.level + r.name }))}
                onClick={() => onPrefix(r.level + r.name)}
              />
            ) : (
              <Row
                key={r.key}
                zones
                icon={COL_ICON[kindOf(r.o)] || 'file'}
                thumb={thumbnailFor?.(r.o)}
                label={r.o.displayKey ?? r.o.key}
                indent={r.depth}
                meta={metaOf(r.o)}
                active={shown?.key === r.o.key}
                onContextMenu={onRowContextMenu && ((e) => onRowContextMenu(e, { type: 'file', path: r.o.key, o: r.o }))}
                onClick={() => {
                  const files = itemsAt(r.level ?? '').filter((it) => it.type === 'file').map((it) => it.o)
                  pick(r.o)
                  if (tapSelects) return
                  onQuickLook?.({ files: files.length ? files : [r.o], index: Math.max(0, files.findIndex((f) => f.key === r.o.key)) })
                }}
              />
            ),
          )}
        </ul>
        )}
      </div>
    )
  }

  const dock = previewPlacement === 'dock'
  const pane = selectedKeys?.size > 1
    ? <SelectionPreview keys={[...selectedKeys]} objects={objects} urlOf={urlOf} kindOf={kindOf} formatSize={formatSize} formatDate={formatDate} width={widthOf('preview')} />
    : shown
      ? <Preview key={shown.key} o={shown} urlOf={urlOf} kindOf={kindOf} kindLabel={kindLabel} formatSize={formatSize} formatDate={formatDate} renderPreview={renderPreview} renderDetails={renderDetails} width={widthOf('preview')} />
      : dock ? folderPane : null
  const strip = (cls, after) => (
      <div ref={marquee.ref} {...marquee.props} className={`relative flex h-full overflow-x-auto${cls}`}
        onClick={(e) => { if (!e.target.closest('[data-marquee-key]')) { pick(null); onSelectKeys?.([], false) } }}>
        {marquee.rect && <div className="kol-marquee" style={marquee.rect} />}
      {levels.map((level, k) => {
        const { folders, files } = partition(objects.filter((o) => o.key.startsWith(level)), level)
        const next = levels[k + 1]
        const activeFolder = next ? next.slice(level.length) : null
        const last = k === levels.length - 1 && !shown
        const colKeys = [...folders.map((f) => level + f), ...files.map((o) => o.key)]
        return (
          <Fragment key={level || '/'}>
          <ul
            className="kol-column-browser-column shrink-0 overflow-y-auto border-r"
            style={{ borderColor: 'var(--kol-column-browser-line, var(--kol-oq-08))', borderRightWidth: 'var(--kol-column-browser-line-w, 1px)', width: columnWidths?.[k] ?? widths[k] ?? `var(--kol-column-browser-col-w, ${columnWidth}px)` }}
            onContextMenu={(e) => onRowContextMenu?.(e, { type: 'level', path: level })}
            onDragOver={(e) => {
              const files = onDropFiles && isFileDrag(e)
              const d = !isFileDrag(e) && dragFor?.(level)
              if (!files && !d?.canDrop(d.path)) return
              e.preventDefault()
              e.currentTarget.dataset.dropOver = '1'
            }}
            onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) delete e.currentTarget.dataset.dropOver }}
            onDropCapture={(e) => { delete e.currentTarget.dataset.dropOver }}
            onDrop={(e) => {
              if (onDropFiles && isFileDrag(e)) { e.preventDefault(); onDropFiles(e.dataTransfer.files, level); return }
              const d = !isFileDrag(e) && dragFor?.(level)
              if (!d?.canDrop(d.path)) return
              e.preventDefault()
              d.onDrop(d.path)
            }}
          >
            {folders.map((f, i) => (
              <Row
                key={f}
                size={rowSize}
                icon={folderIcon?.(level + f) ?? 'folder-solid'}
                label={f.replace(/\/$/, '')}
                markKey={level + f}
                active={f === activeFolder || isPicked(level + f)}
                trail={f === activeFolder && !isPicked(level + f) && (!!shown || k < levels.length - 2)}
                cursor={cursorActive && cursor.col === k && cursor.idx === i}
                trailing={<IconLoader name="chevron-right" size={12} className={f === activeFolder && !shown && k === levels.length - 2 ? '' : 'text-oq-32'} />}
                onContextMenu={onRowContextMenu && ((e) => onRowContextMenu(e, { type: 'folder', path: level + f }))}
                drop={dragFor?.(level + f)}
                dropFiles={onDropFiles ? (list) => onDropFiles(list, level + f) : undefined}
                onClick={(e) => { if (onSelectClick?.(level + f, e, colKeys)) return; setCursor({ col: k, idx: i }); setCursorActive(true); rootRef.current?.focus(); pick(null); onPrefix(level + f) }}
              />
            ))}
            {files.map((o, i) => (
              <Row
                key={o.key}
                size={rowSize}
                icon={COL_ICON[kindOf(o)] || 'file'}
                label={o.displayKey ?? o.key}
                markKey={o.key}
                trailing={o.size != null ? <span className="kol-media-picker-meta kol-mono-12 shrink-0">{formatSize(o.size)}</span> : undefined}
                active={shown?.key === o.key || isPicked(o.key)}
                cursor={cursorActive && cursor.col === k && cursor.idx === folders.length + i}
                onContextMenu={onRowContextMenu && ((e) => onRowContextMenu(e, { type: 'file', path: o.key, o }))}
                drop={dragFor?.(o.key)}
                onClick={(e) => { if (onSelectClick?.(o.key, e, colKeys)) return; setCursor({ col: k, idx: folders.length + i }); setCursorActive(true); rootRef.current?.focus(); pickFile(level, o) }}
              />
            ))}
            {folders.length === 0 && files.length === 0 && (
              <li className="flex-1 min-h-12"
                onContextMenu={(e) => onRowContextMenu?.(e, { type: 'level', path: level })} />
            )}
          </ul>
          <ResizeHandle axis="x" onDrag={resizeCol(k)} onEnd={endDrag} />
          </Fragment>
        )
      })}
      {after}
      </div>
  )

  return (
    <div
      ref={rootRef}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className={`kol-column-browser relative border rounded outline-none ${className}`.trim()}
      style={{ borderColor: 'var(--kol-column-browser-edge, var(--kol-oq-08))', borderWidth: 'var(--kol-column-browser-edge-w, 1px)', backgroundColor: 'var(--kol-column-browser-ground)', height: h }}
    >
      {dock ? (
        <div className="flex h-full">
          {strip(' kol-column-browser-strip--dock flex-1 min-w-0 -mr-px')}
          <ResizeHandle axis="x" onDrag={(dx) => resizeCol('preview')(-dx)} onEnd={endDrag} />
          <div className="relative flex shrink-0 border-l" style={{ borderColor: 'var(--kol-column-browser-line, var(--kol-oq-08))', borderLeftWidth: 'var(--kol-column-browser-line-w, 1px)' }}>
            {pane || <div className="kol-column-browser-preview shrink-0" style={{ width: widthOf('preview') }} />}
          </div>
        </div>
      ) : strip('', pane && (
        <div className="kol-column-browser-preview-fill flex flex-1 shrink-0 justify-center" style={{ minWidth: widthOf('preview') }}>
          {pane}
        </div>
      ))}
      {typeof h !== 'string' && <ResizeHandle axis="y" onDrag={resizeH} onEnd={endDrag} />}
    </div>
  )
}

export { Preview, SelectionPreview, COL_ICON }

function SelectionPreview({ keys, objects, urlOf, kindOf = dsKindOf, formatSize = (n) => `${n} B`, formatDate = (d) => d, width }) {
  const byKey = new Map(objects.map((o) => [o.key, o]))
  const folders = keys.filter((k) => k.endsWith('/'))
  const files = keys.filter((k) => !k.endsWith('/')).map((k) => byKey.get(k)).filter(Boolean)
  const inFolders = objects.filter((o) => folders.some((f) => o.key.startsWith(f)))
  const all = [...files, ...inFolders]
  const bytes = all.reduce((n, o) => n + (o.size || 0), 0)
  const dates = all.map((o) => o.uploaded).filter(Boolean).sort()
  const range = dates.length ? (dates[0] === dates[dates.length - 1] ? formatDate(dates[0]) : `${formatDate(dates[0])} – ${formatDate(dates[dates.length - 1])}`) : '—'
  const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`
  const kinds = [files.length && plural(files.length, 'document'), folders.length && plural(folders.length, 'folder')].filter(Boolean).join(', ')
  const face = (k) => {
    if (k.endsWith('/')) return <FileIcon glyph="folder" className="w-[46%]" />
    const o = byKey.get(k)
    if (o && isImage(o) && urlOf) return <img src={urlOf(o)} alt="" className="w-full h-full object-cover" />
    const ext = k.split('.').pop()
    return <FileIcon ext={ext} glyph={o ? KIND_GLYPH[kindOf(o)] : undefined} className="w-[46%]" />
  }
  const stack = keys.slice(0, 3)
  return (
    <div className="kol-column-browser-preview shrink-0 overflow-y-auto p-4 flex flex-col gap-4" style={{ width }}>
      <div className="kol-selection-stack">
        {stack.map((k, i) => (
          <div key={k} className="kol-selection-stack-card" data-depth={i}>{face(k)}</div>
        ))}
      </div>
      <p className="kol-preview-name kol-mono-12">{plural(keys.length, 'item')}</p>
      <dl className="flex flex-col gap-1">
        {[['Kind', kinds], ['Size', formatSize(bytes)], ['Date', range]].map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 kol-mono-12">
            <dt className="kol-preview-label">{k}</dt>
            <dd className="kol-preview-value text-right break-all">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

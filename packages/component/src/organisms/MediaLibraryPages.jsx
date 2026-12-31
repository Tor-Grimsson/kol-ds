import MenuDropdown from '../molecules/MenuDropdown.jsx'
import Switch from '../atoms/Switch.jsx'
import { Fragment, createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { registerCredentialedOrigin } from '../utilities/credentials.js'
import formatSize from '../utilities/formatSize.js'
import { INSET } from '../hooks/glyphLadders.js'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import Divider from '../atoms/Divider.jsx'
import Input from '../atoms/Input.jsx'
import Tag from '../atoms/Tag.jsx'
import Toggle from '../atoms/Toggle.jsx'
import IconFrame from '../atoms/IconFrame.jsx'
import SizeOrDownload from '../atoms/SizeOrDownload.jsx'
import Checkbox from '../atoms/Checkbox.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import ContentCard from '../molecules/ContentCard.jsx'
import MediaTile from '../molecules/MediaTile.jsx'
import FileRowLine from '../molecules/FileRow.jsx'
import FolderCount from '../molecules/FolderCount.jsx'
import ContentRow from '../molecules/ContentRow.jsx'
import Breadcrumb from '../molecules/Breadcrumb.jsx'
import SortControls from '../molecules/SortControls.jsx'
import InputSuggest from '../molecules/InputSuggest.jsx'
import ButtonBase from '../atoms/ButtonBase.jsx'
import { RAIL_ROW } from '../hooks/railRow.js'
import { filterMedia, rankMedia } from '../utilities/mediaSearch.js'
import { useMasthead, mastheadTitleClass } from '../utilities/masthead.js'
import { Menu } from '../molecules/Menu.jsx'
import { MenuList } from '../molecules/MenuList.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import ContextMenu, { useContextMenu } from '../molecules/ContextMenu.jsx'
import BucketSplit from '../molecules/BucketSplit.jsx'
import useMarquee from '../hooks/useMarquee.js'
import useLongPress from '../hooks/useLongPress.js'
import useMediaQuery from '../hooks/useMediaQuery.js'
import useMobile from '../hooks/useMobile.js'
import KindPreview from '../molecules/KindPreview.jsx'
import MediaPlayer from '../molecules/MediaPlayer.jsx'
import ControlSlider from '../molecules/ControlSlider.jsx'
import MediaViewer, { ViewerWindowStage } from './MediaViewer.jsx'
import QuickLookFrame from '../molecules/QuickLookFrame.jsx'
import Slot from '../atoms/Slot.jsx'
import { formatLength } from '../molecules/PlayTile.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import { useModal } from '../molecules/Modal.jsx'
import ContentFilters from './ContentFilters.jsx'
import DocumentEditor from './DocumentEditor.jsx'
import { listDrafts, moveDrafts, DRAFTS_EVENT } from '../utilities/localDrafts.js'
import { parseFrontmatter } from '@kolkrabbi/kol-markdown'
import CommandOverlay from './CommandOverlay.jsx'
import ColumnBrowser, { isFileDrag, Preview as ColumnPreview, PreviewName, SelectionPreview, COL_ICON } from './ColumnBrowser.jsx'
import SettingsPanel, { SettingsMulti, SettingsFooter } from './SettingsPanel.jsx'
import SettingsSections from './SettingsSections.jsx'
import { kindOf, extOf, KIND_LABEL, KINDS, DEFAULT_KINDS, isSystemFile, isSegment, groupSegments, groupVariants, posterFor, partition } from '../utilities/mediaKinds.js'
import { nearestRatio } from '../utilities/ratios.js'

/* taxonomy-ok: organism, the two media pages composed of DS parts. */

/**
 * MediaLibrary's two PAGES: kol-r2b2's app cut in two (MediaLibraryPages,
 * 2026-08-27; user: "wouldn't it make sense to have these much newer components
 * available in library?": and the split, ruled the same hour: "one page for the
 * content filters, one page for folder/files, and a local gallery. Bucket is a
 * control, not a page"):
 *
 *   MediaLibraryBrowse   `variant="browse"`: r2b2's header (the bucket split,
 *                        a lock when read-only, settings) · the crumb line with the
 *                        ROW | COLUMN toggle · ColumnBrowser (or folder rows) on the
 *                        flat key space · the count line
 *   MediaLibraryLibrary  `variant="library"`: r2b2's FileList wall, promoted
 *                        verbatim minus the app wiring: ContentFilters (FILES ·
 *                        kind chips · search · SELECT / FLAT · grid | list | off ·
 *                        SortControls · the selection bar while selecting), the
 *                        wall on ContentCard / ContentRow default, paging, the
 *                        per-bucket list cache, the stats line, the inspector
 *                        lightbox (image · MediaPlayer · DocPage via
 *                        KindPreview)
 *
 * Both take the injected `client` (`{ listMedia, mediaUrl, proxied?, buckets? }`,
 * ARCHITECTURE §3 stands: never imported) and render READ-ONLY unless the
 * client carries the write seams (`deleteObject` · `renameObject` · `downloadUrl`:
 * the admin app's; brand's read client shows none). Buckets come from
 * `client.buckets()` (kol-media-client ≥0.2.0); a client with none is one bucket
 * and no dropdown. Settings are kol-r2b2's per-bucket model (`SETTINGS_BASE`),
 * controlled through `settings` / `onSettingsChange` so a consumer persists them.
 *
 * ON MOBILE the browser stands on the phone's tokens (`data-density="phone"`): one 44 row for the bucket, trash and
 * settings, one for search and its menu, then the list. `titled={false}` leaves the title to the host's page there
 * (PhoneLayout's); on a desk the header keeps it. With `mobilePage` the host's page draws the whole head there: it is
 * called with `{ pick, search, list, end, onSettings, children }`, kol-shell's `MobileBrowse` props.
 *
 * INSIDE ANOTHER APP'S FRAME (`MediaFeature`): `framed` leaves the title out on a desk too, the frame names the place, and
 * `searchKey={null}` leaves Command K to the host. The slash key and the Search button still open the library's search.
 *
 * WHAT A DATABASE BESIDE THE BUCKET ADDS (the media D1 pass, 2026-09-25: kol-olina keeps these
 * in Cloudflare D1). Every verb is optional; a client without one hides that feature and nothing
 * else changes. Keys are the page's own (bucket keys), `bucket` is the bucket id.
 *   tags          listed objects carry `tags: string[]`; `setTags(key, tags, bucket)` writes them:
 *                 a Tags row in the preview pane, "Tags…" / "Add tags to N…" in the menu, a Tags filter
 *                 group, a Tags column under Fields
 *   documents     `readText(key, bucket) → { text }` · `writeText(key, text, bucket)` ·
 *                 `createFile(key, bucket, text?)`: Edit in the pane and in Quick Look, New document
 *                 in the menu (markdown gets a fields form over its frontmatter; svg a live picture).
 *                 DRAFTS ARE NOT THE CLIENT'S: browser memory (`utilities/localDrafts`), user ruling
 *                 2026-09-26: only what must outlive a device goes to the database
 *   settings      `loadSettings(bucket)` · `saveSettings(bucket, settings | null)` (null = reset):
 *                 used when the page is UNCONTROLLED; a `settings` prop still wins
 */

const PHONE_TABS_H = 56

function PhoneTabs({ tabs, value, onChange }) {
  return (
    <>
      <div className="desk:hidden" aria-hidden="true" style={{ height: PHONE_TABS_H }} />
      <nav aria-label="Sections" className="kol-mobile-tabbar desk:hidden fixed inset-x-0 bottom-0 z-[var(--kol-z-sticky)] flex items-stretch"
        style={{ height: PHONE_TABS_H, background: 'var(--kol-surface-primary)', borderTop: '1px solid var(--kol-oq-08)', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
        {tabs.map((t) => {
          const id = t.id ?? t.value
          const active = t.selected ?? id === value
          return (
            <ButtonBase key={id} onClick={() => onChange?.(id)} aria-current={active ? 'page' : undefined} aria-label={t.label}
              className="flex-1 min-w-0 flex flex-col items-center justify-center gap-1 cursor-pointer"
              style={{ background: 'transparent', border: 'none', color: active ? RAIL_ROW.active : RAIL_ROW.rest }}>
              {t.icon && <IconLoader name={t.icon} size={24} />}
            </ButtonBase>
          )
        })}
      </nav>
    </>
  )
}

const ROW_COL_DEFAULTS = { date: 96, size: 80 }
const ROW_COL_MIN = 56
const ROW_COL_MAX = 240
const rowColWidths = (settings) => ({ ...ROW_COL_DEFAULTS, ...(settings.rowColumnWidths ?? {}) })

export const ALL_KINDS = [...KINDS, 'segments', 'system']
export const SETTINGS_BASE = {
  kinds: [...DEFAULT_KINDS],
  flat: false,
  groupVariants: true,
  foldSegments: true,
  pageSize: 200,
  videoPreview: 'poster',
  layout: 'off',
  folderView: 'columns',
  sortBy: 'name',
  sortDir: 'asc',
  columnHeight: 528,
  columnWidths: {},
  rowPreview: true,
  view: 'columns',
  filters: false,
  rowColumns: false,
  rowColumnWidths: { ...ROW_COL_DEFAULTS },
  countLine: 'auto',
}

const dateLine = (word, t) => { const d = new Date(t); return Number.isNaN(+d) ? undefined : `${word} ${d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' })}, ${d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}` }
const stampOf = (o) => (o?.modified && o?.created
  ? dateLine(o.modified !== o.created ? 'Edited' : 'Created', o.modified)
  : o?.uploaded ? dateLine('Uploaded', o.uploaded) : undefined)

export function SizeFold({ label = 'Row size', children }) {
  const [out, setOut] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!out) return undefined
    const away = (e) => { if (!ref.current?.contains(e.target)) setOut(false) }
    document.addEventListener('pointerdown', away)
    return () => document.removeEventListener('pointerdown', away)
  }, [out])
  return (
    <div ref={ref} className="flex items-center gap-2" data-media-size
      onKeyDown={(e) => { if (e.key === 'Escape' && out) { e.stopPropagation(); setOut(false) } }}>
      <div className={`overflow-hidden transition-[max-width] duration-150 ease-out ${out ? 'max-w-40' : 'max-w-0'}`} aria-hidden={!out || undefined} inert={!out || undefined}>
        {children}
      </div>
      <Button size="xs" iconOnly="settings-sliders" variant="ghost" aria-label={label} aria-expanded={out} onClick={() => setOut((o) => !o)} />
    </div>
  )
}

const VIEW_OPTIONS = [
  { value: 'columns', label: 'Columns', icon: 'columns' },
  { value: 'rows', label: 'Rows', icon: 'row' },
  { value: 'grid', label: 'Grid', icon: 'grid' },
]

const LAYOUT_OPTIONS = [
  { value: 'grid', label: 'Grid', icon: 'grid' },
  { value: 'list', label: 'List', icon: 'list-bullet' },
  { value: 'off', label: 'Off', icon: 'eye-off' },
]
const STACK_VIEW_OPTIONS = [
  { value: 'list', label: 'List', icon: 'list-bullet' },
  { value: 'grid', label: 'Icons', icon: 'grid' },
]

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'date', label: 'Date' },
  { value: 'size', label: 'Size' },
  { value: 'kind', label: 'Kind' },
]

const defaultFormatDate = (iso) => (iso ? new Date(iso).toISOString().slice(0, 10) : '')
const isImage = (ct) => !!ct && ct.startsWith('image/')
const isVideo = (ct) => !!ct && ct.startsWith('video/')

function sortFiles(files, sortBy, sortDir) {
  const dir = sortDir === 'desc' ? -1 : 1
  return [...files].sort((a, b) => {
    if (sortBy === 'date') return dir * (new Date(a.uploaded) - new Date(b.uploaded))
    if (sortBy === 'size') return dir * (a.size - b.size)
    if (sortBy === 'kind') return dir * kindOf(a).localeCompare(kindOf(b)) || a.displayKey.localeCompare(b.displayKey)
    return dir * a.displayKey.localeCompare(b.displayKey)
  })
}

const moveKey = (key, prefix, folder) => {
  const clean = folder.replace(/^\/+|\/+$/g, '').trim()
  const rel = prefix ? key.slice(prefix.length) : key
  return `${prefix}${clean}/${rel}`
}

function useBucketLibrary({ client, bucket, defaults, settings: controlled, onSettingsChange, refreshKey = 0 }) {
  const buckets = useMemo(() => client?.buckets?.() ?? [], [client])
  const bucketMeta = buckets.find((b) => b.id === bucket) ?? buckets[0] ?? { id: null, label: '', writable: false }
  const bucketId = bucketMeta.id
  if (bucketMeta.signedIn && bucketMeta.publicBase) registerCredentialedOrigin(bucketMeta.publicBase)
  const base = () => ({ ...SETTINGS_BASE, ...(defaults?.[bucketId] ?? defaults ?? {}) })
  const [own, setOwn] = useState(base)
  const remote = !controlled && typeof client?.loadSettings === 'function'
  useEffect(() => {
    if (!remote) return undefined
    let live = true
    Promise.resolve(client.loadSettings(bucketId ?? undefined))
      .then((got) => { if (live) setOwn({ ...base(), ...(got ?? {}) }) })
      .catch(() => {})
    return () => { live = false }
  }, [remote, client, bucketId]) // eslint-disable-line react-hooks/exhaustive-deps
  const settings = controlled ?? own
  const setSettings = (next) => {
    if (next === null) {
      const back = base()
      if (!controlled) setOwn(back)
      if (remote) Promise.resolve(client.saveSettings?.(bucketId ?? undefined, null)).then((got) => got && setOwn({ ...back, ...got })).catch(() => {})
      onSettingsChange?.(back)
      return
    }
    if (!controlled) setOwn(next)
    if (remote) Promise.resolve(client.saveSettings?.(bucketId ?? undefined, next)).catch(() => {})
    onSettingsChange?.(next)
  }
  const [loaded, setLoaded] = useState({ key: null, bucket: null, objects: [], folders: {}, error: null })
  const [cache, setCache] = useState({})
  const [nonce, setNonce] = useState(0)
  const loadKey = `${refreshKey}.${nonce}`
  useEffect(() => {
    if (!client) return undefined
    let cancelled = false
    const controller = new AbortController()
    Promise.all([
      client.listMedia('', { signal: controller.signal, bucket: bucketId ?? undefined }),
      Promise.resolve(client.folderInfo?.(bucketId ?? undefined)).catch(() => ({})),
    ])
      .then(([objs, folders]) => { if (cancelled) return; setLoaded({ key: loadKey, bucket: bucketId, objects: objs, folders: folders ?? {}, error: null }); setCache((c) => ({ ...c, [bucketId]: objs })) })
      .catch((e) => { if (!cancelled && e.name !== 'AbortError') setLoaded({ key: loadKey, bucket: bucketId, objects: [], folders: {}, error: e.message }) })
    return () => { cancelled = true; controller.abort() }
  }, [client, loadKey, bucketId]) // eslint-disable-line react-hooks/exhaustive-deps
  const reload = () => setNonce((n) => n + 1)
  const ready = loaded.key === loadKey && loaded.bucket === bucketId
  const objects = ready ? loaded.objects : (cache[bucketId] ?? [])
  const setObjects = (fn) => setLoaded((prev) => ({ ...prev, objects: fn(prev.objects) }))
  const folderInfo = loaded.folders ?? {}
  const setFolderInfo = (fn) => setLoaded((prev) => ({ ...prev, folders: fn(prev.folders ?? {}) }))
  const error = ready ? loaded.error : null
  const storageOf = useMemo(() => new Map(objects.filter((o) => o.storageKey).map((o) => [o.key, o.storageKey])), [objects])
  const mediaUrl = (key) => client?.mediaUrl?.(storageOf.get(key) ?? key, bucketId ?? undefined) ?? key
  const downloadUrl = (key) => client?.downloadUrl?.(key, bucketId ?? undefined) ?? mediaUrl(key)
  const writable = !!bucketMeta.writable && !!(client?.deleteObject || client?.renameObject)
  const hasUrl = typeof client?.mediaUrl === 'function'
  return { buckets, bucketMeta, bucketId, settings, setSettings, objects, setObjects, folderInfo, setFolderInfo, reload, error, ready, mediaUrl, downloadUrl, writable, hasUrl }
}

export function useHotkey(combo, on, run) {
  useEffect(() => {
    if (!combo || !on) return undefined
    const parts = combo.toLowerCase().split('+')
    const key = parts.pop()
    const mod = parts.includes('mod')
    const onKey = (e) => {
      if (!(e.key?.toLowerCase() === key || (key === ',' && e.code === 'Comma')) || e.altKey || e.repeat) return
      if (mod ? !(e.metaKey || e.ctrlKey) : (e.metaKey || e.ctrlKey)) return
      const el = e.target
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return
      e.preventDefault()
      run()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [combo, on, run])
}

function TagEditor({ tags = [], onChange, suggestions = [] }) {
  const [draft, setDraft] = useState('')
  const add = (raw) => {
    const next = raw.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
    if (next.length) onChange([...new Set([...tags, ...next])])
  }
  if (!onChange && !tags.length) return null
  return (
    <div className="flex flex-col gap-2">
      <span className="kol-preview-label kol-mono-12">Tags</span>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {tags.map((t) => (
            <Tag key={t} variant="secondary" size="sm" onRemove={onChange ? () => onChange(tags.filter((x) => x !== t)) : undefined}>{t}</Tag>
          ))}
        </div>
      )}
      {onChange && (
        <InputSuggest size="xs" value={draft} onChange={setDraft} onCommit={(t) => { add(t); setDraft('') }}
          options={suggestions.filter((t) => !tags.includes(t)).map((t) => ({ value: t, label: t }))}
          placeholder="Add a tag" ariaLabel="Add a tag" />
      )}
    </div>
  )
}

const RowSize = (globalThis[Symbol.for('@kolkrabbi/kol-component/RowSize')] ??= createContext('md'))

function FolderRow({ name, icon = 'folder', onClick, onDoubleClick, depth = 0, expanded, onToggle, meta, cols, onContextMenu, drag, dropFiles, selected, current, markKey }) {
  const [over, setOver] = useState(false)
  const size = useContext(RowSize)
  const takesFiles = (e) => dropFiles && isFileDrag(e)
  const hitDrag = drag ? { draggable: true, onDragStart: (e) => { e.stopPropagation(); drag.onDragStart(e, drag.path) } } : undefined
  const dropProps = drag || dropFiles ? {
    onDragOver: (e) => { if (takesFiles(e) || (drag && !isFileDrag(e) && drag.canDrop(drag.path))) { e.preventDefault(); setOver(true) } },
    onDragLeave: () => setOver(false),
    onDrop: (e) => {
      setOver(false)
      if (takesFiles(e)) { e.preventDefault(); e.stopPropagation(); dropFiles(e.dataTransfer.files); return }
      if (!drag || isFileDrag(e) || !drag.canDrop(drag.path)) return
      e.preventDefault(); e.stopPropagation()
      drag.onDrop(drag.path)
    },
  } : {}
  return (
    <FileRowLine {...dropProps} data-drop-over={over || undefined} folder name={name.replace(/\/$/, '')} icon={icon === 'folder' ? 'folder-solid' : icon} size={size} depth={depth}
      expanded={expanded} onToggle={onToggle} selected={selected} current={current} markKey={markKey} hit={hitDrag}
      columns={cols && [...(cols.tags != null ? [{ text: '', width: cols.tags }] : []), { text: meta, width: cols.date }, { text: '', width: cols.size }]}
      onClick={onClick} onDoubleClick={onDoubleClick} onContextMenu={onContextMenu}
      className={`kol-column-browser-row${selected ? ' is-selected' : ''}`} />
  )
}

function RowSubtree({ level, depth, rowLevel, expanded, onToggle, onOpenFolder, onPickFolder, onOpenFile, onPickFile, formatDate, folderMeta, thumbnailFor, cols, onRowContextMenu, dragFor, dropFilesTo, pickedKey, currentKey, selectRow, order, selectedKeys }) {
  const { folders, files } = rowLevel(level)
  return (
    <>
      {folders.map((f) => {
        const path = level + f
        const open = expanded.has(path)
        return (
          <Fragment key={path}>
            <FolderRow
              name={f} depth={depth} expanded={open}
              markKey={path}
              meta={folderMeta?.(path) || undefined}
              cols={cols}
              onToggle={() => onToggle(path)}
              onContextMenu={(e) => onRowContextMenu?.(e, { type: 'folder', path, targets: selectedKeys?.has(path) ? [...selectedKeys] : [path] })}
              drag={dragFor?.(path)}
              dropFiles={dropFilesTo?.(path)}
              selected={pickedKey === path || !!selectedKeys?.has(path)}
              current={currentKey === path}
              onClick={(e) => { if (!selectRow?.(path, e, order)) onPickFolder(path) }}
              onDoubleClick={() => onOpenFolder(path)}
            />
            {open && <RowSubtree
              level={path} depth={depth + 1} rowLevel={rowLevel} expanded={expanded} onToggle={onToggle}
              onOpenFolder={onOpenFolder} onPickFolder={onPickFolder} onOpenFile={onOpenFile} onPickFile={onPickFile} onRowContextMenu={onRowContextMenu} dragFor={dragFor} dropFilesTo={dropFilesTo} pickedKey={pickedKey} currentKey={currentKey} cols={cols}
              selectRow={selectRow} order={order} selectedKeys={selectedKeys}
              formatDate={formatDate} folderMeta={folderMeta} thumbnailFor={thumbnailFor}
            />}
          </Fragment>
        )
      })}
      {files.map((o) => (
        <FileRow key={o.key} o={o} depth={depth} formatDate={formatDate} thumb={thumbnailFor?.(o)} cols={cols}
          selected={pickedKey === o.key || !!selectedKeys?.has(o.key)}
          onContextMenu={(e) => onRowContextMenu?.(e, { type: 'file', path: o.key, o, targets: selectedKeys?.has(o.key) ? [...selectedKeys] : [o.key] })}
          drag={dragFor?.(o.key)}
          onClick={(e) => { if (!selectRow?.(o.key, e, order)) onPickFile(o) }}
          onDoubleClick={() => onOpenFile(o)} />
      ))}
    </>
  )
}

function FileRow({ o, onClick, onDoubleClick, depth = 0, formatDate, thumb, cols, onContextMenu, drag, selected, markKey }) {
  const size = useContext(RowSize)
  const hitDrag = drag ? { draggable: true, onDragStart: (e) => { e.stopPropagation(); drag.onDragStart(e, o.key) } } : undefined
  return (
    <FileRowLine name={o.displayKey ?? o.displayName ?? o.key.split('/').pop()} thumb={thumb} icon={kindOf(o) === 'image' ? 'image' : 'file'} size={size} depth={depth}
      selected={selected} markKey={markKey ?? o.key} hit={hitDrag}
      columns={cols && [...(cols.tags != null ? [{ text: (o.tags ?? []).map((t) => `#${t}`).join(' '), width: cols.tags }] : []), { text: formatDate?.(o.uploaded), width: cols.date }, { text: formatSize(o.size), width: cols.size }]}
      onClick={onClick} onDoubleClick={onDoubleClick} onContextMenu={onContextMenu}
      className={`kol-column-browser-row${selected ? ' is-selected' : ''}`} />
  )
}

function FolderPreview({ path, objects, width, formatDate, action, moreFacts = [], details }) {
  const inside = objects.filter((o) => o.key.startsWith(path))
  const bytes = inside.reduce((n, o) => n + (o.size ?? 0), 0)
  const last = inside.reduce((t, o) => (o.uploaded && o.uploaded > t ? o.uploaded : t), '')
  const facts = [
    ['Kind', 'folder'],
    ['Items', `${inside.length}`],
    ['Size', formatSize(bytes)],
    ...(last ? [['Newest', formatDate(last) || 'No date']] : []),
    ...moreFacts,
  ]
  return <ContainerPreview name={path.replace(/\/$/, '').split('/').pop()} icon="folder-solid" facts={facts} width={width} action={action} details={details} />
}

function ContainerPreview({ name, icon, facts, width, action, details }) {
  return (
    <div className="kol-column-browser-preview shrink-0 overflow-y-auto p-4 flex flex-col gap-4" style={{ width }}>
      <div className="w-full aspect-square bg-[var(--kol-column-browser-preview-well,var(--kol-oq-04))] rounded flex items-center justify-center p-[5%]">
        <IconLoader name={icon} size="100%" className="text-oq-48" />
      </div>
      <PreviewName action={action}>{name}</PreviewName>
      <dl className="flex flex-col gap-1">
        {facts.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 kol-mono-12">
            <dt className="kol-preview-label">{k}</dt>
            <dd className="kol-preview-value text-right break-all">{v}</dd>
          </div>
        ))}
      </dl>
      {details && <div onClick={(e) => e.stopPropagation()} onPointerDown={(e) => e.stopPropagation()}>{details}</div>}
    </div>
  )
}

function InfoBody({ icon, name, size, modified, tags, general, preview }) {
  return (
    <div className="flex-1 self-start w-[min(var(--kol-ql-max-w),420px)] max-h-[var(--kol-ql-media-h)] overflow-y-auto p-4 flex flex-col gap-4">
      <div className="flex items-start gap-3">
        <IconFrame name={icon} variant="ghost" size="sm" />
        <div className="flex-1 min-w-0 flex flex-col gap-0.5 kol-mono-12">
          <div className="flex items-baseline justify-between gap-4">
            <span className="text-strong break-all">{name}</span>
            {size && <span className="text-fg-default shrink-0">{size}</span>}
          </div>
          {modified && <span className="text-meta">Modified {modified}</span>}
        </div>
      </div>
      {tags}
      <dl className="flex flex-col gap-1">
        {general.map(([k, v]) => (
          <div key={k} className="flex justify-between gap-4 kol-mono-12">
            <dt className="text-meta shrink-0">{k}</dt>
            <dd className="kol-preview-value text-right break-all">{v}</dd>
          </div>
        ))}
      </dl>
      {preview}
    </div>
  )
}

const infoSize = (bytes, items) => `${bytes.toLocaleString('en-US')} bytes (${formatSize(bytes)})${items != null ? ` for ${items} item${items === 1 ? '' : 's'}` : ''}`

function GetInfoModal({ path, objects, where, onClose, formatDate, tags, mediaUrl, downloadUrl, hasUrl = true, keySet }) {
  const [dims, setDims] = useState(null)
  const folder = path.endsWith('/')
  const o = folder ? null : objects.find((x) => x.key === path)
  const parts = path.replace(/\/$/, '').split('/')
  const name = o ? (o.displayKey ?? o.displayName ?? parts[parts.length - 1]) : parts[parts.length - 1]
  const crumb = [where, ...parts.slice(0, -1)].join(' › ')
  let frame, body
  if (folder) {
    const inside = objects.filter((x) => x.key.startsWith(path))
    const bytes = inside.reduce((n, x) => n + (x.size ?? 0), 0)
    const last = inside.reduce((t, x) => (x.uploaded && x.uploaded > t ? x.uploaded : t), '')
    frame = { title: name, meta: [`${inside.length} items`, formatSize(bytes)].join(' · ') }
    body = <InfoBody icon="folder-solid" name={name} size={formatSize(bytes)} modified={last ? formatDate(last) : null} tags={tags}
      general={[['Kind', 'Folder'], ['Size', infoSize(bytes, inside.length)], ['Where', crumb], ...(last ? [['Newest', formatDate(last) || 'No date']] : [])]} />
  } else {
    if (!o) return null
    const kind = kindOf(o)
    const url = hasUrl ? mediaUrl(o.key) : null
    const sized = isImage(o.contentType) || kind === 'video'
    const timed = kind === 'video' || kind === 'audio'
    const poster = kind === 'video' ? posterFor(o.key, keySet) : null
    const onMeta = (e) => { const t = e.currentTarget; setDims({ w: t.videoWidth, h: t.videoHeight, len: t.duration }) }
    frame = {
      title: name,
      meta: [formatSize(o.size), dims?.w && `${dims.w} × ${dims.h} px`, dims?.len && formatLength(dims.len)].filter(Boolean).join(' · '),
      actions: url && (
        <span className="flex items-center gap-1">
          <CopyAction label="Copy URL" text={url} />
          <Tooltip label="Download">
            <Button variant="ghost" size="xs" iconOnly="download" href={downloadUrl(o.key)} download={o.key.split('/').pop()} aria-label="Download" />
          </Tooltip>
        </span>
      ),
    }
    body = <InfoBody icon={COL_ICON[kind] || 'file'} name={name} size={formatSize(o.size)} modified={o.uploaded ? formatDate(o.uploaded) : null} tags={tags}
      general={[
        ['Kind', KIND_LABEL[kind] || 'file'],
        ['Type', o.contentType || 'Unknown'],
        ['Size', infoSize(o.size ?? 0)],
        ['Where', crumb],
        ['Modified', formatDate(o.modified ?? o.uploaded) || 'No date'],
        ...(sized ? [['Dimensions', dims?.w ? `${dims.w} × ${dims.h} px` : url ? '…' : 'Unknown']] : []),
        ...(timed ? [['Length', dims?.len ? formatLength(dims.len) : url ? '…' : 'Unknown']] : []),
        ...(url ? [['URL', <span key="u" className="inline-flex items-center gap-1">{url}<CopyAction label="Copy URL" text={url} /></span>]] : []),
      ]}
      preview={url && (isImage(o.contentType) ? (
        <img src={url} alt="" className="block max-w-full max-h-[32vh] w-auto h-auto mx-auto rounded" onLoad={(e) => setDims({ w: e.currentTarget.naturalWidth, h: e.currentTarget.naturalHeight })} />
      ) : kind === 'video' ? (
        <div className="relative mx-auto max-w-full overflow-hidden rounded [&_video]:max-h-[32vh]" data-media-preview>
          <MediaPlayer variant="video" src={`${url}#t=0.1`} poster={poster ? mediaUrl(poster) : undefined} onMeta={(m) => setDims(m)} />
        </div>
      ) : kind === 'audio' ? (
        <audio src={url} preload="metadata" className="hidden" onLoadedMetadata={onMeta} />
      ) : null)} />
  }
  return (
    <FullscreenOverlay open onClose={onClose} closeButton={false} scrim>
      <QuickLookFrame {...frame} onClose={onClose}>{body}</QuickLookFrame>
    </FullscreenOverlay>
  )
}

const ROW_PAD = 1 + 4 + 12

function RowHeader({ sortBy = 'name', sortDir = 'asc', onSort, width, cols, onResize }) {
  const label = (key, text) => {
    const active = sortBy === key
    return (
      <button type="button" onClick={() => onSort(key, active && sortDir === 'asc' ? 'desc' : 'asc')}
        aria-sort={active ? (sortDir === 'desc' ? 'descending' : 'ascending') : 'none'}
        className={`kol-helper-12 cursor-pointer inline-flex items-center gap-1 w-full transition-colors ${active ? 'text-fg-default' : 'text-meta hover:text-fg-default'}`}>
        {text}
        {active && <IconLoader name={sortDir === 'desc' ? 'arrow-up' : 'arrow-down'} size={9} />}
      </button>
    )
  }
  const handle = (key) => (
    <span
      role="separator" aria-orientation="vertical" aria-label={`Resize ${key} column`}
      className="cursor-col-resize"
      style={{ position: 'absolute', top: 0, bottom: 0, left: -4, width: 8 }}
      onPointerDown={(e) => {
        e.preventDefault()
        e.currentTarget.setPointerCapture(e.pointerId)
        const startX = e.clientX
        const base = cols[key]
        const move = (ev) => onResize(key, Math.max(ROW_COL_MIN, Math.min(ROW_COL_MAX, Math.round(base - (ev.clientX - startX)))))
        const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
        window.addEventListener('pointermove', move)
        window.addEventListener('pointerup', up)
      }}
    />
  )
  const column = (key, text) => (
    <div key={key} className="relative shrink-0 border-l" style={{ width: cols[key], borderColor: 'var(--kol-oq-08)' }}>
      {handle(key)}
      {label(key, text)}
    </div>
  )
  return (
    <div className="flex items-center gap-3 shrink-0" style={{ width, paddingLeft: ROW_PAD, paddingRight: ROW_PAD + 2 }}>
      <span className="w-4 shrink-0" aria-hidden="true" />
      <span className="w-8 shrink-0" aria-hidden="true" />
      <span className="flex-1 min-w-0">{label('name', 'Name')}</span>
      {cols.tags != null && (
        <div className="relative shrink-0 border-l" style={{ width: cols.tags, borderColor: 'var(--kol-oq-08)' }}>
          {handle('tags')}
          <span className="kol-helper-12 text-meta">Tags</span>
        </div>
      )}
      {column('date', 'Date')}
      {column('size', 'Size')}
    </div>
  )
}

const TEXT_KINDS = new Set(['markdown', 'json', 'yaml', 'text', 'code'])
const EDIT_CAP = 1_048_576
const editKindOf = (o) => (o.contentType === 'image/svg+xml' || extOf(o.key) === 'svg' ? 'svg' : TEXT_KINDS.has(kindOf(o)) ? kindOf(o) : null)

function FileEditorHost({ o, client, bucket, onClose, onSaved, assets }) {
  const [text, setText] = useState(null)
  useEffect(() => {
    let live = true
    client.readText(o.key, bucket).then((r) => live && setText(r?.text ?? '')).catch(() => live && setText(''))
    return () => { live = false }
  }, [o.key]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <DocumentEditor name={o.displayKey ?? o.displayName ?? o.key.split('/').pop()} kind={editKindOf(o)} text={text}
      savedAt={o.uploaded ? Date.parse(o.uploaded) : 0} draft={{ bucket, key: o.key }} assets={assets}
      onSave={async (next) => { const r = await client.writeText(o.key, next, bucket); onSaved?.(o.key, r, next) }}
      onClose={onClose} />
  )
}

/**
 * MediaInspector: View one file at full size. the full-screen viewer for one file in a set: image, video
 * (scrubbable, audio on), audio, or a document page, in one `QuickLookFrame`, with
 * prev / next fixed at the viewport edges.
 *
 * PUBLIC SINCE 2026-09-04 (user ruling, off `ColumnBrowserMobileViews`: the
 * mobile viewers are the DS's). It already existed and already rendered both
 * of the views that ticket drew: it was simply module-private, so every
 * consumer that needed a phone viewer had to hand-roll one, which is the
 * outcome the ticket named. Same unweld as the rulers a day earlier: the
 * component was right, its visibility was not.
 *
 * Shell is `FullscreenOverlay` (scrim, Escape, backdrop dismiss, scroll lock).
 * The stage is MediaViewer's window (`ViewerWindowStage`, plan-2026-12-06-media-one-build 2.2); this keeps
 * the state (the size, fit or fill, the read dimensions) and builds the header.
 *
 * @param {Array<Object>} files - The set being paged through
 * @param {number} index - Which one is open
 * @param {Function} onClose - Dismiss
 * @param {Function} onPrev - Previous; also ArrowLeft
 * @param {Function} onNext - Next; also ArrowRight
 * @param {Function} mediaUrl - `(key) => url`: the consumer's media resolver
 * @param {Function} downloadUrl - `(key) => url` for the download control
 * @param {Set|Object} keySet - The bucket's key set, used to find a video's poster
 * @param {boolean} showNav - ‹ › and n / N in the header (default on); off when not paging a selection
 * @param {Function} onEdit - `(file) => void`: an Edit action in the header for a text file (markdown · json · yaml · text · code); absent, no Edit
 */
export function MediaInspector({ files, index, onClose, onPrev, onNext, mediaUrl, downloadUrl, keySet, showNav = true, onEdit, hasUrl = true }) {
  const o = files[index]
  const [dims, setDims] = useState(null)
  const [size, setSize] = useState(null)
  const shownDims = dims && dims.key === o?.key ? dims : null
  const [fillKey, setFillKey] = useState(null)
  const fill = fillKey != null && fillKey === o?.key
  useEffect(() => {
    const onKey = (e) => { if (e.shiftKey) return; if (e.key === 'ArrowLeft') onPrev(); if (e.key === 'ArrowRight') onNext() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onPrev, onNext])
  if (!o) return null
  const kind = kindOf(o)
  const poster = kind === 'video' ? posterFor(o.key, keySet) : null
  const facts = [
    formatSize(o.size),
    shownDims?.w && `${shownDims.w} × ${shownDims.h} px`,
    shownDims?.len && formatLength(shownDims.len),
  ].filter(Boolean).join(' · ')
  const frame = {
    title: o.displayKey ?? o.displayName ?? o.key.split('/').pop(),
    meta: facts,
    onClose,
    nav: showNav ? { index, total: files.length, onPrev, onNext } : undefined,
    size,
    onResize: setSize,
    actions: (
      <span className="flex items-center gap-1">
        {onEdit && editKindOf(o) && (o.size ?? 0) <= EDIT_CAP && (
          <Tooltip label="Edit">
            <Button variant="ghost" size="xs" iconOnly="edit" onClick={() => onEdit(o)} aria-label="Edit" />
          </Tooltip>
        )}
        {hasUrl && (
          <>
            <CopyAction label="Copy URL" text={mediaUrl(o.key)} />
            <Tooltip label="Download">
              <Button variant="ghost" size="xs" iconOnly="download" href={downloadUrl(o.key)} download={o.key.split('/').pop()} aria-label="Download" />
            </Tooltip>
          </>
        )}
      </span>
    ),
  }
  return (
    <ViewerWindowStage file={o} url={mediaUrl(o.key)} poster={poster ? mediaUrl(poster) : undefined} frame={frame} hasUrl={hasUrl}
      kindOf={kindOf} fill={fill} onFill={() => setFillKey(fill ? null : o.key)} onMeta={(m) => setDims({ key: o.key, ...m })} wideVector={shownDims?.w >= 640} />
  )
}

export function mediaSettingsSections({ settings, onChange, profile }) {
  const set = (patch) => onChange({ ...settings, ...patch })
  const kinds = settings.kinds ?? []
  const toggleKind = (k) => set({ kinds: kinds.includes(k) ? kinds.filter((x) => x !== k) : [...kinds, k] })
  const noVariants = profile?.variantSets === 0
  const noSegments = profile?.segments === 0
  return [
    { label: 'Structure', rowGap: 1, rows: [
      { label: 'Columns', hint: 'Finder-style columns instead of folder rows',
        render: () => <Switch size="sm" aria-label="Columns" checked={(settings.folderView ?? 'rows') === 'columns'} onChange={(v) => set({ folderView: v ? 'columns' : 'rows' })} /> },
      { label: 'Preview', hint: 'the picked file beside the rows',
        render: () => <Switch size="sm" aria-label="Preview" checked={settings.rowPreview ?? true} onChange={(v) => set({ rowPreview: v })} /> },
      { label: 'Fields', hint: 'date and size beside each row, with a sort header',
        render: () => <Switch size="sm" aria-label="Fields" checked={!!settings.rowColumns} onChange={(v) => set({ rowColumns: v })} /> },
      { label: 'Flat', hint: 'ignore folders, show the whole subtree',
        render: () => <Switch size="sm" aria-label="Flat" checked={settings.flat} onChange={(v) => set({ flat: v })} /> },
      { label: 'Group resolutions', hint: noVariants ? 'no resolution sets in this bucket' : profile ? `${profile.variantSets} sets, previews the smallest file` : 'previews the smallest file of a set',
        render: () => <Tooltip label={noVariants ? "nothing to group here" : undefined} disabled={!(noVariants)}><Switch size="sm" aria-label="Group resolutions" checked={settings.groupVariants} onChange={(v) => set({ groupVariants: v })} disabled={noVariants} /></Tooltip> },
      { label: 'Fold HLS segments', hint: noSegments ? 'no segments in this bucket' : profile ? `${profile.segments} segments into stream rows` : 'segments into stream rows',
        render: () => <Tooltip label={noSegments ? "nothing to fold here" : undefined} disabled={!(noSegments)}><Switch size="sm" aria-label="Fold HLS segments" checked={settings.foldSegments} onChange={(v) => set({ foldSegments: v })} disabled={noSegments} /></Tooltip> },
    ] },
    { label: 'Loading', rows: [
      { label: 'Kinds', align: 'fill',
        render: () => <SettingsMulti options={ALL_KINDS.map((k) => ({ value: k, label: KIND_LABEL[k] || k }))} selected={kinds} onToggle={toggleKind} noun="kinds" /> },
      { label: 'Page size', hint: 'entries mounted at once', align: 'fill',
        render: () => <MenuDropdown options={[{ value: 100, label: '100' }, { value: 200, label: '200' }, { value: 500, label: '500' }, { value: 0, label: 'All' }]} value={settings.pageSize} onChange={(v) => set({ pageSize: v })} className="w-full" /> },
      { label: 'Video preview', hint: 'poster uses the sibling image; autoload fetches the file', align: 'fill',
        render: () => <MenuDropdown options={[{ value: 'poster', label: 'Poster' }, { value: 'none', label: 'None' }, { value: 'autoload', label: 'Autoload' }]} value={settings.videoPreview} onChange={(v) => set({ videoPreview: v })} className="w-full" /> },
    ] },
    { label: 'Layout', rows: [
      { label: 'Sort', align: 'fill',
        render: () => <MenuDropdown options={SORT_OPTIONS} value={settings.sortBy} onChange={(v) => set({ sortBy: v })} className="w-full" /> },
      { label: 'Direction', align: 'fill',
        render: () => <MenuDropdown options={[{ value: 'asc', label: '↓ Asc' }, { value: 'desc', label: '↑ Desc' }]} value={settings.sortDir} onChange={(v) => set({ sortDir: v })} className="w-full" /> },
      { label: 'Count line', align: 'fill',
        render: () => <MenuDropdown options={[{ value: 'auto', label: 'Auto' }, { value: 'on', label: 'On' }, { value: 'off', label: 'Off' }]} value={settings.countLine ?? 'auto'} onChange={(v) => set({ countLine: v })} className="w-full" /> },
    ] },
  ]
}

function MediaSettings({ settings, onChange, onReset, onClose, profile, settingsFooter }) {
  return (
    <SettingsPanel variant="rail" title="Display settings" onClose={onClose} footer={<SettingsFooter onReset={onReset} resetLabel="Reset preferences">{settingsFooter}</SettingsFooter>}>
      <SettingsSections sections={mediaSettingsSections({ settings, onChange, profile })} divided />
    </SettingsPanel>
  )
}

function CopyAction({ label, text }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return undefined
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])
  return (
    <Tooltip label={copied ? 'Copied' : label}>
      <Button variant="ghost" size="xs" iconOnly={copied ? 'check' : 'copy'} aria-label={label}
        onClick={() => { navigator.clipboard?.writeText(text); setCopied(true) }} />
    </Tooltip>
  )
}

function CopyCrumb({ label, path, className }) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (!copied) return undefined
    const t = setTimeout(() => setCopied(false), 1600)
    return () => clearTimeout(t)
  }, [copied])
  return (
    <Tooltip label={copied ? 'Path copied' : 'Copy path'}>
      <button type="button" className={className} onClick={() => { navigator.clipboard?.writeText(path); setCopied(true) }}>{label}</button>
    </Tooltip>
  )
}

function TrashPanel({ trash, onClose, run, confirm }) {
  const items = trash.items ?? []
  const [sel, setSel] = useState(() => new Set())
  const anchor = useRef(null)
  const menu = useContextMenu()
  const pick = (e, id) => {
    const ids = items.map((t) => t.id)
    if (e.shiftKey && anchor.current) {
      const a = ids.indexOf(anchor.current)
      const b = ids.indexOf(id)
      setSel(new Set(ids.slice(Math.min(a, b), Math.max(a, b) + 1)))
      return
    }
    anchor.current = id
    if (e.metaKey || e.ctrlKey) setSel((prev) => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
    else setSel(new Set([id]))
  }
  const targetsFor = (id) => (sel.has(id) ? [...sel] : [id])
  const restore = (ids) => run(async () => { for (const id of ids) await trash.restore(id); setSel(new Set()) })
  const purge = async (ids) => {
    const n = ids.length
    if (confirm && !(await confirm(`Delete ${n === 1 ? 'this item' : `${n} items`} forever? This cannot be undone.`, { okLabel: 'Delete forever' }))) return
    run(async () => { for (const id of ids) await trash.purge(id); setSel(new Set()) })
  }
  return (
    <SettingsPanel variant="rail" title="Trash" onClose={onClose}
      footer={items.length > 0 && trash.empty ? (
        <SettingsFooter>
          <Button variant="accent" size="xs" onClick={async () => {
            if (confirm && !(await confirm(`Empty the trash? ${items.length} item${items.length === 1 ? '' : 's'} will be gone for good.`, { okLabel: 'Empty trash' }))) return
            run(async () => { await trash.empty(); setSel(new Set()) })
          }}>Empty trash</Button>
        </SettingsFooter>
      ) : undefined}>
      <ul className="kol-column-browser-column flex flex-col">
        {items.map((t) => {
          const name = t.path.replace(/\/$/, '').split('/').pop()
          const icon = t.isFolder ? 'folder-solid' : ({ image: 'image', video: 'video' })[kindOf({ key: t.path })] ?? 'file'
          return (
            <li key={t.id} className={`kol-column-browser-row flex items-center gap-3 py-2 px-3 cursor-pointer transition-colors${sel.has(t.id) ? ' is-selected' : ''}`}
              onClick={(e) => pick(e, t.id)}
              onContextMenu={(e) => { if (!sel.has(t.id)) { anchor.current = t.id; setSel(new Set([t.id])) } menu.openAt(e, { ids: targetsFor(t.id) }) }}>
              <span className="w-5 shrink-0 flex items-center justify-center text-oq-48"><IconLoader name={icon} size={icon === 'folder-solid' ? 18 : 14} /></span>
              <span className="kol-mono-12 min-w-0 truncate">{name}</span>
            </li>
          )
        })}
      </ul>
      <ContextMenu menu={menu}>
        {(target) => {
          if (!target) return null
          const n = target.ids.length
          return (
            <MenuList items={[
              ...(trash.restore ? [{ key: 'restore', rowClass: null, iconLeft: <IconLoader name="refresh" size={14} />, onClick: () => restore(target.ids), label: n > 1 ? `Restore ${n}` : 'Restore' }] : []),
              ...(trash.purge ? [{ key: 'purge', rowClass: null, iconLeft: <IconLoader name="trash" size={14} />, onClick: () => purge(target.ids), label: n > 1 ? `Delete ${n} forever` : 'Delete forever' }] : []),
            ]} />
          )
        }}
      </ContextMenu>
    </SettingsPanel>
  )
}

function HeaderEnd({ phone = false, bucketMeta, writable, headerActions, onTrash }) {
  return (
    <>
      {headerActions}
      {!writable && bucketMeta.id && (
        <Tooltip label={`${bucketMeta.label} is read-only here`}>
          {phone
            ? <span role="img" aria-label="Read-only" className="flex size-11 items-center justify-center text-oq-64"><IconLoader name="lock" size={20} /></span>
            : <IconFrame name="lock" variant="primary" size="sm" iconSize={INSET.sm} aria-label="Read-only" />}
        </Tooltip>
      )}
      {onTrash && (
        <Tooltip label="Trash">
          <Button variant="ghost" size="xs" iconOnly="trash" iconSize={phone ? undefined : INSET.sm} className="bg-[var(--kol-ui-field)]" onClick={onTrash} aria-label="Trash" />
        </Tooltip>
      )}
    </>
  )
}

const bucketOptions = (buckets, title) => (buckets.length > 1 ? [{ value: 'all', label: `${title}, all` }, ...buckets.map((b) => ({ value: b.id, label: b.label }))] : [])

function LibraryHeader({ phone = false, titled = true, title, mark, buckets, bucketId, appRoot, onBucket, bucketMeta, writable, headerActions, onSettings, onTrash, onHome, headerTrailing, onClose }) {
  const titleCls = mastheadTitleClass(useMasthead(), 'kol-sans-display-03')
  const options = bucketOptions(buckets, title)
  const stacked = phone && titled && !onClose
  return (
    <header className={`kol-media-head flex items-center justify-between gap-4 ${stacked ? 'flex-wrap gap-y-2!' : ''} ${phone ? '[--kol-btn-chevron-glyph:var(--kol-rail-chevron)]' : ''}`.trim()}>
      {!titled ? null : onHome ? (
        <button type="button" onClick={onHome} data-type-free={phone ? '' : undefined}
          className={`kol-media-library-title ${titleCls} text-scream min-w-0 truncate text-left ${stacked ? 'w-full' : ''} cursor-pointer transition-opacity hover:opacity-64`}
          aria-label={`${title}, back to the top`}>{mark ?? title}</button>
      ) : (
        <h1 className={`kol-media-library-title ${titleCls} text-scream min-w-0 truncate ${stacked ? 'w-full' : ''}`} aria-label={mark ? title : undefined} data-type-free={phone ? '' : undefined}>{mark ?? title}</h1>
      )}
      <div className={`flex items-center gap-2 min-w-0${onClose ? ' ml-auto' : ''}${titled && !stacked ? '' : ' flex-1'}${phone || titled ? '' : ' justify-end'}`}>
        {options.length > 0 && <BucketSplit className={`kol-media-bucket min-w-0${phone ? ' [&_.kol-btn-chevron]:text-(--kol-oq-64)' : ''}${titled && !stacked ? '' : ' mr-auto'}`} label={(options.find((o) => o.value === (appRoot ? 'all' : bucketId)) ?? options[0]).label} options={options} onChange={onBucket} />}
        <HeaderEnd phone={phone} bucketMeta={bucketMeta} writable={writable} headerActions={headerActions} onTrash={onTrash} />
        {onSettings && (
          <Tooltip label="Display settings">
            <Button variant="ghost" size="xs" iconOnly="settings-01" iconSize={phone ? undefined : INSET.sm} className="bg-[var(--kol-ui-field)]" onClick={onSettings} aria-label="Display settings" />
          </Tooltip>
        )}
        {headerTrailing}
      </div>
      {onClose && <Button variant="ghost" iconOnly="x" aria-label="Close" onClick={onClose} className="shrink-0" />}
    </header>
  )
}

function useFillHeight(on, view, pageEl) {
  const [h, setH] = useState(null)
  useLayoutEffect(() => {
    if (!on || !view) return undefined
    const measure = () => {
      const page = pageEl.current
      if (!page) return
      const r = view.getBoundingClientRect()
      const contentBottom = Math.max(r.bottom, ...[...page.children].map((c) => c.getBoundingClientRect().bottom))
      let below = contentBottom - r.bottom
      for (let el = page; el && el !== document.body; el = el.parentElement) {
        const cs = getComputedStyle(el)
        below += parseFloat(cs.paddingBottom) + parseFloat(cs.borderBottomWidth) + (el === page ? 0 : parseFloat(cs.marginBottom))
      }
      const next = Math.max(240, Math.floor(window.innerHeight - r.top - below))
      setH((p) => (p === next ? p : next))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    if (pageEl.current) ro.observe(pageEl.current)
    window.addEventListener('resize', measure)
    return () => { ro.disconnect(); window.removeEventListener('resize', measure) }
  }, [on, view]) // eslint-disable-line react-hooks/exhaustive-deps
  return h
}

const profileOf = (objects, rawFiles, systemCount) => ({
  variantSets: groupVariants(objects.map((o) => ({ ...o, displayKey: o.key }))).filter((g) => g.variants).length,
  segments: objects.filter((o) => isSegment(o.key)).length,
  kinds: { ...rawFiles.reduce((acc, o) => { acc[o.kind] = (acc[o.kind] || 0) + 1; return acc }, {}), ...(systemCount ? { system: systemCount } : {}) },
})

function sortObjects(objects, sortBy = 'name', sortDir = 'asc') {
  const nameOf = (o) => o.key.slice(o.key.lastIndexOf('/') + 1).toLowerCase()
  const val = {
    name: nameOf,
    date: (o) => o.uploaded ?? '',
    size: (o) => o.size ?? 0,
    kind: (o) => String(kindOf(o)),
  }[sortBy] ?? nameOf
  const dir = sortDir === 'desc' ? -1 : 1
  return [...objects].sort((m, n) => {
    const x = val(m), y = val(n)
    if (x === y) return nameOf(m) < nameOf(n) ? -1 : 1
    return (x < y ? -1 : 1) * dir
  })
}

export function MediaLibraryBrowse({
  client, title = 'MEDIA', mark, bucket, onBucketChange, prefix: prefixProp, onPrefix, defaults, settings: settingsProp, onSettingsChange,
  view: viewProp, onViewChange,
  folderTree, headerActions, headerTrailing, refreshKey, onOpen, autoFocus = false, settingsFooter, className = '', banner,
  onHeaderClose,
  onInsert,
  canInsert,
  insertLabel = 'Insert',
  insertIcon = 'plus',
  onMedia,
  smartFolder,
  fileActions,
  onDropFiles,
  trash,
  thumbnailFor, folderMeta, stackView,
  formatDate = defaultFormatDate,
  tabs, activeTab, onTabChange,
  onKinds,
  onOpenSettings,
  searchSuggestions,
  startAtRoot = false,
  bucketLevel = false,
  onPickFile,
  chrome = true,
  outlets,
  query: queryProp,
  searchPlaceholder = 'Search this bucket',
  previewFrame = 'native',
  settingsKey = ',',
  settingsOpen: settingsOpenProp,
  onSettingsOpenChange,
  infoKey = 'mod+i',
  columnFolderInfo = true,
  previewPlacement = 'dock',
  titled = true,
  framed = false,
  searchKey = 'mod+k',
  mobilePage,
}) {
  const [ownPrefix, setOwnPrefix] = useState('')
  const prefix = prefixProp ?? ownPrefix
  const setPrefix = (v) => { if (v) setAppRoot(false); if (prefixProp == null) setOwnPrefix(v); onPrefix?.(v) }
  const [appRoot, setAppRoot] = useState(!!startAtRoot)
  const [ownBucket, setOwnBucket] = useState(bucket)
  const bucketId = bucket ?? ownBucket
  const lib = useBucketLibrary({ client, bucket: bucketId, defaults, settings: settingsProp, onSettingsChange, refreshKey })
  const { buckets, bucketMeta, settings, setSettings, objects, error, mediaUrl, downloadUrl, hasUrl } = lib
  const writable = lib.writable || (!!fileActions && !!bucketMeta.writable)
  const switchBucket = (id, pfx = '') => { if (bucket == null) setOwnBucket(id); onBucketChange?.(id); setPrefix(pfx) }
  const [ownSettingsOpen, setOwnSettingsOpen] = useState(false)
  const settingsOpen = settingsOpenProp ?? ownSettingsOpen
  const setSettingsOpen = (v) => { if (settingsOpenProp == null) setOwnSettingsOpen(v); onSettingsOpenChange?.(v) }
  useHotkey(settingsKey, !onOpenSettings, () => setSettingsOpen(!settingsOpen))
  const [trashOpen, setTrashOpen] = useState(false)
  const [pickedFile, setPickedFile] = useState(null)
  useEffect(() => { onPickFile?.(pickedFile) }, [pickedFile]) // eslint-disable-line react-hooks/exhaustive-deps
  const [pickedFolder, setPickedFolder] = useState(null)
  const pickFile = (o) => { setAppRoot(false); setPickedFolder(null); setPickedFile(o) }
  const pickFolder = (path) => { setAppRoot(false); setPickedFile(null); setPickedFolder(path) }
  const atTitleRoot = appRoot && !prefix && !pickedFile && !pickedFolder
  const atTop = atTitleRoot && appRoot === 'top'
  const [pickedBucket, setPickedBucket] = useState(null)
  const ROOT_KEY = '\u0000title'
  const dirOf = (path) => { const t = path.replace(/\/$/, ''); return t.slice(0, t.lastIndexOf('/') + 1) }
  const moveHereKeepingOpen = (to) => {
    if (to === prefix) return
    setExpandedRows((prev) => new Set([...prev, ...openChain(prefix)]))
    setPrefix(to)
  }
  const rowPickFile = (o) => { pickFile(o); moveHereKeepingOpen(dirOf(o.key)) }
  const rowPickFolder = (path) => { pickFolder(path); moveHereKeepingOpen(dirOf(path)) }
  const [expandedRows, setExpandedRows] = useState(() => new Set())
  const openChain = (p) => {
    const out = []
    let cur = ''
    for (const seg of p.replace(/\/$/, '').split('/').filter(Boolean)) { cur += `${seg}/`; out.push(cur) }
    return out
  }
  const rowsExpanded = new Set([...expandedRows, ...openChain(prefix)])
  const visibleRowOrder = (list) => {
    const out = []
    const walk = (level) => {
      const { folders, files } = rowLevel(level, list)
      for (const f of folders) {
        const path = level + f
        out.push(path)
        if (rowsExpanded.has(path)) walk(path)
      }
      for (const o of files) out.push(o.key)
    }
    walk('')
    return out
  }
  const toggleRow = (path) => {
    if (openChain(prefix).includes(path)) { setPrefix(path.replace(/[^/]+\/$/, '')); return }
    setExpandedRows((prev) => {
      const next = new Set(prev)
      next.has(path) ? next.delete(path) : next.add(path)
      return next
    })
  }

  const menu = useContextMenu()
  const press = useLongPress()
  const modal = useModal()
  const canWrite = !!fileActions && writable
  const bucketKey = bucketMeta.id ?? undefined
  const folderRows = lib.folderInfo
  const patchPath = (path, patch) => {
    if (path.endsWith('/')) lib.setFolderInfo((f) => ({ ...f, [path]: { tags: [], favourite: false, ...(f[path] ?? {}), ...patch } }))
    else {
      lib.setObjects((list) => list.map((o) => (o.key === path ? { ...o, ...patch } : o)))
      setPickedFile((f) => (f?.key === path ? { ...f, ...patch } : f))
    }
  }
  const canTag = writable && typeof client?.setTags === 'function'
  const tagsOf = (path) => (path.endsWith('/') ? folderRows[path]?.tags : objects.find((o) => o.key === path)?.tags) ?? []
  const hasTags = canTag || objects.some((o) => o.tags?.length)
  const allTags = useMemo(() => [...new Set([...objects.flatMap((o) => o.tags ?? []), ...Object.values(folderRows).flatMap((f) => f.tags ?? [])])].sort(), [objects, folderRows])
  const saveTags = (path, tags) => runAction(async () => {
    const r = await client.setTags(path, tags, bucketKey)
    patchPath(path, { tags: r?.tags ?? tags })
  })
  const canFavourite = writable && typeof client?.setFavourite === 'function'
  const isFavourite = (path) => !!(path.endsWith('/') ? folderRows[path]?.favourite : objects.find((o) => o.key === path)?.favourite)
  const toggleFavourite = (path) => runAction(async () => {
    const on = !isFavourite(path)
    await client.setFavourite(path, on, bucketKey)
    patchPath(path, { favourite: on })
  })
  const logEvent = (kind, path) => { Promise.resolve(client?.logEvent?.(kind, path, bucketKey)).catch(() => {}) }
  const [draftKeys, setDraftKeys] = useState(() => new Set(listDrafts(bucketKey).map((d) => d.key)))
  useEffect(() => {
    const read = () => setDraftKeys(new Set(listDrafts(bucketKey).map((d) => d.key)))
    read()
    window.addEventListener(DRAFTS_EVENT, read)
    return () => window.removeEventListener(DRAFTS_EVENT, read)
  }, [bucketKey])
  const canEdit = writable && typeof client?.readText === 'function' && typeof client?.writeText === 'function'
  const canNewDoc = canEdit && canWrite && !!fileActions.createFile
  const [editing, setEditing] = useState(null)
  const openEditor = (o) => { setEditing({ mode: 'edit', o }); logEvent('opened', o.key) }
  const newDocument = (folder) => setEditing({ mode: 'new', folder })
  const syncFrontmatterTags = async (key, text) => {
    if (!canTag || !/\.(md|markdown)$/i.test(key)) return
    const fm = parseFrontmatter(text ?? '').tags
    const typed = (Array.isArray(fm) ? fm : typeof fm === 'string' && fm ? fm.split(',') : []).map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    const current = objects.find((o) => o.key === key)?.tags ?? []
    const next = [...new Set([...current, ...typed])]
    if (next.length !== current.length) { await client.setTags(key, next, bucketKey); patchPath(key, { tags: next }) }
  }
  const afterEdit = (key, res, text) => {
    if (res?.size != null) lib.setObjects((list) => list.map((o) => (o.key === key ? { ...o, size: res.size, uploaded: new Date().toISOString(), created: o.created ?? o.uploaded, modified: new Date().toISOString() } : o)))
    syncFrontmatterTags(key, text).catch(() => {})
  }
  const createDocument = async ({ name, text }) => {
    const key = `${editing.folder}${name}`
    if (objects.some((o) => o.key === key)) throw new Error(`${name} already exists here`)
    await fileActions.createFile(key)
    await client.writeText(key, text, bucketKey)
    const fm = /\.(md|markdown)$/i.test(key) ? parseFrontmatter(text).tags : null
    const typed = (Array.isArray(fm) ? fm : []).map((t) => String(t).trim().toLowerCase()).filter(Boolean)
    if (canTag && typed.length) await client.setTags(key, typed, bucketKey)
    lib.reload()
    setEditing(null)
  }
  const attachables = editing ? objects.filter((o) => !isSystemFile(o.key)).map((o) => ({ key: o.key, name: o.key.split('/').pop(), url: mediaUrl(o.key), contentType: o.contentType })) : []
  const editBlock = (o) => {
    const kind = editKindOf(o)
    if (!canEdit || !kind) return null
    const tooBig = (o.size ?? 0) > EDIT_CAP
    return (
      <div className="flex items-center gap-3">
        <Button size="xs" iconLeft="edit" disabled={tooBig} onClick={() => openEditor(o)}>Edit</Button>
        {tooBig && <span className="kol-mono-12 text-meta">Over 1 MB, too large to edit here</span>}
        {!tooBig && draftKeys.has(o.key) && <span className="kol-mono-12 text-meta">Unsaved draft</span>}
      </div>
    )
  }
  const detailsFor = (o) => {
    const edit = typeof o === 'object' ? editBlock(o) : null
    return edit ? <div className="flex items-center gap-3">{edit}</div> : null
  }
  const starFor = (path) => canFavourite
    ? <Toggle variant="plain" color="starred" icon="star" label="Favourite" pressed={isFavourite(path)} onChange={() => toggleFavourite(path)} />
    : null
  const tagFactsFor = (path) => {
    const tags = tagsOf(path)
    return tags.length ? [['Tags', <span key="tags" className="flex flex-wrap justify-end gap-1">{tags.map((t) => <Tag key={t} variant="tertiary" hash={false}>{t}</Tag>)}</span>]] : []
  }
  const doTags = async (keys) => {
    const one = keys.length === 1
    const current = one ? tagsOf(keys[0]).join(', ') : ''
    const answer = await modal.prompt(one ? 'Tags, separated by commas:' : `Add tags to ${keys.length} items, separated by commas:`, current, { okLabel: 'Save' })
    if (answer == null) return
    const typed = answer.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
    for (const key of keys) await saveTags(key, one ? typed : [...new Set([...tagsOf(key), ...typed])])
  }
  const canSmart = typeof client?.smartFolders === 'function'
  const [smartFolders, setSmartFolders] = useState([])
  const [activeSmart, setActiveSmart] = useState(null)
  const loadSmart = () => { if (canSmart) Promise.resolve(client.smartFolders(bucketKey)).then((l) => setSmartFolders(l ?? [])).catch(() => {}) }
  useEffect(() => { setActiveSmart(null); loadSmart() }, [bucketKey]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (smartFolder && smartFolders.some((f) => f.id === smartFolder)) setActiveSmart(smartFolder) }, [smartFolder, smartFolders])
  const activeSmartFolder = smartFolders.find((f) => f.id === activeSmart) ?? null
  const saveSmart = async () => {
    const name = await modal.prompt('Smart folder name:', '', { okLabel: 'Next' })
    if (!name?.trim()) return
    const tags = await modal.prompt('Tags every file must carry, separated by commas (blank for any):', '', { okLabel: 'Next' })
    if (tags == null) return
    const kinds = await modal.prompt('Kinds, separated by commas: image, video, audio, markdown, text, json, pdf… (blank for all):', '', { okLabel: 'Save' })
    if (kinds == null) return
    const split = (v) => v.split(',').map((t) => t.trim().toLowerCase()).filter(Boolean)
    runAction(async () => {
      const row = await client.saveSmartFolder({ name: name.trim(), query: { tags: split(tags), kinds: split(kinds), text: '' } }, bucketKey)
      loadSmart()
      if (row?.id) setActiveSmart(row.id)
    })
  }
  const deleteSmart = async (sf) => {
    if (!(await modal.confirm(`Delete the smart folder "${sf.name}"? The files stay where they are.`, { okLabel: 'Delete' }))) return
    runAction(async () => { await client.deleteSmartFolder(sf.id, bucketKey); if (activeSmart === sf.id) setActiveSmart(null); loadSmart() })
  }
  const [busyAction, setBusyAction] = useState(false)

  const runAction = async (fn) => {
    if (!fn) return
    setBusyAction(true)
    try { await fn() } catch (e) { await modal.alert(e.message) } finally { setBusyAction(false) }
  }

  const doCreateFolder = async (parent) => {
    const name = await modal.prompt(`New folder in ${parent || 'the bucket root'}:`, '', { okLabel: 'Create' })
    if (!name?.trim()) return
    runAction(() => fileActions.createFolder(`${parent}${name.trim().replace(/^\/+|\/+$/g, '')}/`))
  }
  const doCreateFile = async (parent) => {
    const name = await modal.prompt(`New file in ${parent || 'the bucket root'}:`, 'untitled.txt', { okLabel: 'Create' })
    if (!name?.trim()) return
    runAction(() => fileActions.createFile(`${parent}${name.trim().replace(/^\/+/, '')}`))
  }
  const doRename = async (path, isFolder) => {
    const current = path.replace(/\/$/, '').split('/').pop()
    const name = await modal.prompt(`Rename ${isFolder ? 'folder' : 'file'}:`, current, { okLabel: 'Rename' })
    if (!name?.trim() || name === current) return
    const parent = path.replace(/\/$/, '').slice(0, path.replace(/\/$/, '').length - current.length)
    const to = `${parent}${name.trim()}${isFolder ? '/' : ''}`
    runAction(async () => { await fileActions.rename(path, to); moveDrafts(bucketKey, path, to) })
  }
  const doMove = async (path) => {
    const dest = await modal.prompt(`Move into which folder? (blank = bucket root)`, prefix, { okLabel: 'Move' })
    if (dest == null) return
    const clean = dest ? `${dest.replace(/^\/+|\/+$/g, '')}/` : ''
    runAction(async () => { await fileActions.move(path, clean); afterMove([path], clean) })
  }
  const afterMove = (paths, dest) => {
    const moved = paths.map((p) => `${dest}${p.replace(/\/$/, '').split('/').pop()}${p.endsWith('/') ? '/' : ''}`)
    paths.forEach((p, i) => moveDrafts(bucketKey, p, moved[i]))
    setPickedFile(null); setPickedFolder(null)
    setRowSelection(new Set(moved))
    selectAnchorRef.current = moved[0] ?? null
    if (view === 'rows') setExpandedRows((prev) => new Set([...prev, ...openChain(dest)]))
    else setPrefix(dest)
  }
  const [rowSelection, setRowSelection] = useState(() => new Set())
  const selectAnchorRef = useRef(null)
  const selectCursorRef = useRef(null)
  const marqueeSelect = (keys, additive) => setRowSelection((prev) => (additive ? new Set([...prev, ...keys]) : new Set(keys)))
  const rowsMarquee = useMarquee({ onSelect: marqueeSelect })
  const gridMarquee = useMarquee({ onSelect: marqueeSelect })

  const selectRow = (path, e, orderedPaths) => {
    selectCursorRef.current = null
    const additive = e.metaKey || e.ctrlKey
    const ranged = e.shiftKey && selectAnchorRef.current
    if (!additive && !ranged) { setRowSelection(new Set([path])); selectAnchorRef.current = path; return false }
    e.preventDefault()
    setRowSelection((prev) => {
      const next = new Set(prev)
      if (ranged) {
        const a = orderedPaths.indexOf(selectAnchorRef.current)
        const b = orderedPaths.indexOf(path)
        if (a !== -1 && b !== -1) for (let i = Math.min(a, b); i <= Math.max(a, b); i++) next.add(orderedPaths[i])
      } else {
        next.has(path) ? next.delete(path) : next.add(path)
        selectAnchorRef.current = path
      }
      return next
    })
    return true
  }

  const targetsFor = (path) => (rowSelection.has(path) ? [...rowSelection] : [path])
  const fileMenu = (e, o) => {
    if (!rowSelection.has(o.key)) { setRowSelection(new Set([o.key])); selectAnchorRef.current = o.key; selectCursorRef.current = null; pickFile(o) }
    menu.openAt(e, { type: 'file', path: o.key, o, targets: targetsFor(o.key) })
  }

  const doBatch = async (paths, verb, label) => {
    if (paths.length === 1) return null
    if (label === 'Delete' && !trash && !(await modal.confirm(`Delete ${paths.length} items? This cannot be undone.`, { okLabel: 'Delete' }))) return null
    let dest = null
    if (label === 'Move') {
      dest = await modal.prompt(`Move ${paths.length} items into which folder? (blank = bucket root)`, prefix, { okLabel: 'Move' })
      if (dest == null) return null
      dest = dest ? `${dest.replace(/^\/+|\/+$/g, '')}/` : ''
    }
    runAction(async () => {
      for (const p of paths) {
        if (label === 'Delete') await fileActions.remove(p)
        else await fileActions.move(p, dest)
      }
      if (label === 'Delete') setRowSelection(new Set())
      else afterMove(paths, dest)
    })
    void verb
    return true
  }

  const draggingRef = useRef(null)
  const dragFor = canWrite && fileActions.move ? (path) => ({
    path,
    onDragStart: (e, from) => {
      const set = rowSelection.has(from) ? [...rowSelection] : [from]
      draggingRef.current = set
      e.dataTransfer.effectAllowed = 'move'
      e.dataTransfer.setData('text/plain', set.join('\n'))
    },
    canDrop: (dest) => {
      const set = draggingRef.current
      if (!set?.length) return false
      if (dest && !dest.endsWith('/')) return false
      return set.every((from) => {
        if (from === dest) return false
        if (from.endsWith('/') && dest.startsWith(from)) return false
        const parent = from.replace(/\/$/, '').split('/').slice(0, -1).join('/')
        return dest !== (parent ? `${parent}/` : '')
      })
    },
    onDrop: (dest) => {
      const set = draggingRef.current
      draggingRef.current = null
      if (!set?.length) return
      runAction(async () => {
        for (const from of set) await fileActions.move(from, dest)
        afterMove(set, dest)
      })
    },
  }) : null

  const dropFilesTo = onDropFiles && writable ? (path) => (files) => onDropFiles(files, path) : null

  const doUpload = (path) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.multiple = true
    input.onchange = () => { if (input.files?.length) runAction(() => onDropFiles(input.files, path)) }
    input.click()
  }

  const doCopyUrl = (paths) => navigator.clipboard?.writeText(paths.map((p) => mediaUrl(p)).join('\n'))
  const doDownload = (paths) => {
    for (const p of paths) {
      const a = document.createElement('a')
      a.href = downloadUrl(p)
      a.download = p.split('/').pop()
      document.body.appendChild(a)
      a.click()
      a.remove()
    }
  }

  const doDelete = async (path, isFolder) => {
    if (!trash && !(await modal.confirm(`Delete ${isFolder ? `"${path}" and everything in it` : `"${path}"`}? This cannot be undone.`, { okLabel: 'Delete' }))) return
    runAction(() => fileActions.remove(path))
  }
  const goFolder = (path) => {
    const child = path !== prefix && prefix.startsWith(path) ? `${path}${prefix.slice(path.length).split('/')[0]}/` : null
    setPickedFile(null); setPickedFolder(null); setPrefix(path)
    if (child) { setRowSelection(new Set([child])); setPickedFolder(child); selectAnchorRef.current = child; selectCursorRef.current = null }
  }
  const goUp = () => {
    if (prefix) { goFolder(dirOf(prefix)); return }
    if (!single && !atTitleRoot) goTitleRoot()
    else if (!single && !atTop) goTop()
  }
  const goTop = () => { setAppRoot('top'); setPickedFile(null); setPickedFolder(null); setRowSelection(new Set()); setPickedBucket(ROOT_KEY); setPrefix('') }
  const goTitleRoot = () => { setAppRoot(true); setPickedFile(null); setPickedFolder(null); setPickedBucket(atTitleRoot ? null : (bucketMeta.id ?? bucketMeta.label)); setRowSelection(new Set()); setPrefix('') }
  const openBucket = (b) => {
    setAppRoot(false); setPickedFile(null); setPickedFolder(null); setPickedBucket(null); setRowSelection(new Set())
    if (b.id != null && b.id !== bucketMeta.id) switchBucket(b.id, ''); else setPrefix('')
  }
  const openQuickLook = (q) => {
    if (!q) { setQuickLook(null); return }
    if (!chrome && onInsert) { const f = q.files?.[q.index]; if (f && (!canInsert || canInsert(f))) onInsert(f); return }
    const inView = q.files.filter((o) => rowSelection.has(o.key))
    const sel = inView.length === rowSelection.size ? inView : objects.filter((o) => rowSelection.has(o.key))
    const current = q.files[q.index]
    if (current?.key) logEvent('opened', current.key)
    if (sel.length > 1) {
      const index = Math.max(0, sel.findIndex((o) => o.key === current?.key))
      setQuickLook({ files: sel, index })
      return
    }
    setQuickLook(q)
  }
  const closeQuickLook = () => {
    setQuickLook(null)
    requestAnimationFrame(() => {
      const key = selectAnchorRef.current
      const el = key && document.querySelector(`[data-marquee-key="${CSS.escape(key)}"]`)
      if (el?.tabIndex >= 0) el.focus({ preventScroll: true })
    })
  }
  const stepQuickLook = (dir) => {
    if (!quickLook) return
    const { files } = quickLook
    const index = (quickLook.index + dir + files.length) % files.length
    setQuickLook({ ...quickLook, index })
    const o = files[index]
    if (o && rowSelection.size <= 1) {
      setRowSelection(new Set([o.key])); selectAnchorRef.current = o.key
      setPickedFolder(null); setPickedFile(o)
    }
  }
  const spaceQuickLook = (info) => {
    const key = pickedFile?.key ?? (view === 'columns' ? (prefix || null) : pickedFolder ?? (rowSelection.size === 1 ? [...rowSelection][0] : null))
    if (!key && previewRoot) { setInfoFor(ROOT_KEY); return }
    if (!key) return
    if (key.endsWith('/')) { setInfoFor(key); return }
    if (info === true) { setInfoFor(key); return }
    const files = isWall
      ? wallFiles
      : rowLevel(key.slice(0, key.lastIndexOf('/') + 1), sortedObjects).files
    const index = files.findIndex((f) => f.key === key)
    if (index === -1) return
    openQuickLook({ files, index })
  }

  const [searchOpen, setSearchOpen] = useState(false)
  useHotkey(searchKey, true, () => setSearchOpen(true))
  const [searchQuery, setSearchQuery] = useState('')
  const [barQuery, setBarQuery] = useState('')
  const gridOrderRef = useRef([])
  const arrowNav = (e) => {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return false
    if (view === 'columns' || (quickLook && !e.shiftKey) || infoFor || searchOpen) return false
    if (atTitleRoot && !single) {
      if (e.metaKey && e.key === 'ArrowUp') goUp()
      else if (e.metaKey && e.key === 'ArrowDown') { if (atTop) goTitleRoot(); else openBucket(bucketList.find((b) => (b.id ?? b.label) === pickedBucket) ?? bucketMeta) }
      return true
    }
    const cur = selectCursorRef.current ?? selectAnchorRef.current ?? [...rowSelection].pop() ?? null
    const extend = (order, key) => {
      const anchor = selectAnchorRef.current ?? cur ?? key
      const a = order.indexOf(anchor)
      const b = order.indexOf(key)
      if (a === -1 || b === -1) return false
      setRowSelection(new Set(order.slice(Math.min(a, b), Math.max(a, b) + 1)))
      selectAnchorRef.current = anchor
      selectCursorRef.current = key
      return true
    }
    const reveal = (box, key) => {
      const el = box?.querySelector(`[data-marquee-key="${CSS.escape(key)}"]`)
      el?.scrollIntoView({ block: 'nearest' })
      if (el?.tabIndex >= 0) el.focus({ preventScroll: true })
    }
    if (view === 'grid') {
      if (e.metaKey && e.key === 'ArrowUp') { goUp(); return true }
      const files = gridOrderRef.current
      const items = [...(settings.flat ? [] : folders.map((f) => ({ key: prefix + f, folder: true }))), ...files.map((o) => ({ key: o.key, o }))]
      if (!items.length) return true
      const i = items.findIndex((it) => it.key === cur)
      if (e.metaKey && e.key === 'ArrowDown') {
        const it = items[i]
        if (it?.folder) goFolder(it.key)
        else if (it) openQuickLook({ files, index: Math.max(0, files.findIndex((f) => f.key === it.key)) })
        return true
      }
      const box = gridMarquee.ref.current
      const tiles = box?.querySelector('.grid')
      const cols = tiles ? getComputedStyle(tiles).gridTemplateColumns.split(' ').filter(Boolean).length : 1
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -cols, ArrowDown: cols }[e.key]
      const it = items[i === -1 ? 0 : Math.max(0, Math.min(items.length - 1, i + step))]
      if (e.shiftKey && extend(items.map((x) => x.key), it.key)) { reveal(box, it.key); return true }
      setRowSelection(new Set([it.key])); selectAnchorRef.current = it.key; selectCursorRef.current = null
      if (it.folder) { setPickedFile(null); setPickedFolder(it.key) } else { setPickedFolder(null); setPickedFile(it.o) }
      reveal(box, it.key)
      return true
    }
    if (view === 'rows') {
      const order = visibleRowOrder(sortedObjects)
      if (!order.length) return true
      const select = (key) => {
        setRowSelection(new Set([key])); selectAnchorRef.current = key; selectCursorRef.current = null
        if (key.endsWith('/')) rowPickFolder(key)
        else { const o = objects.find((x) => x.key === key); if (o) rowPickFile(o) }
        reveal(rowsMarquee.ref.current, key)
      }
      const isFolder = cur?.endsWith('/')
      const open = isFolder && rowsExpanded.has(cur)
      if (e.metaKey && e.key === 'ArrowUp') { const up = cur ? dirOf(cur) : dirOf(prefix); if (up) select(up); else goUp(); return true }
      if (e.metaKey && e.key === 'ArrowDown') {
        if (!cur) return true
        if (isFolder) goFolder(cur)
        else { const lvl = rowLevel(dirOf(cur), sortedObjects).files; openQuickLook({ files: lvl, index: Math.max(0, lvl.findIndex((f) => f.key === cur)) }) }
        return true
      }
      const i = order.indexOf(cur)
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        const next = order[i === -1 ? 0 : Math.max(0, Math.min(order.length - 1, i + (e.key === 'ArrowDown' ? 1 : -1)))]
        if (e.shiftKey && extend(order, next)) { reveal(rowsMarquee.ref.current, next); return true }
        select(next); return true
      }
      if (e.key === 'ArrowRight' && isFolder) {
        if (!open) setExpandedRows((prev) => new Set([...prev, cur]))
        else if (order[i + 1]?.startsWith(cur)) select(order[i + 1])
        return true
      }
      if (e.key === 'ArrowLeft' && cur) {
        if (open) toggleRow(cur)
        else if (dirOf(cur)) select(dirOf(cur))
        return true
      }
      return true
    }
    return false
  }
  useEffect(() => {
    const onKey = (e) => {
      const el = e.target
      if (el?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el?.tagName ?? '')) return
      if (e.key === '/' && !e.metaKey && !e.ctrlKey) { e.preventDefault(); setSearchOpen(true) }
      if (arrowNav(e)) { e.preventDefault(); return }
      if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && !e.altKey && !e.defaultPrevented && !quickLook && !infoFor && !searchOpen) {
        if (e.shiftKey) { e.preventDefault(); goUp(); return }
        if (view !== 'columns') {
          const root = rootItems.find((it) => it.key === pickedBucket)
          const sel = rowSelection.size === 1 ? [...rowSelection][0] : pickedFolder
          if (root) { e.preventDefault(); root.open(); return }
          if (sel?.endsWith('/')) { e.preventDefault(); goFolder(sel); return }
        }
      }
      if (e.key === ' ' && view === 'columns' && !searchOpen) {
        const fresh = !e.defaultPrevented
        const clicked = el && el === pressedBtnRef.current
        if (clicked) { e.preventDefault(); el.blur() }
        if (infoFor && fresh) { e.preventDefault(); setInfoFor(null); return }
        if (!quickLook && fresh && clicked) { spaceQuickLook(); return }
      }
      if (e.key === ' ' && view !== 'columns' && !searchOpen) {
        e.preventDefault()
        if (quickLook) closeQuickLook()
        else if (infoFor) setInfoFor(null)
        else spaceQuickLook()
      }
    }
    const onPointer = (e) => { if (pageRef.current?.contains(e.target)) pressedBtnRef.current = e.target.closest?.('button, [role="button"]') ?? null }
    const onTab = (e) => { if (e.key === 'Tab') pressedBtnRef.current = null }
    window.addEventListener('keydown', onKey)
    window.addEventListener('pointerdown', onPointer, true)
    window.addEventListener('keydown', onTab, true)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('pointerdown', onPointer, true); window.removeEventListener('keydown', onTab, true) }
  })
  const pressedBtnRef = useRef(null)

  const [quickLook, setQuickLook] = useState(null)
  const [infoFor, setInfoFor] = useState(null)
  useHotkey(infoKey, !quickLook && !searchOpen, () => (infoFor ? setInfoFor(null) : spaceQuickLook(true)))
  useEffect(() => {
    if (!quickLook || rowSelection.size < 2) return
    const order = view === 'grid' ? gridOrderRef.current : sortedObjects
    const files = order.filter((o) => rowSelection.has(o.key) && !o.key.endsWith('/'))
    if (files.length < 2) return
    if (files.length === quickLook.files.length && files.every((f, i) => f.key === quickLook.files[i].key)) return
    const at = files.findIndex((f) => f.key === selectCursorRef.current)
    setQuickLook({ files, index: at === -1 ? 0 : at })
  }, [rowSelection]) // eslint-disable-line react-hooks/exhaustive-deps
  const [viewEl, viewRef] = useState(null)
  const pageRef = useRef(null)
  const fill = settings.columnHeight === 'fill'
  const fillH = useFillHeight(fill, viewEl, pageRef)
  const [dragH, setDragH] = useState(null)
  const colH = fill ? (dragH ?? fillH ?? SETTINGS_BASE.columnHeight) : (settings.columnHeight ?? SETTINGS_BASE.columnHeight)
  const onColH = (px) => (fill ? setDragH(px) : setSettings({ ...settings, columnHeight: px }))
  const stored = viewProp ?? settings.view ?? (settings.folderView === 'rows' ? 'rows' : 'columns')
  const view = stored === 'list' ? 'rows' : stored
  const isWall = view === 'grid'
  const folderView = view === 'rows' ? 'rows' : 'columns'
  const phone = useMobile()
  const coarse = useMediaQuery('(pointer: coarse)')
  const countLine = settings.countLine ?? 'auto'
  const showCount = countLine === 'on' || (countLine === 'auto' && !phone && !coarse)
  const setView = (v) => {
    onViewChange?.(v)
    setSettings({
      ...settings,
      view: v,
      folderView: v === 'rows' ? 'rows' : v === 'columns' ? 'columns' : settings.folderView,
      layout: v === 'grid' ? 'grid' : settings.layout,
    })
  }
  const showRowPreview = folderView === 'rows' && (settings.rowPreview ?? true)
  const showGridPreview = view === 'grid' && (settings.rowPreview ?? true)
  const rowCols = settings.rowColumns ? { ...rowColWidths(settings), ...(hasTags && { tags: settings.rowColumnWidths?.tags ?? 140 }) } : null
  const previewWidth = settings.columnWidths?.preview ?? 320
  const previewFile = pickedFile && pickedFile.key.startsWith(prefix) ? pickedFile : null
  const previewFolder = pickedFolder && pickedFolder.startsWith(prefix) ? pickedFolder : null
  const bucketTotals = (id) => {
    const t = folderTree?.[id]
    if (t && t.files != null) return { files: t.files, bytes: t.bytes ?? 0 }
    if (id === bucketMeta.id) return { files: objects.length, bytes: objects.reduce((n, o) => n + (o.size || 0), 0) }
    return null
  }
  const previewPane = () => (
    rowSelection.size > 1 ? (
      <SelectionPreview keys={[...rowSelection]} objects={objects} urlOf={(o) => mediaUrl(o.key)} kindOf={kindOf} formatSize={formatSize} formatDate={formatDate} width={previewWidth} />
    ) : previewFile ? (
      <ColumnPreview key={previewFile.key} o={previewFile} urlOf={(o) => mediaUrl(o.key)} kindOf={kindOf} kindLabel={KIND_LABEL}
        formatSize={formatSize} formatDate={formatDate} width={previewWidth}
        renderAction={(o) => starFor(o.key)} moreFacts={(o) => tagFactsFor(o.key)} renderDetails={detailsFor}
        renderPreview={(o) => {
          const poster = posterFor(o.key, keySet)
          return <MediaViewer variant="inline" file={o} url={mediaUrl(o.key)} poster={poster ? mediaUrl(poster) : undefined} frame={previewFrame} kindOf={kindOf} kindLabel={KIND_LABEL} />
        }} />
    ) : previewFolder ? (
      <FolderPreview key={previewFolder} path={previewFolder} objects={objects} width={previewWidth} formatDate={formatDate} action={starFor(previewFolder)} moreFacts={tagFactsFor(previewFolder)} details={detailsFor(previewFolder)} />
    ) : previewRoot ? (
      <ContainerPreview key={previewRoot.key} name={previewRoot.name} icon={previewRoot.icon} facts={previewRoot.facts} width={previewWidth} />
    ) : (
      <div className="kol-column-browser-preview shrink-0" style={{ width: previewWidth }} />
    )
  )
  const [ownQuery, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  const finding = phone && searching
  const query = queryProp ?? ownQuery

  const q = query.trim()
  const listed = useMemo(() => (settings.foldSegments ? objects.filter((o) => !isSegment(o.key)) : objects), [objects, settings.foldSegments])
  const searched = useMemo(() => filterMedia(listed, q), [listed, q])
  const sortedObjects = useMemo(
    () => sortObjects(searched, settings.sortBy, settings.sortDir),
    [searched, settings.sortBy, settings.sortDir],
  )

  const treeFolders = (level) => (folderTree?.[bucketMeta.id]?.folders ?? [])
    .filter((p) => p.startsWith(level) && p.length > level.length && !p.slice(level.length, -1).includes('/'))
    .map((p) => p.slice(level.length))

  const scoped = prefix ? sortedObjects.filter((o) => o.key.startsWith(prefix)) : sortedObjects
  const { folders: keyFolders, files: dirFiles } = partition(scoped, prefix)
  const folders = [...new Set([...treeFolders(prefix), ...keyFolders])].sort()
  const keySet = new Set(objects.map((o) => o.key))
  const levelFiles = dirFiles
  const systemCount = levelFiles.filter((o) => isSystemFile(o.key)).length
  const rawFiles = levelFiles.filter((o) => !isSystemFile(o.key)).map((o) => ({ ...o, kind: kindOf(o) }))
  const profile = profileOf(objects, rawFiles, systemCount)
  const totalBytes = rawFiles.reduce((n, o) => n + (o.size ?? 0), 0)
  const bucketFiles = objects.length
  const bucketBytes = objects.reduce((n, o) => n + (o.size || 0), 0)
  const crumbs = prefix ? prefix.replace(/\/$/, '').split('/') : []

  const single = !bucketLevel && buckets.length <= 1
  const ROOT = title
  const label = bucketMeta.label || 'bucket'
  const VROOT = single ? '' : `${ROOT}/${label}/`
  const thumbOf = thumbnailFor ?? ((o) => (hasUrl && kindOf(o) === 'image'
    ? <img src={mediaUrl(unroot(o.key))} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
    : null))
  const metaOf = folderMeta ?? ((path) => {
    const pre = unroot(path).replace(/\/?$/, '/')
    const n = objects.filter((o) => o.key.startsWith(pre) && !o.key.endsWith('/')).length
    return n ? `${n} item${n === 1 ? '' : 's'}` : ''
  })
  const unroot = (p) => (VROOT && p.startsWith(VROOT) ? p.slice(VROOT.length) : p)
  const rowLevel = (level, list = objects) => {
    const inLevel = level ? list.filter((o) => o.key.startsWith(level)) : list
    const live = partition(inLevel, level)
    const baked = treeFolders(level)
    return {
      folders: [...new Set([...baked, ...live.folders])].sort(),
      files: sortObjects(live.files.filter((o) => !isSystemFile(o.key)), settings.sortBy, settings.sortDir),
    }
  }

  const phonePage = phone && chrome ? mobilePage : undefined
  const failed = error && <p className="kol-mono-12 text-ui-error">Error: {error}</p>
  if (failed && !phonePage) return failed
  const crumbCls = (active) => `cursor-pointer select-none transition-colors ${active ? 'text-oq-96' : 'text-oq-48 hover:text-oq-64'}`
  const fullPath = (tail = '') => [ROOT, ...(atTitleRoot ? [] : [label, ...crumbs]), ...(tail ? [tail] : [])].join('/')

  const wallKinds = new Set(settings.kinds ?? SETTINGS_BASE.kinds)
  const wallSource = settings.flat
    ? scoped.map((o) => ({ ...o, displayKey: o.displayName ?? (prefix ? o.key.slice(prefix.length) : o.key) }))
    : dirFiles
  const wallVisible = wallKinds.has('system') ? wallSource : wallSource.filter((o) => !isSystemFile(o.key))
  const wallGrouped = settings.groupVariants ? groupVariants(wallVisible) : wallVisible
  const wallFiles = (settings.foldSegments ? groupSegments(wallGrouped) : wallGrouped)
    .map((o) => ({ ...o, kind: kindOf(o), poster: posterFor(o.key, keySet) }))
  const filtersOn = !!settings.filters
  const filterItems = isWall ? wallFiles : sortedObjects.filter((o) => !isSystemFile(o.key)).map((o) => ({ ...o, kind: kindOf(o), poster: posterFor(o.key, keySet), displayKey: o.displayName ?? o.key }))
  const filterKinds = [...new Set(filterItems.map((o) => o.kind))].sort()
  const filterTags = [...new Set(filterItems.flatMap((o) => o.tags ?? []))].sort()
  const filterItemsFav = filterItems.map((o) => ({ ...o, starred: o.favourite ? 'favourite' : '' }))
  const anyStarred = filterItemsFav.some((o) => o.starred)

  const bucketList = buckets.length ? buckets : [bucketMeta]
  const titleLevel = atTitleRoot && !single
  const previewRoot = (() => {
    if (!titleLevel || pickedBucket == null) return null
    if (atTop && pickedBucket === ROOT_KEY) {
      const all = bucketList.map((b) => bucketTotals(b.id)).filter(Boolean)
      return { key: ROOT_KEY, name: ROOT, icon: 'folder-solid', facts: [
        ['Kind', 'folder'],
        ['Buckets', `${bucketList.length}`],
        ...(all.length === bucketList.length ? [['Items', `${all.reduce((n, x) => n + x.files, 0)}`], ['Size', formatSize(all.reduce((n, x) => n + x.bytes, 0))]] : []),
      ] }
    }
    const b = bucketList.find((x) => (x.id ?? x.label) === pickedBucket)
    if (!b) return null
    const tot = bucketTotals(b.id)
    return { key: pickedBucket, name: b.label || 'bucket', icon: 'database', facts: [
      ['Kind', 'bucket'],
      ...(tot ? [['Items', `${tot.files}`], ['Size', formatSize(tot.bytes)]] : []),
      ...(b.writable != null ? [['Access', b.writable ? 'read · write' : 'read-only']] : []),
    ] }
  })()
  const rootItems = !titleLevel ? [] : atTop
    ? [{ key: ROOT_KEY, name: ROOT, icon: 'folder-solid', open: goTitleRoot }]
    : bucketList.map((b) => ({ key: b.id ?? b.label, name: b.label || 'bucket', icon: 'database', open: () => openBucket(b) }))
  const treePrefix = single ? prefix : (atTitleRoot ? `${ROOT}/` : `${VROOT}${prefix}`)
  const goTreePrefix = (v) => {
    if (single) { setAppRoot(false); setPrefix(v); return }
    const [, seg, ...rest] = v.split('/')
    const target = buckets.find((b) => b.label === seg)
    if (!target && buckets.length) { setAppRoot(true); setPickedFile(null); setPrefix(''); return }
    setAppRoot(false)
    const real = rest.join('/')
    if (target && target.id !== bucketMeta.id) switchBucket(target.id, real); else setPrefix(real)
  }
  const treeBody = (keep) => {
    const treeObjects = keep ? sortedObjects.filter((o) => keep.has(o.key)) : sortedObjects
    return (
  folderView === 'columns' || phone ? (
            <div ref={viewRef} className="relative">
              <ColumnBrowser
                autoFocus={autoFocus}
                className={`${atTitleRoot ? 'is-root' : ''} ${phonePage ? '[&>.kol-column-browser-back]:hidden' : ''}`.trim()}
                tapSelects={!!onPickFile}
                height={colH}
                onHeightChange={onColH}
                rowSize={rowSize}
                previewPlacement={previewPlacement}
                columnWidths={settings.columnWidths}
                onColumnResize={(i, px) => setSettings({ ...settings, columnWidths: { ...(settings.columnWidths ?? {}), [i]: px } })}
                objects={treeObjects.filter((o) => !isSystemFile(o.key)).map((o) => ({ ...o, key: `${VROOT}${o.key}` }))}
                prefix={treePrefix}
                onPrefix={goTreePrefix}
                picked={pickedFile ? { ...pickedFile, key: `${VROOT}${pickedFile.key}` } : null}
                onPick={(o) => setPickedFile(o ? { ...o, key: o.key.slice(VROOT.length) } : null)}
                quickLook={quickLook && { ...quickLook, files: quickLook.files.map((o) => ({ ...o, key: `${VROOT}${o.key}` })) }}
                onQuickLook={(q) => openQuickLook(q && { ...q, files: q.files.map((o) => ({ ...o, key: o.key.slice(VROOT.length) })) })}
                onFolderLook={() => spaceQuickLook()}
                urlOf={(o) => mediaUrl(o.key.slice(VROOT.length))}
                kindOf={kindOf}
                kindLabel={KIND_LABEL}
                formatSize={formatSize}
                formatDate={formatDate}
                thumbnailFor={thumbOf}
                folderMeta={metaOf}
                stackView={stackView ?? settings.stackView ?? 'list'}
                renderAction={(o) => starFor(o.key.slice(VROOT.length))}
                moreFacts={(o) => tagFactsFor(o.key.slice(VROOT.length))}
                renderDetails={(o) => detailsFor({ ...o, key: o.key.slice(VROOT.length) })}
                renderFolderPreview={columnFolderInfo ? (level, width) => {
                  const real = unroot(level)
                  if (!real || (VROOT && real === level)) return null
                  return <FolderPreview key={real} path={real} objects={objects} width={width} formatDate={formatDate} action={starFor(real)} moreFacts={tagFactsFor(real)} details={detailsFor(real)} />
                } : undefined}
                renderPreview={(o) => {
                  const real = { ...o, key: o.key.slice(VROOT.length) }
                  const poster = posterFor(real.key, keySet)
                  return <MediaViewer variant="inline" file={real} url={mediaUrl(real.key)} poster={poster ? mediaUrl(poster) : undefined} frame={previewFrame} kindOf={kindOf} kindLabel={KIND_LABEL} />
                }}
                onRowContextMenu={(e, payload) => { const real = { ...payload, path: unroot(payload.path), ...(payload.o && { o: { ...payload.o, key: unroot(payload.o.key) } }) }; if (real.type === 'file' && real.o) fileMenu(e, real.o); else menu.openAt(e, real) }}
                dragFor={dragFor ? (path) => dragFor(unroot(path)) : undefined}
                onDropFiles={dropFilesTo ? (files, path) => { if (!VROOT || path.startsWith(VROOT)) dropFilesTo(unroot(path))(files) } : undefined}
                selectedKeys={VROOT ? new Set([...rowSelection].map((k) => `${VROOT}${k}`)) : rowSelection}
                onSelectKeys={(keys, additive) => { marqueeSelect(keys.map(unroot), additive); if (!additive && keys.length === 1) selectAnchorRef.current = unroot(keys[0]) }}
                onSelectClick={(key, e, keys) => selectRow(unroot(key), e, keys.map(unroot))}
                folderIcon={(path) => (!single && path.startsWith(`${ROOT}/`) && path.slice(ROOT.length + 1).split('/').filter(Boolean).length === 1 ? 'database' : 'folder-solid')}
                partition={(objs, level) => {
                  if (!single) {
                    if (level === '') return { folders: [`${ROOT}/`], files: [] }
                    if (level === `${ROOT}/`) return { folders: (buckets.length ? buckets : [bucketMeta]).map((b) => `${b.label || 'bucket'}/`), files: [] }
                  }
                  const live = partition(objs, level)
                  const baked = treeFolders(level.slice(VROOT.length))
                  return { folders: [...new Set([...baked, ...live.folders])].sort(), files: live.files }
                }}
              />
            </div>
          ) : (
            <div ref={viewRef} className="flex flex-col gap-2" style={{ height: colH }}>
            {rowCols && (
              <RowHeader sortBy={settings.sortBy} sortDir={settings.sortDir} width={showRowPreview ? `calc(100% - ${previewWidth}px)` : '100%'}
                cols={rowCols}
                onResize={(key, px) => setSettings({ ...settings, rowColumnWidths: { ...rowColWidths(settings), [key]: px } })}
                onSort={(sortBy, sortDir) => setSettings({ ...settings, sortBy, sortDir })} />
            )}
            <div className="kol-media-well relative border rounded flex overflow-hidden flex-1 min-h-0"
              style={{ borderColor: 'var(--kol-column-browser-edge, var(--kol-oq-08))', borderWidth: 'var(--kol-column-browser-edge-w, 1px)', backgroundColor: 'var(--kol-column-browser-ground)' }}>
            <div className={`flex-1 min-w-0 flex flex-col${showRowPreview ? ' border-r' : ''}`} style={{ borderColor: 'var(--kol-oq-08)' }}>
            <ul ref={rowsMarquee.ref} {...rowsMarquee.props}
            onClick={(e) => { if (!e.target.closest('[data-marquee-key]')) { setRowSelection(new Set()); setPickedFile(null); setPickedFolder(null); setPickedBucket(null) } }}
            className="relative kol-column-browser-column kol-row-browser flex-1 min-w-0 flex flex-col overflow-y-auto"
              onContextMenu={titleLevel ? undefined : (e) => menu.openAt(e, { type: 'level', path: prefix })}
              onDragOver={(e) => {
                const files = dropFilesTo && isFileDrag(e)
                const d = !isFileDrag(e) && dragFor?.(prefix)
                if (!files && !d?.canDrop(prefix)) return
                e.preventDefault()
                e.currentTarget.dataset.dropOver = '1'
              }}
              onDragLeave={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) delete e.currentTarget.dataset.dropOver }}
              onDropCapture={(e) => { delete e.currentTarget.dataset.dropOver }}
              onDrop={(e) => {
                if (dropFilesTo && isFileDrag(e)) { e.preventDefault(); dropFilesTo(prefix)(e.dataTransfer.files); return }
                const d = !isFileDrag(e) && dragFor?.(prefix)
                if (!d?.canDrop(prefix)) return
                e.preventDefault()
                d.onDrop(prefix)
              }}>
              {rowsMarquee.rect && <div className="kol-marquee" style={rowsMarquee.rect} />}
            {titleLevel ? rootItems.map((it) => (
                <FolderRow key={it.key} name={it.name} icon={it.icon} cols={rowCols}
                  selected={pickedBucket === it.key}
                  onClick={(e) => { e.stopPropagation(); setPickedBucket(it.key) }} onDoubleClick={it.open} />
              )) : <>
            {rowLevel('', treeObjects).folders.map((f) => {
                const path = f
                const open = rowsExpanded.has(path)
                const order = visibleRowOrder(treeObjects)
                return (
                  <Fragment key={f}>
                    <FolderRow
                      name={f} expanded={open}
                      markKey={path}
                      selected={rowSelection.has(path) || pickedFolder === path}
                      current={prefix === path}
                      onContextMenu={(e) => menu.openAt(e, { type: 'folder', path, targets: targetsFor(path) })}
                      drag={dragFor?.(path)}
                      dropFiles={dropFilesTo?.(path)}
                      meta={metaOf(path) || undefined}
                      cols={rowCols}
                      onToggle={() => toggleRow(path)}
                      onClick={(e) => { if (!selectRow(path, e, order)) rowPickFolder(path) }}
                      onDoubleClick={() => goFolder(path)}
                    />
                    {open && <RowSubtree
                      level={path} depth={1} rowLevel={(lvl) => rowLevel(lvl, treeObjects)} expanded={rowsExpanded}
                      onToggle={toggleRow}
                      onOpenFolder={goFolder} onPickFolder={rowPickFolder} onPickFile={rowPickFile}
                      onOpenFile={(o) => { const lvl = rowLevel(o.key.slice(0, o.key.lastIndexOf('/') + 1), treeObjects).files; openQuickLook({ files: lvl, index: Math.max(0, lvl.findIndex((f) => f.key === o.key)) }) }}
                      selectRow={selectRow} order={order} selectedKeys={rowSelection}
                      onRowContextMenu={(e, payload) => (payload.type === 'file' && payload.o ? fileMenu(e, payload.o) : menu.openAt(e, payload))} dragFor={dragFor} dropFilesTo={dropFilesTo}
                      formatDate={formatDate} folderMeta={metaOf} thumbnailFor={thumbOf} cols={rowCols}
                      pickedKey={pickedFolder ?? pickedFile?.key ?? null} currentKey={prefix}
                    />}
                  </Fragment>
                )
              })}
              {rowLevel('', treeObjects).files.map((o) => (
                <FileRow key={o.key} o={o} formatDate={formatDate} thumb={thumbOf(o)} cols={rowCols}
                  selected={rowSelection.has(o.key) || pickedFile?.key === o.key}
                  onDoubleClick={() => { const lvl = rowLevel('', treeObjects).files; openQuickLook({ files: lvl, index: Math.max(0, lvl.findIndex((f) => f.key === o.key)) }) }}
                  onContextMenu={(e) => fileMenu(e, o)}
                  drag={dragFor?.(o.key)}
                  onClick={(e) => {
                    if (!selectRow(o.key, e, visibleRowOrder(treeObjects))) rowPickFile(o)
                  }} />
              ))}
              </>}
            </ul>
            </div>
            {showRowPreview && previewPane()}
            </div>
            </div>
          )
    )
  }

  const tileSize = settings.tileSize ?? 180
  const rowSize = settings.rowSize ?? 'md'
  const RAMP = ['xs', 'sm', 'md', 'lg']
  const rowSlider = (
    <ControlSlider length={128} min={0} max={RAMP.length - 1} step={1} value={Math.max(0, RAMP.indexOf(rowSize))} onChange={(v) => setSettings({ ...settings, rowSize: RAMP[v] })} aria-label="Row size" />
  )
  const sizeSlider = (
    <ControlSlider length={128} min={100} max={360} step={20} value={tileSize} onChange={(v) => setSettings({ ...settings, tileSize: v })} aria-label="Tile size" />
  )
  const wallPane = (files, hits = false) => (
    <div ref={viewRef} className="flex flex-col gap-2" style={{ height: colH }}>
    <div className="kol-media-well relative border rounded flex overflow-hidden flex-1 min-h-0" style={{ borderColor: 'var(--kol-column-browser-edge, var(--kol-oq-08))', borderWidth: 'var(--kol-column-browser-edge-w, 1px)', backgroundColor: 'var(--kol-column-browser-ground)' }}>
    <div ref={gridMarquee.ref} {...gridMarquee.props}
      className={`relative flex-1 min-w-0 overflow-y-auto p-4${showGridPreview ? ' border-r' : ''}`} style={{ borderColor: 'var(--kol-oq-08)' }}
      onContextMenu={titleLevel ? undefined : (e) => menu.openAt(e, { type: 'level', path: prefix })}
      onClick={(e) => { if (!e.target.closest('[data-marquee-key]')) { setRowSelection(new Set()); setPickedFile(null); setPickedFolder(null); setPickedBucket(null) } }}>
    {gridMarquee.rect && <div className="kol-marquee" style={gridMarquee.rect} />}
    {titleLevel && !hits ? (
      <div className="grid gap-x-3 gap-y-5" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${tileSize}px, 1fr))` }}>
        {rootItems.map((it) => (
          <MediaTile key={it.key} preview={<IconLoader name={it.icon} size="100%" className="text-oq-48" />} name={it.name}
            selected={pickedBucket === it.key}
            onClick={(e) => { e.stopPropagation(); setPickedBucket(it.key) }} onDoubleClick={it.open} />
        ))}
      </div>
    ) : <WallBody files={files} layout={hits && !isWall ? 'list' : 'grid'} tiles="media" cardMin={tileSize} onSorted={(list) => { gridOrderRef.current = list }}
      folders={settings.flat || smartMatches || hits ? [] : folders.map((f) => prefix + f)}
      {...(hits && { renderName: (o) => o.key })}
      onOpenFolder={goFolder}
      onPickFolder={(path, e) => { if (selectRow(path, e, [...folders.map((f) => prefix + f), ...files.map((f) => f.key)])) return; rowPickFolder(path) }}
      onFolderContextMenu={(e, path) => menu.openAt(e, { type: 'folder', path, targets: targetsFor(path) })}
      onBackgroundClick={() => { setRowSelection(new Set()); setPickedFile(null); setPickedFolder(null); setPickedBucket(null) }}
      sortBy={settings.sortBy} sortDir={settings.sortDir}
      pageSize={settings.pageSize} listId={`${prefix}|${view}|${settings.flat}|${refreshKey}|${bucketMeta.id}`}
      mediaUrl={mediaUrl} downloadUrl={downloadUrl} keySet={keySet} videoPreview={settings.videoPreview} formatDate={formatDate}
      selected={rowSelection} onPick={(o, e, keys) => {
        if (selectRow(o.key, e, keys)) return
        setPickedFolder(null); setPickedFile(o)
      }}
      onOpen={(o, files) => openQuickLook({ files, index: Math.max(0, files.findIndex((f) => f.key === o.key)) })}
      onContextMenu={fileMenu} />}
    </div>
    {showGridPreview && previewPane()}
    </div>
    </div>
  )

  const searchResults = rankMedia(objects, searchQuery, { limit: 50 }).map((o) => ({
    id: o.key,
    label: o.displayName ?? o.key.split('/').pop(),
    hint: stampOf(o),
    group: KIND_LABEL[kindOf(o)] || 'File',
    tab: kindOf(o),
  }))
  const kindCount = (k) => objects.reduce((n, o) => n + (kindOf(o) === k ? 1 : 0), 0)
  const searchTabs = [{ id: 'all', label: 'All' }, ...KINDS.filter((k) => kindCount(k) > 0).sort((a, b) => kindCount(b) - kindCount(a)).slice(0, 3).map((k) => ({ id: k, label: KIND_LABEL[k] || k }))]
  const openFolder = (path) => { setAppRoot(false); goFolder(path) }
  const leafOf = (path) => path.replace(/\/$/, '').split('/').pop()
  const folderStamp = (path) => { const t = objects.reduce((m, o) => { const d = o.modified ?? o.uploaded; return o.key.startsWith(path) && d && d > m ? d : m }, ''); return t ? dateLine('Edited', t) : undefined }
  const defaultSuggestions = [
    ...Object.keys(folderRows ?? {}).filter((p) => folderRows[p]?.favourite).sort()
      .map((p) => ({ id: p, label: leafOf(p), hint: folderStamp(p), group: 'Favourites', icon: 'folder-solid', run: () => openFolder(p) })),
    ...objects.filter((o) => o.favourite && !isSystemFile(o.key))
      .map((o) => ({ id: o.key, label: leafOf(o.key), hint: stampOf(o), group: 'Favourites', icon: 'file' })),
    ...smartFolders.map((sf) => ({ id: `smart:${sf.id}`, label: sf.name, group: 'Smart folders', icon: 'folder-solid', run: () => setActiveSmart(sf.id) })),
    ...[...new Set([...treeFolders(''), ...partition(objects.filter((o) => !isSystemFile(o.key)), '').folders])].sort()
      .map((f) => ({ id: f, label: leafOf(f), hint: folderStamp(f), group: 'Folders', icon: 'folder-solid', run: () => openFolder(f) })),
    ...searchTabs.slice(1).flatMap((t) => objects.filter((o) => kindOf(o) === t.id && !isSystemFile(o.key))
      .sort((a, b) => String(b.modified ?? b.uploaded ?? '').localeCompare(String(a.modified ?? a.uploaded ?? ''))).slice(0, 50)
      .map((o) => ({ id: o.key, label: leafOf(o.key), hint: stampOf(o), group: t.label, tab: t.id, tabOnly: true, icon: 'file' }))),
  ]
  const suggestions = typeof searchSuggestions === 'function' ? searchSuggestions(defaultSuggestions) : (searchSuggestions ?? defaultSuggestions)
  const jumpTo = (key) => {
    const o = objects.find((x) => x.key === key)
    setSearchOpen(false); setSearchQuery('')
    if (!o) return
    setAppRoot(false)
    setPrefix(o.key.slice(0, o.key.lastIndexOf('/') + 1))
    pickFile(o)
  }

  const smartMatches = activeSmartFolder ? objects.filter((o) => {
    const q = activeSmartFolder.query ?? {}
    if (isSystemFile(o.key)) return false
    if ((q.tags ?? []).some((t) => !(o.tags ?? []).includes(t))) return false
    if ((q.kinds ?? []).length && !q.kinds.includes(kindOf(o))) return false
    if (q.text && !filterMedia([o], q.text).length) return false
    return true
  }).map((o) => ({ ...o, kind: kindOf(o), poster: posterFor(o.key, keySet), displayKey: o.displayName ?? o.key })) : null
  const body = (filtered) => (smartMatches
    ? wallPane(filtered ?? smartMatches)
    : filtered && barQuery.trim() ? wallPane(filtered, true)
    : isWall
      ? wallPane(filtered ?? wallFiles)
      : treeBody(filtered ? new Set(filtered.map((f) => f.key)) : null))

  const tools = (
    <div className="hidden desk:flex items-center gap-4">
      <ButtonGroup variant="icons" className="kol-media-tools" options={[
        { icon: 'filter', ariaLabel: 'Filter', pressed: filtersOn, onPress: () => setSettings({ ...settings, filters: !filtersOn }) },
        { icon: 'search', ariaLabel: 'Search', dividerBefore: true, onPress: () => setSearchOpen(true) },
        ...(onMedia ? [{ icon: 'image', ariaLabel: 'Media', dividerBefore: true, onPress: onMedia }] : []),
      ]} />
      <Divider variant="vertical" />
      <ToggleGroup className="kol-media-views" ariaLabel="View" value={view} onChange={setView}
        options={VIEW_OPTIONS.map((o) => ({ value: o.value, icon: o.icon, ariaLabel: o.label }))} />
    </div>
  )
  const settingsPress = onOpenSettings === false ? null : onOpenSettings ?? (() => setSettingsOpen(true))
  const trashPress = trash ? () => setTrashOpen(true) : undefined
  const pickBucket = (v) => { if (v === 'all') goTitleRoot(); else { setAppRoot(false); switchBucket(v) } }
  const viewMenu = [
    STACK_VIEW_OPTIONS.map((opt) => ({ label: opt.label, icon: opt.icon, checked: (settings.stackView ?? 'list') === opt.value,
      onClick: () => setSettings({ ...settings, stackView: opt.value }) })),
    SORT_OPTIONS.map((opt) => {
      const on = (settings.sortBy ?? 'name') === opt.value
      return { label: opt.label, checked: on, trailing: on ? (settings.sortDir === 'desc' ? 'arrow-up' : 'arrow-down') : undefined,
        onClick: () => setSettings({ ...settings, sortBy: opt.value, sortDir: on && settings.sortDir !== 'desc' ? 'desc' : 'asc' }) }
    }),
    ...(onKinds ? [[{ label: 'File formats', onClick: onKinds }]] : []),
  ]
  const headParts = () => {
    const options = bucketOptions(buckets, title)
    const up = treePrefix.split('/').filter(Boolean).slice(0, -1)
    const back = single ? !!prefix : !atTitleRoot
    return {
      pick: options.length ? { name: 'Buckets', value: atTitleRoot ? 'all' : bucketMeta.id, options: options.map((o) => ({ icon: 'database', ...o })), onChange: pickBucket } : undefined,
      search: { value: query, onChange: (e) => setQuery(e.target.value ?? ''), onClear: () => setQuery(''), placeholder: searchPlaceholder },
      list: {
        title: up.at(-1) ?? (single && !prefix ? label : 'All files'),
        onBack: back ? () => goTreePrefix(up.map((s) => `${s}/`).join('')) : undefined,
        moreLabel: 'View and sort', menu: viewMenu,
      },
      end: <><HeaderEnd phone bucketMeta={bucketMeta} writable={writable} headerActions={headerActions} onTrash={trashPress} />{headerTrailing}</>,
      onSettings: settingsPress ?? undefined,
    }
  }
  if (failed) return phonePage({ ...headParts(), children: failed })
  const surface = (
    <div ref={pageRef} {...press} data-density={phone ? 'phone' : undefined} className={`kol-media-library flex flex-col ${phone ? 'gap-3!' : 'gap-6'} ${className}`.trim()}>
    <RowSize.Provider value={rowSize}>
      {chrome && !finding && !phonePage && (
      <LibraryHeader phone={phone} titled={!framed && (titled || !phone)} title={title} mark={mark} buckets={buckets} bucketId={bucketMeta.id} appRoot={atTitleRoot} bucketMeta={bucketMeta} writable={writable} headerActions={headerActions} headerTrailing={headerTrailing} onClose={onHeaderClose} onTrash={trashPress}
        onHome={goTitleRoot}
        onBucket={pickBucket}
        onSettings={settingsPress} />
      )}

      {banner}

      <div className="flex flex-col gap-3">
        {(chrome ? !phone : outlets?.crumbs) && !finding && ((row) => (chrome ? row : createPortal(row, outlets.crumbs)))(
        <div className="flex items-center justify-between gap-4">
          <div className="kol-media-crumbs flex desk:hidden items-center gap-[var(--kol-media-crumb-gap,0.5rem)] kol-mono-12 min-w-0">
            <button className={crumbCls(atTitleRoot && !atTop)} onClick={single ? goTitleRoot : goTop}>{ROOT}</button>
            {!atTitleRoot && bucketMeta.id && crumbs.length > 1 && (
              <><span className="text-oq-32">/</span><span className="text-oq-32">…</span></>
            )}
            {!atTitleRoot && bucketMeta.id && (
              <span className="flex items-center gap-[var(--kol-media-crumb-gap,0.5rem)] min-w-0">
                <span className="text-oq-32">/</span>
                <button
                  className={`${crumbCls(true)} truncate`}
                  onClick={() => goFolder(crumbs.length ? crumbs.join('/') + '/' : '')}
                >
                  {(crumbs[crumbs.length - 1] ?? label)}
                </button>
              </span>
            )}
          </div>
          <div className="hidden min-w-0 desk:block"><Breadcrumb items={[
            { label: ROOT, onPress: single ? goTitleRoot : goTop },
            ...(titleLevel && !atTop && pickedBucket && rootItems.some((it) => it.key === pickedBucket) ? [{ label: rootItems.find((it) => it.key === pickedBucket).name }] : []),
            ...(!atTitleRoot && bucketMeta.id ? [crumbs.length === 0 && !pickedFile && !pickedFolder
              ? { label: <CopyCrumb label={label} path={fullPath()} /> }
              : { label, onPress: () => goFolder('') }] : []),
            ...(!atTitleRoot ? crumbs.map((seg, i) => {
              const to = crumbs.slice(0, i + 1).join('/') + '/'
              return i === crumbs.length - 1 && !pickedFile && !pickedFolder
                ? { label: <CopyCrumb label={seg} path={fullPath()} /> }
                : { label: seg, onPress: () => goFolder(to) }
            }) : []),
            ...(pickedFile && pickedFile.key.startsWith(prefix) ? [{ label: <CopyCrumb label={pickedFile.key.slice(prefix.length)} path={fullPath(pickedFile.key.slice(prefix.length))} /> }] : []),
            ...(!pickedFile && pickedFolder && pickedFolder !== prefix && pickedFolder.startsWith(prefix) ? [{ label: <CopyCrumb label={pickedFolder.slice(prefix.length).replace(/\/$/, '')} path={fullPath(pickedFolder.slice(prefix.length).replace(/\/$/, ''))} /> }] : []),
          ]} /></div>
          {chrome && tools}
        </div>
        )}

        {chrome && !phonePage && (
        <div className="flex desk:hidden items-center gap-2">
          <Input type="search" value={query} onChange={(e) => setQuery(e.target.value ?? '')} onClear={() => setQuery('')} onFocus={() => setSearching(true)} placeholder={searchPlaceholder} className="flex-1 min-w-0" />
          {finding
            ? <Button variant="ghost" radius="full" iconOnly="x" aria-label="Close search" onClick={() => { setQuery(''); setSearching(false) }} className="shrink-0 bg-[var(--kol-ui-field)]" />
            : (
              <Menu aria-label="View and sort" align="end" size="lg" rootClassName="inline-flex shrink-0"
                trigger={({ props }) => <Button variant="ghost" iconOnly="more" aria-label="View and sort" className="bg-[var(--kol-ui-field)]" {...props} />}
                groups={viewMenu} />
            )}
        </div>
        )}

        {searchOpen && (
          <CommandOverlay
            open
            onClose={() => { setSearchOpen(false); setSearchQuery('') }}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            placeholder={searchPlaceholder}
            results={searchResults}
            size="md"
            tabs={searchTabs.length > 2 ? searchTabs : undefined}
            onExpand={() => searchResults[0] && jumpTo(searchResults[0].id)}
            onSelect={(item) => (item.run ? item.run() : jumpTo(item.id))}
            suggestions={suggestions}
            enterLabel="Go to file"
            onOpenResults={(q) => { setSettings({ ...settings, filters: true }); setBarQuery(q) }}
          />
        )}
        {infoFor && (infoFor === ROOT_KEY ? (
          <FullscreenOverlay open onClose={() => setInfoFor(null)} closeButton={false} scrim>
            {previewRoot && (
              <QuickLookFrame title={previewRoot.name} onClose={() => setInfoFor(null)}>
                <InfoBody icon={previewRoot.icon} name={previewRoot.name} general={previewRoot.facts} />
              </QuickLookFrame>
            )}
          </FullscreenOverlay>
        ) : (
          <GetInfoModal path={infoFor} objects={objects} where={bucketMeta.label || 'bucket'} onClose={() => setInfoFor(null)} formatDate={formatDate}
            tags={(canTag || tagsOf(infoFor).length > 0) && <TagEditor tags={tagsOf(infoFor)} suggestions={allTags} onChange={canTag ? (next) => saveTags(infoFor, next) : undefined} />}
            mediaUrl={mediaUrl} downloadUrl={downloadUrl} hasUrl={hasUrl} keySet={keySet} />
        ))}
        {quickLook && (
          <MediaInspector files={quickLook.files} index={quickLook.index} onClose={closeQuickLook} mediaUrl={mediaUrl} downloadUrl={downloadUrl} hasUrl={hasUrl} keySet={keySet} showNav={rowSelection.size > 1}
            onEdit={canEdit ? (f) => { closeQuickLook(); openEditor(f) } : undefined}
            onPrev={() => stepQuickLook(-1)} onNext={() => stepQuickLook(1)} />
        )}
        {editing?.mode === 'edit' && (
          <FileEditorHost o={editing.o} client={client} bucket={bucketKey} onClose={() => setEditing(null)} onSaved={afterEdit} assets={attachables} />
        )}
        {editing?.mode === 'new' && (
          <DocumentEditor mode="new" folder={editing.folder} draft={{ bucket: bucketKey, key: `${editing.folder}.new-document` }} assets={attachables}
            onCreate={createDocument} onClose={() => setEditing(null)} />
        )}
        {settingsOpen && (
          <MediaSettings bucketMeta={bucketMeta} settings={settings} profile={profile} onChange={setSettings} onReset={() => setSettings(null)} onClose={() => setSettingsOpen(false)} settingsFooter={settingsFooter} />
        )}
        {trashOpen && trash && (
          <TrashPanel trash={trash} onClose={() => setTrashOpen(false)} run={runAction} confirm={modal.confirm} />
        )}

        {chrome && canSmart && (smartFolders.length > 0 || canWrite) && !atTitleRoot && (
          <div className="flex flex-wrap items-center gap-2">
            <span className={`kol-mono-12 ${phone ? 'text-oq-64' : 'text-meta'}`}>Smart folders</span>
            {smartFolders.map((sf) => (
              <span key={sf.id} className="inline-flex items-center">
                <Toggle size="xs" pressed={activeSmart === sf.id} onChange={() => setActiveSmart((a) => (a === sf.id ? null : sf.id))}>{sf.name}</Toggle>
                {canWrite && <Button variant="ghost" iconOnly="x" aria-label={`Remove ${sf.name}`} onClick={() => deleteSmart(sf)} />}
              </span>
            ))}
            {canWrite && <Button variant="ghost" size="xs" iconLeft="plus" onClick={saveSmart}>New smart folder</Button>}
          </div>
        )}
        {filtersOn ? (
          <ContentFilters
            items={filterItemsFav}
            title="Files"
            totalCount={filterItems.length}
            searchKeys={['displayKey']}
            searchValue={barQuery}
            onSearchChange={setBarQuery}
            filterGroups={[{ label: 'Kind', key: 'kind', values: filterKinds }, ...(filterTags.length ? [{ label: 'Tags', key: 'tags', values: filterTags }] : []), ...(anyStarred ? [{ label: 'Favourites', key: 'starred', values: ['favourite'] }] : [])]}
            mutuallyExclusiveFilters={['kind']}
            filtersOpen
            onFiltersOpenChange={(open) => { if (!open) setSettings({ ...settings, filters: false }) }}
            renderItem={(filtered) => body(filtered)}
          />
        ) : body(null)}

        {(() => {
          const titleRoot = atTitleRoot && !single
          const shown = showCount || !chrome
          const count = titleRoot ? (
            <Slot as="p" name="count" className="kol-media-count kol-mono-12 text-meta" hidden={!shown}>
            {atTop ? '1 folder' : `${bucketList.length} ${bucketList.length === 1 ? 'bucket' : 'buckets'}`}
            {folderTree && `, ${Object.values(folderTree).reduce((n, t) => n + (t.files ?? 0), 0)} files, ${formatSize(Object.values(folderTree).reduce((n, t) => n + (t.bytes ?? 0), 0))}`}
            </Slot>
          ) : isWall ? (
            <Slot name="count" className="kol-media-count kol-mono-12 text-meta" hidden={!shown}>
              <FolderCount folders={settings.flat ? 0 : folders.length} files={wallFiles.length} bytes={wallFiles.reduce((n, o) => n + (o.size ?? 0), 0)} />
            </Slot>
          ) : shown ? (
            <Slot name="count" className={`${chrome ? 'kol-media-foot ' : ''}kol-media-count kol-mono-12 text-meta`}>
              <FolderCount folders={folders.length} files={rawFiles.length} bytes={totalBytes}
                scope={!prefix && rawFiles.length !== bucketFiles ? { label: 'bucket', files: bucketFiles, bytes: bucketBytes }
                  : prefix && scoped.length !== levelFiles.length ? { label: `in ${crumbs.at(-1)}`, files: scoped.length, bytes: scoped.reduce((n, o) => n + (o.size || 0), 0) } : undefined}
                note={systemCount > 0 ? `${systemCount} system files hidden` : undefined} />
            </Slot>
          ) : null
          const size = isWall ? <SizeFold label="Tile size">{sizeSlider}</SizeFold> : !phone ? <SizeFold>{rowSlider}</SizeFold> : null
          if (!chrome) return (
            <>
              {outlets?.count && createPortal(count, outlets.count)}
              {outlets?.size && createPortal(size, outlets.size)}
              {outlets?.search && createPortal(<Button size="xs" variant="ghost" iconOnly="search" aria-label="Search" onClick={() => setSearchOpen(true)} />, outlets.search)}
            </>
          )
          return titleRoot || isWall ? <div className="kol-media-foot flex items-center justify-between gap-4 h-4">{count}{size}</div> : count
        })()}
        {void onOpen}

        {(() => { const fa = canWrite ? fileActions : {}; return (
          <ContextMenu menu={menu}>
            {(target) => {
              if (!target) return null
              const isFolder = target.type === 'folder'
              const isLevel = target.type === 'level'
              const many = (target.targets ?? []).length > 1 ? target.targets : null
              const custom = (fa.items ?? []).filter((it) => !it.when || it.when(target))
              const g = (name) => <IconLoader name={name} size={14} />
              const row = (key, icon, label, onClick, more) => ({ key, rowClass: null, iconLeft: icon ? g(icon) : undefined, label, onClick, ...more })
              const rule = (key) => ({ divider: true, key })
              const customItems = custom.length > 0 ? [rule('dc'), ...custom.map((it) => row(it.label, it.icon, it.label, () => runAction(() => it.run(target))))] : []
              if (many) {
                return (
                  <MenuList dividerClassName="my-1" items={[
                    row('n', null, `${many.length} selected`, undefined, { disabled: true }),
                    rule('d0'),
                    ...(fa.move ? [row('move', 'arrow-right', `Move ${many.length} to…`, () => doBatch(many, 'move', 'Move'))] : []),
                    ...(hasUrl && many.every((p) => !p.endsWith('/')) ? [
                      row('copy', 'copy', `Copy ${many.length} URLs`, () => doCopyUrl(many)),
                      row('download', 'download', `Download ${many.length}`, () => doDownload(many)),
                      ...(canTag ? [row('tags', 'hash-01', `Add tags to ${many.length}…`, () => doTags(many))] : []),
                    ] : []),
                    ...(fa.remove ? [row('remove', 'trash', `Delete ${many.length}`, () => doBatch(many, 'remove', 'Delete'))] : []),
                    ...customItems,
                  ]} />
                )
              }
              const qlFile = onPickFile && target.type === 'file' ? objects.find((o) => o.key === target.path) : null
              const insFile = onInsert && target.type === 'file' ? (objects.find((o) => o.key === target.path) ?? target.o) : null
              const into = isFolder ? target.path : (isLevel ? target.path : prefix)
              const leaf = target.path.replace(/\/$/, '').split('/').pop()
              return (
                <MenuList dividerClassName="my-1" items={[
                  ...(insFile && (!canInsert || canInsert(insFile)) ? [row('insert', insertIcon, insertLabel, () => onInsert(insFile)), rule('d1')] : []),
                  ...(qlFile ? [row('ql', 'eye-on', 'Quick Look', () => openQuickLook({ files: [qlFile], index: 0 })), rule('d2')] : []),
                  ...(fa.createFolder ? [row('folder', 'folder', `New folder${isFolder ? ` in ${leaf}` : ''}`, () => doCreateFolder(into))] : []),
                  ...(canNewDoc ? [row('doc', 'file', 'New document…', () => newDocument(into))] : fa.createFile ? [row('file', 'file', 'New file', () => doCreateFile(into))] : []),
                  ...(dropFilesTo && !(target.type === 'file') ? [row('upload', 'upload', isFolder ? `Upload into ${leaf}…` : 'Upload here…', () => doUpload(target.path))] : []),
                  ...(!isLevel ? [rule('d3')] : []),
                  ...(!isLevel && fa.rename ? [row('rename', 'edit', 'Rename', () => doRename(target.path, isFolder))] : []),
                  ...(!isLevel && fa.move ? [row('moveto', 'arrow-right', 'Move to…', () => doMove(target.path))] : []),
                  ...(hasUrl && !isLevel ? [row('url', 'copy', 'Copy URL', () => doCopyUrl([target.path]))] : []),
                  ...(hasUrl && target.type === 'file' ? [row('dl', 'download', 'Download', () => doDownload([target.path]))] : []),
                  ...(!isLevel && canTag ? [row('tags', 'hash-01', 'Tags…', () => doTags([target.path]))] : []),
                  ...(!isLevel && canFavourite ? [row('fav', isFavourite(target.path) ? 'star-solid' : 'star', isFavourite(target.path) ? 'Remove from favourites' : 'Add to favourites', () => toggleFavourite(target.path))] : []),
                  ...(target.type === 'file' && canEdit && editKindOf(target.o ?? { key: target.path }) ? [row('edit', 'edit', 'Edit', () => openEditor(objects.find((o) => o.key === target.path) ?? { key: target.path }))] : []),
                  ...(!isLevel && fa.remove ? [rule('d4'), row('delete', 'trash', 'Delete', () => doDelete(target.path, isFolder))] : []),
                  ...customItems,
                ]} />
              )
            }}
          </ContextMenu>
        ) })()}
        {busyAction && <span className="sr-only" role="status">Working…</span>}

        {chrome && tabs?.length > 0 && (
          <PhoneTabs tabs={tabs} value={activeTab} onChange={onTabChange} />
        )}
      </div>
    </RowSize.Provider>
    </div>
  )
  return phonePage ? phonePage({ ...headParts(), children: surface }) : surface
}

const DOC_KINDS = new Set(['markdown', 'json', 'yaml', 'text', 'code'])

const DOC_PAGE_W = 720
const CODE_PAGE_W = 460
const pageWidthFor = (kind) => (kind === 'markdown' || kind === 'text' ? DOC_PAGE_W : CODE_PAGE_W)
const DOC_ZOOM_MIN = 0.18
const DOC_ZOOM_MAX = 0.6

function DocThumb({ children, className, onClick, pageWidth = DOC_PAGE_W }) {
  const box = useRef(null)
  const [zoom, setZoom] = useState(null)
  useEffect(() => {
    const el = box.current
    if (!el || typeof ResizeObserver === 'undefined') return undefined
    const measure = () => {
      const w = el.getBoundingClientRect().width
      if (!w) return
      setZoom(Math.min(DOC_ZOOM_MAX, Math.max(DOC_ZOOM_MIN, Math.round((w / pageWidth) * 100) / 100)))
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [pageWidth])
  return (
    <div ref={box} className={className} onClick={onClick} style={zoom ? { '--kol-thumb-zoom': zoom } : undefined}>
      {children}
    </div>
  )
}

export function WallBody({
  files, layout = 'list', sortBy = 'name', sortDir = 'asc', pageSize = 200, listId = '', cardMin = 260,
  mediaUrl, downloadUrl, keySet, videoPreview, formatDate = defaultFormatDate,
  selected, selectMode = false, onToggleSelect, onSorted, onContextMenu, onPick,
  folders = [], onOpenFolder, onPickFolder, onFolderContextMenu,
  onOpen,
  renderName = (o) => o.displayKey?.split('/').pop() ?? o.key.split('/').pop(),
  renderActions,
  tiles = 'card',
  marquee, onBackgroundClick,
}) {
  const PAGE = pageSize || Infinity
  const [visible, setVisible] = useState(PAGE)
  const [lastListId, setLastListId] = useState(listId)
  const [lightboxIndex, setLightboxIndex] = useState(null)
  if (listId !== lastListId) { setLastListId(listId); setVisible(PAGE) }
  if (layout === 'off') return null

  const renderThumb = (o, onClick) => {
    const kind = kindOf(o)
    const poster = (isVideo(o.contentType) || kind === 'playlist') ? posterFor(o.key, keySet) : null
    const imgSrc = isImage(o.contentType) ? mediaUrl(o.key) : poster && videoPreview !== 'none' ? mediaUrl(poster) : null
    if (imgSrc) return <img src={imgSrc} alt="" loading="lazy" className={onClick ? 'cursor-zoom-in' : undefined} onClick={onClick || undefined} />
    if (isVideo(o.contentType) && videoPreview === 'none') {
      return (
        <div className={`w-full h-full flex items-center justify-center bg-ui-field overflow-hidden${onClick ? ' cursor-zoom-in' : ''}`} onClick={onClick || undefined}>
          <span className="kol-mono-12 text-meta">video</span>
        </div>
      )
    }
    const cls = `kol-media-thumb w-full h-full flex items-center justify-center bg-ui-field overflow-hidden${onClick ? ' cursor-zoom-in' : ''}`
    const preview = <KindPreview o={o} fit="tile" urlOf={(x) => mediaUrl(x.key)} poster={poster ? mediaUrl(poster) : undefined} kindOf={kindOf} kindLabel={KIND_LABEL} />
    if (DOC_KINDS.has(kind)) {
      return <DocThumb className={cls} pageWidth={pageWidthFor(kind)} onClick={onClick || undefined}>{preview}</DocThumb>
    }
    return <div className={cls} onClick={onClick || undefined}>{preview}</div>
  }

  const sorted = sortFiles(files, sortBy, sortDir)
  onSorted?.(sorted)
  const shown = sorted.slice(0, visible)
  const more = sorted.length - shown.length
  const isSelected = (key) => !!selected?.has(key)
  const openAt = (o, idx) => (onOpen ? onOpen(o, sorted) : setLightboxIndex(idx))
  return (
    <div className="flex flex-col gap-3">
      {sorted.length === 0 && !(layout === 'grid' && tiles === 'media' && folders.length) ? null : layout !== 'grid' ? (
        <div className="flex flex-col">
          {shown.map((o, idx) => (
            <ContentRow key={o.key} variant="default" media={renderThumb(o, null)} title={renderName(o)} date={formatDate(o.uploaded)} size={formatSize(o.size)}
              actions={renderActions?.(o, true)} selected={isSelected(o.key)}
              onContextMenu={onContextMenu ? (e) => onContextMenu(e, o) : undefined}
              onDoubleClick={() => openAt(o, idx)}
              onClick={selectMode ? (e) => onToggleSelect?.(idx, o.key, e.shiftKey) : onPick ? (e) => onPick(o, e, sorted.map((f) => f.key)) : undefined} />
          ))}
        </div>
      ) : tiles === 'media' ? (
        <div ref={marquee?.ref} {...marquee?.props} className="relative grid gap-x-3 gap-y-5"
          style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${cardMin}px, 1fr))` }}
          onClick={(e) => { if (!e.target.closest('[data-marquee-key]')) onBackgroundClick?.() }}>
          {marquee?.rect && <div className="kol-marquee" style={marquee.rect} />}
          {folders.map((path) => (
            <MediaTile key={path} markKey={path} preview={<IconLoader name="folder-solid" size="100%" className="text-oq-48" />}
              name={path.replace(/\/$/, '').split('/').pop()} selected={isSelected(path)}
              onContextMenu={onFolderContextMenu ? (e) => onFolderContextMenu(e, path) : undefined}
              onDoubleClick={() => onOpenFolder?.(path)}
              onClick={onPickFolder ? (e) => onPickFolder(path, e) : undefined} />
          ))}
          {shown.map((o, idx) => (
            <MediaTile key={o.key} markKey={o.key} preview={renderThumb(o, null)} name={renderName(o)} selected={isSelected(o.key)}
              onContextMenu={onContextMenu ? (e) => onContextMenu(e, o) : undefined}
              onDoubleClick={() => openAt(o, idx)}
              onClick={onPick ? (e) => onPick(o, e, sorted.map((f) => f.key)) : undefined} />
          ))}
        </div>
      ) : (
        <div className="grid gap-3" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${cardMin}px, 1fr))` }}>
          {shown.map((o, idx) => (
            <ContentCard key={o.key} variant="default" media={renderThumb(o, null)}
              control={<Button variant="primary" size="md" iconOnly="download" confirmIcon="check" aria-label="Download" href={downloadUrl(o.key)} />}
              controlStart={selectMode ? <Checkbox variant="media" checked={isSelected(o.key)} onChange={() => onToggleSelect?.(idx, o.key, false)} onClick={(e) => e.stopPropagation()} aria-label={`Select ${o.key}`} /> : undefined}
              title={renderName(o)} date={formatDate(o.uploaded)} size={<SizeOrDownload href={downloadUrl(o.key)}>{formatSize(o.size)}</SizeOrDownload>}
              actions={renderActions?.(o)} selected={isSelected(o.key)}
              onContextMenu={onContextMenu ? (e) => onContextMenu(e, o) : undefined}
              onDoubleClick={() => openAt(o, idx)}
              onClick={selectMode ? (e) => onToggleSelect?.(idx, o.key, e.shiftKey) : onPick ? (e) => onPick(o, e, sorted.map((f) => f.key)) : undefined} />
          ))}
        </div>
      )}
      {more > 0 && (
        <button type="button" onClick={() => setVisible((v) => v + PAGE)} className="kol-mono-12 text-meta hover:text-fg-default transition-colors self-start py-2">
          Show {Math.min(more, PAGE)} more · {more} remaining
        </button>
      )}
      {lightboxIndex !== null && !onOpen && (
        <MediaInspector files={sorted} index={lightboxIndex} onClose={() => setLightboxIndex(null)} mediaUrl={mediaUrl} downloadUrl={downloadUrl} keySet={keySet}
          onPrev={() => setLightboxIndex((i) => (i - 1 + sorted.length) % sorted.length)} onNext={() => setLightboxIndex((i) => (i + 1) % sorted.length)} />
      )}
    </div>
  )
}

export function MediaLibraryLibrary({
  client, title = 'MEDIA', mark, bucket, onBucketChange, prefix = '', defaults, settings: settingsProp, onSettingsChange,
  headerActions, headerTrailing, refreshKey, header = true, stats = true, settingsFooter, className = '', banner,
  tabs, activeTab, onTabChange,
  formatDate = defaultFormatDate,
  settingsKey = ',',
  settingsOpen: settingsOpenProp,
  onSettingsOpenChange,
}) {
  const [ownBucket, setOwnBucket] = useState(bucket)
  const bucketId = bucket ?? ownBucket
  const lib = useBucketLibrary({ client, bucket: bucketId, defaults, settings: settingsProp, onSettingsChange, refreshKey })
  const { buckets, bucketMeta, settings, setSettings, objects, setObjects, error, mediaUrl, downloadUrl, writable } = lib
  const modal = useModal()
  const [ownSettingsOpen, setOwnSettingsOpen] = useState(false)
  const settingsOpen = settingsOpenProp ?? ownSettingsOpen
  const setSettingsOpen = (v) => { if (settingsOpenProp == null) setOwnSettingsOpen(v); onSettingsOpenChange?.(v) }
  useHotkey(settingsKey, header, () => setSettingsOpen(!settingsOpen))
  const [editingKey, setEditingKey] = useState(null)
  const [editingValue, setEditingValue] = useState('')
  const [renaming, setRenaming] = useState(false)
  const [selectMode, setSelectMode] = useState(false)
  const [selected, setSelected] = useState(() => new Set())
  const [lastIdx, setLastIdx] = useState(null)
  const [busy, setBusy] = useState(false)
  const sortedRef = useRef([])
  const { flat = true, layout, sortBy, sortDir, pageSize, videoPreview } = { flat: true, ...settings }
  const kinds = new Set(settings.kinds)
  const setFlat = (v) => setSettings({ ...settings, flat: v })
  const setLayout = (v) => setSettings({ ...settings, layout: v })
  const listId = `${prefix}|${flat}|${[...kinds].sort().join(',')}|${pageSize}|${refreshKey}|${bucketMeta.id}`
  const handleSort = (field) => setSettings(sortBy === field ? { ...settings, sortDir: sortDir === 'asc' ? 'desc' : 'asc' } : { ...settings, sortBy: field, sortDir: 'asc' })

  useEffect(() => {
    if (!selectMode) return undefined
    const onKey = (e) => { if (e.key === 'Escape') { setSelectMode(false); setSelected(new Set()); setLastIdx(null) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectMode])

  if (error) return <p className="kol-mono-12 text-ui-error">Error: {error}</p>

  const scoped = prefix ? objects.filter((o) => o.key.startsWith(prefix)) : objects
  const { files: dirFiles } = partition(scoped, prefix)
  const flatFiles = scoped.map((o) => ({ ...o, displayKey: o.displayName ?? (prefix ? o.key.slice(prefix.length) : o.key) }))
  const levelFiles = flat ? flatFiles : dirFiles
  const systemCount = levelFiles.filter((o) => isSystemFile(o.key)).length
  const visibleFiles = kinds.has('system') ? levelFiles : levelFiles.filter((o) => !isSystemFile(o.key))
  const keySet = new Set(objects.map((o) => o.key))
  const grouped = settings.groupVariants ? groupVariants(visibleFiles) : visibleFiles
  const rawFiles = (settings.foldSegments ? groupSegments(grouped) : grouped).map((o) => ({ ...o, kind: kindOf(o), poster: posterFor(o.key, keySet) }))
  const profile = profileOf(objects, rawFiles, systemCount)
  const presentKinds = Object.keys(profile.kinds).sort()
  const files = rawFiles.filter((o) => kinds.has(o.kind))
  const chipKinds = presentKinds.filter((k) => kinds.has(k))
  const totalBytes = rawFiles.reduce((n, o) => n + (o.totalSize ?? o.size ?? 0), 0)

  const handleCopy = (key) => navigator.clipboard.writeText(mediaUrl(key))
  const handleDelete = async (key) => {
    if (!(await modal.confirm(`Delete "${key}"? This cannot be undone.`, { okLabel: 'Delete' }))) return
    try { await client.deleteObject(key); setObjects((prev) => prev.filter((o) => o.key !== key)) } catch (e) { await modal.alert(`Delete failed: ${e.message}`) }
  }
  const startRename = (key) => { setEditingKey(key); setEditingValue(key) }
  const cancelRename = () => { setEditingKey(null); setEditingValue('') }
  const commitRename = async () => {
    const from = editingKey; const to = editingValue.trim()
    if (!from || !to || from === to) { cancelRename(); return }
    setRenaming(true)
    try { const r = await client.renameObject(from, to); const newKey = r?.to || to; setObjects((prev) => prev.map((o) => (o.key === from ? { ...o, key: newKey } : o))); setEditingKey(null); setEditingValue('') }
    catch (e) { await modal.alert(`Rename failed: ${e.message}`) } finally { setRenaming(false) }
  }
  const toggleSelect = (idx, key, shift) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (shift && lastIdx !== null) { const [a, b] = [Math.min(lastIdx, idx), Math.max(lastIdx, idx)]; for (let i = a; i <= b; i++) next.add(sortedRef.current[i].key) }
      else if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
    setLastIdx(idx)
  }
  const selectAll = () => setSelected(new Set(sortedRef.current.map((o) => o.key)))
  const exitSelect = () => { setSelectMode(false); setSelected(new Set()); setLastIdx(null) }
  const batchMove = async () => {
    const folder = await modal.prompt(`Move ${selected.size} file(s) into folder (under ${prefix || 'root'}):`, '', { okLabel: 'Move' })
    if (folder == null) return
    const clean = folder.replace(/^\/+|\/+$/g, '').trim()
    if (!clean) return
    setBusy(true)
    const remap = new Map(); const failures = []
    for (const from of selected) {
      const to = moveKey(from, prefix, clean)
      if (from === to) continue
      try { const r = await client.renameObject(from, to); remap.set(from, r?.to || to) } catch (e) { failures.push(`${from.split('/').pop()}: ${e.message}`) }
    }
    setObjects((prev) => prev.map((o) => (remap.has(o.key) ? { ...o, key: remap.get(o.key) } : o)))
    setBusy(false); exitSelect()
    if (failures.length) await modal.alert(`Moved ${remap.size}. ${failures.length} failed:\n${failures.join('\n')}`)
  }
  const batchDelete = async () => {
    if (!(await modal.confirm(`Delete ${selected.size} file(s)? This cannot be undone.`, { okLabel: 'Delete' }))) return
    setBusy(true)
    const done = []; const failures = []
    for (const key of selected) { try { await client.deleteObject(key); done.push(key) } catch (e) { failures.push(`${key.split('/').pop()}: ${e.message}`) } }
    setObjects((prev) => prev.filter((o) => !done.includes(o.key)))
    setBusy(false); exitSelect()
    if (failures.length) await modal.alert(`Deleted ${done.length}. ${failures.length} failed:\n${failures.join('\n')}`)
  }
  const batchDownload = () => {
    for (const key of selected) { const a = document.createElement('a'); a.href = downloadUrl(key); a.download = key.split('/').pop(); document.body.appendChild(a); a.click(); a.remove() }
  }

  const renderActions = (o, row = false) => {
    if (editingKey === o.key) {
      return (
        <div className="flex gap-2">
          <Button variant="accent" size="xs" onClick={commitRename} disabled={renaming}>{renaming ? 'Saving…' : 'Save'}</Button>
          <Button variant="ghost" size="xs" onClick={cancelRename} disabled={renaming}>Cancel</Button>
        </div>
      )
    }
    return (
      <div className={row ? 'flex translate-y-[2px] items-center gap-2' : 'flex h-full flex-col items-center justify-between'}>
        {!selectMode && (
          <>
            <Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy URL" onClick={() => handleCopy(o.key)} />
            {writable && !row && <span className="invisible" aria-hidden><Button variant="ghost" iconOnly="trash" aria-label="" /></span>}
          </>
        )}
        {writable && selectMode && (
          <>
            <Button variant="ghost" iconOnly="edit" aria-label="Rename" onClick={() => startRename(o.key)} />
            <Button variant="ghost" iconOnly="trash" confirmIcon="check" aria-label="Delete" onClick={() => handleDelete(o.key)} />
          </>
        )}
      </div>
    )
  }
  const renderNameCell = (o) => {
    if (editingKey === o.key) {
      return <Input size="xs" width="100%" value={editingValue} autoFocus disabled={renaming} onChange={(e) => setEditingValue(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') commitRename(); if (e.key === 'Escape') cancelRename() }} />
    }
    return o.displayKey.split('/').pop()
  }
  const layoutOptions = [
    ...(writable ? [{ value: 'grid', label: selectMode ? 'CANCEL' : 'SELECT', active: !selectMode, title: 'Select multiple files', onClick: () => (selectMode ? exitSelect() : setSelectMode(true)) }] : []),
    { value: 'list', label: flat ? 'TREE' : 'FLAT', active: flat, title: 'Show all files recursively', onClick: () => setFlat(!flat) },
  ]

  return (
    <div className={`kol-media-library flex flex-col gap-6 ${className}`.trim()}>
      {header && (
        <LibraryHeader title={title} mark={mark} buckets={buckets} bucketId={bucketMeta.id} appRoot={false} bucketMeta={bucketMeta} writable={writable} headerActions={headerActions} headerTrailing={headerTrailing}
          onBucket={(v) => { if (v === 'all') return; if (bucket == null) setOwnBucket(v); onBucketChange?.(v) }} onSettings={() => setSettingsOpen(true)} />
      )}
      {banner}
      {settingsOpen && (
        <MediaSettings bucketMeta={bucketMeta} settings={settings} profile={profile} onChange={setSettings} onReset={() => setSettings(null)} onClose={() => setSettingsOpen(false)} settingsFooter={settingsFooter} />
      )}

      {stats && (
        <p className="kol-mono-12 text-meta">
          {files.length !== rawFiles.length ? `${files.length} of ${rawFiles.length}` : rawFiles.length}{' '}{rawFiles.length === 1 ? 'file' : 'files'} · {formatSize(totalBytes)}
          {systemCount > 0 && <span className="text-meta">{'  ·  '}{systemCount} system files hidden</span>}
        </p>
      )}

      <ContentFilters
        items={files}
        title="Files"
        totalCount={files.length}
        searchKeys={['displayKey']}
        filterGroups={[{ label: 'Kind', key: 'kind', values: chipKinds }]}
        mutuallyExclusiveFilters={['kind']}
        leadingActions={writable ? (
          <div className={`flex items-center gap-4 kol-mono-12 text-meta h-8 ${selectMode ? '' : 'hidden'}`} aria-hidden={!selectMode}>
            <span className="text-fg-default">{selected.size} selected</span>
            <button type="button" onClick={selectAll} className="hover:text-fg-default transition-colors">Select all ({files.length})</button>
            <Divider variant="vertical" />
            <button type="button" disabled={!selected.size || busy} onClick={batchMove} className="hover:text-fg-default transition-colors disabled:opacity-40 disabled:pointer-events-none">Move to folder…</button>
            <button type="button" disabled={!selected.size || busy} onClick={batchDownload} className="hover:text-fg-default transition-colors disabled:opacity-40 disabled:pointer-events-none">Download</button>
            <button type="button" disabled={!selected.size || busy} onClick={batchDelete} className="hover:text-fg-default transition-colors disabled:opacity-40 disabled:pointer-events-none">Delete</button>
            {busy && <span>working…</span>}
          </div>
        ) : undefined}
        layoutPlacement="header"
        layoutClassName="kol-helper-14"
        layoutOptions={layoutOptions}
        layout={layout}
        onLayoutChange={setLayout}
        trailingActions={(
          <>
            <div className="hidden desk:flex items-center gap-6"><ToggleGroup ariaLabel="Layout" value={layout} onChange={setLayout} options={LAYOUT_OPTIONS.map(({ value: v, label, icon }) => ({ value: v, icon, ariaLabel: label }))} /></div>
            <div className="desk:hidden">
              <Menu aria-label="View and sort" align="end" size="lg"
                trigger={({ props }) => <Button variant="ghost" iconOnly="more" aria-label="View and sort" className="shrink-0 bg-[var(--kol-ui-field)]" {...props} />}
                groups={[
                  LAYOUT_OPTIONS.map((opt) => ({ label: opt.label, icon: opt.icon, checked: layout === opt.value, onClick: () => setLayout(opt.value) })),
                  SORT_OPTIONS.map((opt) => ({ label: opt.label, checked: sortBy === opt.value, trailing: sortBy === opt.value ? (sortDir === 'desc' ? 'arrow-down' : 'arrow-up') : undefined, onClick: () => handleSort(opt.value) })),
                ]} />
            </div>
          </>
        )}
        belowActions={layout === 'off' ? null : <div className="h-8 hidden desk:flex items-center"><SortControls options={SORT_OPTIONS} sortBy={sortBy} sortDir={sortDir} onSort={handleSort} /></div>}
        renderItem={(filtered) => (
          <WallBody files={filtered} layout={layout} sortBy={sortBy} sortDir={sortDir} pageSize={pageSize} listId={listId}
            mediaUrl={mediaUrl} downloadUrl={downloadUrl} keySet={keySet} videoPreview={videoPreview} formatDate={formatDate}
            selected={selected} selectMode={selectMode} onToggleSelect={toggleSelect} onSorted={(list) => { sortedRef.current = list }}
            renderName={renderNameCell} renderActions={renderActions} />
        )}
      />

      {tabs?.length > 0 && (
        <PhoneTabs tabs={tabs} value={activeTab} onChange={onTabChange} />
      )}
    </div>
  )
}

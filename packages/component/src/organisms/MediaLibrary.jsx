import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { IconLoader } from '@kolkrabbi/kol-icons'
import Button from '../atoms/Button.jsx'
import Divider from '../atoms/Divider.jsx'
import MenuDropdown from '../molecules/MenuDropdown.jsx'
import Input from '../atoms/Input.jsx'
import ToggleGroup from '../molecules/ToggleGroup.jsx'
import FullscreenOverlay from '../molecules/FullscreenOverlay.jsx'
import ModalShell from '../molecules/ModalShell.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import MediaTile from '../molecules/MediaTile.jsx'
import ContentRow from '../molecules/ContentRow.jsx'
import ContentFilters from './ContentFilters.jsx'
import { MenuItem } from '../molecules/MenuItem.jsx'
import { MenuList } from '../molecules/MenuList.jsx'
import MediaViewer from './MediaViewer.jsx'
import { MediaLibraryBrowse, MediaLibraryLibrary, SETTINGS_BASE } from './MediaLibraryPages.jsx'
import MediaLibraryExplorer from './MediaLibraryExplorer.jsx'
import { MastheadContext } from '../utilities/masthead.js'
import useMobile from '../hooks/useMobile.js'
import IconGlyph from '../utilities/IconGlyph.jsx'
import { SettingsMulti, chipCls } from './SettingsPanel.jsx'
import { filterMedia } from '../utilities/mediaSearch.js'

/**
 * MediaLibrary: Browse and pick files from a bucket. a browser over an object bucket, in two views over one
 * headless core. Consolidates four consumer forks (kol-ds-fxr, kol-labs-single,
 * kol-client-kolkrabbi, kol-website/brand: 9 files, ~1542 lines) that had
 * already diverged: only fxr carried the canvas-taint fix, only labs carried
 * the write paths, and neither page view ever learned folders.
 *
 * THE CLIENT IS INJECTED, NEVER IMPORTED. ARCHITECTURE §3 keeps the clients
 * tier free of UI dependencies in both directions, so this package does not
 * import `@kolkrabbi/kol-media-client`: the consumer passes an instance in.
 * Same contract as kol-dashboards / kol-chess / kol-content.
 *
 * COMPOSED, NOT BUILT. Every part is an existing DS member:
 *   MediaTile: the grid tile, preview over name, `picker`'s tile (was ContentCard
 *                    default until 2026-10-15, MediaLibraryModalTilesBroken)
 *   ContentRow: the list row, `variant="default"` (thumb · title · date · size · actions)
 *                    MediaCard / MediaRow retired 2026-08-26 (ContentSetRetirement);
 *                    this was the DS's own last composition of them, swapped 2026-08-27
 *                    onto kol-r2b2 FileList's ContentCard / ContentRow shape.
 *   MediaViewer: the lightbox, via its `actions` slot
 *   ContentFilters: the PICKER's chrome (search, kind filter, view toggle, N-of-M)
 *   FullscreenOverlay: the picker's scrim, dismissal and close button
 *
 * NAVIGATION IS CLICK-TO-ENTER + BREADCRUMB (MediaLibraryReconcile, kol-r2b2
 * 2026-08-26). The page variant is the read-only render of kol-r2b2's
 * `FileList`: the one the user works in on media.kolkrabbi.io, so brand
 * `/library` and media. are ONE picture: breadcrumb on top, a stats line
 * (level · bucket · system files hidden), folder rows that ENTER a prefix,
 * a bare toolbar (filter · search | Flat · view · sort with direction), a
 * 260px tile grid, and `Show N more` paging. Finder's disclose-in-place tree
 * (2026-08-01) is DROPPED, not kept as a variant: two navigation models in
 * one organism is the fork this ticket exists to end. The picker keeps its
 * ContentFilters chrome and its path bar at the foot; it navigates the same way.
 *
 * Read-only by design. Upload / rename / delete / select stay in kol-r2b2:
 * write auth does not belong in a browser-shipped package.
 */

const MediaLibraryContext = (globalThis[Symbol.for('@kolkrabbi/kol-component/MediaLibraryContext')] ??= createContext(null))

const isImage = (ct) => !!ct && ct.startsWith('image/')
const isVideo = (ct) => !!ct && ct.startsWith('video/')

function formatSize(bytes) {
  if (bytes == null) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`
}

const fileName = (key) => key.slice(key.lastIndexOf('/') + 1)
const folderOf = (key) => key.slice(0, key.lastIndexOf('/') + 1)

const posterSrc = (url) => `${url}#t=0.1`

const EXT_KIND = {
  jpg: 'image', jpeg: 'image', png: 'image', gif: 'image', webp: 'image',
  avif: 'image', svg: 'image', bmp: 'image', ico: 'image', tif: 'image',
  tiff: 'image', heic: 'image',
  mp4: 'video', mov: 'video', webm: 'video', m4v: 'video', avi: 'video',
  mkv: 'video', ts: 'video',
  mp3: 'audio', wav: 'audio', ogg: 'audio', flac: 'audio', aac: 'audio',
  m4a: 'audio', aiff: 'audio',
  m3u8: 'playlist',
  json: 'text', yaml: 'text', yml: 'text', csv: 'text', txt: 'text',
  md: 'text', pgn: 'text', xml: 'text', srt: 'text', vtt: 'text',
  js: 'code', mjs: 'code', cjs: 'code', jsx: 'code', tsx: 'code',
  css: 'code', html: 'code', py: 'code', sh: 'code',
  woff: 'font', woff2: 'font', ttf: 'font', otf: 'font', eot: 'font',
  zip: 'archive', tar: 'archive', gz: 'archive', rar: 'archive', '7z': 'archive',
  pdf: 'text',
}

const SYSTEM_NAMES = new Set(['.DS_Store', '.bzEmpty', 'Thumbs.db', 'desktop.ini', '.gitkeep'])

const extOf = (key) => {
  const base = fileName(key)
  const dot = base.lastIndexOf('.')
  return dot > 0 ? base.slice(dot + 1).toLowerCase() : ''
}

function kindOf(o) {
  if (SYSTEM_NAMES.has(fileName(o.key))) return 'system'
  const byExt = EXT_KIND[extOf(o.key)]
  if (byExt) return byExt
  if (isImage(o.contentType)) return 'image'
  if (isVideo(o.contentType)) return 'video'
  if (o.contentType?.startsWith('audio/')) return 'audio'
  if (o.contentType?.startsWith('text/')) return 'text'
  return 'other'
}

function acceptsKind(accept) {
  if (!accept || accept === 'all') return () => true
  if (typeof accept === 'function') return accept
  const wanted = new Set(Array.isArray(accept) ? accept : [accept])
  return (o) => wanted.has(o.kind)
}

const SEGMENT = /segment[_-]?\d+\.ts$/i

function foldHlsSegments(list) {
  const streams = new Map()
  const rest = []
  for (const o of list) {
    if (!SEGMENT.test(fileName(o.key))) { rest.push(o); continue }
    const dir = folderOf(o.key)
    const seen = streams.get(dir)
    if (seen) { seen.count += 1; seen.size += o.size ?? 0 }
    else streams.set(dir, { first: o, count: 1, size: o.size ?? 0 })
  }
  for (const [dir, s] of streams) {
    rest.push({
      ...s.first,
      displayName: `${fileName(dir.slice(0, -1))} · ${s.count} segments`,
      size: s.size,
      segments: s.count,
    })
  }
  return rest
}

const VARIANT = /^(.+)-(\d{2,5})$/

function foldResolutionSets(list) {
  const sets = new Map()
  const rest = []

  for (const o of list) {
    const base = fileName(o.key)
    const dot = base.lastIndexOf('.')
    const stem = dot > 0 ? base.slice(0, dot) : base
    const match = o.kind === 'image' ? VARIANT.exec(stem) : null
    if (!match || Number(match[2]) < 100) { rest.push(o); continue }
    const id = `${folderOf(o.key)}${match[1]}`
    const set = sets.get(id)
    if (set) set.push({ o, width: Number(match[2]) })
    else sets.set(id, [{ o, width: Number(match[2]) }])
  }

  for (const [id, variants] of sets) {
    if (variants.length < 2) { rest.push(variants[0].o); continue }
    const byWidth = [...variants].sort((a, b) => a.width - b.width)
    rest.push({
      ...byWidth[0].o,
      fullKey: byWidth[byWidth.length - 1].o.key,
      displayName: `${fileName(id)} · ${byWidth.length} sizes`,
      size: variants.reduce((n, v) => n + (v.o.size ?? 0), 0),
      variants: byWidth.map((v) => v.o.key),
    })
  }
  return rest
}

const POSTER_EXT = ['png', 'jpg', 'jpeg', 'webp']

function pairPosters(list) {
  const images = new Set(list.filter((o) => o.kind === 'image').map((o) => o.key))
  return list.map((o) => {
    if (o.kind !== 'video') return o
    const stem = o.key.slice(0, o.key.lastIndexOf('.'))
    const poster = POSTER_EXT.map((e) => `${stem}.${e}`).find((k) => images.has(k))
    return poster ? { ...o, poster } : o
  })
}

function foldersUnder(list, prefix) {
  const names = new Set()
  for (const o of list) {
    const rest = o.key.slice(prefix.length)
    const i = rest.indexOf('/')
    if (i > 0) names.add(rest.slice(0, i))
  }
  return [...names].sort().map((name) => ({ key: `${prefix}${name}/`, label: name }))
}

const SORT_OPTIONS = [
  { value: 'name', label: 'Name' },
  { value: 'date', label: 'Date' },
  { value: 'size', label: 'Size' },
  { value: 'kind', label: 'Kind' },
]

const KIND_LABEL = {
  image: 'Image', video: 'Video', audio: 'Audio', text: 'Text', code: 'Code',
  playlist: 'Playlist', font: 'Font', archive: 'Archive', other: 'Other',
}

function sortFiles(files, { by, dir }) {
  const d = dir === 'desc' ? -1 : 1
  const name = (a, b) => a.displayKey.localeCompare(b.displayKey)
  const cmp = {
    name,
    date: (a, b) => String(a.uploaded ?? '').localeCompare(String(b.uploaded ?? '')) || name(a, b),
    size: (a, b) => (a.size ?? 0) - (b.size ?? 0) || name(a, b),
    kind: (a, b) => a.kind.localeCompare(b.kind) || name(a, b),
  }[by] ?? name
  return [...files].sort((a, b) => d * cmp(a, b))
}

/**
 * MediaLibraryProvider: The data core behind the media views. the headless core: one list call, then a
 * PREFIX-SCOPED view over it: the folders directly under the prefix, the
 * files at that level (or the whole subtree in `flat`), the kind allow-list,
 * the search, the sort with direction, and paging.
 *
 * @param {object} client   `{ listMedia, mediaUrl, proxied? }`: required
 * @param {string|string[]} accept  'all' (default) = everything · one kind ·
 *   or an allow-list, `['image','video']`, which is what a picker wants.
 *   Kinds: image · video · audio · text · code · playlist · font · archive ·
 *   other. Browsing never filters by default.
 * @param {number}  pageSize     rows mounted before `Show N more` (60; 0 = all)
 * @param {object}  defaultSort  `{ by, dir }`, `{ by: 'date', dir: 'desc' }`
 * @param {boolean} flat         start in flat mode (every object under the prefix)
 */
export function MediaLibraryProvider({
  client,
  accept = 'all',
  pageSize = 60,
  defaultSort = { by: 'date', dir: 'desc' },
  flat: initialFlat = false,
  children,
}) {
  const [objects, setObjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [prefix, setPrefix] = useState('')
  const [flat, setFlat] = useState(initialFlat)
  const [sort, setSortState] = useState(defaultSort)
  const [search, setSearch] = useState('')
  const [kinds, setKinds] = useState(() => new Set())
  const [paging, setPaging] = useState({ id: null, visible: 0 })

  const [sessionRev, setSessionRev] = useState(0)
  useEffect(() => {
    if (!client?.session) return undefined
    let live = true
    client.session().then(() => { if (live) setSessionRev((n) => n + 1) }, () => {})
    return () => { live = false }
  }, [client])
  // eslint-disable-next-line react-hooks/exhaustive-deps -- sessionRev re-reads the client's list
  const buckets = useMemo(() => client?.buckets?.() ?? [], [client, sessionRev])
  const [bucket, setBucketState] = useState(() => buckets[0]?.id ?? null)
  const setBucket = (id) => { setBucketState(id); setPrefix('') }

  useEffect(() => {
    if (!client) return undefined
    let cancelled = false
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    client
      .listMedia('', { signal: controller.signal, bucket: bucket ?? undefined })
      .then((objs) => { if (!cancelled) setObjects(objs) })
      .catch((e) => { if (!cancelled && e.name !== 'AbortError') setError(e.message) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true; controller.abort() }
  }, [client, bucket])

  const sortBy = (by) =>
    setSortState((s) => (s.by === by ? { by, dir: s.dir === 'asc' ? 'desc' : 'asc' } : { by, dir: 'asc' }))
  const toggleKind = (k) =>
    setKinds((prev) => {
      const next = new Set(prev)
      if (next.has(k)) next.delete(k)
      else next.add(k)
      return next
    })

  const value = useMemo(() => {
    const annotated = objects.map((o) => ({ ...o, kind: kindOf(o) }))
    const storageOf = new Map(objects.filter((o) => o.storageKey).map((o) => [o.key, o.storageKey]))
    const scoped = prefix ? annotated.filter((o) => o.key.startsWith(prefix)) : annotated
    const folders = foldersUnder(scoped, prefix)
    const level = flat ? scoped : scoped.filter((o) => !o.key.slice(prefix.length).includes('/'))
    const systemCount = level.reduce((n, o) => n + (o.kind === 'system' ? 1 : 0), 0)
    const folded = foldResolutionSets(pairPosters(foldHlsSegments(level.filter((o) => o.kind !== 'system'))))
    const files = folded
      .filter(acceptsKind(accept))
      .map((o) => ({ ...o, displayKey: o.displayName ?? (flat ? o.key.slice(prefix.length) : fileName(o.key)) }))

    const kindCounts = files.reduce((acc, o) => { acc[o.kind] = (acc[o.kind] || 0) + 1; return acc }, {})
    const kindsPresent = Object.keys(kindCounts).sort().map((k) => ({ value: k, label: KIND_LABEL[k] ?? k, count: kindCounts[k] }))

    const q = search.trim().toLowerCase()
    const filtered = filterMedia(files.filter((o) => kinds.size === 0 || kinds.has(o.kind)), search, { nameOf: (o) => o.displayKey })
    const sorted = sortFiles(filtered, sort)

    const page = pageSize || Infinity
    const listId = `${prefix}|${flat}|${q}|${[...kinds].sort().join(',')}|${pageSize}`
    const visible = paging.id === listId ? paging.visible : page
    const shown = sorted.slice(0, visible)
    const more = sorted.length - shown.length

    const viewable = sorted.filter((o) => o.kind === 'image' || o.kind === 'video')

    const bucketFiles = annotated.reduce((n, o) => n + (o.kind === 'system' ? 0 : 1), 0)
    const bucketBytes = annotated.reduce((n, o) => n + (o.size ?? 0), 0)

    return {
      objects: files,
      files,
      filtered,
      sorted,
      shown,
      more,
      pageSize: page,
      showMore: () => setPaging({ id: listId, visible: visible + page }),
      prefix,
      setPrefix,
      crumbs: prefix ? prefix.replace(/\/$/, '').split('/') : [],
      folders,
      flat,
      setFlat,
      kindsPresent,
      kinds,
      toggleKind,
      search,
      setSearch,
      sort,
      sortBy,
      stats: {
        folders: folders.length,
        files: filtered.length,
        rawFiles: files.length,
        bytes: files.reduce((n, o) => n + (o.size ?? 0), 0),
        bucketFiles,
        bucketBytes,
        atRoot: !prefix,
        systemCount,
        filtering: kinds.size > 0 || q.length > 0,
      },
      viewable,
      loading,
      error,
      bucket,
      buckets,
      setBucket,
      mediaUrl: client?.mediaUrl ? (key) => client.mediaUrl(storageOf.get(key) ?? key, bucket ?? undefined) : (key) => key,
      proxied: client?.proxied ?? ((url) => url),
    }
  }, [objects, prefix, flat, sort, search, kinds, paging, pageSize, loading, error, accept, client, bucket, buckets])

  return <MediaLibraryContext.Provider value={value}>{children}</MediaLibraryContext.Provider>
}

/** Read the surrounding library. Throws outside a provider: a silent null
 *  here would surface as an empty grid with no explanation. */
export function useMediaLibrary() {
  const ctx = useContext(MediaLibraryContext)
  if (!ctx) throw new Error('useMediaLibrary must be used inside <MediaLibraryProvider>')
  return ctx
}

function withProvider(node, { client, accept, pageSize, defaultSort, flat }) {
  if (!client) return node
  return (
    <MediaLibraryProvider client={client} accept={accept} pageSize={pageSize} defaultSort={defaultSort} flat={flat}>
      {node}
    </MediaLibraryProvider>
  )
}

function useCopy() {
  const [copied, setCopied] = useState(null)
  const copy = async (url) => {
    try { await navigator.clipboard.writeText(url) } catch {   }
    setCopied(url)
    setTimeout(() => setCopied(null), 1500)
  }
  return [copied, copy]
}

const KIND_ICON = {
  audio: 'frequency',
  playlist: 'video',
  text: 'file',
  code: 'code',
  font: 'type',
  archive: 'layers',
  other: 'file',
}

function Thumb({ row, mediaUrl }) {
  const [painted, setPainted] = useState(false)

  if (row.kind === 'image') {
    return <img src={mediaUrl(row.key)} alt="" loading="lazy" className="w-full h-full object-cover" />
  }

  if (row.kind !== 'video') {
    return (
      <div className="kol-media-thumb">
        <span className="kol-media-thumb-fallback" data-painted={false}>
          <IconLoader name={KIND_ICON[row.kind] ?? 'file'} size={20} />
          <span className="kol-mono-12">{fileName(row.key)}</span>
        </span>
      </div>
    )
  }

  return (
    <div className="kol-media-thumb">
      <span className="kol-media-thumb-fallback" data-painted={painted || !!row.poster}>
        <IconLoader name="play-solid" size={20} />
        <span className="kol-mono-12">{fileName(row.key)}</span>
      </span>
      <video
        src={row.poster ? mediaUrl(row.key) : posterSrc(mediaUrl(row.key))}
        poster={row.poster ? mediaUrl(row.poster) : undefined}
        muted
        preload={row.poster ? 'none' : 'metadata'}
        onLoadedData={() => setPainted(true)}
        className="relative w-full h-full object-cover"
      />
    </div>
  )
}

function FolderRow({ folder, struck = false, onEnter }) {
  return (
    <li className="kol-media-folder" onClick={onEnter}>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center text-oq-48">
        <IconLoader name="folder" size={18} />
      </span>
      <span className={`kol-mono-12 flex-1 ${struck ? 'line-through text-meta' : 'text-body'}`}>{folder.label}</span>
      <IconGlyph name="chevron-right" className="kol-rail-chevron text-oq-64" />
    </li>
  )
}

function FolderRows() {
  const { folders, flat, setPrefix } = useMediaLibrary()
  if (!folders.length) return null
  return (
    <ul className="kol-media-list">
      {folders.map((f) => (
        <FolderRow key={f.key} folder={f} struck={flat} onEnter={() => setPrefix(f.key)} />
      ))}
    </ul>
  )
}

function Breadcrumb({ className = '' }) {
  const { crumbs, setPrefix } = useMediaLibrary()
  return (
    <div className={`flex items-center gap-1 kol-mono-12 text-meta ${className}`}>
      <button type="button" className="hover:text-emphasis transition-colors" onClick={() => setPrefix('')}>root</button>
      {crumbs.map((seg, i) => {
        const to = `${crumbs.slice(0, i + 1).join('/')}/`
        return (
          <span key={to} className="flex items-center gap-1">
            <span>/</span>
            <button type="button" className="hover:text-emphasis transition-colors" onClick={() => setPrefix(to)}>{seg}</button>
          </span>
        )
      })}
    </div>
  )
}

function Stats() {
  const { stats: s, flat } = useMediaLibrary()
  return (
    <p className="kol-mono-12 text-meta">
      {s.folders > 0 && `${s.folders} folder${s.folders > 1 ? 's' : ''} · `}
      {s.filtering && s.rawFiles !== s.files ? `${s.files} of ${s.rawFiles}` : s.rawFiles}
      {' '}{s.rawFiles === 1 ? 'file' : 'files'} · {formatSize(s.bytes)}
      {(s.atRoot || flat) && s.rawFiles !== s.bucketFiles && (
        <span className="text-subtle">{'  ·  bucket: '}{s.bucketFiles} files · {formatSize(s.bucketBytes)}</span>
      )}
      {s.systemCount > 0 && (
        <span className="text-subtle">{'  ·  '}{s.systemCount} system file{s.systemCount === 1 ? '' : 's'} hidden</span>
      )}
    </p>
  )
}

function SortControls() {
  const { sort, sortBy } = useMediaLibrary()
  return (
    <div className="flex items-center gap-4">
      {SORT_OPTIONS.map((opt) => {
        const active = sort.by === opt.value
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => sortBy(opt.value)}
            className={`kol-mono-12 flex items-center gap-1 transition-colors ${active ? 'text-emphasis' : 'text-meta hover:text-body'}`}
          >
            {opt.label}
            {active && <IconLoader name={sort.dir === 'asc' ? 'arrow-down' : 'arrow-up'} size={10} />}
          </button>
        )
      })}
    </div>
  )
}

function Toolbar({ viewMode, onViewMode }) {
  const { search, setSearch, kindsPresent, kinds, toggleKind, flat, setFlat } = useMediaLibrary()
  const [filterOpen, setFilterOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Button
            variant={kinds.size > 0 ? 'primary' : 'ghost'}
            size="xs"
            iconOnly="filter"
            iconSize={16}
            aria-expanded={filterOpen}
            aria-label="Toggle kind filter"
            onClick={() => setFilterOpen((v) => !v)}
          />
          {searchOpen ? (
            <Input
              size="xs"
              variant="outline"
              width="200px"
              value={search}
              autoFocus
              placeholder="search name…"
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape') { setSearch(''); setSearchOpen(false) } }}
              onBlur={() => { if (!search) setSearchOpen(false) }}
            />
          ) : (
            <Button
              variant={search.length > 0 ? 'primary' : 'ghost'}
              size="xs"
              iconOnly="search"
              iconSize={16}
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
            />
          )}
        </div>
        <div className="flex items-center gap-3">
          <Tooltip label="Show all files recursively">
            <button
              type="button"
              aria-pressed={flat}
              onClick={() => setFlat(!flat)}
              className={chipCls(flat)}
            >
              Flat
            </button>
          </Tooltip>
          <ToggleGroup ariaLabel="View" value={viewMode} onChange={onViewMode} options={VIEW_OPTIONS.map(({ value: v, label, icon }) => ({ value: v, icon, ariaLabel: label }))} />
          <Divider variant="vertical" />
          <SortControls />
        </div>
      </div>
      {filterOpen && (
        <div className="flex items-center gap-2">
          <span className="kol-mono-12 text-subtle">Kind</span>
          <SettingsMulti variant="chips" options={kindsPresent} selected={kinds} onToggle={toggleKind} />
        </div>
      )}
    </>
  )
}

function FilesBody({ files, viewMode, onOpen, onPick }) {
  const { mediaUrl, viewable, prefix, stats, more, pageSize, showMore } = useMediaLibrary()
  const [, copy] = useCopy()

  if (files.length === 0) {
    return (
      <p className="kol-mono-12 text-meta">
        {stats.filtering ? 'No files match.' : `No files${prefix ? ` in "${prefix}"` : ''} yet.`}
      </p>
    )
  }

  const openerFor = (row) => {
    const i = viewable.findIndex((f) => f.key === row.key)
    return i < 0 ? undefined : () => onOpen(i)
  }
  const urlFor = (row) => mediaUrl(row.fullKey ?? row.key)

  const thumbFor = (row) => {
    const open = openerFor(row)
    return (
      <div
        className={`w-full h-full flex items-center justify-center bg-ui-field overflow-hidden${open ? ' cursor-zoom-in' : ''}`}
        onClick={open}
      >
        <Thumb row={row} mediaUrl={mediaUrl} />
      </div>
    )
  }
  const actionsFor = (row) => (
    <div className="flex items-center gap-2">
      {onPick && <Button variant="ghost" iconOnly="plus" confirmIcon="check" aria-label="Use" onClick={() => onPick(row)} />}
      <Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy URL" onClick={() => copy(urlFor(row))} />
      <Button variant="ghost" iconOnly="download" confirmIcon="check" aria-label="Download" href={urlFor(row)} />
    </div>
  )
  const nameFor = (row) => <Tooltip label={row.key} asChild><span>{row.displayKey}</span></Tooltip>
  const date = (row) => (row.uploaded ? String(row.uploaded).slice(0, 10) : undefined)
  const size = (row) => formatSize(row.size) || undefined

  return (
    <>
      {viewMode === 'list' ? (
        <div className="kol-media-list">
          {files.map((row) => (
            <ContentRow
              key={row.key}
              variant="default"
              media={thumbFor(row)}
              title={nameFor(row)}
              date={date(row)}
              size={size(row)}
              actions={actionsFor(row)}
            />
          ))}
        </div>
      ) : (
        <div className="kol-media-grid gap-y-5">
          {files.map((row) => (
            <MediaTile
              key={row.key}
              markKey={row.key}
              preview={<div className="w-full h-full flex items-center justify-center bg-ui-field overflow-hidden"><Thumb row={row} mediaUrl={mediaUrl} /></div>}
              name={nameFor(row)}
              onClick={openerFor(row)}
              onDoubleClick={onPick ? () => onPick(row) : undefined}
            />
          ))}
        </div>
      )}
      {more > 0 && (
        <button
          type="button"
          onClick={showMore}
          className="kol-mono-12 text-meta hover:text-emphasis transition-colors self-start py-2"
        >
          Show {Math.min(more, pageSize)} more · {more} remaining
        </button>
      )}
    </>
  )
}

function LibraryViewer({ index, onIndexChange, onClose, onPick }) {
  const { viewable, mediaUrl } = useMediaLibrary()
  const [copied, copy] = useCopy()

  const media = viewable.map((o) => ({
    url: mediaUrl(o.fullKey ?? o.key),
    alt: fileName(o.key),
    kind: o.kind === 'video' ? 'video' : 'image',
    caption: `${o.displayName ?? fileName(o.key)} · ${formatSize(o.size)}`,
  }))

  return (
    <MediaViewer
      open={index !== null}
      media={media}
      index={index ?? 0}
      onIndexChange={onIndexChange}
      onClose={onClose}
      actions={(item, i) => (
        <>
          {onPick && <Button size="xs" onClick={() => onPick(viewable[i])}>Use</Button>}
          <Button size="xs" onClick={() => copy(item.url)}>
            {copied === item.url ? 'Copied' : 'Copy URL'}
          </Button>
        </>
      )}
    />
  )
}

// eslint-disable-next-line no-unused-vars
function BrowserShell({ onSelect }) {
  const lib = useMediaLibrary()
  const [viewMode, setViewMode] = useState('grid')
  const [viewerIndex, setViewerIndex] = useState(null)

  const pick = onSelect
    ? (o) => onSelect(lib.mediaUrl(o.fullKey ?? o.key), { contentType: o.contentType, kind: o.kind })
    : undefined

  return (
    <div className="kol-media-browser gap-3">
      <Breadcrumb />
      <Stats />
      {lib.error && <p className="kol-mono-12 text-ui-error">Couldn’t load: {lib.error}</p>}
      {lib.loading && <p className="kol-mono-12 text-meta">Loading…</p>}
      {!lib.loading && !lib.error && lib.stats.folders === 0 && lib.stats.rawFiles === 0 && (
        <p className="kol-mono-12 text-meta">No files{lib.prefix ? ` in "${lib.prefix}"` : ''} yet.</p>
      )}
      <FolderRows />
      {lib.stats.rawFiles > 0 && (
        <div className="flex flex-col gap-3">
          <Toolbar viewMode={viewMode} onViewMode={setViewMode} />
          <Divider />
          <FilesBody files={lib.shown} viewMode={viewMode} onOpen={setViewerIndex} onPick={pick} />
        </div>
      )}
      {viewerIndex !== null && lib.viewable[viewerIndex] && (
        <LibraryViewer
          index={viewerIndex}
          onIndexChange={setViewerIndex}
          onClose={() => setViewerIndex(null)}
          onPick={pick}
        />
      )}
    </div>
  )
}

const VIEW_OPTIONS = [
  { value: 'grid', icon: 'grid', label: 'Grid' },
  { value: 'list', icon: 'list-bullet', label: 'List' },
]

function PathBar() {
  const { stats } = useMediaLibrary()
  return (
    <div className="kol-media-pathbar">
      <IconLoader name="folder" size={12} />
      <Breadcrumb />
      {stats.systemCount > 0 && (
        <span className="kol-helper-12 text-meta ms-auto">
          {stats.systemCount} system file{stats.systemCount === 1 ? '' : 's'} hidden
        </span>
      )}
    </div>
  )
}

function PickerBody({ items, viewMode, onOpen, onPick }) {
  const { folders, flat, setPrefix, loading, error, more, pageSize, showMore } = useMediaLibrary()
  if (error) return <p className="kol-helper-12 text-ui-error">Couldn’t load: {error}</p>
  if (loading) return <p className="kol-helper-12 text-meta">Loading…</p>
  const files = items.filter((r) => r.type !== 'folder')
  const shownFolders = items.filter((r) => r.type === 'folder')
  if (items.length === 0) return <p className="kol-mono-12 text-meta">Nothing here.</p>
  return (
    <div className="kol-media-scroll flex flex-col gap-3">
      {shownFolders.length > 0 && (
        <ul className="kol-media-list">
          {shownFolders.map((f) => (
            <FolderRow key={f.key} folder={f} struck={flat} onEnter={() => setPrefix(f.key)} />
          ))}
        </ul>
      )}
      <FilesBody files={files.slice(0, files.length - Math.max(0, more))} viewMode={viewMode} onOpen={onOpen} onPick={onPick} />
      {void folders}{void pageSize}{void showMore}
    </div>
  )
}

function LibraryChrome({ onOpen, onPick }) {
  const { folders, sorted, sort, sortBy, bucket, buckets, setBucket } = useMediaLibrary()
  const [viewMode, setViewMode] = useState('grid')

  const items = useMemo(
    () => [
      ...folders.map((f) => ({ ...f, type: 'folder', name: f.label, kind: 'folder' })),
      ...sorted.map((o) => ({ ...o, type: 'file', name: o.displayKey })),
    ],
    [folders, sorted],
  )
  const kinds = useMemo(() => [...new Set(sorted.map((o) => o.kind))].sort(), [sorted])
  const store = (cls = '') => buckets.length > 1 && (
    <MenuDropdown size="xs" className={`min-w-0 max-w-[45vw] desk:w-48 desk:max-w-none ${cls}`.trim()} options={buckets.map((b) => ({ value: b.id, label: b.label }))} value={bucket} onChange={setBucket} aria-label="Store" />
  )

  return (
    <>
      <ContentFilters
        items={items}
        title="Media library"
        titleIcon="folder"
        totalCount={items.length}
        searchKeys={['name']}
        mutuallyExclusiveFilters={['kind']}
        filterGroups={[{ label: 'Kind', key: 'kind', values: ['folder', ...kinds] }]}
        headerActions={store('mobile:hidden')}
        trailingActions={(
          <>
            <div className="hidden desk:flex items-center gap-6"><ToggleGroup ariaLabel="View" value={viewMode} onChange={setViewMode} options={VIEW_OPTIONS.map(({ value: v, label, icon }) => ({ value: v, icon, ariaLabel: label }))} /></div>
            <div className="desk:hidden">
              <MenuItem label={<IconLoader name="more" size={16} />} caret={false} align="end" size="xs" buttonClassName="shrink-0 px-2">
                {({ close }) => (
                  <div className="py-1 w-[200px]">
                    <MenuList dividerClassName="my-1" items={[
                      ...VIEW_OPTIONS.map((opt) => ({ key: opt.value, rowClass: null, label: opt.label, onClick: () => { setViewMode(opt.value); close() }, indicator: viewMode === opt.value ? 'dot' : undefined })),
                      { divider: true, key: 'd' },
                      ...SORT_OPTIONS.map((opt) => ({ key: `s-${opt.value}`, rowClass: null, label: opt.label, onClick: () => { sortBy(opt.value); close() }, shortcut: sort.by === opt.value ? <IconLoader name={sort.dir === 'desc' ? 'arrow-down' : 'arrow-up'} size={11} /> : undefined })),
                    ]} />
                  </div>
                )}
              </MenuItem>
            </div>
          </>
        )}
        belowActions={<div className="h-8 hidden desk:flex items-center"><SortControls /></div>}
        renderItem={(filtered) => (
          <>
            {buckets.length > 1 && <div className="desk:hidden flex items-center gap-3 flex-wrap" style={{ marginBottom: 'var(--kol-spacing-3)' }}>{store()}</div>}
            <PickerBody items={filtered} viewMode={viewMode} onOpen={onOpen} onPick={onPick} />
          </>
        )}
      />
      <PathBar />
    </>
  )
}

function PickerShell({ onClose, onPick }) {
  const { viewable, mediaUrl } = useMediaLibrary()
  const [viewerIndex, setViewerIndex] = useState(null)

  const pick = (o) => {
    onPick?.(mediaUrl(o.fullKey ?? o.key), { contentType: o.contentType, kind: o.kind })
    onClose?.()
  }

  return (
    <>
      <FullscreenOverlay open scrim onClose={viewerIndex === null ? onClose : () => {}}>
        <ModalShell className="kol-media-picker mobile:rounded-none">
          <LibraryChrome onOpen={setViewerIndex} onPick={pick} />
        </ModalShell>
      </FullscreenOverlay>

      {viewerIndex !== null && viewable[viewerIndex] && (
        <LibraryViewer
          index={viewerIndex}
          onIndexChange={setViewerIndex}
          onClose={() => setViewerIndex(null)}
          onPick={pick}
        />
      )}
    </>
  )
}

/**
 * MediaLibrary: ONE component, its variants. The user's ruling 2026-08-01:
 * "arent different components, they are more like variants, same shit
 * different viewing." Since 2026-08-27 (MediaLibraryPages: user: "one page for
 * the content filters, one page for folder/files … bucket is a control, not a
 * page") the in-flow page is kol-r2b2's, cut in two:
 *
 *   `browse`   folder / files: the bucket MenuDropdown, the crumb line, ColumnBrowser
 *              (or folder rows), the count line
 *   `library`  the content-filters wall: FILES · kinds · search · SELECT / FLAT ·
 *              grid | list | off · sort · the cards, paging, the inspector lightbox
 *   `modal`    the picker, as before
 *   `page`     DEPRECATED alias of `library` (one release): the 08-26 reconcile
 *              of r2b2's list; the two variants above replace it
 *
 * Both pages take the same injected client (`buckets()` for the dropdown,
 * kol-media-client ≥0.2.0) and render read-only unless it carries the write
 * seams (`deleteObject` · `renameObject` · `downloadUrl`). Props of the pages:
 * `title` · `bucket` / `onBucketChange` · `prefix` / `onPrefix` (browse: controlled
 * or internal) · `settings` / `onSettingsChange` (r2b2's per-bucket model,
 * `defaults` to seed) · `folderTree` (browse: the baked tree) · `headerActions`
 * (the app's own upload / write icons) · `refreshKey`.
 *
 * @param {string}   variant  'explorer' | 'browse' | 'library' | 'modal' | 'picker' | 'page' (alias of library)
 *   `picker`: the modal card with the BROWSE surface inside it (columns · rows · grid, the
 *   bucket dropdown, search), read-only, and a Use footer for the selected file. Same props
 *   as `modal` (`open` · `client` · `accept` · `onClose` · `onSelect`); `modal` keeps its own
 *   grid | list listing. Was apps/media's picker A (2026-10-08): a variant, not a choice
 *   (user 2026-10-09: "why is this even a choice? it should be a variant option").
 *   `explorer` is browse + library as two views of ONE surface: one header, one
 *   count, one listing, a switch beside the bucket dropdown. Prefer it for a new
 *   consumer; the other two remain for the ones that stack them by hand.
 * @param {boolean}  open     modal / picker only: mounts the overlay
 * @param {object}   client   `{ listMedia, mediaUrl, proxied? }`; omit inside a provider
 * @param {string|string[]} accept  'all' (default) = everything · one kind · an
 *   allow-list `['image','video']`
 * @param {number}   pageSize     rows mounted before `Show N more` (60; 0 = all)
 * @param {object}   defaultSort  `{ by, dir }` (date desc)
 * @param {boolean}  flat         start in flat mode
 * @param {boolean}  framed      pages only: inside another app's frame, no title of its own at any width (`MediaFeature` sets it)
 * @param {string|null} searchKey  pages only: the key that opens its search ('mod+k'); null leaves it to the host
 * @param {Function} onClose  modal only: Esc, backdrop, close button
 * @param {Function} onSelect `(url, { contentType, kind })`. In `modal` it also closes.
 */
export default function MediaLibrary({
  variant = 'page',
  open = true,
  client,
  accept = 'all',
  pageSize = 60,
  defaultSort = { by: 'date', dir: 'desc' },
  flat = false,
  onClose,
  onSelect = null,
  ...pageProps
}) {
  const opts = { client, accept, pageSize, defaultSort, flat }
  if (variant === 'modal') {
    if (!open) return null
    return withProvider(<PickerShell onClose={onClose} onPick={onSelect} />, opts)
  }
  if (variant === 'picker') return open ? <PickerBrowse client={client} accept={accept} onClose={onClose} onSelect={onSelect} {...pageProps} /> : null
  if (variant === 'browse') return <MediaLibraryBrowse client={client} {...pageProps} />
  if (variant === 'explorer') return <MediaLibraryExplorer client={client} {...pageProps} />
  const seed = variant === 'page' ? { defaults: { pageSize, sortBy: defaultSort?.by, sortDir: defaultSort?.dir, flat, ...(pageProps.defaults ?? {}) } } : {}
  return <MediaLibraryLibrary client={client} {...pageProps} {...seed} />
}

const PICKER_CHROME = 252
export function PickerBrowse({ client, accept, onClose, onSelect, title = 'MEDIA', settings: hostSettings, onSettingsChange: hostChange, ...browseProps }) {
  const columnHeight = `calc(var(--kol-media-picker-h) - ${PICKER_CHROME}px)`
  const [ownSettings, setOwnSettings] = useState(() => ({ ...SETTINGS_BASE, columnHeight }))
  const settings = hostSettings ? { ...hostSettings, columnHeight } : ownSettings
  const setSettings = hostSettings
    ? (next) => { const { columnHeight: _ch, ...rest } = next; hostChange?.('columnHeight' in hostSettings ? { ...rest, columnHeight: hostSettings.columnHeight } : rest) } // eslint-disable-line no-unused-vars
    : setOwnSettings
  const [bucket, setBucket] = useState(browseProps.bucket)
  const [file, setFile] = useState(null)
  const fits = (f) => !!f && acceptsKind(accept)({ ...f, kind: kindOf(f) })
  const ok = fits(file)
  const use = (f = file) => {
    onSelect?.(client.mediaUrl(f.storageKey ?? f.key, bucket ?? undefined), { contentType: f.contentType, kind: kindOf(f) })
    onClose?.()
  }
  const phone = useMobile()
  return (
    <FullscreenOverlay open scrim onClose={onClose} closeButton={false}>
      <ModalShell className="kol-media-picker mobile:rounded-none gap-4 pt-5"
        footer={!phone && (
          <div className="mt-auto flex items-center justify-end gap-4">
            <span className="kol-mono-12 text-meta truncate mr-auto">{file ? file.key : 'Select a file'}</span>
            <Button variant="primary" size="xs" onClick={onClose}>Cancel</Button>
            <Button size="xs" disabled={!ok} onClick={() => use()}>Use</Button>
          </div>
        )}>
        <MastheadContext.Provider value={null}>
        <MediaLibraryBrowse
          {...browseProps}
          client={client}
          title={title}
          bucket={bucket}
          startAtRoot
          onBucketChange={(id) => { setBucket(id); browseProps.onBucketChange?.(id) }}
          settings={settings}
          onSettingsChange={setSettings}
          onPickFile={setFile}
          onHeaderClose={phone ? onClose : undefined}
          className={phone ? 'min-h-0 flex-1 overflow-y-auto' : browseProps.className}
          onInsert={phone ? use : undefined}
          canInsert={fits}
        />
        </MastheadContext.Provider>
      </ModalShell>
    </FullscreenOverlay>
  )
}


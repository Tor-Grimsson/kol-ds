import { useEffect, useMemo, useRef, useState } from 'react'
import { ModalDialog } from '../molecules/Modal.jsx'
import BucketSplit from '../molecules/BucketSplit.jsx'
import Button from '../atoms/Button.jsx'
import Slot from '../atoms/Slot.jsx'
import ButtonGroup from '../molecules/ButtonGroup.jsx'
import { Tooltip } from '../utilities/Popover.jsx'
import useMediaQuery from '../hooks/useMediaQuery.js'
import { PickerBrowse } from './MediaLibrary.jsx'
import { MediaLibraryBrowse, SETTINGS_BASE } from './MediaLibraryPages.jsx'

/* taxonomy-ok: organism — composes ModalDialog, ButtonSplit, Menu and the browse page's listing, crumb row, count line, size slider and search. */
/**
 * MediaPicker — pick one file from a media bucket, in a window. From kol-fxr's editor Media window
 * (`src/editor/shell/windows/WindowMediaPicker.jsx`, plan-2026-12-06-media-kolbox 3.1), its data handed in as a `client`
 * so every app opens the same window on its own store. In its order: one header, the bucket split (ButtonSplit, its Menu of
 * buckets) with Search, then the three views (columns, rows, grid) and the close; the listing; the crumb line with the
 * size Slider folded behind its button; the footer: the count
 * line, Cancel and Use (plan-2026-12-06-media-window-fold). A click picks a file (a folder
 * opens), Use or Enter takes it, a double click takes it at once; Use is live only for a kind `accept` takes. A phone
 * gets one level at a time and the pick shown above the count line. The look is the theme's (Kolbox: fxr's).
 * The listing, the search button, the crumb row, the size slider and the count line are the browse page's own, drawn here
 * through `MediaLibraryBrowse`'s `chrome={false}` and `outlets` (plan-2026-12-08-default-on-roles 12.1, 13.2).
 *
 * @param {boolean}  open
 * @param {Function} onClose
 * @param {Function} onSelect   `(url, { key, bucket, contentType, kind })`, then the window closes
 * @param {{ listMedia: Function, mediaUrl: Function, buckets?: Function }} client  the media client (as MediaLibrary's)
 * @param {string[]|Function} [accept=['image','video']]  the kinds Use takes, or a test of the file
 * @param {string}   [title='Media']
 * @param {ReactNode} [note]  one line over the listing, the host's word on what it lists (kol-fxr: its sample library)
 * @param {'compact'|'explorer'} [layout='compact']  `compact` the window above; `explorer` the media explorer itself in a
 *   window (MediaLibrary's picker card: title, bucket Dropdown, crumb row with its tool wells, the bordered columns, the size
 *   Slider, Cancel and Use), the look media.kolkrabbi.io and monitor ship (his ruling 2026-12-07: one component, two layouts)
 * @param {Object}   [settings]  explorer only: the host's display settings, shared with the window (absent: the window's own, unsaved)
 * @param {Function} [onSettingsChange]  explorer only: with `settings`
 * @param {Function|false} [onOpenSettings]  explorer only: the gear opens the host's rail; `false` no gear (absent: the window's own rail)
 */
const kindOf = (o) => (o?.contentType ?? '').split('/')[0]
const VIEWS = [['columns', 'columns', 'Columns'], ['rows', 'row', 'Rows'], ['grid', 'grid', 'Grid']]

export { default as BucketSplit } from '../molecules/BucketSplit.jsx'

/* the folders and files directly under `prefix` in a flat listing of keys */
export function level(files, prefix) {
  const folders = new Set(), here = []
  for (const o of files) {
    if (!o.key.startsWith(prefix)) continue
    const rest = o.key.slice(prefix.length)
    const cut = rest.indexOf('/')
    if (cut >= 0) folders.add(prefix + rest.slice(0, cut + 1))
    else here.push(o)
  }
  return { folders: [...folders].sort(), files: here.sort((a, b) => a.key.localeCompare(b.key)) }
}

export default function MediaPicker({ layout = 'compact', ...props }) {
  if (layout !== 'explorer') return <CompactPicker {...props} />
  const { open, onClose, onSelect, client, accept = ['image', 'video'], title, settings, onSettingsChange, onOpenSettings } = props
  return open ? <PickerBrowse client={client} accept={accept} onClose={onClose} onSelect={onSelect} {...(title ? { title } : {})}
    settings={settings} onSettingsChange={onSettingsChange} onOpenSettings={onOpenSettings} /> : null
}

function CompactPicker({ open, onClose, onSelect, client, accept = ['image', 'video'], title = 'Media', note }) {
  const buckets = useMemo(() => client?.buckets?.() ?? [], [client])
  const [bucket, setBucket] = useState(buckets[0]?.id)
  const [prefix, setPrefix] = useState('')
  const [file, setFile] = useState(null)
  /* the nodes the page draws its own crumb row, count line, size slider and search button into (plan 13.2) */
  const [crumbsAt, setCrumbsAt] = useState(null)
  const [countAt, setCountAt] = useState(null)
  const [sizeAt, setSizeAt] = useState(null)
  const [searchAt, setSearchAt] = useState(null)
  /* the page's own settings, the window's copy: its listing fills the window, and the view and the tile size live here */
  const [own, setSettings] = useState(() => ({ ...SETTINGS_BASE, view: 'columns' }))
  /* the listing's height is the room the window leaves it, read off the well (the window resizes) */
  const well = useRef(null)
  const [room, setRoom] = useState(SETTINGS_BASE.columnHeight)
  useEffect(() => {
    if (!open || !well.current) return undefined
    const ro = new ResizeObserver(([e]) => setRoom(Math.max(120, Math.floor(e.contentRect.height))))
    ro.observe(well.current)
    return () => ro.disconnect()
  }, [open])
  const settings = { ...own, columnHeight: room }
  const view = settings.view
  const setView = (v) => setSettings((s) => ({ ...s, view: v }))
  const phone = useMediaQuery('(max-width: 767px)')

  useEffect(() => { if (open) { setPrefix(''); setFile(null) } }, [open, bucket])

  const takes = (o) => (typeof accept === 'function' ? accept(o) : accept.includes(kindOf(o)))
  const ok = !!file && takes(file)
  /* a row of a picture's sizes carries the largest as `fullKey` (MediaLibrary's collapse): the pick is the whole picture */
  const url = (o) => client?.mediaUrl?.(o.storageKey ?? o.fullKey ?? o.key, bucket) ?? o.key
  const use = (o = file) => {
    if (!o) return
    onSelect?.(url(o), { key: o.key, bucket, contentType: o.contentType, kind: kindOf(o) })
    onClose?.()
  }
  /* Enter is Use, on a usable pick, unless a text field or a button has the key */
  const useNow = useRef(null); useNow.current = ok ? () => use() : null
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Enter' || e.metaKey || e.ctrlKey || e.altKey || e.target?.closest?.('input, textarea, button, [contenteditable="true"]') || !useNow.current) return
      e.preventDefault(); e.stopPropagation()
      useNow.current()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open])

  const bucketLabel = buckets.find((b) => b.id === bucket)?.label ?? bucket ?? title
  /* ONE SET OF VIEWS (plan-2026-12-08-default-on-roles 12.1): the listing is the page's own (MediaLibraryBrowse with
   * `chrome={false}`): its rows, grid, columns and preview, its keys and its menu. The window keeps what is its own:
   * the head, the crumb line, the foot with Cancel and Use, and `accept`. Its own rows (NavRow), tiles (MediaTile's
   * `pick`), columns and inline preview are in `_local/retired/175-media-picker-own-views/`. Opening a file (a double
   * click) takes it when its kind is one this place takes. */
  const listing = () => (
    <MediaLibraryBrowse chrome={false} client={client} bucket={bucket} onBucketChange={setBucket} prefix={prefix} onPrefix={setPrefix}
      view={view} onViewChange={setView} outlets={{ crumbs: crumbsAt, count: countAt, size: sizeAt, search: searchAt }} settings={settings} onSettingsChange={setSettings}
      onPickFile={setFile} onInsert={use} canInsert={takes} onOpenSettings={false} settingsKey={null} previewPlacement="inline" className="h-full" />
  )

  /* ONE HEADER (plan-2026-12-06-media-window-fold 1.1, his P4 and his sketch): the bucket where the title was with Search
   * beside it, the views and the close at the right; under the listing the Breadcrumb (the picked file its last crumb) with
   * the size button at its right; the foot the count line where "Select a file" was, then Cancel and Use. Every button
   * here says `sm`, the header's 24 (2026-12-08): size-less they were md, 32 on Default against Kolbox's 24 */
  return (
    <ModalDialog open={open} onClose={onClose} aria-label={title} width="var(--kol-window-media-w)" resizable={!phone}
      className={`${phone ? 'h-[calc(100dvh-24px)]' : 'h-[var(--kol-window-media-h)]'}`}
      leading={(
        <div className="flex min-w-0 flex-1 items-center gap-2">
          {/* the bucket is fxr's split (ButtonSplit's `onMenu` shape, "Poster draft"): both halves open the menu (his ruling 2026-12-06), the
            * buckets as plain rows with the page's bucket glyph, a place to go, as fxr's Home menu (no ✓) (plan-2026-12-06-media-window-fold 1.4) */}
          {buckets.length > 1 && (
            <BucketSplit label={bucketLabel} options={buckets.map((b) => ({ label: b.label ?? b.id, value: b.id }))} onChange={setBucket} />
          )}
          {/* the page's own search button, drawn here by the page: it opens the one search window */}
          <span ref={setSearchAt} className="flex shrink-0" />
        </div>
      )}
      actions={(
        <>
          {!phone && <ButtonGroup layout="joined" variant="icons" options={VIEWS.map(([v, icon, label]) => ({ icon, ariaLabel: label, pressed: view === v, onPress: () => setView(v) }))} />}
        </>
      )}
    >
      {/* THE BARS (plan-2026-12-06-media-window-fold 2.1, his slot): the header, the breadcrumb row and the foot are one bar each,
        * 40 tall, 16 in at the left and 8 at the right, a line between each, so they align by construction */}
      <div className="kol-media-library flex min-h-0 flex-1 flex-col" data-window="media-picker">
        {note && <p className="kol-ui-help shrink-0 px-4 pb-2 text-oq-64" data-media-note>{note}</p>}
        <div ref={well} className="min-h-0 flex-1 overflow-hidden border-t border-b border-[var(--kol-ui-line)] bg-[var(--kol-media-picker-well,var(--kol-surface-primary))]" data-media-listing={phone ? 'phone' : view}>{listing()}</div>
        <Slot name="crumbs" bar className="border-b border-[var(--kol-ui-line)]">
          {/* the page's own crumb row and its size slider, drawn here by the page */}
          <div ref={setCrumbsAt} className="min-w-0 flex-1" />
          <div ref={setSizeAt} className="flex shrink-0" />
        </Slot>
        <Slot name="foot" bar className="justify-end">
          {/* the page's own count line, drawn here by the page */}
          <div ref={setCountAt} className="mr-auto min-w-0 truncate" data-media-count />
          <Button size="sm" tone="ghost" onClick={onClose}>Cancel</Button>
          {ok ? <Button size="sm" tone="primary" className="kol-media-picker-use" onClick={() => use()} data-media-use>Use</Button> : (
            <Tooltip label={file ? 'This file is not a kind this place takes' : 'Select a file first'}><Button size="sm" tone="primary" className="kol-media-picker-use" disabled data-media-use>Use</Button></Tooltip>
          )}
        </Slot>
      </div>
    </ModalDialog>
  )
}


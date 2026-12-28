import { useState } from 'react'
import { Button, Checkbox, SizeOrDownload, ToggleGroup } from '@kolkrabbi/kol-component'
import { CatalogPage } from '@kolkrabbi/kol-shell'

const KINDS = ['deck', 'note', 'image', 'video']
const TAGS = ['brand', 'motion', 'print', 'web', 'draft']
const NAMES = ['Alpha', 'Bravo', 'Charlie', 'Delta', 'Echo', 'Foxtrot', 'Golf', 'Hotel', 'India', 'Juliett', 'Kilo', 'Lima', 'Mike', 'November', 'Oscar', 'Papa', 'Quebec', 'Romeo']
const ITEMS = NAMES.map((name, i) => ({
  name,
  title: `${name} ${KINDS[i % KINDS.length]}`,
  kind: KINDS[i % KINDS.length],
  tags: [TAGS[i % TAGS.length], TAGS[(i + 2) % TAGS.length]],
  date: `2026-09-${String(28 - (i % 27)).padStart(2, '0')}`,
  size: `${(i + 1) * 64} KB`,
  saved: i % 3 === 0,
}))

const VIEWS = [{ value: 'recent', label: 'RECENT' }, { value: 'saved', label: 'SAVED' }]

const PRESET_AXES = {
  catalog: { card: 'catalog', row: 'catalog', list: 'grid', width: 'bleed' },
  app: { card: 'app', row: 'app', list: 'grid', width: 'bleed', cols: '3' },
  shelf: { card: 'slide', row: 'slide', list: 'stack', width: 'capped' },
}
const AXES = [
  { key: 'preset', label: 'Preset', values: ['catalog', 'app', 'shelf'] },
  { key: 'card', label: 'Card', values: ['catalog', 'file', 'app', 'slide', 'article', 'showcase'] },
  { key: 'row', label: 'Row', values: ['catalog', 'file', 'app', 'slide'] },
  { key: 'list', label: 'List', values: ['grid', 'stack'] },
  { key: 'cols', label: 'Columns', values: ['1', '2', '3', '4'] },
  { key: 'width', label: 'Width', values: ['bleed', 'capped'] },
  { key: 'media', label: 'Media', values: ['image', 'pattern', 'none', 'missing'] },
  { key: 'zoom', label: 'Zoom', values: ['off', 'on'] },
]
const cap = (v) => v[0].toUpperCase() + v.slice(1)
const PLACEHOLDER = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 4"><rect width="4" height="4" fill="#6b7280"/></svg>')
const placeholder = <img src={PLACEHOLDER} alt="" />
const PATTERN = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><pattern id="s" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="20" fill="#6b7280"/><rect width="10" height="20" fill="#7c8391"/></pattern></defs><rect width="400" height="400" fill="url(#s)"/><circle cx="200" cy="200" r="90" fill="#9ca3af"/></svg>')
const pattern = <img src={PATTERN} alt="" />
const noop = () => {}
const SHELF_SLOTS = { count: 12, onDownload: noop, onFavourite: noop, onDelete: noop }
const APP_SLOTS = { download: noop, verbs: { rename: noop, duplicate: noop, remove: noop }, onClick: noop, onTags: noop }
const stop = (e) => e.stopPropagation()
const fileSlots = (it, selected, toggle) => ({
  control: <Button variant="primary" size="md" iconOnly="download" confirmIcon="check" aria-label="Download" onClick={noop} />,
  controlStart: <Checkbox variant="media" checked={selected} onChange={toggle} onClick={stop} aria-label={`Select ${it.title}`} />,
  size: <SizeOrDownload href="#">{it.size}</SizeOrDownload>,
  actions: (
    <div className="flex h-full flex-col items-center justify-between" onClick={stop}>
      <Button variant="ghost" iconOnly="copy" confirmIcon="check" aria-label="Copy URL" onClick={noop} />
      <Button variant="ghost" iconOnly="trash" confirmIcon="check" aria-label="Delete" onClick={noop} />
    </div>
  ),
  selected,
  onClick: toggle,
})

export default function App() {
  const [view, setView] = useState('recent')
  const [picked, setPicked] = useState(() => new Set())
  const toggle = (key) => setPicked((p) => { const n = new Set(p); n.has(key) ? n.delete(key) : n.add(key); return n })
  const [axes, setAxes] = useState({ preset: 'catalog', ...PRESET_AXES.catalog, media: 'image', zoom: 'off', cols: '4' })
  const change = (key, value) => setAxes((a) => (key === 'preset' ? { ...a, preset: value, ...PRESET_AXES[value] }
    : key === 'row' ? { ...a, row: value, cols: value === 'catalog' ? '4' : '3' }
    : { ...a, [key]: value }))
  return (
    <>
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-[var(--kol-shell-page-pad,24px)] pt-[var(--kol-shell-page-pad,24px)]" data-variant-rows>
        {AXES.map((a) => [
          <span key={`${a.key}-l`} className="kol-mono-12 text-body">{a.label}</span>,
          <div key={a.key} className="min-w-0 overflow-x-auto">
            <ToggleGroup ariaLabel={a.label} value={axes[a.key]} onChange={(v) => change(a.key, v)} options={a.values.map((v) => ({ value: v, label: cap(v) }))} />
          </div>,
        ])}
      </div>
      <CatalogPage
        preset={axes.preset}
        cardVariant={axes.card}
        rowVariant={axes.row}
        listLayout={axes.list}
        listColumns={Number(axes.cols)}
        width={axes.width}
        header={{
          title: 'Catalog',
          subtitle: `${ITEMS.length} items`,
        }}
        items={view === 'saved' ? ITEMS.filter((i) => i.saved) : ITEMS}
        searchKeys={['title', 'kind']}
        filtersTitle="All Items"
        filterGroups={[{ label: 'Kind', key: 'kind', values: KINDS }, { label: 'Tag', key: 'tags', values: TAGS }]}
        views={VIEWS}
        view={view}
        onViewChange={setView}
        toCard={(it) => ({ key: it.name, title: it.title, detail: `${it.kind} · ${it.tags.map((t) => `#${t}`).join(' ')}`, date: it.date, size: it.size, zoom: axes.zoom === 'on', ...(axes.media === 'image' ? { media: placeholder } : axes.media === 'pattern' ? { media: pattern } : axes.media === 'none' ? { media: false } : null), ...(axes.preset === 'shelf' ? SHELF_SLOTS : null), ...(axes.card === 'file' ? fileSlots(it, picked.has(it.name), () => toggle(it.name)) : null), ...(axes.card === 'app' || axes.row === 'app' ? { ...APP_SLOTS, tags: it.tags, details: [{ label: 'Kind', value: it.kind }] } : null) })}
      />
    </>
  )
}

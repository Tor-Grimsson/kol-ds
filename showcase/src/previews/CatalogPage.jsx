import { useState } from 'react'
import { Button, MenuRow, SectionText } from '@kolkrabbi/kol-component'
import { CatalogPage } from '@kolkrabbi/kol-shell'
import { IconIdentity } from '@kolkrabbi/kol-identity'

export const frame = 720

export const stage = 'full'
export const variants = ['catalog', 'app', 'shelf', 'browser']

const IMG = (h) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="850"><rect width="600" height="850" fill="hsl(${h} 25% 50%)"/></svg>`)
const RECENT = [
  { name: 'editor', title: 'Editor', detail: 'frames, layers, vector tools — the compositor', img: IMG(20) },
  { name: 'labs', title: 'Labs', detail: 'generative and kinetic type', img: IMG(200) },
  { name: 'randomiser', title: 'Randomiser', detail: 'seeded variations', img: IMG(320) },
]
const SAVED = [{ name: 'p1', title: 'Poster 04', detail: '3 layers · 1:1 · 12 Aug 2026' }]
const VIEWS = [{ value: 'recent', label: 'RECENT' }, { value: 'saved', label: 'SAVED' }]
const COVER = (h) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><rect width="1920" height="1080" fill="hsl(${h} 30% 45%)"/></svg>`)
const DECKS = [
  { slug: 'runway', name: 'Runway 26', detail: 'Spring show — 32 slides on the runway template.', updated: '2026-09-01', bytes: 18400000, slides: 32, cover: COVER(210) },
  { slug: 'press', name: 'Press kit', detail: 'The press deck, sent with the lookbook.', updated: '2026-08-14', bytes: 6200000, slides: 12, cover: COVER(30) },
  { slug: 'brand', name: 'Brand book', detail: 'The identity guidelines as a deck.', updated: '2026-07-30', bytes: 41000000, slides: 58, cover: COVER(120) },
]

export default function CatalogPagePreview({ variant = 'catalog' }) {
  if (variant === 'browser') return <div className="h-dvh w-full"><CatalogPage browser sidebar={<div className="w-60 shrink-0" />}><SectionText pageHeader headline="Drafts" /></CatalogPage></div>
  const [view, setView] = useState('recent')
  const [tour, setTour] = useState(false)
  const [favs, setFavs] = useState(() => new Set(['press']))
  const [files, setFiles] = useState(() => [
    { id: 'f1', name: 'Morph W 1791484577796', savedAt: Date.parse('2026-10-22'), bytes: 18400, thumb: IMG(20), tags: ['poster', 'loop'], details: [{ label: 'Modules', value: 12 }, { label: 'Connections', value: 9 }], mark: { icon: <IconIdentity name="fxr" size={20} />, label: 'FXR', of: 'App' } },
    { id: 'f2', name: 'Poster 04', savedAt: Date.parse('2026-10-20'), bytes: 6200, tags: ['poster'], details: [{ label: 'Layers', value: 3 }] },
    { id: 'f3', name: 'Loop study', savedAt: Date.parse('2026-10-18'), bytes: 41000, thumb: IMG(200), tags: ['loop'], details: [{ label: 'Layers', value: 5 }] },
  ])
  if (variant === 'app') {
    const write = (id, fn) => setFiles((fs) => fn(fs, fs.findIndex((f) => f.id === id)))
    return (
      <CatalogPage
        key="app"
        preset="app"
        header={{ title: 'Library', subtitle: 'Everything saved on this device.' }}
        items={files}
        filtersTitle="All Saved"
        searchKeys={['name']}
        toCard={(f) => ({
          key: f.id, title: f.name, date: f.savedAt, size: f.bytes, media: f.thumb,
          tags: f.tags, details: f.details, mark: f.mark,
          onTags: (tags) => write(f.id, (fs, i) => fs.map((x, j) => (j === i ? { ...x, tags } : x))),
          download: () => {},
          verbs: {
            rename: (name) => write(f.id, (fs, i) => fs.map((x, j) => (j === i ? { ...x, name } : x))),
            duplicate: () => write(f.id, (fs, i) => [...fs.slice(0, i + 1), { ...fs[i], id: `${f.id}-${Date.now()}`, name: `${f.name} copy` }, ...fs.slice(i + 1)]),
            remove: () => write(f.id, (fs, i) => fs.filter((_, j) => j !== i)),
          },
          menuItems: <MenuRow onClick={() => {}}>Export</MenuRow>,
          onClick: () => {},
        })}
      />
    )
  }
  if (variant === 'shelf') {
    return (
      <CatalogPage
        preset="shelf"
        header={{ title: 'Decks', subtitle: 'Every deck in the brand book. Open one to view or present it.' }}
        items={DECKS}
        filtersTitle="Decks"
        searchKeys={['name', 'detail']}
        toCard={(d) => ({ key: d.slug, title: d.name, detail: d.detail, date: d.updated, bytes: d.bytes, count: d.slides, cover: d.cover, href: '#', onNavigate: (e) => e.preventDefault(), onDownload: () => {}, onFavourite: () => setFavs((f) => { const n = new Set(f); n.has(d.slug) ? n.delete(d.slug) : n.add(d.slug); return n }), onDelete: () => {}, favourited: favs.has(d.slug) })}
        actions={<><Button size="xs" iconRight="plus">New deck</Button><Button size="xs">Templates</Button></>}
      />
    )
  }
  return (
    <CatalogPage
      header={{ size: 'sm', voice: 'mono', title: 'Effexor FXR', subtitle: 'Pick a chrome. All three run the same engine.' }}
      items={view === 'recent' ? RECENT : SAVED}
      filtersTitle="All Chromes"
      views={VIEWS}
      view={view}
      onViewChange={setView}
      toCard={(c, { view: v }) => ({ key: c.name, title: c.title, detail: c.detail, media: v === 'recent' ? <img src={c.img} alt="" /> : undefined, onClick: () => {} })}
      walkthrough={{ open: tour, steps: [{ title: '1. Pick a chrome', text: ['Placeholder.'] }, { title: 'Get Started', actions: <Button variant="secondary" size="xs" onClick={() => setTour(false)}>Open Editor</Button> }] }}
      actions={<><Button variant="secondary" size="xs">New File</Button><Button variant="secondary" size="xs" onClick={() => setTour((t) => !t)}>{tour ? 'Close' : 'Walkthrough'}</Button></>}
    />
  )
}

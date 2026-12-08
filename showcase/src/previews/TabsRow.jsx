import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

/* one tab component, four looks — the picker on the toolbar flips it */
export const stage = 'md'
export const variants = ['underline', 'chip', 'text', 'stacked', 'track', 'vertical']

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'home-01' },
  { id: 'specimens', label: 'Specimens', icon: 'grid' },
  { id: 'downloads', label: 'Downloads', icon: 'download' },
]
/* record's dashboard: six tabs, 394px of underline — wider than a phone column */
const SIX = ['Tasks', 'Capture', 'Projects', 'Calendar', 'Metrics', 'Links'].map((l) => ({ id: l.toLowerCase(), label: l }))

/* track (kolbox's tabs, W31.2 batch 3): sm the tab track, md the top rail's mode track; a disabled tab shows its tooltip */
function KolboxRows() {
  const [c, setC] = useState('recent')
  const [a, setA] = useState('Generate')
  const [b, setB] = useState('editor')
  return (
    <div className="flex flex-col items-start gap-4">
      <TabsRow variant="track" tabs={['Generate', 'Style', 'Animation', { value: 'Export', label: 'Export', disabled: true, tooltip: 'Not wired' }]} value={a} onChange={setA} />
      <TabsRow variant="track" size="md" tabs={[{ value: 'editor', label: 'Editor' }, { value: 'labs', label: 'Labs' }, { value: 'morph', label: 'Morph' }]} value={b} onChange={setB} className="w-72" />
      {/* `choice`: the track as a setting (pressed buttons, not tabs), Sort by in folio (2026-12-06; was ButtonGroup's track) */}
      <TabsRow variant="track" choice ariaLabel="Sort by" tabs={[{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }, { value: 'shelf', label: 'Shelf' }]} value={c} onChange={setC} />
    </div>
  )
}

export default function TabsRowPreview({ variant = 'underline' }) {
  if (variant === 'track') return <KolboxRows />
  if (variant === 'vertical') return <VerticalRows />
  return <Rows variant={variant} />
}

/* orientation="vertical" (2026-12-03): a window's steps, each tab its name over its state */
function VerticalRows() {
  const [v, setV] = useState('colours')
  return (
    <div className="w-48">
      <TabsRow orientation="vertical" ariaLabel="Steps" value={v} onChange={setV} tabs={[
        { id: 'colours', label: 'Colours', note: '3 colours' },
        { id: 'motion', label: 'Motion', note: 'Off' },
        { id: 'export', label: 'Export', note: 'PNG' },
      ]} />
    </div>
  )
}

function Rows({ variant }) {
  const [a, setA] = useState('overview')
  const [b, setB] = useState('specimens')
  const [c, setC] = useState('links')
  return (
    <div className="flex flex-col gap-6 w-full max-w-md">
      <TabsRow variant={variant} tabs={TABS} value={a} onChange={setA} />
      {variant === 'chip' && (
        /* `filled` — every chip shows at rest, so the row reads as choices (the lab rail's tabs) */
        <div className="flex flex-col gap-2">
          <span className="kol-helper-10 text-meta">filled</span>
          <TabsRow variant="chip" filled tabs={TABS} value={a} onChange={setA} />
        </div>
      )}
      {variant === 'underline' && (
        /* the underline row's `type` (2026-10-30): mono (the default), sans (Inter at 300 since kol-theme 0.250.0, the lab window's), mono-light (the same row on JetBrains Mono) */
        <div className="flex flex-col gap-2">
          <span className="kol-helper-10 text-meta">type sans</span>
          <TabsRow type="sans" tabs={TABS} value={a} onChange={setA} />
          <span className="kol-helper-10 text-meta">type mono-light</span>
          <TabsRow type="mono-light" tabs={TABS} value={a} onChange={setA} />
        </div>
      )}
      {variant === 'underline' && (
        <div className="bg-surface-primary border border-fg-08 rounded overflow-hidden">
          <TabsRow tabs={TABS} value={b} onChange={setB} onClose={() => {}} onMinimise={() => {}} />
        </div>
      )}
      {variant !== 'stacked' && (
        /* A ROW WIDER THAN ITS COLUMN (TabsRowOverflow): `scroll` (the default) — one line, a fade at the clipped edge,
         * the active tab kept in view; `wrap` beside it */
        <div className="flex flex-col gap-4" style={{ maxWidth: 280 }}>
          <span className="kol-helper-10 text-meta">overflow="scroll"</span>
          <TabsRow variant={variant} tabs={SIX} value={c} onChange={setC} ariaLabel="Dashboard" />
          <span className="kol-helper-10 text-meta">overflow="wrap"</span>
          <TabsRow variant={variant} tabs={SIX} value={c} onChange={setC} overflow="wrap" ariaLabel="Dashboard, wrapped" />
        </div>
      )}
    </div>
  )
}

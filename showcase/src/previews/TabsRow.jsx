import { useState } from 'react'
import { TabsRow } from '@kolkrabbi/kol-component'

export const stage = 'md'
export const variants = ['underline', 'chip', 'text', 'stacked', 'track', 'vertical']
export const props = (variant) => ({
  type: variant === 'underline' ? ['mono', 'sans', 'mono-light'] : null,
  size: variant === 'track' ? ['sm', 'md'] : variant === 'chip' ? ['xs', 'sm', 'md'] : null,
  overflow: ['underline', 'chip', 'text'].includes(variant) ? ['fits', 'scroll', 'wrap'] : null,
})

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'home-01' },
  { id: 'specimens', label: 'Specimens', icon: 'grid' },
  { id: 'downloads', label: 'Downloads', icon: 'download' },
]
const SIX = ['Overview', 'Capture', 'Projects', 'Calendar', 'Metrics', 'Links'].map((l) => ({ id: l.toLowerCase(), label: l }))
const STEPS = [
  { id: 'overview', label: 'Colours', note: '3 colours' },
  { id: 'motion', label: 'Motion', note: 'Off' },
  { id: 'export', label: 'Export', note: 'PNG' },
]

export default function TabsRowPreview({ variant = 'underline', type, size, overflow = 'fits' }) {
  const [tab, setTab] = useState('overview')
  const narrow = overflow !== 'fits'
  const vertical = variant === 'vertical'
  return (
    <div className={narrow ? 'w-70' : vertical ? 'w-48' : 'w-full'}>
      <TabsRow variant={vertical ? undefined : variant} orientation={vertical ? 'vertical' : undefined} type={type} size={size ?? undefined}
        overflow={narrow ? overflow : undefined} ariaLabel="Sections" tabs={vertical ? STEPS : narrow ? SIX : TABS} value={tab} onChange={setTab} />
    </div>
  )
}

export function examples({ variant = 'underline' }) {
  const [tab, setTab] = useState('overview')
  const [sort, setSort] = useState('recent')
  const [mode, setMode] = useState('Generate')
  if (variant === 'chip') return (
    <div className="flex flex-col gap-2">
      <span className="kol-helper-10 text-meta">filled</span>
      <TabsRow variant="chip" filled tabs={TABS} value={tab} onChange={setTab} />
    </div>
  )
  if (variant === 'track') return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col gap-2">
        <span className="kol-helper-10 text-meta">choice</span>
        <TabsRow variant="track" choice ariaLabel="Sort by" tabs={[{ value: 'recent', label: 'Most recent' }, { value: 'title', label: 'Title' }, { value: 'shelf', label: 'Shelf' }]} value={sort} onChange={setSort} />
      </div>
      <div className="flex flex-col items-start gap-2">
        <span className="kol-helper-10 text-meta">one disabled</span>
        <TabsRow variant="track" tabs={['Generate', 'Style', 'Animation', { value: 'Export', label: 'Export', disabled: true, tooltip: 'Not wired' }]} value={mode} onChange={setMode} />
      </div>
    </div>
  )
  return null
}

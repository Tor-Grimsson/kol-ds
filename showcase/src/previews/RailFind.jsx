import { useState } from 'react'
import { RailFind } from '@kolkrabbi/kol-component'

/* The editor's find and replace in the left rail (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.17): three layers on two
   pages; type to filter them, open the options for Replace */
export const stage = 'md'
const PAGES = [{ id: 'p1', name: 'Page 1' }, { id: 'p2', name: 'Page 2' }]
const LAYERS = [{ key: 'a', pageId: 'p1', label: 'Hello box' }, { key: 'b', pageId: 'p1', label: 'Title' }, { key: 'c', pageId: 'p2', label: 'Hello again' }]

export default function RailFindPreview() {
  const [o, setO] = useState({ query: 'hello', replace: '', replacing: false, kind: 'all', matchCase: false, whole: false, all: false, lit: 0 })
  const q = o.query.trim()
  const mark = q ? new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), o.matchCase ? 'g' : 'gi') : null
  const hits = mark ? LAYERS.filter((l) => (o.all || l.pageId === 'p1') && (mark.lastIndex = 0, mark.test(l.label))) : []
  const step = (by) => hits.length && setO({ ...o, lit: (o.lit + by + hits.length) % hits.length })
  return (
    <div className="flex w-[240px] flex-col">
      <RailFind {...o} kinds={[{ value: 'all', label: 'All', count: hits.length }, { value: 'text', label: 'Text' }]}
        onChange={(patch) => setO({ ...o, ...patch })} onClose={() => setO({ ...o, query: '' })}
        hits={hits} lit={o.lit} mark={mark} pages={PAGES} pageId="p1" onGo={(i) => setO({ ...o, lit: i })}
        onPrevious={() => step(-1)} onNext={() => step(1)} canReplace={!!hits.length} canReplaceAll={!!hits.length} />
    </div>
  )
}

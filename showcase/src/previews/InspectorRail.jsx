import { useState } from 'react'
import { InspectorRail, Button } from '@kolkrabbi/kol-component'

export const stage = 'md'

const CASES = [
  { label: 'none', ids: [] },
  { label: 'one layer', ids: ['a'] },
  { label: 'two layers', ids: ['a', 'b'] },
  { label: 'canvas + two', ids: ['canvas', 'a', 'b'] },
]

export default function InspectorRailPreview() {
  const [ids, setIds] = useState(['a'])
  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <Cases ids={ids} setIds={setIds} />
      <InspectorRail
        selectedIds={ids}
        className="min-h-24 rounded border border-fg-08 p-4"
        renderers={{
          canvas: () => <p className="kol-mono-12 text-emphasis">Canvas inspector — fill · opacity</p>,
          single: (id) => <p className="kol-mono-12 text-emphasis">Layer inspector for <code>{id}</code></p>,
          multi: (list) => <p className="kol-mono-12 text-emphasis">{list.length} layers selected — Group</p>,
        }}
      />
    </div>
  )
}

function Cases({ ids, setIds }) {
  return (
    <div className="flex flex-wrap gap-2">
      {CASES.map((c) => (
        <Button key={c.label} size="xs" tone="outline" pressed={ids === c.ids} onClick={() => setIds(c.ids)}>{c.label}</Button>
      ))}
    </div>
  )
}

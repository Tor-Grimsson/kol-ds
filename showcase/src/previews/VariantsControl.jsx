import { useState } from 'react'
import { VariantsControl } from '@kolkrabbi/kol-component'

export const stage = 'full'
export const frame = 420

const AXES = [
  { key: 'card', label: 'Card', values: ['catalog', 'file', 'app'] },
  { key: 'list', label: 'List', values: ['grid', 'stack'] },
  { key: 'layout', label: 'Layout', options: [{ value: 'site', label: 'SiteLayout' }, { value: 'app', label: 'AppShell' }] },
]

export default function VariantsControlPreview() {
  const [value, setValue] = useState({ card: 'catalog', list: 'grid', layout: 'site' })
  const picked = Object.entries(value).map(([k, v]) => `${k}: ${v}`).join(', ')
  return (
    <div className="p-8 kol-mono-12 text-meta">
      {picked}
      <VariantsControl axes={AXES} value={value} onChange={(k, v) => setValue((s) => ({ ...s, [k]: v }))} />
    </div>
  )
}

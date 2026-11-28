import { useState } from 'react'
import { StatTiles } from '@kolkrabbi/kol-dashboards'

export const stage = 'md'

/* sm: inside a card's body, static · lg: a card section's head, selectable */
export const sizes = ['sm', 'lg']
export const variants = ['default']

// Inline fixture — a studio's month.
const items = [
  { key: 'tasks', label: 'Open tasks', value: '32', note: '8 due this week', color: 'var(--kol-palette-blue)' },
  { key: 'captures', label: 'Captures', value: '118', note: 'capture board', color: 'var(--kol-palette-green)' },
  { key: 'projects', label: 'Projects', value: '6', note: '2 in review', color: 'var(--kol-palette-purple)' },
  { key: 'hours', label: 'Hours', value: '146h', note: 'this month', color: 'var(--kol-palette-orange)' },
  { key: 'invoices', label: 'Invoiced', value: '4', note: 'of 5 sent', color: 'var(--kol-palette-teal)' },
  { key: 'links', label: 'Links', value: '931', note: 'clicks', color: 'var(--kol-palette-red)' },
]
const up = (t) => <span style={{ fontSize: 12, color: 'var(--ui-success)' }}>↗ {t}</span>

export default function StatTilesPreview({ size = 'sm', variant = 'default' }) {
  const [selected, setSelected] = useState('tasks')
  if (size === 'lg') {
    return (
      <section className="w-full bg-surface-secondary rounded overflow-hidden">
        <StatTiles size="lg" items={items.map(({ note, ...t }) => ({ ...t, delta: up('12%') }))} selected={selected} onSelect={setSelected} />
      </section>
    )
  }
  return (
    <section className="w-full bg-surface-secondary rounded" style={{ padding: 'var(--kol-pad-card-lg)' }}>
      <StatTiles items={items} />
    </section>
  )
}

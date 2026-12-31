import { useState } from 'react'
import { Button, FieldPair, LabeledControlSection, MenuDropdown } from '@kolkrabbi/kol-component'
import { moved, useRowSort } from '../../samples/row-sort.js'

export const title = 'FieldPair, picked and dragged'
export const text = 'Two fields on one line, as an export setting. `selected` lights the row, `onSelect` is a press anywhere on it, and `grip` is the handle at its left.'

const SCALES = [1, 2, 3].map((n) => ({ value: n, label: `${n}x` }))

export default function Example() {
  const [rows, setRows] = useState([{ id: 'a', scale: 1, format: 'PNG' }, { id: 'b', scale: 2, format: 'PNG' }, { id: 'c', scale: 1, format: 'SVG' }])
  const [picked, setPicked] = useState('b')
  const { box, grip } = useRowSort(rows.length, (from, to) => setRows((list) => moved(list, from, to)))
  const set = (id, patch) => setRows((list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  return (
    <div ref={box} className="w-60">
      <LabeledControlSection variant="editor" label="Export">
        {rows.map((r, i) => (
          <FieldPair key={r.id} selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder export ${i + 1}`)}
            first={<MenuDropdown fused={false} variant="primary" className="w-full" ariaLabel="Scale" value={r.scale} onChange={(scale) => set(r.id, { scale })} options={SCALES} />}
            second={<MenuDropdown fused={false} variant="primary" className="w-full" ariaLabel="Format" value={r.format} onChange={(format) => set(r.id, { format })} options={['PNG', 'JPG', 'SVG', 'PDF']} />}
            trailing={<Button iconOnly="minus" aria-label={`Remove export ${i + 1}`} onClick={() => setRows((list) => list.filter((x) => x.id !== r.id))} />} />
        ))}
      </LabeledControlSection>
    </div>
  )
}

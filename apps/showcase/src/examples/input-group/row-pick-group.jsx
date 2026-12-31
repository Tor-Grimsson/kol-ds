import { useState } from 'react'
import { Button, FieldPair, Input, LabeledControlSection, MenuDropdown, RowPickGroup } from '@kolkrabbi/kol-component'
import { moved, useRowSort } from '../../samples/row-sort.js'

export const title = 'RowPickGroup, two rows picked as one'
export const text = 'An export setting on two lines. A press anywhere in it, between the lines too, picks both, and one handle drags them together.'

const SCALES = [1, 2, 3].map((n) => ({ value: n, label: `${n}x` }))

export default function Example() {
  const [rows, setRows] = useState([{ id: 'a', scale: 1, format: 'PNG', suffix: '', quality: '100' }, { id: 'b', scale: 2, format: 'JPG', suffix: '@2x', quality: '80' }, { id: 'c', scale: 1, format: 'SVG', suffix: '', quality: '100' }])
  const [picked, setPicked] = useState('b')
  const { box, grip } = useRowSort(rows.length, (from, to) => setRows((list) => moved(list, from, to)))
  const set = (id, patch) => setRows((list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  return (
    <div ref={box} className="w-60" data-rail="right">
      <LabeledControlSection variant="editor" label="Export">
        {rows.map((r, i) => (
          <RowPickGroup key={r.id} selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder export ${i + 1}`)}>
            <FieldPair
              first={<MenuDropdown fused={false} variant="primary" className="w-full" ariaLabel="Scale" value={r.scale} onChange={(scale) => set(r.id, { scale })} options={SCALES} />}
              second={<MenuDropdown fused={false} variant="primary" className="w-full" ariaLabel="Format" value={r.format} onChange={(format) => set(r.id, { format })} options={['PNG', 'JPG', 'SVG', 'PDF']} />}
              trailing={<Button iconOnly="minus" aria-label={`Remove export ${i + 1}`} onClick={() => setRows((list) => list.filter((x) => x.id !== r.id))} />} />
            <FieldPair
              first={<Input size="xs" width="100%" aria-label="Suffix" placeholder="Suffix" value={r.suffix} onCommit={(suffix) => set(r.id, { suffix })} />}
              second={<Input size="xs" width="100%" aria-label="Quality" suffix="%" value={r.quality} onCommit={(quality) => set(r.id, { quality })} />} />
          </RowPickGroup>
        ))}
      </LabeledControlSection>
    </div>
  )
}

import { useState } from 'react'
import { ColorInputRow, LabeledControlSection, PickerFill } from '@kolkrabbi/kol-component'
import { moved, useRowSort } from '../../samples/row-sort.js'

export const title = 'ColorInputRow, picked and dragged'
export const text = '`selected` lights the row, `onSelect` is a press anywhere on it, and `grip` is the handle at its left that puts the rows in order.'

export default function Example() {
  const [rows, setRows] = useState([{ id: 'a', value: '#49a0a2', opacity: 100 }, { id: 'b', value: '#1f3a5f', opacity: 80 }, { id: 'c', value: '#e4a13b', opacity: 40 }])
  const [picked, setPicked] = useState('b')
  const { box, grip } = useRowSort(rows.length, (from, to) => setRows((list) => moved(list, from, to)))
  const set = (id, patch) => setRows((list) => list.map((r) => (r.id === id ? { ...r, ...patch } : r)))
  return (
    <div ref={box} className="w-60">
      <LabeledControlSection variant="editor" label="Fill">
        {rows.map((r, i) => (
          <ColorInputRow key={r.id} variant="joined" label={`Fill ${i + 1}`} picker={PickerFill} value={r.value} opacity={r.opacity}
            onChange={(value) => set(r.id, { value })} onOpacity={(opacity) => set(r.id, { opacity })}
            selected={picked === r.id} onSelect={() => setPicked(r.id)} grip={grip(i, `Reorder fill ${i + 1}`)} />
        ))}
      </LabeledControlSection>
    </div>
  )
}

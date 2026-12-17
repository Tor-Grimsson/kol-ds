import { useState } from 'react'
import { StepList } from '@kolkrabbi/kol-component'

export const title = 'StepList'
export const text = 'A numbered list in an order you set: one row is open, a row can be taken away and one more added. Drag a row by its grip.'

export default function ItemStepList() {
  const [steps, setSteps] = useState([{ id: 'a', label: 'Scanline' }, { id: 'b', label: 'Halftone' }, { id: 'c', label: 'Drift' }])
  const [open, setOpen] = useState(0)
  const move = (from, to) => setSteps((list) => { const next = [...list]; const [row] = next.splice(from, 1); next.splice(to, 0, row); return next })
  return (
    <div className="w-64">
      <StepList items={steps} activeIndex={open} onSelect={setOpen} onMove={move}
        onRemove={(i) => setSteps((list) => list.filter((_, j) => j !== i))}
        onAdd={() => setSteps((list) => [...list, { id: `s${Date.now()}`, label: `Step ${list.length + 1}` }])} />
    </div>
  )
}

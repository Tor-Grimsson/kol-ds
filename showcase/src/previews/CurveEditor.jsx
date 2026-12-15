import { useState } from 'react'
import { CurveEditor, defaultCurveFor } from '@kolkrabbi/kol-component'

export const stage = 'sm'

const balanced = (s) => (s.match(/\(/g) || []).length === (s.match(/\)/g) || []).length
const STOCK = { label: 'Mandala', copies: 6, spiral: 0, layerCopies: 1, layerSpiral: 0 }

export default function CurveEditorPreview() {
  const [def, setDef] = useState(defaultCurveFor('polar'))
  const [stock, setStock] = useState(STOCK)
  const [last, setLast] = useState(null)
  return (
    <div className="flex w-64 flex-col gap-3">
      <CurveEditor
        value={def}
        stock={stock}
        validate={balanced}
        onChange={(next, meta) => { setDef(next); setLast(meta); if (meta.fork) setStock(null) }}
      />
      <span className="kol-helper-10 text-meta">
        {stock ? 'stock clip — first edit forks' : `custom${last?.extras?.copies ? ` · seeded copies ${last.extras.copies}` : ''}`}
      </span>
    </div>
  )
}

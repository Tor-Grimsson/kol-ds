import { useState } from 'react'
import { ButtonGrip } from '@kolkrabbi/kol-component'

export const stage = 'sm'

/* the grip alone in a 24 row: ArrowUp and ArrowDown move the row (focus the grip and press them) */
export default function ButtonGripPreview() {
  const [rows, setRows] = useState(['Scanline', 'Halftone', 'Spaced drift'])
  const move = (i, d) => setRows((list) => { const to = i + d; if (to < 0 || to >= list.length) return list; const next = [...list]; [next[i], next[to]] = [next[to], next[i]]; return next })
  return (
    <ul className="flex w-56 flex-col gap-1">
      {rows.map((r, i) => (
        <li key={r} className="flex h-6 items-center gap-2 rounded px-1">
          <ButtonGrip label={`Reorder step ${i + 1}`} onMove={(d) => move(i, d)} />
          <span className="kol-mono-12 text-emphasis">{r}</span>
        </li>
      ))}
    </ul>
  )
}

import { useState } from 'react'
import { ButtonGrip } from '@kolkrabbi/kol-component'

export const title = 'ButtonGrip'
export const text = 'The handle a row is dragged by. Focus it and press the arrow keys to move its row.'

export default function ItemButtonGrip() {
  const [rows, setRows] = useState(['Primary', 'Secondary', 'Background'])
  const move = (i, d) => setRows((list) => {
    const to = i + d
    if (to < 0 || to >= list.length) return list
    const next = [...list]
    ;[next[i], next[to]] = [next[to], next[i]]
    return next
  })
  return (
    <ul className="flex w-56 flex-col gap-1">
      {rows.map((r, i) => (
        <li key={r} className="flex h-8 items-center gap-2 rounded-(--kol-radius-8) bg-ui-field pr-3">
          <ButtonGrip label={`Move ${r}`} onMove={(d) => move(i, d)} />
          <span className="kol-field-label">{r}</span>
        </li>
      ))}
    </ul>
  )
}

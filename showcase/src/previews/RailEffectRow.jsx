import { useState } from 'react'
import { RailEffectRow } from '@kolkrabbi/kol-component'

export const stage = 'md'

export default function RailEffectRowPreview() {
  const [r, setR] = useState({ key: 'shadow', icon: 'drop-circle', label: 'Outer Shadow', on: true })
  const [lit, setLit] = useState(true)
  return (
    <div className="flex w-[240px] flex-col gap-2 py-4 pr-2 pl-4" data-rail>
      <RailEffectRow icon={r.icon} label={r.label} on={r.on} lit={lit}
        onOpen={() => setLit(!lit)}
        onEye={() => setR({ ...r, on: !r.on })}
        onRemove={() => {}} />
    </div>
  )
}

export function examples() {
  const [rows, setRows] = useState([{ key: 'dither', icon: 'sparkles', label: 'Halftone Dither', on: false }])
  const [lit, setLit] = useState(null)
  return (
    <div className="flex w-[240px] flex-col gap-2 py-4 pr-2 pl-4" data-rail>
      {rows.map((r) => (
        <RailEffectRow key={r.key} icon={r.icon} label={r.label} on={r.on} lit={lit === r.key}
          onOpen={() => setLit(lit === r.key ? null : r.key)}
          onEye={() => setRows(rows.map((x) => (x.key === r.key ? { ...x, on: !x.on } : x)))}
          onRemove={() => setRows(rows.filter((x) => x.key !== r.key))} />
      ))}
    </div>
  )
}

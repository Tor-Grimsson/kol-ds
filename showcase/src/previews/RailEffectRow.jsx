import { useState } from 'react'
import { RailEffectRow } from '@kolkrabbi/kol-component'

/* An editor right rail's effect rows (kol-fxr's, plan-2026-12-09-fxr-forks-home 3.17): Outer Shadow and Halftone Dither,
   one lit as its settings would be open, one hidden; the effects are the host's, here local */
export const stage = 'md'

export default function RailEffectRowPreview() {
  const [rows, setRows] = useState([{ key: 'shadow', icon: 'drop-circle', label: 'Outer Shadow', on: true }, { key: 'dither', icon: 'sparkles', label: 'Halftone Dither', on: false }])
  const [lit, setLit] = useState('shadow')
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

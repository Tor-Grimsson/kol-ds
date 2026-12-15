import { useState } from 'react'
import { SizeChip } from '@kolkrabbi/kol-component'

export const stage = 'hug'

export default function SizeChipPreview() {
  return <SizeChip>M</SizeChip>
}

export function examples() {
  const [size, setSize] = useState('S')
  return (
    <div className="flex items-center gap-1">
      {['S', 'M', 'B'].map((s) => <SizeChip key={s} active={size === s} onClick={() => setSize(s)}>{s}</SizeChip>)}
    </div>
  )
}

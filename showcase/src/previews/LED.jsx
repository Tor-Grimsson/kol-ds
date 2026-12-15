import { useState } from 'react'
import { LED } from '@kolkrabbi/kol-hardware'

export const stage = 'md'
const ROW = { display: 'flex', alignItems: 'center', gap: 16 }

export const sizes = ['sm', 'md']

export default function LEDPreview({ size = 'sm' }) {
  return <LED color="red" active size={size} />
}

export function examples({ size = 'sm' }) {
  const [lit, setLit] = useState(true)
  return (
    <div style={ROW}>
      {['yellow', 'green', 'white', 'blue'].map((c) => <LED key={c} color={c} active size={size} />)}
      <LED color="red" active={false} size={size} />
      <LED color="green" active={lit} size={size} onClick={() => setLit((l) => !l)} />
    </div>
  )
}

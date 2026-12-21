import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Plain'
export const text = 'No fill in any state: only the color changes. Use it on cards and in rows.'

export default function Example() {
  const [star, setStar] = useState(true)
  const [lock, setLock] = useState(false)
  const [snap, setSnap] = useState(false)
  return (
    <div className="flex gap-4">
      <Toggle variant="plain" size="md" icon="star" iconOn="star-solid" color="starred" label="Star" pressed={star} onChange={setStar} />
      <Toggle variant="plain" size="md" icon="lock" color="accent" label="Lock" pressed={lock} onChange={setLock} />
      <Toggle variant="plain" size="md" pressed={snap} onChange={setSnap}>Snap</Toggle>
    </div>
  )
}

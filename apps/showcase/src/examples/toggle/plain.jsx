import { useState } from 'react'
import { Toggle } from '@kolkrabbi/kol-component'

export const title = 'Plain'
export const text = 'Only the icon changes. Use it on cards and in rows.'

export default function TogglePlain() {
  const [star, setStar] = useState(true)
  const [lock, setLock] = useState(false)
  return (
    <div className="flex gap-4">
      <Toggle plain size="md" icon="star" iconOn="star-solid" tone="starred" label="Star" pressed={star} onChange={setStar} />
      <Toggle plain size="md" icon="lock" tone="accent" label="Lock" pressed={lock} onChange={setLock} />
    </div>
  )
}

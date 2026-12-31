import { useState } from 'react'
import { Switch } from '@kolkrabbi/kol-component'

export const title = 'Sizes'
export const text = 'The small one is `xs`, for a dense list of settings. `md` is the usual one.'

export default function Example() {
  const [on, setOn] = useState({ xs: true, md: true })
  return (
    <div className="flex flex-col gap-3">
      {['xs', 'md'].map((size) => (
        <Switch key={size} size={size} label={size} checked={on[size]} onChange={(v) => setOn({ ...on, [size]: v })} />
      ))}
    </div>
  )
}

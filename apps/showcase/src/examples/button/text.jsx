import { useState } from 'react'
import { Button } from '@kolkrabbi/kol-component'

export const title = 'Text'
export const text = 'Words alone. With a chevron it opens what stands under it, and the chevron turns with `aria-expanded`. With an `href` it underlines on hover.'

export default function Example() {
  const [open, setOpen] = useState(false)
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="md" variant="text">Text</Button>
      <Button size="md" variant="text" iconLeft="chevron-down" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show less' : 'Show more'}</Button>
      <Button size="md" variant="text" href="#">Link</Button>
    </div>
  )
}

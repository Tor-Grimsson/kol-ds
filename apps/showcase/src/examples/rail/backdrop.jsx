import { useState } from 'react'
import { Button, Rail, RailHeader } from '@kolkrabbi/kol-component'

export const title = 'Backdrop'
export const text = '`backdrop` blurs the page by default; `"dim"` darkens it instead, and `false` leaves the page as it is.'

const LOOKS = [{ id: 'blur', label: 'Blurred', value: true }, { id: 'dim', label: 'Dark', value: 'dim' }, { id: 'none', label: 'None', value: false }]

export default function Example() {
  const [look, setLook] = useState(null)
  const shown = LOOKS.find((l) => l.id === look)
  return (
    <div className="flex gap-2">
      {LOOKS.map((l) => <Button key={l.id} size="md" variant="primary" onClick={() => setLook(l.id)}>{l.label}</Button>)}
      <Rail side="right" variant="app" open={shown != null} onClose={() => setLook(null)} backdrop={shown?.value ?? true} header={<RailHeader title="Filters" />}>
        <p className="kol-ui-body m-0 text-body">The page behind: {shown?.label.toLowerCase()}.</p>
      </Rail>
    </div>
  )
}
